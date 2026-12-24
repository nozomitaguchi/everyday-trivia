// 説明図：かさの ことば、ファスナーの きほんと しくみ
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const f = v => Number(v.toFixed(1));
  const BL = ['#6a98bd', '#a3c4dc', '#41698c'], OR = ['#e09d62', '#f3c698', '#b06f37'], BR = ['#d9b04c', '#f4dc92', '#a37b22'];
  const ST = ['#b3bec4', '#e6edf0', '#84929a'], GOLD = ['#d6ad4a', '#f6e09c', '#a07920'], TP = ['#f0e2b0', '#d3be80'];

  // ファスナーの れつ。みぎの はは ひだりの はと はんぶん ずれる。y0 より うえは ひだりと みぎへ ひらく
  const Z = (id, o) => {
    const { cx, yT, yB, g = 8, P = 9, m = 0.5, q = 14, tw = 14, L = BL, R = OR, sides = [-1, 1], tape = TP, tT = yT, tB = yB, lite = false, r = 0.45 } = o;
    const y0 = o.y0 ?? yT, off = y => (y >= y0 ? 0 : m * (Math.hypot(y0 - y, q) - q)), sl = y => (y >= y0 ? 0 : m * (y0 - y) / Math.hypot(y0 - y, q));
    const ys = (a, b) => [b, ...[0, 0.4, 0.8, 1.3, 2, 3, 4.5].map(n => y0 - n * q).filter(y => y < b && y > a), a];
    const X = (s, k, y) => f(cx + s * (g + off(y) + k * Math.hypot(1, sl(y))));
    const edge = (s, k, a = tT, b = tB) => ys(a, b).map(y => `${X(s, k, y)} ${f(y)}`);
    const band = (s, k1, k2, a, b) => `M${edge(s, k1, a, b).join('L')}L${edge(s, k2, a, b).reverse().join('L')}Z`;
    const line = (s, k, a, b) => `M${edge(s, k, a, b).join('L')}`;
    const cloth = sides.map(s => `<path d="${band(s, 0, tw)}" fill="${tape[0]}"/><path d="${line(s, 0)}" stroke="${tape[1]}" stroke-width="${f(g * 0.28)}" fill="none"/>`).join('') + `<path d="${sides.map(s => line(s, tw * 0.66)).join('')}" stroke="${tape[1]}" stroke-width="${f(Math.max(1, g * 0.1))}" stroke-dasharray="4 3" fill="none"/>`;
    const h = P * 0.215, e = g * (1 + r), c = g * 0.35;
    const sym = (n, [a, l, d]) => `<g id="${id}-${n}"><path d="M${f(-c)} ${f(-h)}H${f(e - h)}A${f(h)} ${f(h)} 0 0 1 ${f(e - h)} ${f(h)}H${f(-c)}Z" fill="${a}"/><path d="M${f(-c)} ${f(-h)}H${f(e - h)}V${f(-h * 0.35)}H${f(-c)}Z" fill="${l}"/><path d="M${f(-c)} ${f(-h)}H${f(c)}V${f(h)}H${f(-c)}Z" fill="${d}" opacity=".6"/></g>`;
    let teeth = '';
    for (const s of sides) {
      let ln = [], y = yB - P * (s < 0 ? 0.3 : 0.8);
      while (y > yT + h) {
        const a = Math.atan(sl(y)) * 180 / Math.PI, x = X(s, 0, y);
        if (lite) { const t = Math.atan(sl(y)); ln.push(`M${f(x + s * c * Math.cos(t))} ${f(y + c * Math.sin(t))}l${f(-s * (c + e) * Math.cos(t))} ${f(-(c + e) * Math.sin(t))}`); }
        else teeth += `<use href="#${id}-${s < 0 ? 'l' : 'r'}" transform="translate(${x} ${f(y)})${a ? ` rotate(${f(s * a)})` : ''}${s > 0 ? ' scale(-1 1)' : ''}"/>`;
        y -= P / Math.hypot(1, sl(y));
      }
      if (lite) teeth += `<path d="${ln.join('')}" stroke="${(s < 0 ? L : R)[0]}" stroke-width="${f(P * 0.44)}"/>`;
    }
    return { cloth, teeth, defs: lite ? '' : `<defs>${sides.includes(-1) ? sym('l', L) : ''}${sides.includes(1) ? sym('r', R) : ''}</defs>`, X, edge, band, line, all: `${lite ? '' : `<defs>${sides.includes(-1) ? sym('l', L) : ''}${sides.includes(1) ? sym('r', R) : ''}</defs>`}${cloth}${teeth}`, y0 };
  };

  // ひきて。(0,0) が つけね
  const pull = (c = ['#c9634e', '#e08a76', '#a04635'], hole = true) => `<path fill-rule="evenodd" d="M-6 -4H6L9 32Q9 40 0 40T-9 32Z${hole ? 'M-4 24V31Q-4 35 0 35T4 31V24Q4 20 0 20T-4 24Z' : ''}" fill="${c[0]}"/><path d="M-6 -4H-3L-5.500 33Q-5 37 -2 39.800Q-9 39 -9 32Z" fill="${c[1]}"/><path d="M6 -4L9 32Q9 38 3 39.700Q6.500 37 6 31L4 -4Z" fill="${c[2]}" opacity=".6"/>`;
  // スライダー。うえに かたぐちが 2つ、したに うしろぐち
  const S = (x, y, k = 1, o = {}) => {
    const { c = ST, p, rot = 0, prot = 0, hole = true, np = false } = o;
    const B = 'M-25 -17Q-24 -21 -19 -20L-6 -16Q0 -7 6 -16L19 -20Q24 -21 25 -17L17 16Q16 20 12 20H-12Q-16 20 -17 16Z';
    return `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''} scale(${k})"><path d="${B}" fill="#2a2924" opacity=".2" transform="translate(2.500 3.500)"/><path d="${B}" fill="${c[0]}"/><path d="M25 -17L17 16Q16 20 12 20H6L11 -17.500L19 -20Q24 -21 25 -17Z" fill="${c[2]}"/><path d="M-20 -15L-13.500 13" stroke="${c[1]}" stroke-width="3.400" stroke-linecap="round"/><rect x="-5" y="-6" width="10" height="13" rx="3.500" fill="${c[2]}"/><path d="M-3 -4H2" stroke="${c[1]}" stroke-width="2" stroke-linecap="round"/>${np ? '' : `<g transform="translate(0 5)${prot ? ` rotate(${prot})` : ''}">${pull(p, hole)}</g>`}</g>`;
  };
  // うえの いたを とった スライダー。はしらは むらさき
  const PU = ['#8f7fc0', '#b8acdc', '#6a5a9c'];
  const tray = (z, cx, up = 92, dn = 50, fl = 15) => {
    const y0 = z.y0, a = y0 - up, b = y0 + dn, out = z.band(-1, 5, 5 + fl, a, b), r = z.band(1, 5, 5 + fl, a, b);
    const inn = `M${z.edge(-1, 6, a, b).join('L')}L${cx} ${a + 16}L${z.edge(1, 6, a, b).reverse().join('L')}Z`;
    return {
      base: `<path d="M${z.edge(-1, 5 + fl, a, b).join('L')}L${cx} ${a + 16}L${z.edge(1, 5 + fl, a, b).reverse().join('L')}Z" fill="#2a2924" opacity=".22" transform="translate(4 6)"/><path d="${inn}" fill="#dfe6e8"/><path d="${z.line(1, 3, a, b)}" stroke="#bfcacf" stroke-width="7" fill="none"/>`,
      rim: `<path d="${out}" fill="#a9b6bc"/><path d="${r}" fill="#84929a"/><path d="${z.line(-1, 2 + fl, a + 3, b - 3)}" stroke="#eef3f5" stroke-width="3" fill="none" stroke-linecap="round"/><path d="${z.line(1, 6.5, a, b)}" stroke="#a9b6bc" stroke-width="3" fill="none"/>`,
      post: `<path d="M${cx} ${y0 - 35}Q${cx - 12} ${y0 - 58} ${cx - 11} ${y0 - 72}Q${cx} ${y0 - 84} ${cx + 11} ${y0 - 72}Q${cx + 12} ${y0 - 58} ${cx} ${y0 - 35}Z" fill="${PU[0]}"/><path d="M${cx} ${y0 - 35}Q${cx + 12} ${y0 - 58} ${cx + 11} ${y0 - 72}L${cx + 2} ${y0 - 70}Z" fill="${PU[2]}"/><path d="M${cx - 11} ${y0 - 72}Q${cx} ${y0 - 84} ${cx + 11} ${y0 - 72}Q${cx} ${y0 - 65} ${cx - 11} ${y0 - 72}Z" fill="${PU[1]}"/>`,
    };
  };
  // うわぎと かばん
  const coat = (x, y, k, c = ['#5f9f7f', '#7bb596', '#46806a']) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-30 6L-52 20L-64 92L-46 96L-38 58Z" fill="${c[1]}"/><path d="M30 6L52 20L64 92L46 96L38 58Z" fill="${c[2]}"/><path d="M-14 0Q0 8 14 0L36 9L44 122Q0 130 -44 122L-36 9Z" fill="${c[0]}"/><path d="M36 9L44 122Q30 126 20 126.500L26 6Z" fill="${c[2]}"/><path d="M-16 -4Q0 6 16 -4L14 10Q0 18 -14 10Z" fill="${c[2]}"/><path d="M-34 84l18 3M34 84l-18 3" stroke="${c[2]}" stroke-width="3" stroke-linecap="round"/></g>`;

  // ---------- かさの ことば ----------
  {
    const sign = (x, a, b, w) => `<path d="M${x} 170V196" stroke="#8a6449" stroke-width="5"/><rect x="${x - 45}" y="112" width="90" height="62" rx="8" fill="#fdf6e6"/><path d="M${x - 45} 166H${x + 45}Q${x + 45} 174 ${x + 37} 174H${x - 37}Q${x - 45} 174 ${x - 45} 166Z" fill="#dcc79c"/><g class="lb"><text class="tx" x="${x}" y="141" text-anchor="middle" style="font-size:22px;letter-spacing:0;font-weight:700">${a}<tspan fill="#b64a36" style="fill:#b64a36">${b}</tspan></text>${T(x, 161, w, 12)}</g>`;
    add('umw-rakkasan', '320 216', 'ちゅうごくごでは パラシュートを「こうらくさん（降落伞）」、にほんごでは「らっかさん（落下傘）」と いう。どちらも「傘」の じを つかう', `
      ${bg(216, '#bcdbe8')}${cloud(46, 40, 1.1)}${cloud(282, 58, 0.9)}<path d="M0 178Q60 152 130 176T320 164V216H0Z" fill="#93bd9d"/><path d="M0 194Q90 178 180 192T320 188V216H0Z" fill="#6fa583"/>${tree(120, 200, 0.7)}${tree(204, 204, 0.8, '#4f8a6c')}
      <path d="M94 74L152 136M127 74L155 134M193 74L165 134M226 74L168 136M160 74V130" stroke="#6d6a62" stroke-width="1.200"/>
      <path d="M94 74Q98 16 160 14Q222 16 226 74Q209 65 193 74Q176 65 160 74Q144 65 127 74Q110 65 94 74Z" fill="#d97560"/><path d="M127 74Q130 30 160 14Q98 16 94 74Q110 65 127 74Z" fill="#eb9c88"/><path d="M193 74Q190 30 160 14Q222 16 226 74Q209 65 193 74Z" fill="#ae4d3b"/><path d="M127 74Q130 30 160 14Q190 30 193 74Q176 65 160 74Q144 65 127 74Z" fill="#fbf0dc"/>
      ${person(160, 180, 1.05, { top: '#4f7fa8', bottom: '#5a5a66', arm: '<path d="M-6 -21.500L-10 -35M6 -21.500L10 -35" stroke="#4f7fa8" stroke-width="3.600" stroke-linecap="round"/><circle cx="-10.400" cy="-36.500" r="1.900" fill="#f3cfae"/><circle cx="10.400" cy="-36.500" r="1.900" fill="#f3cfae"/>' })}
      ${sign(56, '降落', '伞', 'ちゅうごくご')}${sign(264, '落下', '傘', 'にほんご')}`);

    const um = (x, c, d, hook = 1) => `<g transform="translate(${x} 0)"><path d="M0 44V28q0 -8 6 -8t6 7" stroke="${hook ? '#8a6449' : '#c8a45c'}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-3 44H3Q11 60 9 80L2 162H-2L-9 80Q-11 60 -3 44Z" fill="${c}"/><path d="M3 44Q11 60 9 80L2 162H0Q3 90 0 44Z" fill="${d}"/><path d="M0 160V170" stroke="#6d6a62" stroke-width="2.400" stroke-linecap="round"/></g>`;
    const lab = (ux, x, y, s) => { const w = [...s].length * 12 + 12; return `<path d="M${ux} ${y - 22}L${x} ${y - 9}" stroke="#8a6449" stroke-width="1.200"/><rect x="${x - w / 2}" y="${y - 10}" width="${w}" height="20" rx="3" fill="${WHITE}"/><g class="lb">${T(x, y + 4.4, s, 12)}</g>`; };
    let ribs = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; ribs += `M0 0L${f(46 * Math.cos(a))} ${f(46 * Math.sin(a))}`; }
    add('umw-look', '320 224', 'かさの ラベルや せつめいしょで「ようがさ」「せいうけんよう」「パラソル」などの ことばを さがす。わがさを みつけたら じゃのめの もようが あるか みる。うりばの かさは ひらかずに みる', `
      ${room(224, 184, '#ecdcc4', '#b98f64')}<rect x="8" y="14" width="196" height="8" rx="4" fill="#9a7350"/><path d="M8 18H204" stroke="#c59c74" stroke-width="2"/><rect x="12" y="20" width="5" height="166" fill="#9a7350"/><rect x="195" y="20" width="5" height="166" fill="#7d5a3a"/>
      ${um(38, '#4f7fa8', '#385f82')}${um(84, '#cfc7b6', '#aaa08c')}${um(130, '#e3a9a4', '#c4807a')}${um(174, '#c8a45c', '#9a7a3c', 0)}
      ${lab(38, 50, 88, 'ようがさ')}${lab(84, 74, 124, 'せいうけんよう')}${lab(130, 118, 88, 'パラソル')}${lab(174, 162, 124, 'ばんがさ')}
      <path d="M208 0H320V184H208Z" fill="#dfc9a4"/><path d="M208 0V184" stroke="#c9ae83" stroke-width="4"/>${shadow(264, 190, 40)}<path d="M240 186L262 120M288 186L266 120" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(264 84)"><circle r="46" fill="#31485f"/><path d="M0 -46A46 46 0 0 1 0 46A60 60 0 0 0 0 -46Z" fill="#22364a"/><circle r="30" fill="#f8efda"/><circle r="17" fill="#31485f"/><path d="${ribs}" stroke="#c9b58a" stroke-width=".7" opacity=".7"/><circle r="4" fill="#c9634e"/></g>
      ${T(104, 209, 'ことばを さがす', 13, WHITE)}${tag(264, 160, 'わの もよう？')}`);
  }

  // ---------- ファスナーの きほん ----------
  {
    const z = Z('zpb-jis-a', { cx: 0, y0: 34, yT: 4, yB: 126, g: 3.4, P: 5, tw: 5, q: 8, lite: true });
    const h = Z('zpb-jis-b', { cx: 0, yT: -48, yB: 48, g: 3.4, P: 5, tw: 5, lite: true });
    add('zpb-jis', '320 224', 'ファスナーの いちばん おおきな つかいみちは、ふくと かばん。うわぎと かばんの えに ファスナーが ついて いる。にほんの きかくの なまえは スライドファスナ', `
      ${room(224, 170, '#dfe6da', '#cfae84')}<rect x="20" y="16" width="280" height="9" rx="4" fill="#a37b55"/><path d="M22 18H298" stroke="#c9a47c" stroke-width="2"/><path d="M92 24q0 9 -1 12" stroke="#7d8a90" stroke-width="3"/>
      <path d="M52 44L91 34L130 44" stroke="#8a6449" stroke-width="4" fill="none" stroke-linecap="round"/>${coat(91, 40, 1)}<g transform="translate(91 40)">${z.all}${S(0, 36, 0.5)}</g>
      <rect x="164" y="146" width="142" height="10" rx="3" fill="#a37b55"/><path d="M174 156V194M296 156V194" stroke="#7d5a3a" stroke-width="7"/>${shadow(235, 147, 58, 4)}
      <path d="M208 84Q208 56 235 56T262 84" stroke="#7d5237" stroke-width="7" fill="none"/><path d="M190 80H280Q292 80 292 94V138Q292 147 282 147H188Q178 147 178 138V94Q178 80 190 80Z" fill="#b5764f"/><path d="M272 80H280Q292 80 292 94V138Q292 147 282 147H268Z" fill="#8f5838"/><path d="M190 80H272V86H186Q180 88 180 96L178 94Q178 80 190 80Z" fill="#d29a72"/><rect x="196" y="116" width="66" height="24" rx="4" fill="#a3663f"/>
      <g transform="translate(235 102) rotate(90)">${h.all}${S(0, -40, 0.5)}</g>
      ${tag(34, 46, 'ふく', 58, 76)}${tag(286, 50, 'かばん', 272, 90)}${tag(160, 205, 'きかくの なまえ「スライドファスナ」')}`);
  }
  {
    const z = Z('zpb-three', { cx: 159, yT: 48, yB: 158, g: 9, P: 11, L: BR, R: BR });
    const strip = (x, s) => `<path d="M${x} 44H${x + 20}V160H${x}Z" fill="${TP[0]}"/><path d="M${s > 0 ? x + 18 : x + 2} 44V160" stroke="${TP[1]}" stroke-width="4"/><path d="M${x + 10} 44V160" stroke="${TP[1]}" stroke-width="1.200" stroke-dasharray="4 3"/>`;
    const plus = x => `<path d="M${x - 8} 102H${x + 8}M${x} 94V110" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>`;
    add('zpb-three', '320 214', 'ファスナーを 3つに わけた え。ポリエステルの テープ、しんちゅうの は、しんちゅうの スライダー', `
      ${bg(214, '#7fa394')}<path d="M0 30H320M0 66H320M0 102H320M0 138H320M0 174H320M20 0V214M62 0V214M104 0V214M146 0V214M188 0V214M230 0V214M272 0V214M314 0V214" stroke="#93b5a6" stroke-width="1.200"/>
      <g transform="translate(3 5)" fill="#2a2924" opacity=".16"><path d="M28 44H48V160H28ZM60 44H80V160H60Z"/></g>${strip(28, 1)}${strip(60, -1)}
      ${plus(108)}${z.defs}${z.teeth}${plus(208)}${S(262, 84, 1.35, { c: GOLD, p: GOLD })}
      ${tag(54, 24, 'テープ', null, null, 13)}${tag(159, 24, 'は', null, null, 13)}${tag(262, 24, 'スライダー', null, null, 13)}
      <rect y="176" width="320" height="38" fill="#d9bd92"/><rect y="176" width="320" height="4" fill="#ecd5b0"/>${T(54, 200, 'ポリエステル', 13)}${T(159, 200, 'しんちゅう', 13)}${T(262, 200, 'しんちゅう', 13)}`);
  }
  {
    const N = 12, R = 34, gear = (cx, cy, ph, c) => { let d = ''; for (let i = 0; i < N; i++) { const p = [[-0.3, 30], [-0.17, 38], [0.17, 38], [0.3, 30]].map(([u, r]) => { const a = (i + ph + u) * 2 * Math.PI / N; return `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`; }); d += `${i ? 'L' : 'M'}${p.join('L')}`; } return `<path d="${d}Z" fill="#2a2924" opacity=".2" transform="translate(3 4)"/><path d="${d}Z" fill="${c[0]}"/><circle cx="${cx}" cy="${cy}" r="24" fill="${c[2]}" opacity=".55"/><path d="M${cx - 21} ${cy + 3}A21 21 0 0 1 ${cx + 6} ${cy - 20}" stroke="${c[1]}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="8" fill="${ST[1]}"/><circle cx="${cx}" cy="${cy}" r="3.500" fill="${ST[2]}"/>`; };
    const z = Z('zpb-gear', { cx: 238, y0: 122, yT: 0, yB: 182, g: 11, P: 11, m: 0.55, q: 16, tw: 16 }), a = 66, b = 158;
    const body = `M${z.edge(-1, 13, a, b).join('L')}L238 ${a + 12}L${z.edge(1, 13, a, b).reverse().join('L')}Z`;
    add('zpb-gear', '320 214', 'スライダーが はを まげて、はぐるまのように かみあわせる。はぐるまの えと、ファスナーの はの かみあいを ならべた', `
      ${bg(214, '#cdb48c')}<path d="M0 60H154M0 122H154" stroke="#bb9f74" stroke-width="2"/><rect x="6" y="46" width="142" height="94" rx="10" fill="#e8d8b6"/><path d="M6 130H148V130Q148 140 138 140H16Q6 140 6 130Z" fill="#a88a5c"/><g fill="#a88a5c"><circle cx="14" cy="54" r="2.500"/><circle cx="140" cy="54" r="2.500"/></g>
      ${gear(43, 92, 0, BL)}${gear(43 + R * 2, 92, 0.5, OR)}
      <path d="M156 0H320V214H156Z" fill="#6fa287"/><path d="M${z.edge(1, 15).join('L')}H340V182Z" fill="#5f8f78"/><path d="M156 0H160V214H156Z" fill="#487562"/>
      <path d="M${z.edge(-1, 0, 0, 122).join('L')}L${z.edge(1, 0, 0, 122).reverse().join('L')}Z" fill="#39614f"/>
      ${z.defs}${z.cloth}<path d="${body}" fill="#2a2924" opacity=".2" transform="translate(3 5)"/><path d="${body}" fill="#c3cdd2"/>${z.teeth}<path d="${body}" fill="#dfe8ec" opacity=".28"/><path d="${z.line(-1, 11, a + 2, b - 2)}" stroke="#f0f5f6" stroke-width="3" fill="none"/><path d="${z.line(1, 11, a, b)}" stroke="${ST[2]}" stroke-width="4" fill="none"/>
      <rect y="182" width="320" height="32" fill="#ead6b0"/>${T(77, 203, 'はぐるま', 13.5)}${T(238, 203, 'ファスナー', 13.5)}`);
  }

  // コイル：1ぽんの せんが ぐるぐる。(x, y) から したへ n かい
  const coil = (x, y, n, P, w, c = BL, sw = 3) => { let a = '', b = ''; for (let i = 0; i < n; i++) { const t = f(y + i * P); a += `M${x} ${t}h${w - 4}q5 0 5 ${f(P * 0.24)}`; if (i < n) b += `M${x + w + 1} ${f(t + P * 0.24)}q0 ${f(P * 0.24)} -5 ${f(P * 0.24)}L${x} ${f(t + P)}`; } return `<path d="${b}" stroke="${c[2]}" stroke-width="${sw}" fill="none" stroke-linecap="round"/><path d="${a}" stroke="${c[0]}" stroke-width="${sw}" fill="none" stroke-linecap="round"/><path d="${a}" transform="translate(-1 ${f(-sw * 0.22)})" stroke="${c[1]}" stroke-width="${f(sw * 0.3)}" fill="none"/>`; };
  // きんぞくの は、ビスロンの は（ひだりの テープから みぎむき）
  const met = (x, y, w, h, c = BR) => `<path d="M${x - 6} ${y - h / 2}H${x + w - 3}l3 3v${h - 6}l-3 3H${x - 6}Z" fill="${c[0]}"/><path d="M${x - 6} ${y - h / 2}H${x + w - 3}l2 2H${x - 6}Z" fill="${c[1]}"/><path d="M${x - 6} ${y - h / 2}H${x + 2}V${y + h / 2}H${x - 6}Z" fill="${c[2]}" opacity=".6"/>`;
  const vis = (x, y, w, h, c) => `<path d="M${x - 5} ${y - h * 0.3}H${x + w * 0.5}V${y + h * 0.3}H${x - 5}Z" fill="${c[2]}"/><rect x="${f(x + w * 0.35)}" y="${f(y - h / 2)}" width="${f(w * 0.65)}" height="${h}" rx="${f(h * 0.45)}" fill="${c[0]}"/><path d="M${f(x + w * 0.5)} ${f(y - h * 0.24)}h${f(w * 0.28)}" stroke="${c[1]}" stroke-width="2.200" stroke-linecap="round"/>`;
  const RS = ['#f0a35f', '#fbd3a4', '#bf7435'];
  const kinds = (k, len, w = 20) => { // たての テープ はば 20、は みぎむき
    let t = `<path d="M0 0H22V${len}H0Z" fill="${TP[0]}"/><path d="M20 0V${len}" stroke="${TP[1]}" stroke-width="4"/><path d="M8 0V${len}" stroke="${TP[1]}" stroke-width="1.200" stroke-dasharray="4 3"/>`;
    if (k === 1) t += coil(20, 7, Math.floor((len - 8) / 9), 9, w, BL, 3); else for (let y = 9; y < len - 4; y += 14) t += k === 0 ? met(22, y, w, 7) : vis(22, y, w, 9, RS);
    return t;
  };
  {
    const row = (i, c, d, k, a, b) => `<g transform="translate(0 ${i * 72})"><rect width="320" height="72" fill="${c}"/><rect y="66" width="320" height="6" fill="${d}"/><path d="M0 9H128" stroke="${WHITE}" stroke-width="1.600" stroke-dasharray="5 4" opacity=".6"/><g transform="translate(0 56) rotate(-90) scale(1 1)">${kinds(k, 128)}</g><rect x="138" y="10" width="172" height="48" rx="10" fill="${WHITE}"/><g class="lb">${T(152, 30, a, 14, '', 'start', 700)}${T(152, 49, b, 12.5, '', 'start')}</g></g>`;
    add('zpb-types-table', '320 216', 'はの 3つの しゅるいの ひょう。きんぞくの はは 1つずつ、コイルは せんを まく、じゅしの はは とかして かたで つくる', `${row(0, '#5d86ab', '#45698a', 0, 'きんぞく', '1つずつ つける')}${row(1, '#dba4a0', '#bd7f7b', 1, 'コイル', 'せんを まく')}${row(2, '#6fa287', '#527f69', 2, 'ビスロン', 'とかして かたで')}`);
  }
  {
    const card = (x, y, k, c, s, h) => `<rect x="${x - 37}" y="${y + 4}" width="78" height="${h}" rx="6" fill="#2a2924" opacity=".16"/><rect x="${x - 39}" y="${y}" width="78" height="${h}" rx="6" fill="${c}"/><g transform="translate(${x - 21} ${y + 28})">${kinds(k, h - 34)}</g>${tag(x, y + 14, s)}`;
    let dots = ''; for (let y = 14; y < 220; y += 22) dots += `M8 ${y}H316`;
    add('zpb-three-kinds', '320 222', 'きんぞくと じゅし。じゅしは さらに、コイルと ビスロンに わかれる', `
      ${bg(222, '#d8bd95')}<path d="${dots}" stroke="#bfa178" stroke-width="3" stroke-dasharray="0 22" stroke-linecap="round"/>
      <path d="M160 24V46M62 74V46H222V74M222 74V100M174 124V100H270V124" stroke="#8a6449" stroke-width="4" fill="none" stroke-linejoin="round"/>
      <rect x="104" y="8" width="112" height="28" rx="6" fill="#4f7fa8"/><path d="M104 30H216Q216 36 210 36H110Q104 36 104 30Z" fill="#385f82"/>${T(160, 27, 'ファスナー', 14, WHITE)}
      ${card(62, 66, 0, '#5d86ab', 'きんぞく', 144)}<rect x="184" y="64" width="76" height="26" rx="6" fill="#4f8a6c"/>${T(222, 82, 'じゅし', 13.5, WHITE)}${card(174, 114, 1, '#dba4a0', 'コイル', 96)}${card(270, 114, 2, '#6fa287', 'ビスロン', 96)}`);
  }
  {
    let m = ''; for (let y = 48; y < 172; y += 21) m += met(56, y, 52, 11);
    add('zpb-single-cont', '320 214', 'たんどく エレメントと れんぞく エレメント。きんぞくの はは 1つずつ はなれて いる。コイルの はは 1ぽんの せんが つながって いる', `
      ${bg(214, '#7d8fa6')}<path d="M0 0H30V214H0Z" fill="#5d6f88"/><path d="M160 0H320V214H160Z" fill="#e2b3a8"/><path d="M160 0H190V214H160Z" fill="#c98f84"/>
      <path d="M24 0H54V214H24ZM184 0H214V214H184Z" fill="${TP[0]}"/><path d="M53 0V214M213 0V214" stroke="${TP[1]}" stroke-width="7"/><path d="M34 0V214M194 0V214" stroke="${TP[1]}" stroke-width="1.600" stroke-dasharray="6 4"/>
      ${m}${coil(212, 46, 9, 14, 56, BL, 5)}
      <rect y="182" width="160" height="32" fill="#c5cfdb"/><rect x="160" y="182" width="160" height="32" fill="#f1d3ca"/>${tag(80, 20, 'たんどく', null, null, 13)}${tag(240, 20, 'れんぞく', null, null, 13)}${T(80, 203, '1つずつ はなれて いる', 12.5)}${T(240, 203, '1ぽんの せんで つながる', 12)}`);
  }
  // ひだりの ちょうぼう、みぎの はこ
  const pin = (x, y, l, w = 5) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${l}" rx="${w / 2}" fill="#8b8474"/><path d="M${x - w / 4} ${y + 2}V${y + l - 3}" stroke="#c9c2b0" stroke-width="${w * 0.25}" stroke-linecap="round"/>`;
  {
    const a = Z('zpb-ends-a', { cx: 54, y0: 176, yT: 40, yB: 180, g: 5, P: 7, m: 0.2, q: 12, tw: 11, lite: true });
    const half = (id, cx, s, b) => Z(id, { cx, yT: 40, yB: b, tB: 184, g: 5, P: 7, tw: 11, sides: [s], lite: true }).all;
    const cl = (x, c, d) => `<rect x="${x}" y="34" width="106" height="162" fill="${c}"/><rect x="${x}" y="190" width="106" height="6" fill="${d}"/>`;
    add('zpb-ends', '320 230', 'ファスナーの したの はしの 3つの くぶん。とめは したどめで つながったまま、ひらきは みぎと ひだりに わかれて かたほうに はこが ある、ぎゃくびらきは わかれて、スライダーが 2つ ある', `
      ${bg(230, '#efdcbc')}${cl(0, '#b5764f', '#8f5838')}<path d="M${a.edge(-1, 0).join('L')}L${a.edge(1, 0).reverse().join('L')}Z" fill="#6e452d"/>${a.all}${S(54, 160, 0.62)}<rect x="44" y="180" width="20" height="7" rx="2" fill="#6d6a62"/><path d="M46 182H60" stroke="#b7b2a4" stroke-width="1.600"/>
      ${cl(107, '#5f9f7f', '#46806a')}<path d="M139 34H176V196H139Z" fill="#efe3cd"/>${half('zpb-ends-b', 144, -1, 158)}${pin(141, 156, 34)}${half('zpb-ends-c', 172, 1, 158)}${pin(175, 154, 26)}<rect x="163" y="174" width="18" height="15" rx="3" fill="#6f7f88"/><rect x="165" y="175.500" width="13" height="3" rx="1.500" fill="#aebbc1"/>${S(172, 156, 0.6, { prot: 62 })}
      ${cl(214, '#54708f', '#3d566f')}<path d="M247 34H284V196H247Z" fill="#efe3cd"/>${half('zpb-ends-d', 252, -1, 158)}${pin(249, 160, 30)}${half('zpb-ends-e', 280, 1, 172)}${S(280, 126, 0.6)}${S(280, 170, 0.6, { rot: 180, prot: 180 })}
      <path d="M106.500 34V196M213.500 34V196" stroke="#efdcbc" stroke-width="3"/>${T(54, 23, 'とめ', 14)}${T(160, 23, 'ひらき', 14)}${T(267, 23, 'ぎゃくびらき', 14)}${T(54, 217, 'つながる', 13)}${T(160, 217, 'わかれる', 13)}${T(267, 217, 'したからも', 13)}`);
  }
  {
    // よこむきの かばん：あたま（かたぐち）どうしが むきあい、あいだが ひらく
    const y = 104, tp = (s, w, c, da) => `<path d="M18 ${y + s * 4}H56Q81 ${y + s * 15} 106 ${y + s * 4}H144" stroke="${c}" stroke-width="${w}" fill="none"${da ? ` stroke-dasharray="3 3" stroke-dashoffset="${da}"` : ''}/>`;
    const j = Z('zpb-two-j', { cx: 240, y0: 70, yT: 44, yB: 158, g: 3, P: 5, tw: 4, q: 8, lite: true });
    add('zpb-two-sliders', '320 220', 'スライダーが 2つ ついた とめの ファスナー。あたまどうしを むかいあわせた あたまあわせは おもに かばんに、おしりどうしの しりあわせは おもに ジャンプスーツに', `
      ${bg(220, '#e9dcc4')}<path d="M0 160H162V220H0Z" fill="#b98f64"/><path d="M162 0H320V220H162Z" fill="#c3d6d3"/><path d="M162 172H320V220H162Z" fill="#96aaa6"/>
      ${shadow(81, 166, 72, 6)}<path d="M52 70Q52 38 81 38T110 70" stroke="#7d5237" stroke-width="8" fill="none"/><rect x="10" y="66" width="142" height="100" rx="14" fill="#b5764f"/><path d="M136 66H138Q152 66 152 80V152Q152 166 138 166H126Q138 160 138 140Z" fill="#8f5838"/><path d="M14 78Q16 70 26 70H130" stroke="#d29a72" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="34" y="126" width="92" height="32" rx="6" fill="#a3663f"/><path d="M38 132H122" stroke="#d29a72" stroke-width="1.600" stroke-dasharray="4 3"/>
      <path d="M56 ${y}Q81 ${y - 13} 106 ${y}Q81 ${y + 13} 56 ${y}Z" fill="#4c2f1f"/>${tp(-1, 8, TP[0])}${tp(1, 8, TP[0])}<path d="M18 ${y}H56M106 ${y}H144" stroke="#8f6f3c" stroke-width="7"/><path d="M18 ${y}H56M106 ${y}H144" stroke="${BR[1]}" stroke-width="7" stroke-dasharray="2 2.200"/><path d="M58 ${y - 2.500}Q81 ${y - 13} 104 ${y - 2.500}M58 ${y + 2.500}Q81 ${y + 13} 104 ${y + 2.500}" stroke="${BR[0]}" stroke-width="4" stroke-dasharray="2 2.200" fill="none"/>
      ${S(52, y, 0.55, { rot: 90, prot: 0 })}${S(110, y, 0.55, { rot: -90, prot: 0 })}
      <path d="M213 42L190 56L178 112L194 116L208 82Z" fill="#7f9fc0"/><path d="M267 42L290 56L302 112L286 116L272 82Z" fill="#41607f"/><path d="M212 40Q240 50 268 40L276 108L280 184H246L240 136L234 184H200L204 108Z" fill="#5b7fa4"/><path d="M268 40L276 108L280 184H264L262 44Z" fill="#41607f"/><path d="M204 106H276" stroke="#41607f" stroke-width="6"/><path d="M200 184h34v8h-34zM246 184h34v8h-34z" fill="#41607f"/><path d="M212 64H226M254 64H266" stroke="#41607f" stroke-width="3"/>
      <path d="M228 44L240 70L252 44Z" fill="#33495f"/>${j.all}${S(240, 72, 0.5)}<path d="M236.500 152L234 168M243.500 152L246 168" stroke="${TP[0]}" stroke-width="4"/>${S(240, 146, 0.5, { rot: 180, prot: 180 })}
      ${tag(81, 18, 'あたまあわせ', null, null, 13)}${tag(240, 18, 'しりあわせ', null, null, 13)}${T(81, 206, 'かばん', 13.5, WHITE)}${tag(240, 207, 'ジャンプスーツ')}`);
  }
  {
    const r = Z('zpb-box-r', { cx: 176, yT: 0, yB: 116, tB: 186, g: 11, P: 13, tw: 22, sides: [1] });
    const l = Z('zpb-box-l', { cx: 0, yT: -30, yB: 116, tB: 162, g: 11, P: 13, tw: 22, sides: [-1] });
    add('zpb-box', '320 244', 'うわぎの ファスナーの したの はし。ほそい ちょうぼうを スライダーに とおして、はこぼうの はこの あなに さしこむと、みぎと ひだりが つながる', `
      ${bg(244, '#e8d3b6')}<path d="M202 0H320V196H206Z" fill="#5f9f7f"/><path d="M206 184H320V198H206Z" fill="#46806a"/><path d="M216 0V184" stroke="#8cc4a6" stroke-width="1.800" stroke-dasharray="6 4"/>
      <g transform="translate(92 -4) rotate(9)"><path d="M-150 -30H-27V172H-150Z" fill="#6fae8d"/><path d="M-150 160H-27V174H-150Z" fill="#4f8a6c"/><path d="M-41 -30V160" stroke="#9fd0b6" stroke-width="1.800" stroke-dasharray="6 4"/>${l.all}${pin(-8, 112, 64, 8)}</g>
      ${r.all}${pin(184, 112, 66, 8)}
      <path d="M152 160H200Q204 160 204 164V190Q204 195 199 195H153Q148 195 148 190V164Q148 160 152 160Z" fill="#2a2924" opacity=".2" transform="translate(3 4)"/><rect x="148" y="158" width="56" height="36" rx="5" fill="#7f8f97"/><path d="M190 158H199Q204 158 204 163V189Q204 194 199 194H186Z" fill="#5f6d75"/><path d="M152 158H200L196 165H156Z" fill="#b9c6cc"/><ellipse cx="167" cy="161.500" rx="7" ry="2.800" fill="#2f373b"/>
      ${S(176, 124, 1.15, { prot: -148 })}
      <path d="M66 172Q98 206 114 150Q126 88 154 92" stroke="#c9634e" stroke-width="3.400" stroke-dasharray="7 5" fill="none"/><path d="M165 97L150 99L154 85Z" fill="#c9634e"/>${arrow(167, 160, 180, 9, '#c9634e', 6)}
      ${tag(44, 196, 'ちょうぼう', 59, 150)}${tag(268, 98, 'スライダー', 199, 118)}${tag(268, 134, 'はこぼう', 184, 152)}${tag(266, 176, 'はこ', 194, 180)}<rect y="212" width="320" height="32" fill="#c9a97c"/>${T(160, 233, 'さしこむと つながる', 13.5)}`);
  }
  {
    const u = 6, one = (id, cx, n) => { const g = n * u / 2 / 1.35, z = Z(id, { cx, yT: 50, yB: 176, g, P: 5 + n * 1.35, tw: 6 + n * 1.6 }), w = n * u / 2; return `<path d="M${f(cx - g - 6 - n * 1.6 + 3)} 55H${f(cx + g + 9 + n * 1.6)}V181H${f(cx - g - 3 - n * 1.6)}Z" fill="#2a2924" opacity=".18"/>${z.all}<path d="M${cx - w} 34V46M${cx + w} 34V46M${cx - w} 40H${cx + w}" stroke="#c9634e" stroke-width="2.600" stroke-linecap="round"/>${tag(cx, 20, String(n), null, null, 16)}`; };
    add('zpb-size', '320 220', 'ファスナーの サイズの すうじは、かみあった はの おびの はば（チェーンはば）。3より 5、5より 8の ほうが はばが ひろい', `
      ${bg(220, '#c69c70')}<path d="M0 48H320M0 98H320M0 148H320" stroke="#b1875b" stroke-width="2"/><path d="M40 72h50M200 122h46M20 166h60M250 74h50" stroke="#b1875b" stroke-width="1.200"/>
      ${one('zpb-size-a', 54, 3)}${one('zpb-size-b', 146, 5)}${one('zpb-size-c', 252, 8)}<rect y="188" width="320" height="32" fill="#ead2aa"/>${T(160, 209, 'すうじ ＝ チェーンの はば', 13.5)}`);
  }
  {
    const z = Z('zpb-length', { cx: 150, y0: 20, yT: 42, yB: 204, tT: 22, tB: 226, g: 11, P: 12, tw: 20 });
    let tk = ''; for (let y = 38; y <= 214; y += 8) tk += `M206 ${y}h${(y - 38) % 40 ? 7 : 13}`;
    add('zpb-length', '320 240', 'ファスナーの ながさの はかりかた。とじた まま、スライダーの あたまの はしから、したどめの さきまでを はかる', `
      ${bg(240, '#8fb0a2')}<path d="M0 40H320M0 90H320M0 140H320M0 190H320M40 0V240M90 0V240M140 0V240M190 0V240M240 0V240M290 0V240" stroke="#a2c0b3" stroke-width="1.200"/>
      <path d="M123 27H185V231H123Z" fill="#2a2924" opacity=".16"/>${z.all}<rect x="135" y="204" width="30" height="10" rx="3" fill="#8b8474"/><path d="M138 207H161" stroke="#cfc8b6" stroke-width="2" stroke-linecap="round"/>${S(150, 58, 1)}
      <path d="M206 0H232V240H206Z" fill="#f0cf6e"/><path d="M226 0H232V240H226Z" fill="#d3ab43"/><path d="${tk}" stroke="#6b5420" stroke-width="1.400"/>
      <path d="M172 38H246M168 214H246" stroke="#c9634e" stroke-width="2.200" stroke-dasharray="5 3"/><path d="M242 44V208" stroke="#c9634e" stroke-width="4"/><path d="M242 38l-6 11h12zM242 214l-6 -11h12z" fill="#c9634e"/>
      <g class="lb"><path d="M60 50L129 42" stroke="${INK}" stroke-width="1.300"/><circle cx="129" cy="42" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="12" y="30" width="92" height="40" rx="10" fill="${WHITE}"/>${T(58, 47, 'スライダーの', 12.5)}${T(58, 63, 'あたま', 12.5)}</g>${tag(60, 209, 'したどめ', 137, 209)}<g class="lb"><rect x="254" y="104" width="60" height="44" rx="10" fill="${WHITE}"/>${T(284, 122, 'ここを', 13)}${T(284, 140, 'はかる', 13)}</g>`);
  }
  {
    const P = (x, y, k, r = 0, hole = true) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><g transform="translate(2 3)" opacity=".16"><path d="M-6 -4H6L9 32Q9 40 0 40T-9 32Z" fill="#2a2924"/></g>${pull(undefined, hole)}</g>`;
    const base = x => `<path d="M${x - 24} 0H${x + 24}V44H${x - 24}Z" fill="${TP[0]}"/><path d="M${x} 0V44" stroke="${TP[1]}" stroke-width="16" stroke-dasharray="4 3"/>${S(x, 40, 1.2, { np: true })}`;
    add('zpb-pullhole', '320 204', 'ひきての あなの 3つの わけ。ゆびで つかみやすい、ひきてが かるく なる、テープなどを とおして かざれる', `
      ${bg(204, '#7fa9a0')}<rect x="107" width="106" height="204" fill="#e6cfa3"/><rect x="213" width="107" height="204" fill="#8a9fc0"/>
      ${base(53)}${P(53, 48, 1.9)}<path d="M0 122Q22 104 42 100Q58 98 60 106T48 116L34 128Q22 146 0 158Z" fill="#f3cfae"/><path d="M0 158Q22 146 34 128L48 116Q40 134 28 146Q16 156 0 166Z" fill="#dba985"/><path d="M47 101Q57 99 59 105Q56 110 48 110Q44 106 47 101Z" fill="#fbe6d6"/>
      <rect x="107" y="150" width="106" height="54" fill="#b98f64"/>${shadow(160, 154, 30, 4)}<path d="M156 60H164V146H156Z" fill="#7d8a90"/><path d="M142 154Q144 144 160 144T178 154Z" fill="#5f6d75"/><path d="M126 50L194 74" stroke="#5f6d75" stroke-width="5" stroke-linecap="round"/><circle cx="160" cy="62" r="5" fill="#d9b04c"/><path d="M130 52L118 88H142ZM190 73L178 110H202Z" stroke="#7d8a90" stroke-width="1.400" fill="none"/><path d="M114 88H146Q142 98 130 98T114 88ZM174 110H206Q202 120 190 120T174 110Z" fill="#d9b04c"/>${P(130, 54, 0.85)}${P(190, 76, 0.85, 0, false)}
      ${base(267)}<path d="M262 116Q246 140 252 164L260 158L264 168Q262 142 272 118Z" fill="#e5b844"/>${P(267, 48, 1.9)}<path d="M267 110Q290 128 282 166L275 158L267 166Q276 136 262 120Z" fill="#f4d880"/><path d="M262 120Q262 110 267 110L272 128Q268 122 262 120Z" fill="#c99a2f"/>
      ${tag(53, 184, 'つかみやすい')}${tag(160, 184, 'かるく なる')}${tag(267, 184, 'かざれる')}`);
  }
  {
    let st = ''; [[20, 30], [60, 14], [150, 20], [196, 34], [300, 20], [280, 188], [200, 196], [24, 180], [168, 60], [310, 110], [250, 14]].forEach(([x, y]) => { st += `M${x} ${y}h.1`; });
    const belt = (r, ry, dy) => { const d = `M${98 - r} ${dy}A${r} ${ry} 0 0 0 ${98 + r} ${dy}`; return `<path d="${d}" stroke="#2c4a63" stroke-width="15" fill="none" opacity=".35" transform="translate(0 3)"/><path d="${d}" stroke="${TP[0]}" stroke-width="14" fill="none"/><path d="${d}" stroke="${BR[2]}" stroke-width="6" fill="none"/><path d="${d}" stroke="${BR[1]}" stroke-width="6" stroke-dasharray="2.200 2.200" fill="none"/>`; };
    const back = (r, ry, dy) => `<path d="M${98 - r} ${dy}A${r} ${ry} 0 0 1 ${98 + r} ${dy}" stroke="#a8925a" stroke-width="13" fill="none"/>`;
    add('zpb-earth', '320 210', 'ワイケイケイの ファスナーは、1ねんに 300まんキロ いじょう。ちきゅう 1しゅうは やく 4まんキロなので、ちきゅう やく 75しゅうぶん', `
      ${bg(210, '#33475f')}<path d="M0 150Q160 90 320 160V210H0Z" fill="#2a3b51"/><path d="${st}" stroke="#f3e6c4" stroke-width="3" stroke-linecap="round"/>
      <g transform="rotate(-14 98 105)">${back(82, 20, 82)}${back(84, 21, 106)}${back(82, 20, 130)}<circle cx="98" cy="105" r="66" fill="#6aa6c9"/><path d="M60 62Q78 46 100 52Q104 66 88 72Q86 92 70 90Q54 82 60 62ZM112 70Q136 62 150 82Q152 104 134 112Q126 128 114 118Q104 100 112 70ZM62 122Q82 116 90 134Q86 154 76 156Q56 146 62 122Z" fill="#74ad84"/><path d="M118 42A66 66 0 0 1 72 165.500A72 72 0 0 0 118 42Z" fill="#27465f" opacity=".3"/><path d="M42 84A60 60 0 0 1 70 52" stroke="#d6ecf4" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
      ${belt(82, 20, 82)}${belt(84, 21, 106)}${belt(82, 20, 130)}</g>
      ${T(252, 58, '1ねんに', 14, WHITE)}${T(252, 82, '300まんキロ', 18, '#f4d880', 'middle', 700)}${T(252, 126, 'ちきゅう', 14, WHITE)}${T(252, 150, 'やく 75しゅう', 17, '#f4d880', 'middle', 700)}`);
  }
  {
    const a = Z('zpb-look-a', { cx: 0, yT: 8, yB: 124, g: 3, P: 5, tw: 4, lite: true }), h = Z('zpb-look-b', { cx: 0, yT: -44, yB: 44, g: 3, P: 5, tw: 4, lite: true });
    const la = Z('zpb-look-c', { cx: 84, yT: 126, yB: 164, tT: 118, tB: 186, g: 7, P: 9, tw: 13 }), lb = Z('zpb-look-d', { cx: 238, yT: 126, yB: 170, tT: 118, tB: 192, g: 7, P: 9, tw: 13 });
    const lens = (id, x, c, inn) => `<path d="M${x + 32} 184l20 18" stroke="#8a6449" stroke-width="9" stroke-linecap="round"/><clipPath id="zpb-look-${id}"><circle cx="${x}" cy="158" r="40"/></clipPath><g clip-path="url(#zpb-look-${id})">${inn}</g><circle cx="${x}" cy="158" r="40" fill="none" stroke="#d9b04c" stroke-width="5"/>`;
    add('zpb-look', '320 236', 'うわぎと かばんの ファスナーを、したの はしで くらべる。うわぎには しかくい はこが ある。かばんは したどめで つながって いる。ひきてに あなが あるかも みる', `
      ${room(236, 150, '#e6d8e0', '#cda87c')}<rect x="12" y="8" width="140" height="7" rx="3" fill="#a37b55"/><path d="M46 28L84 16L122 28" stroke="#8a6449" stroke-width="3.500" fill="none"/>${coat(84, 24, 0.82)}<g transform="translate(84 24) scale(.82)">${a.all}<rect x="-6" y="119" width="12" height="9" rx="2" fill="#5f6d75"/>${S(0, 18, 0.58)}</g>
      ${shadow(238, 150, 62, 5)}<path d="M212 52Q212 24 238 24T264 52" stroke="#7d5237" stroke-width="7" fill="none"/><rect x="178" y="48" width="120" height="102" rx="12" fill="#b5764f"/><path d="M280 48H286Q298 48 298 60V138Q298 150 286 150H270Q284 142 284 126Z" fill="#8f5838"/><path d="M184 58Q186 52 194 52H276" stroke="#d29a72" stroke-width="3" fill="none"/><g transform="translate(236 74) rotate(90)">${h.all}<rect x="-6" y="43" width="12" height="6" rx="2" fill="#5f6d75"/>${S(0, -34, 0.58)}</g>
      <path d="M84 126V116M196 74Q206 96 214 122" stroke="#d9b04c" stroke-width="2.500" stroke-dasharray="4 3" fill="none"/>
      ${lens('l', 84, 0, `<rect x="40" y="114" width="88" height="76" fill="#5f9f7f"/><path d="M106 114H128V190H106Z" fill="#46806a"/><rect x="40" y="188" width="88" height="14" fill="#e6d8e0"/>${la.all}${pin(78, 160, 20, 5)}${pin(90, 160, 20, 5)}<rect x="71" y="173" width="26" height="17" rx="3" fill="#6f7f88"/><path d="M73 174H95L93 178H75Z" fill="#b9c6cc"/>`)}
      ${lens('r', 238, 0, `<rect x="194" y="114" width="88" height="90" fill="#b5764f"/><path d="M264 114H282V204H264Z" fill="#8f5838"/>${lb.all}<rect x="228" y="169" width="20" height="9" rx="2.500" fill="#6f7f88"/><path d="M231 171.500H244" stroke="#c6d1d6" stroke-width="2" stroke-linecap="round"/>`)}
      ${tag(30, 34, 'うわぎ')}${tag(292, 32, 'かばん')}${tag(78, 220, 'はこが ある？')}${tag(238, 220, 'つながって いる？')}`);
  }

  // ---------- ファスナーの しくみ ----------
  {
    const z = Z('zp-parts', { cx: 106, y0: 134, yT: 28, yB: 226, tT: -4, tB: 262, g: 9, P: 11, m: 0.5, q: 14, tw: 20 });
    const st = s => `<rect x="-5" y="-6" width="15" height="11" rx="3" fill="#8b8474" transform="translate(${z.X(s, 0, 24)} 24) rotate(${s * 26})${s > 0 ? ' scale(-1 1)' : ''}"/>`;
    add('zp-parts', '320 260', 'ファスナーの ぶひんの なまえ。テープ、テープの ふちに ならぶ は（エレメント）、スライダー、ひきて、うえの はしの うえどめ、したの はしの したどめ', `
      ${bg(260, '#c98d86')}<path d="M${z.edge(1, 18, -4, 262).join('L')}L320 -4V262Z" fill="#b9766f"/><path d="${z.line(-1, 26, -4, 262)}${z.line(1, 26, -4, 262)}" stroke="#efc7c0" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
      <path d="M${z.edge(-1, 0, -4, 134).join('L')}L${z.edge(1, 0, -4, 134).reverse().join('L')}Z" fill="#f6e6cc"/><path d="M60 -4H152L146 26H66Z" fill="#e6cda4" opacity=".6"/>
      ${z.all}${st(-1)}${st(1)}<rect x="94" y="225" width="24" height="10" rx="3" fill="#8b8474"/><path d="M97 228H113" stroke="#cfc8b6" stroke-width="2" stroke-linecap="round"/>${S(106, 128, 1.1)}
      ${tag(250, 22, 'うえどめ', 162, 24)}${tag(262, 56, 'テープ', 161, 58)}${tag(250, 90, 'は（エレメント）', 127, 88)}${tag(258, 126, 'スライダー', 124, 124)}${tag(250, 166, 'ひきて', 113, 162)}${tag(250, 230, 'したどめ', 114, 230)}`);
  }
  // よこから きった は。へこみは うえ、でっぱりは した。l=ひだりから のびる
  const cut = (x, y, k, c, flip = 1, r = 0, len = 82) => { const d = `M${-len} -5H-15Q0 9 15 -5H22L25 0L22 5H15Q0 19 -15 5H${-len}Z`; return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip * k} ${k})"><path d="${d}" fill="${c[0]}"/><path d="M${-len} -5H-15Q0 9 15 -5H22L23 -3H16Q0 12 -16 -2.500H${-len}Z" fill="${c[1]}"/><path d="M${-len} 5H-15Q0 19 15 5H22L23 3H14Q0 16 -14 2.500H${-len}Z" fill="${c[2]}"/></g>`; };
  {
    add('zp-element', '320 220', 'ひとつの はを おおきく した え。ひだりは まえから みた かたちで、ねもとが テープの ふちを はさんで いる。みぎは よこから きった かたちで、かためんが ぽこっと でっぱり、はんたいの めんが おなじ かたちに へこんで いる', `
      ${bg(220, '#a9c0b8')}<path d="M160 0H320V188H160Z" fill="#d9c8a6"/><path d="M160 150H320V188H160Z" fill="#b99c70"/>
      <path d="M0 0H44V188H0Z" fill="${TP[0]}"/><path d="M8 0V188M18 0V188M28 0V188" stroke="${TP[1]}" stroke-width="1.400" stroke-dasharray="5 4"/><path d="M36 0H50V188H36Z" fill="#dcc88e"/><path d="M38 0H42V188H38Z" fill="#f6ecc8"/>
      <path d="M30 78H124Q146 78 146 98T124 118H30Q24 118 24 112V84Q24 78 30 78Z" fill="#2a2924" opacity=".18" transform="translate(4 6)"/><path d="M30 76H124Q146 76 146 96T124 116H30Q24 116 24 110V82Q24 76 30 76Z" fill="${BL[0]}"/><path d="M30 76H124Q138 76 143 85Q130 82 120 82H24Q24 76 30 76Z" fill="${BL[1]}"/><path d="M24 82Q24 76 30 76H56Q62 96 56 116H30Q24 116 24 110Z" fill="${BL[2]}"/><path d="M28 82Q28 80 31 80H53" stroke="${BL[0]}" stroke-width="3" fill="none"/><ellipse cx="118" cy="96" rx="15" ry="10" fill="${BL[2]}" opacity=".7"/><path d="M106 101Q118 109 130 101" stroke="${BL[1]}" stroke-width="2" fill="none"/>
      ${shadow(238, 157, 58, 6)}${cut(262, 96, 1.6, BL, 1, 0, 58)}<path d="M168 76H190V116H168Z" fill="${BL[2]}"/>
      <rect y="188" width="320" height="32" fill="#8ba79d"/>${tag(80, 20, 'まえから', null, null, 13)}${tag(240, 20, 'よこから きると', null, null, 13)}${tag(66, 152, 'テープを はさむ', 42, 108)}${tag(126, 52, 'あたま', 138, 90)}${tag(262, 58, 'へこみ', 262, 98)}${tag(262, 146, 'でっぱり', 262, 113)}${T(160, 209, 'どの はも おなじ かたち', 13.5, WHITE)}`);

    const z = Z('zp-stagger', { cx: 118, yT: -10, yB: 222, g: 24, P: 26, tw: 34, r: 0.5 });
    add('zp-stagger', '320 212', 'かみあった ファスナーを ちかくで みた え。ひだりの あおい はと みぎの だいだいの はが、ひとつずつ たがいちがいに ならんで、あたまが まんなかで まざりあって いる', `
      ${bg(212, '#55799c')}<path d="M174 0H320V212H174Z" fill="#48698a"/><path d="M0 0H20V212H0Z" fill="#6b90b3"/><path d="M52 0V212M184 0V212" stroke="#e8c37a" stroke-width="2.400" stroke-dasharray="9 6"/>${z.defs}<path d="M94 0H142V212H94Z" fill="#6e6a55"/>${z.all.replace(z.defs, '')}
      ${tag(34, 26, 'ひだり', 97, 34)}${tag(238, 26, 'みぎ', 139, 23)}<g class="lb"><rect x="198" y="84" width="112" height="52" rx="12" fill="${WHITE}"/>${T(254, 106, 'ひとつずつ', 14)}${T(254, 126, 'たがいちがい', 14)}</g>`);

    const cup = (x, y, c) => `<path d="M${x - 20} ${y}H${x + 20}L${x + 14} ${y + 34}H${x - 14}Z" fill="${c[0]}"/><path d="M${x + 20} ${y}L${x + 14} ${y + 34}H${x + 4}L${x + 8} ${y}Z" fill="${c[2]}"/><path d="M${x - 22} ${y - 2}H${x + 22}V${y + 3}H${x - 22}Z" fill="${c[1]}"/>`;
    let n = ''; for (let i = 6; i >= 0; i--) n += cut(122, 54 + i * 13.5, 1.25, i % 2 ? OR : BL, i % 2 ? -1 : 1);
    add('zp-nest', '320 220', 'よこから みた はの ならび。あおと だいだいの はが かわりばんこに かさなり、うえの はの したの でっぱりが、すぐ したの はの へこみに すっぽり はいって いる', `
      ${room(220, 176, '#e3ebe2', '#c79d72')}<rect y="184" width="320" height="36" fill="#a97f56"/>
      <path d="M12 38H32V152H12Z" fill="${TP[0]}"/><path d="M212 38H232V152H212Z" fill="${TP[1]}"/>${n}
      ${shadow(276, 178, 28, 4)}${[5, 4, 3, 2, 1, 0].map(i => cup(276, 142 - i * 11, i % 2 ? OR : BL)).join('')}
      ${tag(62, 20, 'ひだりの は', 62, 53)}${tag(178, 20, 'みぎの は', 178, 67)}${T(160, 207, 'カップを かさねたみたいに いれこ', 13.5, WHITE)}
      <g class="lb"><path d="M262 50L122 96" stroke="${INK}" stroke-width="1.300"/><circle cx="122" cy="96" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="236" y="8" width="78" height="60" rx="10" fill="${WHITE}"/>${T(275, 25, 'でっぱりが', 12)}${T(275, 42, 'となりの', 12)}${T(275, 59, 'へこみに', 12)}</g>`);
  }

  // なかみの え。ふくの いろ c
  const inside = (id, o) => {
    const z = Z(id, { cx: o.cx, y0: o.y0, yT: -14, yB: o.h + 14, tT: -14, tB: o.h + 10, g: 17, P: 17, m: 0.55, q: 22, tw: 24, L: BL, R: OR }), t = tray(z, o.cx);
    const c = o.c, gap = `M${z.edge(-1, 0, -14, o.y0).join('L')}L${z.edge(1, 0, -14, o.y0).reverse().join('L')}Z`;
    return { z, svg: `${bg(o.h, c[0])}<path d="M${z.edge(1, 20, -14, o.h + 10).join('L')}L340 -14V${o.h + 10}Z" fill="${c[1]}"/><path d="${z.line(-1, 31)}${z.line(1, 31)}" stroke="${c[2]}" stroke-width="2" stroke-dasharray="7 5" fill="none"/><path d="${gap}" fill="${c[3]}"/>${z.defs}${z.cloth}${t.base}${o.under || ''}${z.teeth}${t.rim}${t.post}` };
  };
  const G = ['#6fa287', '#5b8c73', '#a9d0ba', '#395f4d'], N = ['#6f86a8', '#5a7092', '#b3c4dc', '#36465e'], RD = ['#c9857a', '#b46f65', '#f0c4bb', '#6d3a33'], Y = ['#d9b566', '#c49e4d', '#f6e2ae', '#7a5f28'];
  {
    const z = Z('zp-slider-inside', { cx: 236, y0: 156, yT: 44, yB: 214, tT: 40, tB: 214, g: 13, P: 15, m: 0.5, q: 20, tw: 14 });
    const t = tray(z, 236, 90, 46, 12);
    add('zp-slider-inside', '320 246', 'スライダーの なかみ。うえの いたを とると、うえと したの いたを まんなかの むらさきの はしら（あんないちゅう）が つないで いて、はしらの みぎと ひだりに はの とおる みちが ある。ひきては うえの いたに ついて いる', `
      ${bg(246, '#c9a57a')}<path d="M0 62H320M0 128H320M0 194H320" stroke="#b58f63" stroke-width="2"/><rect x="152" y="36" width="162" height="178" rx="8" fill="#7f9f93"/><path d="M152 206H314Q314 214 306 214H160Q152 214 152 206Z" fill="#5f7f73"/>
      ${S(76, 92, 2.3)}
      ${z.defs}${z.cloth}${t.base}${z.teeth}${t.rim}${t.post}
      ${tag(76, 20, 'まえから', null, null, 13)}${tag(234, 20, 'うえの いたを とると', null, null, 13)}${tag(178, 186, 'はしら', 236, 98)}
      ${tag(76, 230, 'ひきては うえの いたに')}${tag(236, 230, 'まんなかに はしら')}`);

    const a = inside('zp-y-in', { cx: 160, y0: 146, h: 262, c: G }), e = a.z;
    add('zp-y-in', '320 262', 'スライダーの なかを おおきく した え。うえの みぎと ひだりの くち（かたぐち）から、あおい はと だいだいの はが 1れつずつ はいり、むらさきの はしらの りょうがわを とおって、したの 1ぽんの みちで であう。みちは ワイの じの かたち', `
      ${a.svg}${arrow(72, 60, 153, 24, BL[2], 9)}${arrow(248, 60, 207, 24, OR[2], 9)}
      ${tag(44, 84, 'かたぐち', 108, 58)}${tag(276, 84, 'かたぐち', 212, 58)}${tag(270, 204, 'うしろの くち', 176, 197)}
      <g class="lb"><rect x="8" y="166" width="96" height="66" rx="12" fill="${WHITE}"/><path d="M40 174L56 189L72 174M56 189V206" stroke="${PU[0]}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(56, 225, 'みちは ワイの じ', 11.5)}</g>`);

    const b = inside('zp-y-merge', { cx: 160, y0: 146, h: 252, c: N });
    add('zp-y-merge', '320 252', 'スライダーの なかで、みちが したへ いくほど せまく なり、ななめの かべに おされて みぎと ひだりの はが まんなかへ よって いく。やじるしで よせる むきを しめす', `
      ${b.svg}${arrow(116, 124, 120, 34, '#e0604a', 11)}${arrow(204, 124, 240, 34, '#e0604a', 11)}
      <g class="lb"><path d="M48 150L${b.z.X(-1, 12, 100)} 100" stroke="${INK}" stroke-width="1.300"/><circle cx="${b.z.X(-1, 12, 100)}" cy="100" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="10" y="136" width="76" height="40" rx="10" fill="${WHITE}"/>${T(48, 153, 'ななめの', 12.5)}${T(48, 169, 'かべが', 12.5)}</g>${tag(272, 156, 'よせる', null, null, 13)}
      <rect y="220" width="320" height="32" fill="#d5deea"/>${T(160, 241, 'せまく なる みちで まんなかへ', 13.5)}`);

    const d = inside('zp-open', { cx: 160, y0: 138, h: 252, c: RD });
    add('zp-open', '320 252', 'スライダーを したへ ひいて ひらく え。かみあった はの れつが むらさきの はしらに あたり、みぎと ひだりの かたぐちへ わかれて でて いく', `
      ${d.svg}${arrow(70, 14, -28, 30, BL[2], 10)}${arrow(250, 14, 28, 30, OR[2], 10)}
      ${arrow(262, 206, 180, 48, '#fbe3a2', 12)}${tag(262, 130, 'したへ', null, null, 14)}
      <g class="lb"><path d="M46 134L156 78" stroke="${INK}" stroke-width="1.300"/><circle cx="156" cy="78" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="10" y="118" width="74" height="40" rx="10" fill="${WHITE}"/>${T(47, 135, 'はしらが', 12.5)}${T(47, 151, 'わける', 12.5)}</g>
      <rect y="220" width="320" height="32" fill="#f0d3cb"/>${T(160, 241, 'みぎと ひだりの くちへ', 13.5)}`);
  }
  {
    const pile = (y, n, o) => { let s = ''; for (let i = n - 1; i >= 0; i--) { const b = (i + o) % 2; s += cut(122, y + i * 13, 1.25, b ? OR : BL, b ? -1 : 1); } return s; };
    add('zp-ride', '320 246', 'よこから みた はが はいる ところ。うえの えでは、あたらしい はが ななめに かたむいて、さきの ななめの ところで したの はの うえを すべって いる。したの えでは、でっぱりが へこみに すっぽり はいって いる', `
      ${bg(246, '#c5d3d6')}<path d="M0 126H320V246H0Z" fill="#e6d2ac"/><path d="M0 0H320V8H0ZM0 118H320V126H0Z" fill="#8b9aa1"/><path d="M0 8H320V11H0Z" fill="#a9b6bc"/><path d="M0 238H320V246H0Z" fill="#b99c70"/>
      <path d="M12 62H32V114H12ZM212 74H232V102H212Z" fill="${TP[1]}"/>${pile(75, 3, 0)}${cut(141, 55, 1.25, OR, -1, -14, 66)}${arrow(150, 37, 238, 22, '#c9634e', 8)}
      <path d="M12 156H32V222H12ZM212 156H232V222H212Z" fill="${TP[1]}"/>${pile(168, 4, 1)}
      <g class="lb"><rect x="238" y="34" width="78" height="62" rx="10" fill="${WHITE}"/>${T(277, 52, 'ななめの', 12)}${T(277, 70, 'さきが', 12)}${T(277, 88, 'すべって のる', 11.5)}<rect x="238" y="164" width="78" height="44" rx="10" fill="${WHITE}"/>${T(277, 182, 'すっぽり', 12.5)}${T(277, 199, 'はいった', 12.5)}</g>`);

    const z = Z('zp-close', { cx: 126, y0: 134, yT: 62, yB: 226, tT: 56, tB: 226, g: 8, P: 10, m: 0.42, q: 14, tw: 12 });
    add('zp-close', '320 250', 'スライダーを うえへ ひく え。スライダーの したの くちから でた ところは、はが かみあった 1ぽんの れつ。まだ とおって いない うえの ほうは、みぎと ひだりに わかれた まま', `
      ${bg(250, '#a9cbd6')}${sun(292, 28, 13)}${cloud(34, 34, 0.8)}<path d="M0 176Q80 140 180 172T320 156V250H0Z" fill="#8ab594"/><path d="M0 222H320V250H0Z" fill="#6c9c78"/>${tree(296, 212, 1.3, '#4f8a6c')}${tree(16, 218, 1.2)}
      ${shadow(134, 230, 122, 7)}<path d="M4 228C10 90 56 18 126 18S242 90 248 228Z" fill="#e2a054"/><path d="M126 18C196 18 242 90 248 228H206C204 120 176 40 126 18Z" fill="#c07f38"/><path d="M126 18C56 18 10 90 4 228H34C40 120 76 40 126 18Z" fill="#f2c385"/>
      <path d="M${z.edge(-1, 0, 56, 134).join('L')}L${z.edge(1, 0, 56, 134).reverse().join('L')}Z" fill="#6b4a2a"/>${z.all}<rect x="70" y="46" width="112" height="14" rx="7" fill="#f2c385"/><path d="M72 55Q74 60 78 60H174Q182 60 182 53Q180 56 174 56Z" fill="#c07f38"/><path d="M96 45V61M156 45V61" stroke="#8a6449" stroke-width="4"/>${S(126, 128, 0.95)}
      ${arrow(196, 100, 0, 38, '#c9634e', 9)}${tag(240, 122, 'うえへ', null, null, 14)}
      ${tag(248, 66, 'まだ わかれて いる', z.X(1, -5, 82), 82)}<g class="lb"><path d="M246 190L134 196" stroke="${INK}" stroke-width="1.300"/><circle cx="134" cy="196" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="184" y="166" width="130" height="42" rx="10" fill="${WHITE}"/>${T(249, 183, 'とおった ところだけ', 12)}${T(249, 200, 'かみあう', 12.5)}</g>`);
  }
})();
