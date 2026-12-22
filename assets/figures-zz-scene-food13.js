// 場面の図：おこめの しゅるい・ごはんの たきかた・なえ（rice-types / rice-cooking / rice-to-table の説明図）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, sun, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // おこめの 1つぶ（よこ 44、たて 26 が もと）。はいがは ひだりはし
  const BODY = 'M-22 1C-22 -9 -10 -13 1 -13C13 -13 22 -8 22 0C22 9 12 13 0 13C-12 13 -22 10 -22 1Z', LOW = 'M-22 1C-22 10 -12 13 0 13C12 13 22 9 22 0C17 6 9 8 0 8C-10 8 -18 6 -22 1Z';
  const CUT = 'M-20 -3C-18 -10 -9 -13 1 -13C13 -13 22 -8 22 0C22 9 12 13 0 13C-6 13 -10 12.500 -13 11.500C-12 6 -15 0 -20 -3Z', CUTLOW = 'M-13 11.500C-10 12.500 -6 13 0 13C12 13 22 9 22 0C17 6 9 8 0 8C-6 8 -10 7.500 -13 7Z';
  const GERM = '<path d="M-22 1C-22 7 -18 10.500 -13 11.700C-10 6 -13 -1 -21.500 -3Z" fill="#e8b84a"/><path d="M-20 1Q-15.500 3 -15 8" stroke="#f7dc8e" stroke-width="1.500" fill="none" stroke-linecap="round"/>';
  const whole = (c, d, hi, germ = 1) => `<path d="${BODY}" fill="${c}"/><path d="${LOW}" fill="${d}"/><path d="M-13 -7Q-4 -10.500 8 -8.500" stroke="${hi}" stroke-width="2.200" fill="none" stroke-linecap="round"/>${germ ? GERM : ''}`;
  const KIND = {
    gen: whole('#c0905a', '#a06a3a', '#dcb688'), red: whole('#b5523b', '#8f3d2c', '#d98472', 0), black: whole('#5b3f6e', '#432c55', '#8f6fa6', 0),
    white: `<path d="${CUT}" fill="#fbf8ec"/><path d="${CUTLOW}" fill="#e2dac2"/>`,
    clear: `<path d="${CUT}" fill="#c3d3d0"/><path d="${CUTLOW}" fill="#9db4b3"/><path d="M-10 -7Q-2 -10.500 9 -8" stroke="#f2f8f6" stroke-width="2.400" fill="none" stroke-linecap="round"/>`,
    mochi: `<path d="${CUT}" fill="#fffef9"/><path d="${CUTLOW}" fill="#ebe6d8"/>`
  };
  const grain = (k, x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${KIND[k]}</g>`;
  const TONE = { gen: ['#c0905a', '#a8743f', '#d3a873'], white: ['#fffdf8', '#e9e2cc', '#f5efdf'], red: ['#b5523b', '#8f3d2c', '#cc7059'], black: ['#5b3f6e', '#432c55', '#7c5c93'] };
  const strokes = (pts, cols, l, w) => cols.map((c, i) => `<path d="${pts.filter((_, j) => j % cols.length === i).map(([x, y, a]) => `M${f1(x)} ${f1(y)}l${f1(Math.cos(a) * l)} ${f1(Math.sin(a) * l)}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
  const heap = (cx, cy, w, h, n, k, l = 4, sw = 3.4) => { const r = rnd(97 + n + w); const pts = Array.from({ length: n }, () => { const u = r() * 1.76 - .88; return [cx + u * w, cy - 2 - r() * (h - 5) * Math.sqrt(1 - u * u), r() * 3]; }); return `<path d="M${f1(cx - w)} ${cy}C${f1(cx - w * .9)} ${f1(cy - h * .8)} ${f1(cx - w * .45)} ${cy - h} ${cx} ${cy - h}S${f1(cx + w * .9)} ${f1(cy - h * .8)} ${f1(cx + w)} ${cy}Z" fill="${TONE[k][1]}"/>${strokes(pts, TONE[k], l, sw)}`; };
  const fill = (x, y, w, h, n, cols = TONE.white, l = 4, sw = 3.4, seed = 31) => { const r = rnd(seed + n); return strokes(Array.from({ length: n }, () => [x + 3 + r() * (w - 8), y + 3 + r() * (h - 6), r() * 1.2 - .6]), cols, l, sw); };
  const BLUE = ['#6a98bd', '#4f7fa8', '#cde2e8'], RED = ['#c9634e', '#a84c39', '#e3a595'], GRN = ['#5f9f7f', '#4b8467', '#cfe3cf'];
  const bowl = (x, y, s = 1, c = BLUE) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 26H12L10 33H-10Z" fill="${c[1]}"/><path d="M-36 0H36C34 18 22 28 10 29H-10C-22 28 -34 18 -36 0Z" fill="${c[0]}"/><path d="M14 0H36C34 18 22 28 10 29H4C12 22 15 12 14 0Z" fill="${c[1]}"/><path d="M-36 0H36L35 5H-35Z" fill="${c[2]}"/></g>`;
  const steam = (x, y, c = WHITE, n = 2) => `<path d="${Array.from({ length: n }, (_, i) => `M${x + i * 18} ${y}c-6 -8 6 -12 0 -20`).join('')}" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/>`;
  const table = (h, y, wall, top = '#d8bd97', hi = '#ead5b3') => `${bg(h, wall)}<rect y="${y}" width="320" height="${h - y}" fill="${top}"/><rect y="${y}" width="320" height="4" fill="${hi}"/>`;
  const dish = (x, y, rx, ry, c = WHITE, d = '#d5dadb') => `<ellipse cx="${x}" cy="${y + 4}" rx="${rx + 2}" ry="${ry + 1}" fill="#2a2924" opacity=".14"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/><ellipse cx="${x}" cy="${y + 1}" rx="${f1(rx * .78)}" ry="${f1(ry * .74)}" fill="${d}"/>`;

  // みじかい つぶと ながい つぶ
  add('rice-japonica-indica', '320 228', 'ジャポニカはみじかくてまるく、たくとねばってつやがでる。インディカはほそながく、たくとパサパサする', `
    ${bg(228, '#bcd3d6')}<rect x="160" width="160" height="228" fill="#e6bf7c"/><rect y="118" width="160" height="110" fill="#d8bd97"/><rect y="118" width="160" height="4" fill="#ead5b3"/><rect x="160" y="118" width="160" height="110" fill="#c58f68"/><rect x="160" y="118" width="160" height="4" fill="#dcae8c"/>
    <circle cx="80" cy="42" r="34" fill="#5d8296"/><circle cx="240" cy="42" r="34" fill="#a86a48"/><rect x="194" y="8" width="92" height="68" rx="34" fill="#a86a48"/>
    <g transform="translate(80 42) scale(1.200)"><path d="${BODY}" fill="#fbf8ec"/><path d="${LOW}" fill="#dfd6bc"/></g>
    <g transform="translate(240 42) rotate(-8)"><path d="M-39 1C-34 -7 -14 -9 4 -9C22 -9 37 -5 39 0C34 7 18 9 0 9C-18 9 -34 7 -39 1Z" fill="#fbf8ec"/><path d="M-39 1C-34 7 -18 9 0 9C18 9 34 7 39 0C30 4 14 5 0 5C-16 5 -30 4 -39 1Z" fill="#dfd6bc"/></g>
    ${shadow(80, 162, 40, 5)}${heap(80, 128, 36, 30, 66, 'white', 3, 5.200)}<path d="M58 112q4 -7 10 -9M92 104q7 2 10 8M74 117q6 -3 11 -1" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>${bowl(80, 127, 1.05)}
    ${shadow(240, 156, 56, 6)}<path d="M184 138H296Q288 154 262 155H218Q192 154 184 138Z" fill="#5f9f7f"/><path d="M184 138H296L293 143H187Z" fill="#cfe3cf"/>
    ${(() => { const r = rnd(77), p = Array.from({ length: 62 }, () => { const u = r() * 1.7 - .9; return [240 + u * 42, 136 - r() * 22 * Math.sqrt(1 - u * u), r() * 3]; }); return strokes([...p, [186, 134, .3], [284, 133, -.3], [176, 164, .4], [292, 166, -.5], [270, 163, .2]], ['#fffdf8', '#e4dabd', '#f5efdf'], 9, 2.4); })()}
    ${tag(80, 182, 'ジャポニカ', null, null, 13)}${tag(240, 182, 'インディカ', null, null, 13)}
    ${T(80, 205, 'みじかく まるい', 13)}${T(80, 221, 'ねばって つやつや', 13)}${T(240, 205, 'ほそながい', 13)}${T(240, 221, 'パサパサ', 13)}`);

  // せいさんりょう：ふくろ 1つ＝2000まんトン
  {
    const U = 14.8, X = 108, sack = (k, g) => Array.from({ length: k }, (_, j) => g(j)).join(''), rows = [['ちゅうごく', 21284, '#c9634e', '#a84c39'], ['インド', 19543, '#e09d62', '#c07c40'], ['バングラデシュ', 5694, '#5f9f7f', '#4b8467'], ['にほん（12い）', 1053, '#6a98bd', '#4f7fa8']];
    add('rice-world', '320 240', 'せかいのもみのせいさんりょう。ちゅうごく21284まんトン、インド19543まんトン、バングラデシュ5694まんトン、にほん1053まんトンで12い', `
      ${bg(240, '#d9cdb6')}<path d="M0 0H320V34H0Z" fill="#c8b999"/>
      ${rows.map(([n, v, c, d], i) => { const y = 44 + i * 42, w = f1(v / 2000 * U), k = Math.ceil(v / 2000); return `<rect x="100" y="${y + 30}" width="220" height="5" fill="#a5764f"/><rect x="100" y="${y + 35}" width="220" height="3" fill="#2a2924" opacity=".1"/><clipPath id="rice-world-${i}"><rect x="${X}" y="${y}" width="${w}" height="30"/></clipPath><g clip-path="url(#rice-world-${i})"><path d="${sack(k, j => `M${f1(X + j * U + .4)} ${y + 28}q-.6 -11 1.600 -17q2 -3 3.400 -3.500l-2 -5h8l-2 5q1.600 .5 3.400 3.500q2.200 6 1.600 17q-7 3.500 -14 0z`)}" fill="${c}"/><path d="${sack(k, j => `M${f1(X + j * U + 9.500)} ${y + 7.500}q1.600 .5 3.400 3.500q2.200 6 1.600 17q-2 1.200 -4.500 1.700q2 -14 -.5 -22.200z`)}" fill="${d}"/><path d="${sack(k, j => `M${f1(X + j * U + 5)} ${y + 19}h2.500`)}" stroke="#f5e6c4" stroke-width="6" stroke-linecap="round"/></g>${T(96, y + 22, n, 12.5, '', 'end')}${T(X + w + 6, y + 22, v, 14, '', 'start', 700)}`; }).join('')}
      <rect y="212" width="320" height="28" fill="#c4a67c"/>
      ${T(160, 22, 'もみの せいさんりょう（まんトン）', 14)}${T(160, 231, 'うえの 3かこくで せかいの やく6わり', 13.5)}`);
  }

  // けずりかた：だんだん しろく
  {
    KIND.han = whole('#d9b98a', '#bd9660', '#ecd7b4'); KIND.shichi = whole('#ecdcb8', '#d1bb8c', '#f8efd8', 0);
    const g = [['gen', 'げんまい', '100', 0], ['han', 'はんつき', '95〜96', 9], ['shichi', 'しちぶつき', '93〜94', 13], ['white', 'しろい おこめ', '90〜92', 18]];
    add('rice-polish-degree', '320 212', 'けずりかたのちがい。げんまい100、はんつきまい95〜96、しちぶつきまい93〜94、しろいおこめ90〜92（げんまいのおもさのうちのこるぶん）', `
      ${table(212, 34, '#dfe5ea', '#9db79f', '#b9ceb8')}<rect y="126" width="320" height="86" fill="#c9a27c"/><rect y="126" width="320" height="4" fill="#e2c39e"/>
      ${g.map(([k, n, p, b], i) => { const x = 41 + i * 79; return `${dish(x, 78, 34, 25, WHITE, '#6f8f9a')}${grain(k, x, 76, 1.02, -6)}${b ? `<path d="M${x - b} 122Q${x - b * .5} ${122 - b * .9} ${x} ${f1(122 - b * .9)}T${x + b} 122Z" fill="#a8743f"/><path d="M${x - b * .5} 119h.1M${x} ${f1(122 - b * .5)}h.1M${x + b * .5} 119h.1" stroke="#d3a873" stroke-width="3" stroke-linecap="round"/>` : ''}${T(x, 150, n, 11.5)}${T(x, 173, p, 16, '', 'middle', 700)}${i < 3 ? next(x + 36.5, 112) : ''}`; }).join('')}
      ${tag(160, 18, 'けずるほど しろく なる', null, null, 13)}${T(160, 200, 'げんまいの おもさの うち のこる ぶん', 13.5)}`);
  }

  // さけぐら：ごはんようと おさけよう
  {
    const ghost = (x, s) => `<g transform="translate(${x} 78)"><g transform="scale(2.300)"><path d="${BODY}" fill="#b98b58"/><path d="${LOW}" fill="#9a6b3d"/></g><path transform="scale(2.300)" d="${BODY}" fill="none" stroke="#e8cfa4" stroke-width=".9" stroke-dasharray="3 2.500"/><g transform="scale(${s})"><path d="${s < 2 ? 'M-22 0C-22 -14 -11 -20 0 -20S22 -14 22 0S11 20 0 20S-22 14 -22 0Z' : BODY}" fill="#fbf8ec"/><path d="${s < 2 ? 'M-22 0C-22 14 -11 20 0 20S22 14 22 0C16 9 9 13 0 13S-16 9 -22 0Z' : LOW}" fill="#e2dac2"/></g></g>`;
    add('rice-sake-polish', '320 226', 'おさけようのおこめは、ごはんようよりずっとおおきくけずる', `
      ${bg(226, '#dbe6dd')}<rect x="160" width="160" height="226" fill="#7d5a42"/><path d="M200 0V150M240 0V150M280 0V150" stroke="#6b4b36" stroke-width="2"/><rect y="142" width="160" height="84" fill="#d8bd97"/><rect y="142" width="160" height="4" fill="#ead5b3"/><rect x="160" y="142" width="160" height="84" fill="#b0835a"/><rect x="160" y="142" width="160" height="4" fill="#cda476"/>
      <circle cx="80" cy="78" r="58" fill="#a9c3b0"/><circle cx="240" cy="78" r="58" fill="#4d6472"/>${ghost(80, 2.08)}${ghost(240, .86)}
      ${shadow(126, 172, 22, 3)}${heap(126, 154, 17, 14, 20, 'white', 2, 3)}${bowl(126, 153, .52, RED)}
      ${shadow(288, 175, 24, 3)}<path d="M284 132H296V146Q306 150 306 158V174H274V158Q274 150 284 146Z" fill="#cfe0dd"/><path d="M296 132V146Q306 150 306 158V174H297Z" fill="#a5bfbd"/><rect x="282" y="128" width="16" height="5" rx="2" fill="${WHITE}"/><path d="M250 162H270L267 175H253Z" fill="${WHITE}"/><path d="M262 162H270L267 175H261Z" fill="#d5dadb"/><rect x="250" y="161" width="20" height="4" rx="2" fill="#a9cfe0"/>
      ${tag(58, 164, 'ごはんよう', null, null, 13.5)}${tag(202, 164, 'おさけよう', null, null, 13.5)}${T(80, 206, 'すこし けずる', 14)}${T(240, 206, 'ずっと おおきく けずる', 13.5, WHITE)}`);
  }

  // いろの ついた ぬか
  {
    const masu = (x, y, k) => `${shadow(x, y + 38, 42, 5)}<path d="M${x - 36} ${y}L${x - 30} ${y - 12}H${x + 30}L${x + 36} ${y}Z" fill="#a5764f"/><path d="M${x - 32} ${y}L${x - 27} ${y - 10}H${x + 27}L${x + 32} ${y}Z" fill="${TONE[k][1]}"/>${fill(x - 28, y - 11, 56, 12, 34, TONE[k], 3, 3)}<rect x="${x - 36}" y="${y}" width="72" height="36" fill="#d9b382"/><path d="M${x - 36} ${y}h72v4h-72z" fill="#ead0a6"/><path d="M${x + 24} ${y + 4}h12v32h-12z" fill="#c09762"/>`;
    const row = (y, k, c, n) => `${masu(50, y, k)}${grain(k, 134, y + 8, 1.28, -6)}<path d="M181 ${y + 26}q9 -8 18 0zM166 ${y + 24}h.1M206 ${y + 22}h.1M174 ${y + 29}h.1" fill="${c}" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${arrow(212, y + 8, 90, 34, '#c97f3e', 8)}${grain('white', 254, y + 8, 1.28, -6)}${tag(118, y + 38, n, null, null, 12.5)}`;
    add('rice-colored', '320 226', 'あかまいはぬかにあかいいろ、しこくまいはぬかにむらさきのいろがある。ぬかをけずるとしろくなる', `
      ${bg(226, '#e3d3b2')}<rect y="124" width="320" height="102" fill="#cbb58d"/><path d="M0 40H320M0 82H320" stroke="#d7c49d" stroke-width="2"/><path d="M0 164H320M0 206H320" stroke="#bda67c" stroke-width="2"/><rect y="121" width="320" height="4" fill="#a98f66"/>
      ${row(62, 'red', '#b5523b', 'あかまい')}${row(164, 'black', '#5b3f6e', 'しこくまい')}
      ${tag(196, 26, 'ぬかを けずると', null, null, 13)}${tag(272, 100, 'しろい', null, null, 13)}${tag(272, 202, 'しろい', null, null, 13)}`);
  }

  // くろい かみの うえで くらべる
  add('rice-look-mochi', '320 236', 'うるちまいのつぶにはとうめいかんがあり、もちごめのつぶはしろくてふとうめい。どちらがどちらか、よそうしてからふくろのなまえをたしかめる', `
    ${table(236, 86, '#cfe0dd', '#d8bd97')}<rect x="14" y="30" width="62" height="46" rx="3" fill="${WHITE}"/><rect x="18" y="34" width="54" height="38" fill="#a9cfe0"/><path d="M45 34V72" stroke="${WHITE}" stroke-width="3"/>
    ${person(160, 122, 1.75, { top: '#e0b04a', legs: false })}<path d="M0 108H320V236H0Z" fill="#d8bd97"/><rect y="86" width="116" height="4" fill="#ead5b3"/><path d="M0 86H128V110H0ZM192 86H320V110H192Z" fill="#d8bd97"/><path d="M0 86H128V90H0ZM192 86H320V90H192Z" fill="#ead5b3"/>
    ${[[92, '#6a98bd', '#4f7fa8'], [228, '#c9634e', '#a84c39']].map(([x, c, d]) => `${shadow(x, 112, 24, 3)}<path d="M${x - 19} 64H${x + 19}L${x + 22} 111H${x - 22}Z" fill="${c}"/><path d="M${x + 11} 64H${x + 19}L${x + 22} 111H${x + 12}Z" fill="${d}"/><path d="M${x - 19} 58H${x + 19}V67H${x - 19}Z" fill="${d}"/><circle cx="${x - 3}" cy="88" r="12" fill="${WHITE}"/>${T(x - 3, 94, '？', 16, d, 'middle', 700)}`).join('')}
    <path d="M22 120H298L310 206H10Z" fill="#2a2924" opacity=".14"/><path d="M22 116H298L308 202H12Z" fill="#3f4a50"/><path d="M160 122V196" stroke="#5d6c75" stroke-width="2" stroke-dasharray="4 5"/>
    ${[[-44, 136, -10], [0, 134, 14], [42, 138, -18], [-32, 164, 20], [14, 165, -8]].map(([a, y, r]) => grain('clear', 84 + a, y, .82, r) + grain('mochi', 236 + a, y, .82, -r)).join('')}
    ${tag(160, 18, 'どっちが もちごめ？', null, null, 14)}${tag(86, 212, 'すこし すける', null, null, 13)}${tag(234, 212, 'しろくて すけない', null, null, 13)}`);

  // でんぷんの くさり
  const lens = (x, y, r, c = '#e4eaee') => `<circle cx="${x}" cy="${y + 2}" r="${r + 4}" fill="#2a2924" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const line = (d, w = 5) => `<path d="${d}" stroke="#a8823e" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#efc95f" stroke-width="${w - .5}" fill="none" stroke-linecap="round" stroke-dasharray=".1 ${w + .8}"/>`;
  const tight = (x, y, n = 7, w = 58) => line(Array.from({ length: n }, (_, i) => `M${x - w / 2} ${f1(y + (i - (n - 1) / 2) * 7)}h${w}`).join(''), 6);
  const loose = (x, y, w = 72) => { const q = f1(w / 6); return line([-31, -11, 9, 29].map((d, i) => `M${x - w / 2 + (i % 2) * 4} ${y + d}q${q / 2} ${i % 2 ? 13 : -13} ${q} 0t${q} 0t${q} 0t${q} 0t${q} 0`).join(''), 5.5); };
  const drops = p => p.map(([x, y, r = 4]) => drop(x, y, r, 0, '#4f86b4')).join('');
  const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-9 -2 -9 -11 -2 -21C0 -15 8 -12 7 -5Q6 0 0 0Z" fill="#e0813c"/><path d="M0 0C-5 -1 -5 -7 -1 -12C1 -8 4 -7 4 -3Q3 0 0 0Z" fill="#f7d27a"/></g>`;

  // こか：すきまに みずが はいる
  add('cook-gelatinize', '320 236', 'なまのでんぷんはぎっしりつまってならんでいる。みずとねつで、すきまにみずがはいってほぐれる。これを「こか」という', `
    ${table(236, 142, '#f0d9b8', '#c98f6a', '#dcae8c')}<path d="M0 36H320M0 92H320" stroke="#e5c99f" stroke-width="2"/>
    <path d="M44 100L70 158L100 100Z" fill="${WHITE}" opacity=".5"/><path d="M208 110L244 152L272 110Z" fill="${WHITE}" opacity=".5"/>
    ${lens(70, 66, 44)}${tight(70, 66)}${lens(242, 66, 54, '#d6e9f2')}${loose(242, 67)}${drops([[222, 47], [262, 46], [240, 67], [206, 66], [276, 68], [224, 86], [258, 87], [241, 107], [243, 25]])}
    ${arrow(180, 66, 90, 40, '#c97f3e', 11)}${drop(142, 40, 6.500, 0, '#4f86b4')}${flame(163, 49, 1)}
    ${shadow(70, 184, 34, 4)}${grain('white', 70, 168, 1.35, -5)}
    ${shadow(242, 188, 42, 5)}${steam(198, 172, WHITE, 1)}${steam(288, 172, WHITE, 1)}${heap(242, 158, 34, 26, 56, 'white', 4, 4.200)}${bowl(242, 157, .95)}
    ${tag(146, 100, 'みず＋ねつ', null, null, 11.500)}${tag(70, 212, 'なま：ぎっしり', null, null, 13)}${tag(242, 212, 'こか：ほぐれる', null, null, 13)}`);

  // みずの わりあい：すいそう
  {
    const X = 104, W = 200, tank = (y, a, b, id) => `<rect x="${X - 4}" y="${y - 4}" width="${W + 8}" height="52" rx="5" fill="#e6f1f3"/>${b ? `<rect x="${X}" y="${y}" width="${W * b}" height="44" fill="#a5cbe2"/>` : ''}<rect x="${X}" y="${y}" width="${W * a}" height="44" fill="#5c97c2"/><path d="M${X} ${y}h${W * a}v5h-${W * a}z" fill="#8fc0dc"/><path d="M${X + 6} ${y + 14}q4 -4 8 0t8 0M${X + 5} ${y + 30}q4 -4 8 0t8 0" stroke="#a5cbe2" stroke-width="2" fill="none"/><path d="M${X + W / 4} ${y + 38}v10M${X + W / 2} ${y + 38}v10M${X + W * .75} ${y + 38}v10" stroke="#8d9ca4" stroke-width="1.500"/>${shadow(X + W / 2, y + 52, 106, 3)}`;
    add('cook-water', '320 242', 'みずのわりあいは、なまのおこめでやく15%、たいたごはんでやく60〜65%', `
      ${bg(242, '#cbdccb')}<rect y="110" width="320" height="10" fill="#b0835a"/><rect y="110" width="320" height="3" fill="#d0a87a"/><rect y="120" width="320" height="5" fill="#2a2924" opacity=".1"/><rect y="204" width="320" height="38" fill="#b0835a"/><rect y="204" width="320" height="3" fill="#d0a87a"/>
      ${heap(50, 84, 28, 17, 40, 'white', 4, 3)}<path d="M20 82H80L75 110H25Z" fill="#d9b382"/><path d="M64 82H80L75 110H62Z" fill="#c09762"/><rect x="18" y="80" width="64" height="5" rx="2" fill="#ead0a6"/>
      ${heap(50, 178, 29, 24, 48, 'white', 4, 4)}${bowl(50, 177, .82)}${steam(42, 150)}
      ${tank(62, .15)}${tank(156, .6, .65)}
      ${T(160, 24, 'みずの わりあい', 15, '', 'middle', 700)}${tag(52, 52, 'なまの おこめ', null, null, 12)}${T(144, 90, '15%', 17, '', 'start', 700)}
      ${tag(50, 225, 'ごはん', null, null, 12)}${T(165, 184, '60〜65%', 17, WHITE, 'middle', 700)}`);
  }

  // みずに つける：すう みずの せん
  {
    const c = 'C64 108 80 89 98 74.25C124 53 156 45 194 43.500C226 41.800 258 41 290 40.500', B = (x, l, k) => `${shadow(x, 222, 27, 3)}<path d="M${x - 25} 190H${x + 25}L${x + 19} 221H${x - 19}Z" fill="#dff0f5"/><path d="M${x - 24} ${l}H${x + 24}L${x + 18} 218H${x - 18}Z" fill="#8fc0dc"/>${fill(x - 19, 200, 38, 19, 60, k, 3.5, 3.6)}<rect x="${x - 27}" y="188" width="54" height="4" rx="2" fill="${WHITE}"/>`;
    add('cook-soak', '320 234', 'みずにつけると、さいしょの30ぷんでいっきにみずをすい、やく2じかんでほぼいっぱいになる', `
      ${table(234, 182, '#d9cdb6', '#a98f7c', '#c4ab97')}<rect x="22" y="8" width="284" height="162" rx="6" fill="#b0835a"/><rect x="27" y="13" width="274" height="152" rx="3" fill="#f6ecd6"/>
      <path d="M50 140${c}V140Z" fill="#a9cfe0"/><path d="M50 140C64 108 80 89 98 74.25V140Z" fill="#6fa9cf"/><path d="M50 140${c}" stroke="#3f7cab" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 28V140H292" stroke="#7d6f60" stroke-width="2" fill="none"/><path d="M98 74V145M242 41V145" stroke="#7d6f60" stroke-width="1.500" stroke-dasharray="3 3"/>
      ${T(50, 158, '0', 13)}${T(98, 158, '30ぷん', 13)}${T(242, 158, '2じかん', 13)}${T(60, 32, 'すった みず', 13, '', 'start')}${T(242, 32, 'ほぼ いっぱい', 13)}${T(172, 104, 'いっきに すう', 13)}<path d="M124 100L92 96" stroke="${INK}" stroke-width="1.300"/><circle cx="90" cy="96" r="2.800" fill="${INK}"/>
      ${B(50, 194, ['#d5dcd8', '#c3cdc8'])}${B(110, 197, ['#ebe9dd', '#dcdccf'])}${B(242, 199, ['#fffdf8', '#efe9d8'])}`);
  }

  // みずの りょう
  add('cook-water-amount', '320 216', 'みずのりょうは、おこめのおもさの1.3〜1.5ばい。1ごうのしろいおこめはやく150グラム', `
    ${table(216, 126, '#e8c9ae', '#dfe1dc', '#f3f3ee')}<path d="M0 30H320M0 78H320M54 30V78M160 30V78M266 30V78M107 0V30M213 0V30M107 78V126M213 78V126" stroke="#dcb898" stroke-width="2"/>
    ${shadow(82, 162, 44, 5)}${heap(80, 90, 32, 8, 24, 'white', 4, 3.4)}<path d="M44 86H116L108 160H52Z" fill="#eaf4f5" opacity=".75"/><path d="M48 90H112L105 156H55Z" fill="#ece5d0"/>${fill(54, 90, 52, 66, 110)}<path d="M100 88H114L107 158H98Z" fill="#a9c6d2" opacity=".45"/><rect x="42" y="84" width="76" height="4" rx="2" fill="${WHITE}"/>
    ${shadow(228, 162, 48, 5)}<path d="M270 84C296 80 298 134 264 136" stroke="#b5ccd4" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M182 58H274L266 160H190Z" fill="#eaf4f5" opacity=".8"/><path d="M185.500 88H270.500L265 156H191Z" fill="#6fa9cf"/><path d="M184.600 76H271.500L270.500 88H185.500Z" fill="#a9cfe0"/><path d="M252 76H271.500L265 156H250Z" fill="#4f86b4" opacity=".45"/><path d="M182 58L172 54L180 52H274V58Z" fill="${WHITE}"/><path d="M190 76h16M191 88h16M192 104h10M193 120h10M194 136h10" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>
    ${T(148, 132, '＋', 26, '#a84c39', 'middle', 700)}
    ${tag(80, 66, 'おこめ', null, null, 13)}${tag(232, 34, 'みず', null, null, 13)}${T(82, 190, '150グラム（1ごう）', 13.5)}${T(236, 190, 'おこめの 1.3〜1.5ばい', 13.5)}`);
  // だんめんの どなべ（x が まんなか、y が ふち）と コンロ
  const IN = 'M-54 2H54V36Q54 54 38 54H-38Q-54 54 -54 36Z';
  const pot = (id, x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-62 14H-76Q-80 20 -74 25H-62ZM62 14H76Q80 20 74 25H62Z" fill="#7a4a38"/><path d="M-62 0H62V38Q62 63 40 63H-40Q-62 63 -62 38Z" fill="#a8664c"/><path d="M48 0H62V38Q62 63 40 63H30Q48 60 48 40Z" fill="#84503b"/><clipPath id="${id}"><path d="${IN}"/></clipPath><path d="${IN}" fill="#e9dcc6"/><g clip-path="url(#${id})">${inner}</g><path d="M-65 -3H65V3H-65Z" fill="#c78566"/></g>`;
  const lid = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-58 -3C-52 -28 -26 -32 0 -32S52 -28 58 -3Z" fill="#a8664c"/><path d="M18 -31C38 -28 53 -22 58 -3H40C40 -14 32 -24 18 -31Z" fill="#84503b"/><path d="M-42 -14Q-34 -24 -16 -26" stroke="#d29a7e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-12 -30C-14 -42 14 -42 12 -30Z" fill="#84503b"/><path d="M-61 -5H61V0H-61Z" fill="#c78566"/></g>`;
  const stove = (x, y, n, s = 1) => `<rect x="${x - 78}" y="${y}" width="156" height="30" rx="5" fill="#8d9ca4"/><rect x="${x - 78}" y="${y}" width="156" height="6" rx="3" fill="#b7c3c8"/><rect x="${x - 26}" y="${y - 6}" width="52" height="7" rx="2" fill="#4a4f52"/><circle cx="${x + 52}" cy="${y + 18}" r="7" fill="#4a4f52"/><path d="M${x + 52} ${y + 12}v6" stroke="${WHITE}" stroke-width="2" stroke-linecap="round"/>${Array.from({ length: n }, (_, i) => flame(x + (i - (n - 1) / 2) * 15, y - 5, s)).join('')}<path d="M${x - 52} ${y + 1}V${y - 22}M${x + 52} ${y + 1}V${y - 22}" stroke="#4a4f52" stroke-width="5"/>`;
  const therm = (x, y, h, k, w = 12) => `<rect x="${x - w / 2 - 3}" y="${y - 4}" width="${w + 6}" height="${h + 8}" rx="${w / 2 + 3}" fill="${WHITE}"/><circle cx="${x}" cy="${y + h}" r="${w * .85 + 3}" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="#d9e4e7"/><path d="M${x} ${y + h}V${f1(y + h * (1 - k))}" stroke="#c9634e" stroke-width="${f1(w * .6)}" stroke-linecap="round"/><circle cx="${x}" cy="${y + h}" r="${f1(w * .85)}" fill="#c9634e"/><circle cx="${f1(x - w * .25)}" cy="${f1(y + h - w * .25)}" r="${f1(w * .22)}" fill="#e9a596"/>`;
  const bub = (p, c = '#f2fafc') => `<path d="${p.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="${c}" stroke-width="9" stroke-linecap="round" opacity=".85"/><path d="${p.map(([x, y]) => `M${x + 1} ${y + 1}h.1`).join('')}" stroke="#a5cbe2" stroke-width="5" stroke-linecap="round"/>`;
  const step = (x, n, a, b) => `${num(x, 34, n)}${T(x + 16, 40, a, 15, '', 'start', 700)}${T(x + 16, 62, b, 14, '', 'start')}`;

  // 1 おんどを あげる
  add('cook-stage-heat', '320 212', 'おんどをあげる（やく10ぷん）。60どくらいででんぷんがほぐれはじめ、あまみのもとのブドウとうができる', `
    ${table(212, 172, '#f0dfc0', '#b0835a', '#d0a87a')}${stove(94, 160, 3, .8)}
    ${pot('cook-stage-heat-a', 94, 74, 1, `<rect x="-56" y="12" width="112" height="44" fill="#a9cfe0"/><path d="M-56 12h112v4h-112z" fill="#d6ebf3"/>${fill(-54, 32, 108, 23, 80, ['#f5efdf', '#dcd3bb', '#fffdf8'], 4, 4.400)}`)}
    ${therm(118, 18, 86, .58, 9)}<path d="M126 54h7" stroke="${INK}" stroke-width="2"/>${T(136, 59, '60ど', 14, '', 'start', 700)}
    <path d="M128 116L196 110V160Z" fill="${WHITE}" opacity=".5"/><g transform="translate(4 7)">${lens(238, 130, 40, '#d6e9f2')}${line('M203 112h34q8 0 12 -8t12 2M200 124h30q10 0 14 8t16 -2t16 2M203 138h28q8 0 12 8t14 2')}<path d="M262 116h.1M272 146h.1M246 162h.1M226 158h.1" stroke="#a8823e" stroke-width="9" stroke-linecap="round"/><path d="M262 116h.1M272 146h.1M246 162h.1M226 158h.1" stroke="#efc95f" stroke-width="7" stroke-linecap="round"/></g>
    ${step(182, 1, 'おんどを あげる', 'やく 10ぷん')}${tag(243, 80, '60どで ほぐれはじめる', null, null, 11.500)}${tag(233, 196, 'あまみの もとの ブドウとう', 250, 169, 11.500)}`);

  // 2 ふっとう
  add('cook-stage-boil', '320 212', 'ふっとう（やく5ふん）。はげしくわかして、みずをすってほぐれるのがすすむ', `
    ${table(212, 172, '#eec3a4', '#9c6a48', '#b98560')}${stove(214, 160, 7, 1.15)}
    ${steam(140, 48, WHITE, 1)}${steam(276, 46, WHITE, 2)}${lid(216, 60, 1.05, -7)}
    ${pot('cook-stage-boil-a', 214, 74, 1.05, `<rect x="-56" y="5" width="112" height="50" fill="#8fc0dc"/><path d="M-56 12q8 -10 16 -2t16 -2t16 0t16 -2t16 2t16 -2t16 2V0H-56z" fill="#e9dcc6"/>${strokes([[-44, 46, 0], [-34, 34, .9], [-24, 48, .3], [-14, 26, -.8], [-10, 42, 1.2], [2, 49, 0], [8, 33, .5], [18, 45, -.6], [24, 24, .9], [34, 40, .2], [44, 47, -.3], [-42, 24, -.4], [44, 28, 1], [-26, 18, .3], [4, 18, -.5]], ['#fffdf8', '#f1e8d2'], 6, 6)}${bub([[-48, 36], [-34, 24], [-20, 36], [-6, 15], [-2, 34], [14, 20], [14, 48], [30, 32], [34, 15], [48, 38], [-46, 14], [-34, 50]])}`)}
    ${num(24, 48, 2)}${T(40, 54, 'ふっとう', 17, '', 'start', 700)}${T(18, 80, 'やく 5ふん', 14, '', 'start')}${tag(66, 112, 'ぐつぐつ わかす', 166, 108, 12.500)}`);

  // 3 むしに：みずは つぶに すわれて、あつい ゆげで むす
  add('cook-stage-steam', '320 212', 'むしに（10〜15ふん）。100どをたもってねっしつづける', `
    ${table(212, 172, '#cfdccb', '#a98f7c', '#c4ab97')}${stove(98, 160, 3, .7)}${lid(98, 70, 1.05)}
    ${pot('cook-stage-steam-a', 98, 74, 1.05, `<rect x="-56" y="16" width="112" height="42" fill="#e9e2cc"/>${fill(-56, 14, 114, 42, 110, TONE.white, 5, 5)}<path d="M-34 14c-5 -4 4 -6 0 -10M-12 13c-5 -4 4 -6 0 -9M12 13c-5 -4 4 -6 0 -9M34 14c-5 -4 4 -6 0 -10M-24 46c-6 -6 6 -9 0 -16M24 46c-6 -6 6 -9 0 -16M0 48c-6 -6 6 -9 0 -16" stroke="#e0906a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>`)}
    ${step(192, 3, 'むしに', '10〜15ふん')}${therm(226, 84, 82, .84, 14)}<path d="M239 97h9" stroke="${INK}" stroke-width="2"/>${T(253, 103, '100ど', 17, '', 'start', 700)}${T(253, 124, 'を たもつ', 14, '', 'start')}`);

  // 4 むらし：ひを とめて、ふたを したまま
  add('cook-stage-rest', '320 212', 'むらし（やく10ぷん）。ひをとめてもあついまま。みずぶんをぜんたいにいきわたらせる', `
    ${table(212, 172, '#b9c9d6', '#c9a27c', '#e2c39e')}${stove(222, 160, 0)}${lid(222, 70, 1.05)}
    ${pot('cook-stage-rest-a', 222, 74, 1.05, `<rect x="-56" y="12" width="112" height="46" fill="#ece5d0"/>${fill(-56, 10, 114, 46, 120, TONE.white, 5, 5.400)}${drops([[-38, 24, 4], [-20, 40, 4], [-8, 22, 4], [8, 42, 4], [22, 25, 4], [40, 40, 4]])}`)}
    ${num(24, 34, 4)}${T(40, 40, 'むらし', 17, '', 'start', 700)}${T(18, 66, 'やく 10ぷん', 14, '', 'start')}${tag(80, 100, 'みずを いきわたらせる', 182, 101, 11.500)}${tag(74, 152, 'ひは けす', 208, 156, 12.500)}`);

  // 4つの だんかいの おんど（よこは じかんに あわせる：10・5・12.5・10）
  {
    const X = 40, U = 7, Y = d => f1(142 - (d - 20) * 1.1), xs = [0, 10, 15, 27.5, 37.5].map(m => X + m * U), c = ['#edc877', '#d9765f', '#e39f6b', '#8fb3cf'];
    const curve = `L${xs[1]} ${Y(100)}H${xs[3]}Q${xs[3] + 26} ${Y(97)} ${xs[4]} ${Y(92)}`;
    add('cook-stages', '320 240', 'たくときの4つのだんかい。おんどをあげる（やく10ぷん）、ふっとう（やく5ふん）、むしに（10〜15ふん、100ど）、むらし（やく10ぷん）', `
      ${bg(240, '#dfe0d2')}<rect y="204" width="320" height="36" fill="#a98f7c"/>
      ${c.map((q, i) => `<path d="M${xs[i]} 142V${i ? Y(100) : 142}${i === 0 ? `L${xs[1]} ${Y(100)}` : i === 3 ? `Q${xs[3] + 26} ${Y(97)} ${xs[4]} ${Y(92)}` : `H${xs[i + 1]}`}V142Z" fill="${q}" opacity=".6"/><rect x="${xs[i]}" y="142" width="${xs[i + 1] - xs[i]}" height="8" fill="${q}"/>`).join('')}
      <path d="M${X} ${Y(60)}H306" stroke="#7d6f60" stroke-width="1.500" stroke-dasharray="4 4"/><path d="M${X} 34V146H306" stroke="#7d6f60" stroke-width="2" fill="none"/>
      <path d="M${X} 142${curve}" stroke="#c0503a" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${T(34, 59, '100', 12.500, '', 'end')}${T(34, 103, '60', 12.500, '', 'end')}${T(34, 147, '20', 12.500, '', 'end')}${T(34, 28, 'ど', 12.500, '', 'end')}
      ${tag(200, 34, '100どを たもつ', 184, 54, 12.500)}${tag(232, 118, '60ど ほぐれはじめる', X + 35, 98, 12)}
      ${[75, 128, 189, 266].map((x, i) => `${i < 3 ? [[-7, .55], [7, .55]].concat(i === 1 ? [[0, .7]] : []).map(([d, s]) => flame(x + d, 206, s)).join('') : ''}<path d="M${x - 17} 174H${x + 17}V186Q${x + 17} 194 ${x + 9} 194H${x - 9}Q${x - 17} 194 ${x - 17} 186Z" fill="#a8664c"/><path d="M${x + 9} 174H${x + 17}V186Q${x + 17} 194 ${x + 9} 194H${x + 4}Q${x + 9} 192 ${x + 9} 186Z" fill="#84503b"/><path d="M${x - 16} 172C${x - 12} 162 ${x + 12} 162 ${x + 16} 172Z" fill="#c78566"${i === 1 ? ` transform="rotate(-8 ${x} 172)"` : ''}/>${i === 1 ? `<path d="M${x + 14} 162c-4 -4 4 -6 0 -9M${x - 17} 165c-4 -4 4 -6 0 -9" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/>` : ''}`).join('')}
      ${['あげる', 'ふっとう', 'むしに', 'むらし'].map((s, i) => T([70, 128, 191, 266][i], 222, s, 13, WHITE, 'middle', 700)).join('')}${['10ぷん', '5ふん', '10〜15ふん', '10ぷん'].map((s, i) => T([70, 128, 194, 266][i], 236, s, 11.500, WHITE)).join('')}`);
  }

  // 98ど いじょうで 20ぷん
  add('cook-98', '320 226', 'つぶのまんなかまでほぐすには、98どいじょうでやく20ぷん', `
    ${table(226, 178, '#f3d9c0', '#8f7a6c', '#ab9686')}<path d="M0 40H320M0 84H320M0 128H320M80 0V40M200 0V40M140 40V84M260 40V84M80 84V128M200 84V128" stroke="#e7c8aa" stroke-width="2"/>
    ${stove(100, 176, 5, .9)}${pot('cook-98-a', 100, 90, 1, `<rect x="-56" y="8" width="112" height="50" fill="#b9d8e4"/>${fill(-56, 18, 114, 40, 90, TONE.white, 5, 5.400)}${bub([[-44, 14], [-26, 26], [-8, 13], [10, 30], [44, 14], [40, 38], [-40, 42]])}`)}
    ${therm(76, 20, 98, .88, 13)}${steam(108, 78)}<path d="M87 32h8" stroke="${INK}" stroke-width="2"/>${T(99, 38, '98ど いじょう', 15, '', 'start', 700)}
    ${shadow(262, 105, 44, 4)}<circle cx="262" cy="60" r="46" fill="#4f7fa8"/><circle cx="262" cy="60" r="40" fill="${WHITE}"/><path d="M262 60V22A38 38 0 0 1 294.900 79Z" fill="#edc877"/><path d="M262 24v5M298 60h-5M262 96v-5M226 60h5M280 28.800l-2.500 4.300M293.200 42l-4.300 2.500M293.200 78l-4.300 -2.500M280 91.200l-2.500 -4.300M244 91.200l2.500 -4.300M230.800 78l4.300 -2.500M230.800 42l4.300 2.500M244 28.800l2.500 4.300" stroke="#7d6f60" stroke-width="2"/><path d="M262 60L288 75" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M262 60V28" stroke="#a9b3b6" stroke-width="3" stroke-linecap="round"/><circle cx="262" cy="60" r="4" fill="#c9634e"/>
    ${tag(262, 122, 'やく 20ぷん', null, null, 14)}
    ${shadow(262, 176, 40, 4)}<g transform="translate(262 156) scale(1.600)"><path d="${CUT}" fill="#fffdf8"/><path d="${CUTLOW}" fill="#ebe3cd"/><ellipse cx="2" cy="0" rx="11" ry="6" fill="#f3cf9a"/><ellipse cx="2" cy="0" rx="5" ry="2.700" fill="#e5a56a"/></g>${tag(232, 212, 'つぶの まんなかまで ほぐす', 265, 156, 12)}`);

  // はかりで くらべる：1まわり 200グラム
  {
    const scale = (x, g, c) => { const a = g / 200 * 2 * Math.PI, X = f1(x + Math.sin(a) * 21), Y = f1(152 - Math.cos(a) * 21); return `${shadow(x, 188, 50, 5)}<path d="M${x - 34} 118H${x + 34}L${x + 44} 186H${x - 44}Z" fill="${c[0]}"/><path d="M${x + 22} 118H${x + 34}L${x + 44} 186H${x + 28}Z" fill="${c[1]}"/><rect x="${x - 6}" y="108" width="12" height="12" fill="#8d9ca4"/><rect x="${x - 48}" y="103" width="96" height="7" rx="3" fill="#dfe6e8"/><circle cx="${x}" cy="152" r="29" fill="${WHITE}"/><path d="M${x} 126v6M${x + 26} 152h-6M${x} 178v-6M${x - 26} 152h6" stroke="#7d6f60" stroke-width="2"/><path d="M${x} 152L${X} ${Y}" stroke="#c0503a" stroke-width="3.500" stroke-linecap="round"/><circle cx="${x}" cy="152" r="4" fill="#5d6c75"/>`; };
    add('cook-weight', '320 226', 'たきあがると、おもさはおこめのやく2.3ばい（やく65グラムがやく150グラム）', `
      ${table(226, 166, '#c9d3dd', '#d8bd97')}${scale(78, 65, GRN)}${scale(244, 150, GRN)}
      ${heap(78, 78, 25, 10, 24, 'white', 3, 2.800)}<path d="M50 77H106L98 103H58Z" fill="${WHITE}"/><path d="M92 77H106L98 103H90Z" fill="#d5dadb"/>
      ${steam(235, 40)}${heap(244, 73, 34, 30, 62, 'white', 5, 4.400)}${bowl(244, 72, .95)}
      ${arrow(184, 140, 90, 40, '#c97f3e', 10)}${tag(150, 50, 'やく 2.3ばい', null, null, 12.500)}
      ${tag(78, 209, 'おこめ 65グラム', null, null, 13)}${tag(242, 209, 'ごはん 150グラム', null, null, 13)}`);
  }

  // かにあな：かまどの はがまの だんめん
  {
    const r = rnd(5), pts = []; for (let j = 0; j < 8; j++) for (let i = 0; i < 15; i++) { const x = 72 + i * 12.6 + (j % 2) * 6, y = 86 + j * 11.5; if ([110, 160, 210].some(c => Math.abs(x + 3 - c) < 8) || Math.abs(x - 159) > 88 - Math.max(0, j - 4) * 9) continue; pts.push([x, y, r() * 1.6 - .8]); }
    const hole = x => `<ellipse cx="${x}" cy="72" rx="7" ry="3.400" fill="#a58c62"/><ellipse cx="${x}" cy="73" rx="5" ry="2.200" fill="#6b5238"/>`;
    add('cook-kaniana', '320 256', 'つよいひでわかすと、かまのそこからあわがいきおいよくのぼり、おこめのつぶのあいだをとおりぬける。そのとおりみちが、ひょうめんの「かにあな」になる', `
      ${bg(256, '#8b6f5c')}<path d="M0 30H320M0 62H320" stroke="#7d6250" stroke-width="3"/>
      <path d="M14 92H306V256H14Z" fill="#c4a589"/><path d="M14 92H306V100H14Z" fill="#dcc3aa"/><path d="M52 256V170Q60 130 100 112H220Q260 130 268 170V256Z" fill="#4a3228"/><path d="M90 256Q160 176 230 256Z" fill="#7d4430"/>
      <path d="M96 238L216 226M104 226L224 240" stroke="#6b4a35" stroke-width="10" stroke-linecap="round"/>${flame(112, 232, 1.5)}${flame(138, 226, 1.900)}${flame(162, 230, 2.100)}${flame(187, 226, 1.900)}${flame(211, 232, 1.500)}
      <path d="M58 60H262V120Q262 190 190 190H130Q58 190 58 120Z" fill="#5d6c75"/><path d="M246 60H262V120Q262 190 190 190H170Q246 184 246 118Z" fill="#46545c"/><rect x="38" y="92" width="244" height="9" rx="4" fill="#74858e"/>
      <path d="M68 60H252V120Q252 180 188 180H132Q68 180 68 120Z" fill="#d8cba8"/><path d="M110 178V76M160 178V76M210 178V76" stroke="#b5d3df" stroke-width="13" stroke-linecap="round"/>
      ${strokes(pts, ['#fffdf8', '#efe6cf', '#f8f3e4'], 6, 6.500)}
      <ellipse cx="160" cy="60" rx="92" ry="9" fill="#9fb0b8"/><ellipse cx="160" cy="72" rx="92" ry="11" fill="#fbf6e8"/>${[110, 160, 210].map(hole).join('')}
      ${bub([[110, 172], [108, 150], [112, 128], [160, 170], [162, 146], [158, 122], [210, 172], [212, 150], [208, 128]])}${steam(108, 58, WHITE, 1)}${steam(212, 58, WHITE, 1)}
      ${tag(160, 22, 'あなが のこる（かにあな）', 160, 71, 12.500)}${tag(292, 144, 'あわ', 213, 150, 13)}${[110, 160, 210].map(x => arrow(x, 86, 0, 16, '#4f86b4', 6)).join('')}${tag(160, 243, 'そこから あわが のぼる', null, null, 12.500)}`);
  }

  // ろうか：よるの だいどころで ひえた ごはん
  add('cook-retro', '320 236', 'ほぐれたでんぷんは、おいておくとみずがぬけて、またぎっしりつまる。これを「ろうか」といい、ボソボソになる', `
    ${bg(236, '#efd0ae')}<rect x="160" width="160" height="236" fill="#7f97b0"/><rect y="150" width="160" height="86" fill="#c9a27c"/><rect y="150" width="160" height="4" fill="#e2c39e"/><rect x="160" y="150" width="160" height="86" fill="#7d7686"/><rect x="160" y="150" width="160" height="4" fill="#9a93a3"/>
    ${lens(76, 64, 52, '#d6e9f2')}${loose(76, 65)}${drops([[56, 45], [96, 44], [74, 65], [40, 64], [110, 66], [58, 84], [92, 85], [77, 105]])}
    ${lens(256, 66, 44)}${tight(256, 66)}${drops([[214, 106, 4.500], [208, 124, 4.500], [230, 124, 4], [219, 140, 4.500]])}
    ${arrow(204, 64, 90, 58, '#c97f3e', 11)}
    ${shadow(76, 192, 44, 5)}${steam(120, 164)}${heap(76, 162, 36, 26, 60, 'white', 4, 4.400)}${bowl(76, 161, .98, RED)}
    ${shadow(256, 192, 44, 5)}${(() => { const q = rnd(41); return `<path d="M221 162C224 146 236 140 256 140S288 146 291 162Z" fill="#cfc8b6"/>${strokes(Array.from({ length: 34 }, () => { const u = q() * 1.7 - .9; return [254 + u * 34, 160 - q() * 20 * Math.sqrt(1 - u * u), q() * 3]; }), ['#ece7da', '#b9b09b', '#ddd6c5'], 4, 3.200)}`; })()}${bowl(256, 161, .98, RED)}
    ${tag(153, 124, 'みずが ぬける', 208, 125, 12)}${tag(76, 214, 'ほぐれて いる', null, null, 13)}${tag(246, 214, 'ろうか：ボソボソ', null, null, 13)}`);

  // ほおん
  add('cook-keepwarm', '320 220', 'すいはんきでほおんするときは、70どくらいにたもつとろうかをおさえられる', `
    ${table(220, 156, '#e8dcc6', '#b98e6c', '#d3ad8c')}<rect x="18" y="52" width="62" height="70" rx="4" fill="${WHITE}"/><rect x="23" y="57" width="52" height="60" fill="#51698a"/><circle cx="60" cy="74" r="8" fill="#f7e7ae"/><path d="M49 57V117M23 87H75" stroke="${WHITE}" stroke-width="3"/>
    ${shadow(160, 176, 74, 7)}<rect x="96" y="82" width="128" height="94" rx="20" fill="#f1ede2"/><path d="M196 82H204Q224 82 224 102V156Q224 176 204 176H186Q202 170 202 150V84Z" fill="#cfc8b8"/>
    <path d="M94 86C94 54 126 46 160 46S226 54 226 86Z" fill="#c9634e"/><path d="M186 48C212 52 226 62 226 86H202C202 70 198 58 186 48Z" fill="#a84c39"/><path d="M112 70Q122 58 142 56" stroke="#e09a8a" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="94" y="84" width="132" height="6" rx="3" fill="#8d9ca4"/><rect x="146" y="80" width="28" height="13" rx="4" fill="#5d6c75"/>
    <rect x="124" y="104" width="68" height="40" rx="7" fill="#33434b"/><rect x="129" y="109" width="58" height="30" rx="4" fill="#bfe0d4"/>${T(158, 131, '70ど', 19, '#2f4a45', 'middle', 700)}<circle cx="136" cy="158" r="6" fill="#e09d62"/><circle cx="158" cy="158" r="6" fill="#a5b7a4"/><circle cx="180" cy="158" r="6" fill="#a5b7a4"/>
    ${shadow(272, 184, 36, 4)}${steam(263, 118)}${heap(272, 152, 29, 24, 52, 'white', 4, 4.200)}${bowl(272, 151, .82)}
    ${tag(160, 24, 'ほおんは 70どくらい', null, null, 14)}${tag(140, 200, 'かたく なるのを おさえる', null, null, 13)}`);

  // すしめしの さとう
  {
    const cube = (x, y) => `<path d="M${x - 7} ${y - 4}L${x} ${y - 8}L${x + 7} ${y - 4}V${y + 5}L${x} ${y + 9}L${x - 7} ${y + 5}Z" fill="#e5ddd0"/><path d="M${x - 7} ${y - 4}L${x} ${y - 8}L${x + 7} ${y - 4}L${x} ${y}Z" fill="${WHITE}"/><path d="M${x} ${y}L${x + 7} ${y - 4}V${y + 5}L${x} ${y + 9}Z" fill="#c9bfae"/>`;
    const pair = [[74, 51], [128, 51], [190, 51], [240, 51], [76, 90], [134, 90], [192, 90], [244, 90]];
    add('cook-sugar', '320 240', 'すしめしにさとうをいれると、さとうがみずとつよくむすびつき、でんぷんがかかえたみずをそとにだしにくくする。だからかたくなりにくい', `
      ${table(240, 148, '#b9cdb4', '#a9765a', '#c49274')}
      ${shadow(160, 224, 98, 8)}<path d="M66 172H254L246 222H74Z" fill="#d9b382"/><path d="M222 172H254L246 222H218Z" fill="#b98f5c"/><path d="M69 204H251L249.500 212H70.500Z" fill="#c9a23e"/><ellipse cx="160" cy="172" rx="94" ry="17" fill="#ead0a6"/><ellipse cx="160" cy="173" rx="85" ry="13" fill="#e9e2cc"/>${(() => { const q = rnd(9); return strokes(Array.from({ length: 80 }, () => { const a = q() * 6.28, d = Math.sqrt(q()); return [158 + Math.cos(a) * d * 78, 171 + Math.sin(a) * d * 10, q() * 3]; }), TONE.white, 4, 4); })()}
      <path d="M60 116L150 168L264 116Z" fill="${WHITE}" opacity=".5"/>
      <rect x="33" y="13" width="254" height="112" rx="48" fill="#5d6c75"/><rect x="37" y="17" width="246" height="104" rx="44" fill="#d6e9f2"/>
      ${line('M54 71q21 -13 42 0t42 0t42 0t42 0t42 0M72 32q18 -12 36 0t36 0t36 0t36 0t36 0M80 109q18 -12 36 0t36 0t36 0t36 0t18 0', 6)}
      ${pair.map(([x, y]) => `<path d="M${x} ${y}h13" stroke="#4f86b4" stroke-width="3"/>${drop(x, y, 6, 0, '#4f86b4')}${cube(x + 15, y)}`).join('')}
      ${tag(36, 146, 'みず', 76, 91, 12.500)}${tag(142, 142, 'さとう', 149, 94, 12.500)}${tag(270, 146, 'でんぷん', 222, 71, 12.500)}${T(160, 201, 'さとうが みずを はなさない', 13, '', 'middle', 700)}`);
  }

  // かにあなを さがす
  add('cook-look-kaniana', '320 236', 'たきあがったら、おとながふたをあけたところを、ゆげからすこしはなれてみる。ごはんのひょうめんに、ぽつぽつとかにあながあいているかさがす', `
    ${table(236, 128, '#cfdfe2', '#d0ab84', '#e6c9a5')}<rect x="180" y="26" width="60" height="50" rx="3" fill="${WHITE}"/><rect x="184" y="30" width="52" height="42" fill="#f2e3b4"/><path d="M210 30V72" stroke="${WHITE}" stroke-width="3"/>
    ${person(52, 176, 2.700, { top: '#5f9f7f', hair: '#4a3a30', legs: false, arm: '<path d="M-6 -21L-9 -13" stroke="#4b8467" stroke-width="3.600" stroke-linecap="round"/><path d="M6 -21.500L15 -19" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="16.500" cy="-18.800" r="1.900" fill="#f3cfae"/>' })}
    <path d="M0 146H320V236H0Z" fill="#d0ab84"/><rect y="146" width="320" height="4" fill="#e6c9a5"/>
    ${shadow(142, 218, 78, 7)}<path d="M84 154C80 120 88 104 100 100C116 96 178 96 192 106C202 114 206 134 202 154Z" fill="#a84c39"/><path d="M94 152C90 126 96 112 106 109C120 105 172 105 184 113C192 120 194 136 192 152Z" fill="#d5dadb"/>
    <path d="M72 158H214V194Q214 218 188 218H98Q72 218 72 194Z" fill="#c9634e"/><path d="M190 158H214V194Q214 218 188 218H170Q190 214 190 194Z" fill="#a84c39"/><ellipse cx="143" cy="158" rx="71" ry="26" fill="#8d9ca4"/><ellipse cx="143" cy="158" rx="63" ry="22" fill="#5d6c75"/><ellipse cx="143" cy="161" rx="60" ry="19" fill="#fbf6e8"/>
    ${(() => { const q = rnd(21); return strokes(Array.from({ length: 70 }, () => { const a = q() * 6.28, d = Math.sqrt(q()); return [141 + Math.cos(a) * d * 54, 160 + Math.sin(a) * d * 15, q() * 3]; }), ['#fffdf8', '#e9e0c8', '#f3ecd8'], 4, 3.600); })()}
    ${[[108, 156], [132, 150], [160, 153], [182, 162], [122, 170], [150, 166], [167, 173], [97, 166]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.500" ry="2.600" fill="#8f7450"/>`).join('')}
    ${steam(122, 142, WHITE, 3)}<path d="M132 112c-8 -10 8 -16 0 -28M156 112c-8 -10 8 -16 0 -28" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    ${person(284, 234, 2, { top: '#e0b04a', long: true, hair: '#6b4a35' })}
    ${tag(140, 70, 'ゆげ', null, null, 13)}${tag(264, 130, 'はなれて みる', null, null, 13)}${tag(140, 200, 'かにあな', 150, 166, 13)}`);

  // ビニールハウスの なえ
  {
    const tray = (x, y, w, h, n, c = 1) => { let a = '', b = ''; for (let i = 0; i < n; i++) { const X = f1(x + w * (i + .5) / n), k = i % 3; a += i % 2 ? `M${X} ${y}q${k - 1} ${-h * .6} ${(k - 1) * 3} ${-h - k * 2}` : ''; b += i % 2 ? '' : `M${X} ${y}q${1 - k} ${-h * .6} ${(1 - k) * 3} ${-h - k * 2}`; } return `<path d="${a}" stroke="#5f9a4c" stroke-width="${2.6 * c}" fill="none" stroke-linecap="round"/><path d="${b}" stroke="#8cc063" stroke-width="${2.6 * c}" fill="none" stroke-linecap="round"/><path d="M${x} ${y - 2}h${w}v${7 * c}h-${w}z" fill="#4f7fa8"/><path d="M${x} ${y - 2}h${w}v${2 * c}h-${w}z" fill="#6b4a35"/>`; };
    add('rt-seedling', '320 226', 'たねもみをはこにまき、ビニールハウスでやく1かげつなえをそだてる', `
      ${bg(226, '#cfe6ee')}<path d="M0 226V96C20 -26 300 -26 320 96V226Z" fill="#e8f3f2"/><path d="M116 132V96C122 62 198 62 204 96V132Z" fill="#bfe0ea"/><path d="M116 116Q160 100 204 116V132H116Z" fill="#a9c79a"/>
      <path d="M0 132H320V226H0Z" fill="#b8946a"/><path d="M128 132H192L236 226H84Z" fill="#d3b58c"/>
      <path d="M4 226V96C24 -20 296 -20 316 96V226M50 160V96C62 14 258 14 270 96V160M86 140V96C96 40 224 40 234 96V140M116 132V96C122 62 198 62 204 96V132" stroke="#a9b9c0" stroke-width="4" fill="none"/><path d="M160 8V71M44 36L128 80M276 36L192 80" stroke="#a9b9c0" stroke-width="3"/><path d="M26 84Q36 44 66 26" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
      ${tray(76, 142, 46, 9, 14, .6)}${tray(198, 142, 46, 9, 14, .6)}${tray(50, 160, 64, 14, 18, .8)}${tray(206, 160, 64, 14, 18, .8)}${tray(212, 190, 104, 24, 26, 1.150)}
      <path d="M10 186H112L104 214H-4Z" fill="#4f7fa8"/><path d="M12 188H108L101 209H2Z" fill="#6b4a35"/>${(() => { const q = rnd(17); return strokes(Array.from({ length: 34 }, () => { const v = q(); return [14 - v * 7 + q() * 84, 191 + v * 15, q() * 1.2 - .6]; }), ['#e6c069', '#cf9f3f'], 4, 3); })()}<path d="M-4 214H104V220H-4Z" fill="#3f688c"/>
      
      ${tag(150, 178, 'たねもみ', 88, 196, 12.500)}${tag(160, 30, 'ハウスで やく 1かげつ', null, null, 13.500)}${tag(240, 210, 'なえ', 250, 176, 12.500)}`);
  }

  // たうえ：なえの おおきさと 1かぶ
  {
    const leafy = (x, y, h, c = '#6fa84f', w = 5) => `<path d="M${x} ${y}V${y - h}M${x} ${y - h * .5}Q${x + h * .1} ${y - h * .75} ${x + h * .32} ${f1(y - h * .86)}M${x} ${y - h * .3}Q${x - h * .1} ${f1(y - h * .56)} ${x - h * .32} ${f1(y - h * .64)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const clump = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0Q-6 -26 -17 -44M3 0Q6 -26 18 -42M-1 0Q-2 -30 -7 -54" stroke="#5f9a4c" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M1 0Q2 -30 1 -52M2 0Q4 -30 10 -52" stroke="#8cc063" stroke-width="3.600" fill="none" stroke-linecap="round"/></g>`;
    const water = '#a9cfe0';
    add('rt-planting', '320 240', 'ながさ12〜13センチ、はが3〜4まいになったなえを、4〜5ほんまとめて1かぶにしてうえる', `
      ${bg(240, '#dcebee')}${sun(296, 26, 11)}${cloud(196, 26, .7)}<path d="M0 66Q80 34 170 58T320 48V90H0Z" fill="#a9c79a"/><rect y="78" width="320" height="8" fill="#7fae5c"/>
      <rect y="86" width="320" height="110" fill="${water}"/><path d="M150 96H200M240 104H300M30 100H74M206 128H250M120 116H150" stroke="#d6ebf3" stroke-width="3" stroke-linecap="round"/>
      ${[158, 188, 218, 248, 278, 308].map(x => clump(x, 104, .26)).join('')}${[166, 208, 250, 292].map(x => clump(x, 130, .42)).join('')}
      <path d="M0 184Q160 178 320 184V240H0Z" fill="#8f6f4a"/><path d="M0 184Q160 178 320 184V190Q160 184 0 190Z" fill="#a8865e"/>
      <rect x="12" y="34" width="118" height="164" rx="12" fill="#f3e3c0"/>
      <rect x="22" y="44" width="16" height="120" fill="#e0b04a"/><path d="M38 154H28M38 145.800h-6M38 137.600h-6M38 129.400h-6M38 121.200h-6M38 113H28M38 104.800h-6M38 96.600h-6M38 88.400h-6M38 80.200h-6M38 72H28M38 63.800h-6M38 55.600h-6M38 47.400h-6" stroke="#7a5a2a" stroke-width="1.300"/>
      <path d="M40 154H108" stroke="#b99f74" stroke-width="1.500" stroke-dasharray="3 3"/><path d="M40 51.500H76" stroke="#b99f74" stroke-width="1.500" stroke-dasharray="3 3"/>
      <path d="M78 154q-8 8 -12 18M78 154q0 10 2 20M78 154q8 6 13 16" stroke="#d9c39a" stroke-width="3" fill="none" stroke-linecap="round"/>${leafy(78, 154, 101)}<path d="M78 154V108" stroke="#8cc063" stroke-width="7" stroke-linecap="round"/><path d="M78 92Q84 74 100 66" stroke="#8cc063" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${arrow(166, 158, 90, 26, '#c97f3e', 10)}
      ${clump(206, 190, 1.250)}${clump(278, 190, 1.250)}<path d="M206 190l-7 14M206 190l1 17M206 190l8 13M278 190l-7 14M278 190l1 17M278 190l8 13" stroke="#e0cda6" stroke-width="2" stroke-linecap="round"/>
      ${tag(82, 20, 'ながさ 12〜13センチ', null, null, 12)}${tag(72, 188, 'はが 3〜4まい', null, null, 12)}${tag(242, 222, '4〜5ほんで 1かぶ', null, null, 13)}`);
  }
})();
