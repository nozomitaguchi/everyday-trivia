// 場面の図 たべもの その6：とうふ・らっかせい・ゼリー・チョコレートの各話の1枚目
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const each = (a, f) => a.map(f).join('');
  // とうふ。(x, y) は正面の左上、d はおくゆき
  const tofu = (x, y, w, h, d) => `<path d="M${x} ${y}L${x + d} ${y - d * 0.8}H${x + w + d}L${x + w} ${y}Z" fill="${WHITE}"/><path d="M${x} ${y}H${x + w}V${y + h}H${x}Z" fill="#f4eddc"/><path d="M${x + w} ${y}L${x + w + d} ${y - d * 0.8}V${y + h - d * 0.8}L${x + w} ${y + h}Z" fill="#d9cfb6"/>`;
  const bean = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="8" ry="6.500" fill="#d3ac62"/><ellipse cx="-1" cy="-1" rx="6.600" ry="5" fill="#ecd08c"/><path d="M-2 2.500h5" stroke="#96713a" stroke-width="1.500" stroke-linecap="round"/></g>`;
  // にがりの びん。(x, y) は底のまんなか、高さ 44
  const bottle = (x, y, r = 0, s = 1, cap = true) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-6 -36H6V-30Q13 -27 13 -20V-3Q13 0 10 0H-10Q-13 0 -13 -3V-20Q-13 -27 -6 -30Z" fill="#dbeaf0"/><path d="M-13 -18H13V-3Q13 0 10 0H-10Q-13 0 -13 -3Z" fill="#8fb6d3"/><path d="M7 -29Q13 -27 13 -20V-3Q13 0 10 0H5Q8 -10 7 -29Z" fill="#6a98bd" opacity=".7"/>${cap ? '<rect x="-7" y="-43" width="14" height="8" rx="2" fill="#c9634e"/>' : '<path d="M-7 -38H7V-34H-7Z" fill="#a9c9d8"/>'}</g>`;
  const POD = 'M-47 0C-47 -25 -24 -29 -9 -18C0 -12 6 -12 13 -17C28 -28 50 -22 50 0S28 28 13 17C6 12 0 12 -9 18C-24 29 -47 25 -47 0Z';
  const pod = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${POD}" fill="#dfc088"/><path d="M50 0C50 22 28 28 13 17C6 12 0 12 -9 18C-24 29 -47 25 -47 0C-38 14 -22 14 -9 6C0 1 8 2 16 6C28 12 42 12 50 0Z" fill="#c09c60"/><path d="M-40 -8Q-26 -14 -10 -7T14 -7T42 -9M-43 3Q-26 0 -8 2T16 2T46 2M-30 -20Q-36 0 -28 19M-16 -20Q-20 0 -14 18M20 -19Q17 0 22 19M36 -18Q40 0 35 18" stroke="#b08a4e" stroke-width="1.800" fill="none" stroke-linecap="round"/></g>`;
  const nut = (x, y, r = 0, s = 1, c = '#b5654a', d = '#8f4a34', l = '#d98f74') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="9" ry="7" fill="${d}"/><ellipse cx="-1" cy="-1" rx="7.600" ry="5.600" fill="${c}"/><ellipse cx="-3.500" cy="-3" rx="2.800" ry="1.600" fill="${l}"/></g>`;
  // ゼリー。(x, y) は底のまんなか、幅80・高さ60
  const jelly = (x, y, s = 1, c = ['#d9635c', '#b8453f', '#e88c82', '#ee9f95']) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-42 0L-34 -52Q-32 -60 -22 -60H22Q32 -60 34 -52L42 0Q34 6 0 6T-42 0Z" fill="${c[0]}"/><path d="M16 -60H22Q32 -60 34 -52L42 0Q38 4 20 5.500Q24 -28 16 -60Z" fill="${c[1]}"/><path d="M-42 0L-34 -52Q-32 -60 -22 -60H-18Q-24 -28 -22 5.500Q-38 4 -42 0Z" fill="${c[2]}"/><ellipse cy="-56" rx="28" ry="5" fill="${c[3]}"/><path d="M-30 -42L-33 -18" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".75"/></g>`;
  const plate = (x, y, r) => `${shadow(x, y + 7, r, r * 0.13)}<ellipse cx="${x}" cy="${y + 3}" rx="${r}" ry="${r * 0.17}" fill="#c3d2d8"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.17}" fill="${WHITE}"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.76}" ry="${r * 0.11}" fill="#e2eaec"/>`;
  const steam = (xs, y) => each(xs, x => `<path d="M${x} ${y}q-6 -6 0 -12t0 -12" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>`);
  const bone = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-20 -5H20C18 -14 30 -16 31 -7C38 -5 38 5 31 7C30 16 18 14 20 5H-20C-18 14 -30 16 -31 7C-38 5 -38 -5 -31 -7C-30 -16 -18 -14 -20 -5Z" fill="#f7efdc"/><path d="M-20 1H20C20 4 34 8 35 1C37 5 34 7 31 7C30 16 18 14 20 5H-20C-18 14 -30 16 -31 7C-33 6 -35 5 -35.500 2C-30 6 -20 5 -20 1Z" fill="#dccfae"/></g>`;
  const box2 = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;

  // ---------- とうふが かたまる わけ ----------
  {
    const glass = (x, liq) => `${shadow(x + 62, 183, 58, 5)}<path d="M${x} 62H${x + 124}L${x + 116} 174Q${x + 115} 182 ${x + 107} 182H${x + 17}Q${x + 9} 182 ${x + 8} 174Z" fill="#dff0f4"/><path d="M${x + 5} 76H${x + 119}L${x + 112} 171Q${x + 111} 177 ${x + 105} 177H${x + 19}Q${x + 13} 177 ${x + 12} 171Z" fill="${liq}"/>`;
    const sq = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-11 0q5.500 -7 11 0t11 0" stroke="#d9a63a" stroke-width="4.200" fill="none" stroke-linecap="round"/>`;
    // はちのす形の あみ
    const V = {}, E = [], ox = 200, oy = 88, a = 15.500, b = 14;
    const pt = (i, j) => [ox + i * a, oy + j * b * 1.500 + ((i + j) % 2 ? b * 0.500 : 0)];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) { const p = pt(i, j); V[[i, j]] = p; if (i < 6) E.push([p, pt(i + 1, j)]); if (j < 3 && (i + j) % 2) E.push([p, pt(i, j + 1)]); }
    const strand = ([[x1, y1], [x2, y2]]) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, nx = (y2 - y1) * 0.350, ny = (x1 - x2) * 0.350; return `M${x1} ${y1}Q${(x1 * 0.700 + mx * 0.300 + nx).toFixed(1)} ${(y1 * 0.700 + my * 0.300 + ny).toFixed(1)} ${mx} ${my}T${x2} ${y2}`; };
    add('tofu-making', '320 230', 'にがりのマグネシウムがはしになって、とうにゅうのなかのたんぱくしつどうしをつなぎ、あみになってかたまる', `
      ${room(230, 168, '#e4ecdf', '#cfa676')}<rect y="204" width="320" height="26" fill="#dcb888"/>
      ${glass(12, '#fbf5e4')}<path d="M110 76H131L124 171Q123 177 117 177H100Q110 140 110 76Z" fill="#eee4c9"/><ellipse cx="74" cy="76" rx="57" ry="5" fill="${WHITE}"/>
      ${each([[40, 96, 12], [78, 92, -20], [112, 104, 30], [52, 122, -35], [88, 122, 8], [36, 150, 20], [68, 152, -12], [104, 146, -40], [84, 168, 10]], ([x, y, r]) => sq(x, y, r))}
      ${glass(184, '#f6eed8')}<path d="M190 76H302L297 82H196Z" fill="${WHITE}"/>
      <path d="${E.map(strand).join('')}" stroke="#d9a63a" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${each(Object.values(V), ([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#7a6cb0"/><circle cx="${x - 1.200}" cy="${y - 1.200}" r="1.400" fill="#c3bbe2"/>`)}
      <path d="M22 70L28 160M194 70L200 160" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      ${bottle(158, 22, -118, 0.900, false)}${drop(122, 50, 3)}${drop(121, 64, 3)}
      ${arrow(178, 126, 90, 26, '#e09d62', 8)}
      ${tag(54, 28, 'たんぱくしつ', 78, 90)}${tag(160, 104, 'にがり')}
      ${tag(251, 44, 'マグネシウム（はし）', V[[3, 0]][0], V[[3, 0]][1], 11.500)}
      ${T(74, 216, 'さらさらの とうにゅう', 12.500)}${T(246, 216, 'あみに なって かたまる', 12.500)}`);
  }

  // ---------- とうふの ざいりょう ----------
  add('tofu-soybeans', '320 230', 'とうふのざいりょうは、だいずと、みずと、にがりなどのぎょうこざい', `
    ${room(230, 118, '#f3e6d6', '#cfa676')}<rect y="114" width="320" height="8" fill="#e6c79c"/><rect y="180" width="320" height="50" fill="#dcb888"/>
    <rect x="98" y="14" width="124" height="74" rx="3" fill="${WHITE}"/><rect x="104" y="20" width="112" height="62" fill="#cfe5ec"/><path d="M104 62Q132 52 160 60T216 56V82H104Z" fill="#a9c79a"/>${cloud(134, 38, 0.6)}<path d="M160 20V82" stroke="${WHITE}" stroke-width="4"/>
    <rect x="16" y="60" width="62" height="5" fill="#b98f62"/><path d="M24 60V44Q24 40 28 40H38Q42 40 42 44V60Z" fill="#c9634e"/><path d="M50 60V48H66V60Z" fill="#8fb6d3"/><rect x="244" y="60" width="62" height="5" fill="#b98f62"/>${plant(262, 60)}<path d="M282 60Q276 48 286 44H294Q302 48 298 60Z" fill="#e5b844"/>
    ${shadow(44, 168, 36, 5)}<path d="M8 126H80Q78 166 58 166H30Q10 166 8 126Z" fill="#c9634e"/><path d="M64 126H80Q78 166 58 166H46Q64 158 64 126Z" fill="#a84c39"/><ellipse cx="44" cy="126" rx="36" ry="10" fill="#d98472"/><ellipse cx="44" cy="127" rx="31" ry="7.500" fill="#8f4a34"/>${each([[22, 127, 10], [36, 122, -20], [52, 122, 14], [66, 127, -8], [30, 131, 0], [46, 131, 12], [59, 131, -14], [43, 114, 6]], ([x, y, r]) => bean(x, y, r))}
    ${shadow(128, 168, 26, 4)}<path d="M104 106H152L147 162Q146 167 141 167H115Q110 167 109 162Z" fill="#e8f2f4"/><path d="M107 122H149L145 160Q144 164 140 164H116Q112 164 111 160Z" fill="#8dc3dc"/><path d="M140 122H149L145 160Q144 164 140 164H130Q139 150 140 122Z" fill="#6aa5c4"/><ellipse cx="128" cy="122" rx="21" ry="4" fill="#b9dcea"/><path d="M114 128L117 154" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    ${shadow(200, 168, 18, 3)}${bottle(200, 168, 0, 1.250)}
    <path d="M92 136V152M84 144H100M170 136V152M162 144H178" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>${arrow(246, 145, 90, 18, '#c9634e', 8)}
    ${shadow(282, 170, 36, 5)}<path d="M248 158H316Q313 170 302 170H262Q251 170 248 158Z" fill="#6a98bd"/><path d="M248 158H316L314 162H250Z" fill="#8fb6d3"/>${tofu(256, 128, 42, 31, 11)}
    ${T(44, 204, 'だいず', 14)}${T(128, 204, 'みず', 14)}${T(200, 204, 'にがり', 14)}${T(282, 204, 'とうふ', 14)}`);

  // ---------- こうじょう ----------
  {
    const belt = y => `<rect y="${y}" width="320" height="5" fill="#8fa3ad"/><rect y="${y + 5}" width="320" height="14" fill="#5d6c75"/>${each([20, 60, 100, 140, 180, 220, 260, 300], x => `<circle cx="${x}" cy="${y + 12}" r="5" fill="#a9b9c0"/><circle cx="${x}" cy="${y + 12}" r="1.800" fill="#5d6c75"/>`)}`;
    const pack = (x, y, inner, lid) => `<path d="M${x - 40} ${y - 34}H${x + 40}L${x + 34} ${y}H${x - 34}Z" fill="#cfe5ec"/>${inner}<path d="M${x + 30} ${y - 34}H${x + 40}L${x + 34} ${y}H${x + 24}Z" fill="#8fb6c8" opacity=".4"/><path d="M${x - 33} ${y - 28}L${x - 29} ${y - 6}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".8"/>${lid ? `<rect x="${x - 43}" y="${y - 38}" width="86" height="5" rx="2" fill="${lid}"/>` : `<rect x="${x - 43}" y="${y - 36}" width="86" height="4" rx="2" fill="#e8f2f4"/>`}`;
    add('tofu-factory', '320 300', 'ふつうのとうふはかためてからきってパックにいれる。じゅうてんどうふはパックにいれてふたをしてからかためる', `
      ${bg(300, '#e3eef0')}<rect y="150" width="320" height="150" fill="#f3e6d6"/>
      <path d="M0 30H320M0 60H320M40 0V104M120 0V104M200 0V104M280 0V104" stroke="#d3e3e7" stroke-width="1.500"/><path d="M0 180H320M0 210H320M40 150V254M120 150V254M200 150V254M280 150V254" stroke="#ead9c4" stroke-width="1.500"/>
      ${belt(104)}<rect y="123" width="320" height="27" fill="#c3d2d8"/>${belt(254)}<rect y="273" width="320" height="27" fill="#d8bd97"/>
      ${tofu(20, 72, 58, 26, 10)}<path d="M12 68H16V100H82V68H86V104H12Z" fill="#a9785a"/><path d="M12 82H86V104H12Z" fill="#c4946c"/><path d="M12 82H86V86H12Z" fill="#dbb08a"/>${each([26, 40, 54, 68], x => `<circle cx="${x}" cy="95" r="2" fill="#8a6343"/>`)}
      ${tofu(118, 74, 20, 30, 9)}${tofu(143, 74, 20, 30, 9)}${tofu(168, 74, 20, 30, 9)}<path d="M160 42H168V74L164 92L160 74Z" fill="#b7c5cc"/><path d="M165 42H168V74L164 92Z" fill="#8fa3ad"/><rect x="159" y="22" width="10" height="22" rx="3" fill="#4a5257"/>
      ${pack(266, 104, `<path d="M229 95L232 104H300L303.500 80H227Z" fill="#a9d3e3"/>${tofu(242, 82, 40, 19, 8)}`)}
      ${next(98, 88)}${next(207, 88)}
      <path d="M42 150H60V168L55 184H47L42 168Z" fill="#a9b9c0"/><path d="M54 150H60V168L55 184H51Z" fill="#8fa3ad"/><path d="M49 184H53V232H49Z" fill="${WHITE}"/>
      ${pack(51, 254, `<path d="M13 231H89L85 254H17Z" fill="#fbf5e4"/><ellipse cx="51" cy="231" rx="37" ry="3" fill="${WHITE}"/>`)}<path d="M49 180H53V231H49Z" fill="${WHITE}"/>
      ${pack(152, 254, '<path d="M113 222H191L186 254H118Z" fill="#fbf5e4"/>', '#e09d62')}<path d="M122 192H182V200H122Z" fill="#8fa3ad"/><rect x="146" y="150" width="12" height="43" fill="#a9b9c0"/><path d="M154 150H158V193H154Z" fill="#7b8e98"/>${arrow(134, 213, 180, 7, '#c97f3e', 5)}${arrow(170, 213, 180, 7, '#c97f3e', 5)}
      <path d="M212 210H312V246Q312 254 304 254H220Q212 254 212 246Z" fill="#8fa3ad"/><path d="M218 214H306V248H218Z" fill="#8dc3dc"/>${pack(262, 246, '<path d="M224 215H300L295 246H229Z" fill="#f4eddc"/>', '#e09d62')}<path d="M218 218q11 -5 22 0t22 0t22 0t22 0V248H218Z" fill="#8dc3dc" opacity=".22"/>${steam([238, 262, 286], 200)}
      ${next(98, 238)}${next(200, 238)}
      ${tag(40, 18, 'ふつう', null, null, 13, INK)}${T(49, 142, 'かためる', 13)}${T(153, 142, 'きる', 13)}${T(266, 142, 'パックへ', 13)}
      ${tag(103, 168, 'じゅうてん', null, null, 13)}${T(51, 291, 'パックへ', 13)}${T(152, 291, 'ふたを する', 13)}${T(262, 291, 'なかで かためる', 13)}`);
  }

  // ---------- とうふの れきし ----------
  {
    const H = 52, C = ['#e9d3ac', '#f2e2c4', '#ecd2b8', '#f5e6d3', '#dfe7cf', '#ebf0de', '#d3e6ec', '#e5f0f3'];
    const rows = [
      ['10せいき', '「とうふ」の じが ほんに でる', '（ちゅうごく『せいいろく』）', `<path d="M-26 14V-14Q-13 -20 0 -13Q13 -20 26 -14V14Q13 8 0 15Q-13 8 -26 14Z" fill="#fdf6e3"/><path d="M0 -13Q13 -20 26 -14V14Q13 8 0 15Z" fill="#eadcb9"/><path d="M-28 16V-10L-26 -10V14Q-13 8 0 15Q13 8 26 14V-10H28V16Q14 12 0 18Q-14 12 -28 16Z" fill="#7d5a44"/><path d="M-19 -10V5M-14 -11V2M-9 -11V6M8 -11V6M13 -11V3" stroke="#6b5a4c" stroke-width="1.800" stroke-dasharray="3 1.500"/><path d="M31 -20L20 4" stroke="#b0835a" stroke-width="3" stroke-linecap="round"/><path d="M21 2L18 10L24 5Z" fill="#2f3336"/>`],
      ['1183', 'にほんで いちばん ふるい きろく', '（かすがたいしゃの にっき）', `<path d="M-30 18H30V14H-30Z" fill="#b8ab93"/><rect x="-22" y="-2" width="44" height="16" fill="${WHITE}"/><path d="M-22 -2V14M-8 -2V14M8 -2V14M22 -2V14M-22 0H22M-22 9H22" stroke="#c9512f" stroke-width="3"/><path d="M-34 0Q-22 -4 -14 -18H14Q22 -4 34 0Q18 -3 0 -3T-34 0Z" fill="#7a5a44"/><path d="M4 -18H14Q22 -4 34 0Q22 -3 10 -3Z" fill="#5f4433"/><path d="M-16 -18H16" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>`],
      ['1782', 'りょうりの ほん', '『とうふひゃくちん』', `<path d="M-26 -18H2L6 -14V18H-22L-26 14Z" fill="#33526c"/><path d="M-26 -18H2V14H-26Z" fill="#4f7fa8"/><rect x="-14" y="-15" width="9" height="22" fill="${WHITE}"/><path d="M-22 -18V14M-26 -10H-22M-26 -2H-22M-26 6H-22" stroke="#dbe7ee" stroke-width="1.300"/><path d="M4 6H34Q32 19 24 19H14Q6 19 4 6Z" fill="#8e3b30"/><path d="M26 6H34Q32 19 24 19H20Q26 14 26 6Z" fill="#6f2c24"/>${tofu(10, -1, 13, 8, 5)}`],
      ['1842', 'まちぶぎょうしょが 1ちょうの', 'おおきさを きめる', `${tofu(-22, -4, 38, 20, 10)}<path d="M-28 19H22V23H-28Z" fill="#c4946c"/><path d="M-27 19v2.500M-20 19v2.500M-13 19v2.500M-6 19v2.500M1 19v2.500M8 19v2.500M15 19v2.500" stroke="#6b4a35" stroke-width="1"/><path d="M-22 -19H16M-19 -22L-22 -19L-19 -16M13 -22L16 -19L13 -16" stroke="#c9634e" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
      ['1960', 'とうふを つくる ところが', 'いちばん おおい（やく 5まん）', each([[-21, '#6a98bd', '#4f7fa8'], [0, '#c9634e', '#a84c39'], [21, '#5f9f7f', '#46806a']], ([x, c, d]) => `<path d="M${x - 9} -6H${x + 9}V18H${x - 9}Z" fill="#fbf1dc"/><path d="M${x - 11} -5L${x} -17L${x + 11} -5Z" fill="#8a7a69"/><path d="M${x} -17L${x + 11} -5H${x + 3}Z" fill="#6f6052"/><path d="M${x - 8} -3H${x + 8}V5H${x - 8}Z" fill="${c}"/><path d="M${x + 3} -3H${x + 8}V5H${x + 3}Z" fill="${d}"/><rect x="${x - 6}" y="11" width="12" height="7" fill="#b0835a"/><rect x="${x - 4}" y="8" width="8" height="4" fill="${WHITE}"/>`)],
      ['1965', 'ジー・ディー・エルで', 'ふくろの とうふ', `<path d="M-24 -10Q-28 4 -23 16Q0 22 23 16Q28 4 24 -10Q0 -15 -24 -10Z" fill="#c4dfe8"/><path d="M-19 -6Q-22 4 -18 12Q0 16 18 12Q22 4 19 -6Q0 -10 -19 -6Z" fill="${WHITE}"/><path d="M12 -8Q17 -7 19 -6Q22 4 18 12Q12 14 6 14Q14 4 12 -8Z" fill="#e3dac2"/><path d="M-28 -12L-24 -17H24L28 -12L24 -8H-24Z" fill="#8fb6c8"/><path d="M-15 0V8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
      ['1985', 'ながもちの とうふを', 'アメリカで', `<g transform="translate(-6 0)"><path d="M-24 -10L-18 -16H10L4 -10Z" fill="#dcebee"/><path d="M-24 -10H4V18H-24Z" fill="#6a98bd"/><path d="M4 -10L10 -16V12L4 18Z" fill="#4f7fa8"/><rect x="-24" y="-3" width="28" height="14" fill="${WHITE}"/>${tofu(-17, 2, 11, 7, 3)}<path d="M18 -18V18" stroke="#8a7a69" stroke-width="2"/><path d="M19 -18H38V-4H19Z" fill="${WHITE}"/><path d="M19 -16.500H38M19 -11.500H38M19 -6.500H38" stroke="#c9634e" stroke-width="2.200"/><path d="M19 -18H27V-10H19Z" fill="#4f6f9c"/></g>`],
      ['2018', 'じょうおんで おける', 'とうふの きまり', `<rect x="-32" y="-22" width="64" height="42" rx="2" fill="#c4946c"/><rect x="-28" y="-18" width="56" height="34" fill="#f3e6d6"/><rect x="-28" y="11" width="56" height="5" fill="#dbb08a"/>${each([[-24, '#5f9f7f', '#46806a'], [-7, '#6a98bd', '#4f7fa8'], [10, '#e5b844', '#c4972c']], ([x, c, d]) => `<path d="M${x} -8H${x + 14}V11H${x}Z" fill="${c}"/><path d="M${x + 10} -8H${x + 14}V11H${x + 10}Z" fill="${d}"/><rect x="${x + 2}" y="-3" width="8" height="8" fill="${WHITE}"/>`)}`],
    ];
    add('tofu-history', '320 416', 'とうふのれきし。10せいきにちゅうごくのほんにじがでる、1183ねんにほんのきろく、1782ねんとうふひゃくちん、1842ねんおおきさのきまり、1960ねんとうふをつくるところがいちばんおおい、1965ねんジー・ディー・エル、1985ねんながもちのとうふ、2018ねんじょうおんのきまり', `
      ${each(C, (c, i) => box2(0, i * H, 320, H, c))}
      <path d="M38 0${each(C, (c, i) => `Q${i % 2 ? 22 : 54} ${i * H + 26} 38 ${(i + 1) * H}`)}" stroke="#b98f62" stroke-width="13" fill="none" opacity=".55"/><path d="M38 0${each(C, (c, i) => `Q${i % 2 ? 22 : 54} ${i * H + 26} 38 ${(i + 1) * H}`)}" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 5" fill="none"/>
      ${each(rows, ([y, a, b, art], i) => `<g transform="translate(108 ${i * H + 26}) scale(.87)">${art}</g>${tag(40, i * H + 26, y, null, null, i ? 12.500 : 11.500)}${T(143, i * H + 23, a, 11.500, '', 'start')}${T(143, i * H + 40, b, 11.500, '', 'start')}`)}`);
  }

  // ---------- とうふの ことば ----------
  add('tofu-words', '320 230', 'とうふのふはやわらかいかたまり、1ちょうはもとは2こ、おからはまめのから', `
    ${bg(230, '#f0dfc4')}<rect y="0" width="320" height="8" fill="#7d5a44"/>${each([0, 1, 2, 3, 4], i => `<path d="M${i * 64 + 2} 8H${i * 64 + 62}V40Q${i * 64 + 32} 45 ${i * 64 + 2} 40Z" fill="#4f7fa8"/><path d="M${i * 64 + 48} 8H${i * 64 + 62}V40L${i * 64 + 48} 42Z" fill="#426c91"/>`)}
    ${each([0, 1, 2, 3, 4], i => `<path d="M${i * 64 + 24} 22h13v11h-13zM${i * 64 + 24} 22l4 -4h13l-4 4z" fill="${WHITE}"/>`)}
    <rect y="140" width="320" height="90" fill="#c4946c"/><rect y="140" width="320" height="7" fill="#dbb08a"/><rect y="164" width="320" height="4" fill="#a9785a"/>
    ${shadow(56, 145, 48, 5)}<path d="M10 134H102Q98 146 86 146H26Q14 146 10 134Z" fill="#6a98bd"/><path d="M10 134H102L100 138H12Z" fill="#8fb6d3"/>
    <path d="M22 100Q24 92 34 88H92Q82 92 80 100Z" fill="${WHITE}"/><path d="M22 100Q36 99 44 100Q52 110 60 100Q70 99 80 100Q86 118 80 135H24Q16 118 22 100Z" fill="#f4eddc"/><path d="M80 100Q82 92 92 88Q98 106 91 124L80 135Q86 118 80 100Z" fill="#d9cfb6"/>
    <path d="M52 104V72" stroke="#e8b993" stroke-width="11" stroke-linecap="round"/><path d="M50.500 103V72" stroke="#f3cfae" stroke-width="8" stroke-linecap="round"/><path d="M42 74Q40 56 54 54H76V72Q66 80 58 76Z" fill="#f3cfae"/><path d="M58 76Q66 80 76 72V66Q66 72 58 70Z" fill="#e8b993"/><path d="M74 52L90 48V76L74 74Z" fill="#c9634e"/>
    <path d="M12 104Q7 114 11 126M102 98Q107 108 103 120" stroke="#e09d62" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${shadow(161, 146, 46, 5)}<path d="M116 138H208L204 146H120Z" fill="#a9785a"/><path d="M116 134H208V139H116Z" fill="#dbb08a"/>${tofu(121, 102, 32, 32, 9)}${tofu(164, 102, 32, 32, 9)}
    <path d="M122 88Q122 78 132 78H190Q202 78 202 88" stroke="#c9634e" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${shadow(268, 146, 40, 5)}<path d="M234 114C238 94 252 88 268 88S298 94 302 114Z" fill="#f0dfb2"/><path d="M280 90Q298 96 302 114H282Q290 102 280 90Z" fill="#d6bf86"/>${each([[250, 104], [260, 96], [272, 107], [256, 110], [284, 101], [272, 95], [292, 108]], ([x, y]) => `<path d="M${x - 3} ${y}q3 -4 6 0" stroke="#b99a5c" stroke-width="2" fill="none" stroke-linecap="round"/>`)}<path d="M226 112H310Q306 146 288 146H248Q230 146 226 112Z" fill="#8e3b30"/><path d="M290 112H310Q306 146 288 146H270Q288 138 290 112Z" fill="#6f2c24"/><path d="M226 112H310L309 117H227Z" fill="#b25a4a"/>
    ${tag(162, 64, '1ちょう', null, null, 12)}
    ${T(56, 192, '「ふ」', 15)}${T(56, 212, 'やわらかい', 12.500)}${T(162, 192, '「ちょう」', 15)}${T(162, 212, 'もとは 2こ', 12.500)}${T(268, 192, '「おから」', 15)}${T(268, 212, 'まめの から', 12.500)}`);

  // ---------- とうふの パックの じ ----------
  add('tofu-label', '320 250', 'とうふのパックのげんざいりょうめいの1ぎょうに、だいず、ぎょうこざい、しょうほうざいがかいてある', `
    ${bg(250, '#dcebee')}<rect y="0" width="320" height="10" fill="#8fa3ad"/><rect y="100" width="320" height="8" fill="#f3f8f8"/><rect y="108" width="320" height="142" fill="#a9c2cc"/><rect y="108" width="320" height="6" fill="#8fabb7"/>
    ${each([[-34, '#e09d62'], [264, '#5f9f7f']], ([x, c]) => `<path d="M${x} 52H${x + 90}L${x + 82} 100H${x + 8}Z" fill="#c4dfe8"/><path d="M${x + 5} 58H${x + 85}L${x + 78} 97H${x + 12}Z" fill="#f4eddc"/><rect x="${x - 3}" y="46" width="96" height="9" rx="3" fill="${c}"/>`)}
    ${shadow(160, 101, 74, 5)}<path d="M82 34H238L226 100H94Z" fill="#b9dcea"/><path d="M90 42H230L221 96H99Z" fill="#f4eddc"/><path d="M210 42H230L221 96H200Z" fill="#d9cfb6"/><path d="M82 34L96 20H224L238 34Z" fill="#8fb6d3"/><path d="M78 32H242V40H78Z" fill="#6a98bd"/><path d="M100 48L107 90" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    <rect x="124" y="54" width="72" height="34" rx="2" fill="${WHITE}"/><path d="M130 61H188M130 67H176M130 74H182M130 81H168" stroke="#a9a394" stroke-width="2"/>
    <path d="M124 88L22 130H298L196 88Z" fill="${WHITE}" opacity=".45"/><rect x="25" y="133" width="276" height="104" rx="6" fill="#2a2924" opacity=".16"/><rect x="22" y="128" width="276" height="104" rx="6" fill="${WHITE}"/>
    <path d="M34 166H286M34 198H286" stroke="#ddd6c6" stroke-width="1.500"/>
    ${bean(46, 145, -14, 1)}${bean(54, 153, 10, 0.900)}${bottle(48, 193, 0, 0.560)}${each([[42, 214, 6], [53, 211, 5], [50, 220, 5]], ([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a9d3e3"/><circle cx="${x - r * 0.200}" cy="${y - r * 0.200}" r="${r * 0.660}" fill="#e6f3f7"/>`)}
    ${T(72, 154, 'げんざいりょうめい：だいず（〜）', 13, '', 'start')}${T(72, 187, 'ぎょうこざい（〜）', 13, '', 'start')}${T(72, 219, 'しょうほうざい（〜）', 13, '', 'start')}`);

  // ---------- らっかせいが つちに もぐる ----------
  const lf = (x, y, r, s = 1, c = '#5f9f7f') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse cx="11" cy="-6" rx="10" ry="6" fill="${c}"/><ellipse cx="11" cy="7" rx="10" ry="6" fill="#46806a"/><ellipse cx="26" cy="-6" rx="10" ry="6" fill="${c}"/><ellipse cx="26" cy="7" rx="10" ry="6" fill="#46806a"/><path d="M0 0H30" stroke="#8fbf8a" stroke-width="2"/></g>`;
  add('peanut-underground', '320 270', 'きいろい はなの あと、ねもとから ほそい え（しぼうへい）が したに のびて つちに もぐり、つちの なかで さやが ふくらむ', `
    ${bg(270, '#dcebee')}${cloud(262, 26, 0.700)}<path d="M0 104Q90 88 180 100T320 94V140H0Z" fill="#a9c79a"/>
    <path d="M0 136Q80 129 160 134T320 132V270H0Z" fill="#a37a52"/><path d="M0 136Q80 129 160 134T320 132V148Q240 152 160 149T0 152Z" fill="#8a6343"/><path d="M0 240Q160 230 320 240V270H0Z" fill="#8a6343"/>
    ${each([[20, 176, 6], [110, 222, 5], [304, 176, 5], [186, 222, 6], [30, 226, 5], [140, 176, 4]], ([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.650}" fill="#c4a27a"/>`)}
    <path d="M160 132C157 152 164 170 159 206M160 150Q146 160 142 178M160 158Q174 166 177 184M160 178Q152 188 150 198" stroke="#dcc7a2" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <path d="M160 134V52M160 112Q120 104 76 100M160 104Q196 100 214 92M160 116Q210 110 262 108" stroke="#6fa06a" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    ${lf(160, 58, -90, 1)}${lf(160, 66, -140, 1)}${lf(160, 66, -40, 1)}${lf(132, 105, -118, 0.900)}${lf(188, 101, -58, 0.900)}${lf(104, 102, -150, 0.850)}${lf(236, 109, -36, 0.850)}
    <path d="M212 93Q222 96 224 122" stroke="#9a7a9c" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="224" cy="123" rx="3.600" ry="6" fill="#e5d9b0"/>
    <path d="M262 108C278 108 280 124 279 150Q278 172 268 184" stroke="#9a7a9c" stroke-width="4" fill="none" stroke-linecap="round"/>${pod(246, 198, -14, 0.620)}
    <path d="M76 100L70 88" stroke="#8fbf8a" stroke-width="3.500" stroke-linecap="round"/><path d="M66 90C44 92 34 78 42 66C46 60 54 60 59 65C62 57 72 55 78 61C88 70 84 88 66 90Z" fill="#f0cb4c"/><path d="M59 65C62 57 72 55 78 61C88 70 84 88 66 90C72 80 68 72 59 65Z" fill="#dcae30"/><path d="M59 66L64 84M50 68L60 84M70 66L67 83" stroke="#c98a2e" stroke-width="1.300" stroke-linecap="round"/><path d="M66 91C54 90 52 80 58 77C63 76 66 82 66 91C67 82 71 76 76 78C80 82 77 90 66 91Z" fill="#fae48c"/>
    <path d="M212 86l5 7M217 85l0 7" stroke="#c9a24a" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M238 118V130M232 125L238 131L244 125" stroke="#e09d62" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tag(38, 40, 'はな', 52, 70)}${tag(256, 64, 'しぼうへい（え）', 223, 106)}${tag(216, 170, 'みの もと', 223, 126)}${tag(284, 232, 'さや', 252, 200)}
    ${T(130, 260, 'はなの あと、えが つちに もぐる', 13, WHITE)}`);

  // ---------- ぼっち ----------
  {
    const bocchi = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(4, 0, 36, 6, 0.200)}<path d="M-30 -64Q-34 -30 -30 -2Q0 7 30 -2Q34 -30 30 -64Z" fill="#a8975a"/><path d="M12 -64H30Q34 -30 30 -2Q22 1.500 12 2.500Q18 -30 12 -64Z" fill="#83743f"/><path d="M-30 -64H-20Q-25 -30 -20 1Q-26 0 -30 -2Q-34 -30 -30 -64Z" fill="#c2b276"/>
      ${each([-54, -42, -30, -18, -6], (h, i) => `<path d="M-31 ${h}Q-16 ${h + 6} 0 ${h + 4}T31 ${h}" stroke="#6f6233" stroke-width="1.800" fill="none" opacity=".75"/><path d="M-30 ${h - 3}l-5 -4M-16 ${h + 4}l-5 5M-2 ${h + 4}l4 6M14 ${h + 3}l5 5M29 ${h - 2}l6 ${i % 2 ? 4 : -4}" stroke="${i % 2 ? '#c9b97c' : '#8c9a5a'}" stroke-width="2" stroke-linecap="round"/>`)}
      <path d="M0 -104L-40 -60Q-20 -50 0 -51T40 -60Z" fill="#dfc074"/><path d="M0 -104L40 -60Q26 -53 12 -51.500Z" fill="#bd9a4c"/><path d="M0 -104L-40 -60Q-32 -56 -25 -54Z" fill="#efd899"/><path d="M-3 -96L-16 -55M0 -96V-54M3 -96L14 -56M-6 -92L-29 -58M6 -92L27 -58" stroke="#a8853c" stroke-width="1.300" opacity=".7"/><path d="M-34 -58l-3 5M-22 -54l-2 5M-8 -52l-1 5M8 -52l1 5M22 -54l2 5M34 -58l3 5" stroke="#dfc074" stroke-width="2.500" stroke-linecap="round"/><path d="M-6 -95H6L4 -104Q8 -112 2 -110Q0 -116 -3 -110Q-9 -111 -4 -104Z" fill="#c9a450"/></g>`;
    const far = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(4, 0, 36, 6, 0.200)}<path d="M-30 -64Q-34 -30 -30 -2Q0 7 30 -2Q34 -30 30 -64Z" fill="#a8975a"/><path d="M12 -64H30Q34 -30 30 -2Q22 1.500 12 2.500Q18 -30 12 -64Z" fill="#83743f"/><path d="M-31 -42Q0 -34 31 -42M-32 -24Q0 -16 32 -24" stroke="#6f6233" stroke-width="3" fill="none" opacity=".7"/><path d="M0 -108L-40 -60Q0 -42 40 -60Z" fill="#dfc074"/><path d="M0 -108L40 -60Q26 -53 12 -51.500Z" fill="#bd9a4c"/></g>`;
    add('peanut-drying', '320 240', 'あきの はたけに ならぶ、わらの かさを かぶった まるい つつ「ぼっち」', `
      ${bg(240, '#cfe3ea')}${sun(36, 34, 13)}${cloud(120, 30, 0.800)}${cloud(284, 24, 0.600)}
      <path d="M0 104Q40 84 84 96T176 90T260 94T320 86V130H0Z" fill="#b98a4e"/><path d="M0 110Q50 98 110 106T220 102T320 104V130H0Z" fill="#8f9a5c"/>
      <rect y="118" width="320" height="122" fill="#b28a60"/><path d="M160 118L-60 240H-10L164 118ZM170 118L60 240H112L174 118ZM180 118L182 240H234L186 118ZM192 118L306 240H360L200 118Z" fill="#9c764e"/>
      ${far(182, 140, 0.420)}${far(262, 138, 0.380)}${far(292, 154, 0.560)}${far(120, 146, 0.480)}
      ${bocchi(62, 200, 1)}${bocchi(222, 212, 1.150)}
      ${shadow(146, 206, 14, 3)}${person(146, 206, 2, { top: '#6a98bd', bottom: '#5a5f70', hair: '#5a4334' })}
      ${tag(270, 60, 'わらの かさ', 236, 118)}
      ${tag(160, 226, 'はたけの「ぼっち」', null, null, 13)}`);
  }

  // ---------- かたい まめは まつ ----------
  add('peanut-choking', '320 240', '5さいまでの こどもには、かたい まめや ナッツを たべさせない', `
    ${room(240, 170, '#f7e6cf', '#cfa676')}
    <path d="M50 132Q98 116 146 132V146Q98 132 50 146Z" fill="#7ab38c"/><path d="M54 142h9v32h-9zM133 142h9v32h-9z" fill="#5f9f7f"/>
    <path d="M66 176C66 146 78 134 98 134S130 146 130 176Z" fill="#6a98bd"/><path d="M112 136C124 142 130 154 130 176H112Q118 156 112 136Z" fill="#4f7fa8"/><path d="M89 124H107V138Q98 145 89 138Z" fill="#e8b993"/>
    <circle cx="98" cy="96" r="36" fill="#f3cfae"/><circle cx="62" cy="99" r="6" fill="#f3cfae"/><circle cx="134" cy="99" r="6" fill="#e8b993"/><path d="M61 95C56 66 74 52 98 52S140 66 135 95C130 80 122 74 106 76C90 78 72 78 61 95Z" fill="#5a4334"/><path d="M72 66Q82 57 96 57" stroke="#7d6048" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="85" cy="100" r="3" fill="${INK}"/><circle cx="111" cy="100" r="3" fill="${INK}"/><circle cx="76" cy="110" r="5.500" fill="#e3aab2"/><circle cx="120" cy="110" r="5.500" fill="#e3aab2"/><path d="M92 114Q98 119 104 114" stroke="${INK}" stroke-width="2.400" fill="none" stroke-linecap="round"/>
    <rect y="168" width="320" height="72" fill="#dcb888"/><rect y="168" width="320" height="6" fill="#efd3aa"/><rect y="198" width="320" height="42" fill="#c4946c"/>
    <path d="M68 160Q66 174 82 176M128 160Q130 174 114 176" stroke="#6a98bd" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="87" cy="177" r="7" fill="#f3cfae"/><circle cx="109" cy="177" r="7" fill="#f3cfae"/>
    ${shadow(230, 192, 66, 7)}<path d="M164 162H296Q290 192 266 192H194Q170 192 164 162Z" fill="#8fb6c8"/><path d="M270 162H296Q290 192 266 192H244Q266 184 270 162Z" fill="#6f97ab"/><ellipse cx="230" cy="162" rx="66" ry="13" fill="#c4dfe8"/><ellipse cx="230" cy="163" rx="58" ry="9.500" fill="#e8f2f4"/>
    ${pod(200, 150, -18, 0.520)}${pod(262, 148, 14, 0.520)}${pod(232, 136, -6, 0.500)}${nut(184, 163, 10)}${nut(204, 166, -10)}${nut(224, 158, 20, 1.100)}${nut(240, 167, 80, 1, '#c98a4e', '#9a6231', '#e6b985')}${nut(222, 169, 5, 1, '#e6cf9f', '#c4a468', '#f7ebcd')}${nut(258, 165, 30, 1.050)}${nut(276, 162, 70, 1, '#c98a4e', '#9a6231', '#e6b985')}
    <circle cx="230" cy="142" r="43" fill="none" stroke="${WHITE}" stroke-width="13"/><path d="M200 112L260 172" stroke="${WHITE}" stroke-width="13"/><circle cx="230" cy="142" r="43" fill="none" stroke="#c9634e" stroke-width="8"/><path d="M200 112L260 172" stroke="#c9634e" stroke-width="8"/>
    ${tag(98, 34, '5さいまで', null, null, 13)}${tag(232, 66, 'かたい まめ・ナッツ', 232, 128)}
    ${T(160, 224, 'かたい まめは 5さいまで まつ', 14.500, WHITE)}`);

  // ---------- らっかせいの たび ----------
  add('peanut-history', '320 250', 'らっかせいは みなみアメリカで うまれ、ふねで せかいへ、そして ちばの はたけへ', `
    ${bg(250, '#dcebee')}${sun(286, 32, 12)}${cloud(172, 34, 0.800)}${cloud(226, 58, 0.500)}
    <rect y="118" width="320" height="132" fill="#7fb2cc"/><path d="M0 118H320V126H0Z" fill="#a9d3e3"/>${each([[122, 146], [196, 150], [134, 196], [186, 206], [158, 172], [120, 220], [206, 178]], ([x, y]) => `<path d="M${x} ${y}q5 -5 10 0t10 0" stroke="#cfe6ef" stroke-width="2.500" fill="none" stroke-linecap="round"/>`)}
    <path d="M-20 128L18 62L38 92L62 52L116 134Z" fill="#8a94a6"/><path d="M62 52L116 134H70L58 96Z" fill="#6f7a8e"/><path d="M18 62L38 92L30 134H18Z" fill="#6f7a8e" opacity=".6"/><path d="M62 52L74 70L66 76L60 70L52 77L50 68Z" fill="${WHITE}"/><path d="M18 62L27 76L20 80L14 75L10 77Z" fill="${WHITE}"/>
    <path d="M0 130Q60 116 104 132Q126 142 112 164Q104 186 88 200Q74 222 0 226Z" fill="#8fb47c"/><path d="M112 164Q104 186 88 200Q74 222 0 226V214Q68 210 84 188Q98 172 112 164Z" fill="#c9ab74"/>
    <path d="M48 192V166M48 184L34 172M48 184L62 172" stroke="#6fa06a" stroke-width="3" stroke-linecap="round"/>${lf(48, 172, -90, 0.620)}${lf(38, 176, -150, 0.620)}${lf(58, 176, -30, 0.620)}<circle cx="38" cy="186" r="4" fill="#edc648"/><circle cx="59" cy="187" r="4" fill="#edc648"/>${pod(78, 192, -10, 0.300)}
    <g transform="translate(160 168)"><path d="M-36 -2H36Q32 20 18 20H-20Q-32 18 -36 -2Z" fill="#a9785a"/><path d="M12 -2H36Q32 20 18 20H2Q12 12 12 -2Z" fill="#875a40"/><path d="M-36 -2H36V3H-35Z" fill="#c4946c"/><path d="M-14 -2V-50M12 -2V-58" stroke="#6b4a35" stroke-width="3"/><path d="M-13 -48Q8 -34 -13 -10H-29Q-20 -28 -13 -48Z" fill="${WHITE}"/><path d="M13 -56Q38 -36 13 -10H-4Q8 -32 13 -56Z" fill="${WHITE}"/><path d="M13 -56Q38 -36 13 -10H9Q24 -34 13 -56Z" fill="#dcd4c0"/><path d="M12 -58L26 -62L12 -66Z" fill="#c9634e"/><path d="M-46 22q8 -6 16 0t16 0t16 0t16 0t16 0t12 0V30H-46Z" fill="#a9d3e3"/></g>
    <path d="M320 116Q272 108 232 126Q208 140 222 164Q226 196 244 208Q262 226 320 228Z" fill="#a9c79a"/><path d="M222 164Q226 196 244 208Q262 226 320 228V216Q264 214 250 196Q236 182 222 164Z" fill="#c9ab74"/>
    <path d="M320 146L252 154L262 204Q284 214 320 214Z" fill="#b28a60"/><path d="M320 156L255 164L256 172L320 166ZM320 178L258 182L260 192L320 190ZM320 202L262 200Q270 206 282 210L320 211Z" fill="#94704a"/>
    ${each([[276, 176, 0.900], [304, 190, 1.100]], ([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 -24H11V0Q0 4 -11 0Z" fill="#a8975a"/><path d="M4 -24H11V0Q8 1.500 4 2Z" fill="#83743f"/><path d="M-11 -16H11M-11 -8H11" stroke="#6f6233" stroke-width="1.200"/><path d="M0 -42L-16 -22Q0 -18 16 -22Z" fill="#dfc074"/><path d="M0 -42L16 -22Q10 -20 5 -19.500Z" fill="#bd9a4c"/></g>`)}
    ${pod(266, 200, -12, 0.300)}
    ${arrow(122, 178, 90, 18, '#e09d62', 7)}${arrow(224, 150, 90, 18, '#e09d62', 7)}
    ${tag(62, 26, 'みなみアメリカ', 60, 84)}${tag(42, 112, 'アンデス')}${tag(160, 86, 'ふねで せかいへ', null, null)}${tag(270, 88, 'ちばの はたけ', 276, 142)}
    ${T(160, 242, 'みなみアメリカから ちばへ', 13.500)}`);

  // ---------- らっかせいの なまえ ----------
  {
    const bag = (x, s, c, d, l) => `${shadow(x, 170, 44, 5)}<path d="M${x - 40} 48L${x + 40} 48Q${x + 36} 60 ${x + 42} 90T${x + 41} 168Q${x} 173 ${x - 41} 168Q${x - 46} 120 ${x - 42} 90T${x - 40} 48Z" fill="${c}"/><path d="M${x + 26} 48H${x + 40}Q${x + 36} 60 ${x + 42} 90T${x + 41} 168Q${x + 34} 170 ${x + 26} 170Q${x + 33} 108 ${x + 26} 48Z" fill="${d}"/><path d="M${x - 40} 40l5 5 5 -5 5 5 5 -5 5 5 5 -5 5 5 5 -5 5 5 5 -5 5 5 5 -5 5 5 5 -5 5 5 5 -5V56H${x - 40}Z" fill="${l}"/><path d="M${x - 40} 53H${x + 40}" stroke="${d}" stroke-width="1.500"/>
      <ellipse cx="${x}" cy="134" rx="31" ry="27" fill="#f6ecd2"/>${pod(x - 8, 124, -16, 0.380)}${pod(x + 10, 142, 12, 0.380)}${nut(x - 14, 143, 10, 0.900)}${nut(x + 14, 122, -20, 0.900)}<path d="M${x - 35} 64Q${x - 38} 90 ${x - 36} 104" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
      <rect x="${x - 43}" y="70" width="86" height="25" rx="3" fill="${WHITE}"/>${T(x, 87.200, s, 12.500)}`;
    add('peanut-words', '320 240', 'らっかせい、なんきんまめ、ピーナッツ。おなじ まめに いくつもの なまえ', `
      ${bg(240, '#e4ecdf')}<rect y="0" width="320" height="14" fill="#a9785a"/><rect y="14" width="320" height="5" fill="#875a40"/><rect y="162" width="320" height="16" fill="#c4946c"/><rect y="162" width="320" height="5" fill="#dbb08a"/><rect y="178" width="320" height="62" fill="#a9785a"/><rect y="178" width="320" height="5" fill="#875a40"/>
      ${bag(56, 'らっかせい', '#d98472', '#b8604e', '#e9a798')}${bag(160, 'なんきんまめ', '#e5b844', '#c4972c', '#f0d282')}${bag(264, 'ピーナッツ', '#6a98bd', '#4f7fa8', '#9dc0da')}
      ${T(160, 214, 'おなじ まめに いくつもの なまえ', 14.500, WHITE)}`);
  }

  // ---------- ゼラチンと かんてん ----------
  add('jelly-gelatin', '320 290', 'ゼラチンは ほねや かわから、かんてんは かいそうから', `
    ${bg(290, '#dcebee')}<path d="M0 60Q50 46 100 56T160 52V180H0Z" fill="#a9c79a"/><path d="M0 100Q70 90 160 98V180H0Z" fill="#8fb47c"/>${cloud(36, 26, 0.600)}
    <g transform="translate(53 84)"><path d="M-26 -14Q-26 -22 -16 -22H16Q26 -22 26 -12V4H-26Z" fill="${WHITE}"/><path d="M-26 -4H26V4H-26Z" fill="#dcd4c8"/><path d="M-22 2h7v18h-7zM-10 2h6v16h-6zM8 2h6v16h-6zM18 2h7v18h-7z" fill="#e8e2d6"/><path d="M-10 -22Q-14 -10 -2 -8Q10 -12 6 -22ZM16 -22Q12 -8 26 -6V-12Q26 -22 16 -22Z" fill="#4a4440"/><path d="M26 -16Q33 -6 30 6" stroke="#dcd4c8" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M-40 -30Q-28 -36 -20 -28L-22 -10Q-26 -4 -34 -6Q-40 -10 -40 -30Z" fill="${WHITE}"/><path d="M-40 -14Q-30 -18 -22 -12Q-24 -4 -33 -5Q-39 -6 -40 -14Z" fill="#e3aab2"/><path d="M-20 -28L-11 -29L-18 -22ZM-40 -29L-47 -26L-40 -23Z" fill="#4a4440"/><circle cx="-34" cy="-22" r="1.500" fill="${INK}"/><circle cx="-26" cy="-22" r="1.500" fill="${INK}"/></g>
    <g transform="translate(124 96)"><ellipse cx="0" cy="-8" rx="23" ry="14" fill="#edb8b4"/><path d="M-21 -2Q0 10 21 -2Q14 6 0 6T-21 -2Z" fill="#d99a97"/><path d="M-14 0h6v11h-6zM8 0h6v11h-6z" fill="#d99a97"/><circle cx="-19" cy="-13" r="11" fill="#f2c6c2"/><path d="M-27 -21L-25 -29L-19 -23ZM-16 -23L-9 -27L-11 -19Z" fill="#d99a97"/><ellipse cx="-23" cy="-10" rx="5" ry="4" fill="#d99a97"/><circle cx="-25" cy="-10" r="1" fill="#a86c6c"/><circle cx="-21" cy="-10" r="1" fill="#a86c6c"/><circle cx="-24" cy="-17" r="1.300" fill="${INK}"/><circle cx="-15" cy="-17" r="1.300" fill="${INK}"/><path d="M22 -12q6 -4 4 2t4 2" stroke="#d99a97" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    ${shadow(46, 151, 34, 4)}${bone(46, 140, -10, 0.900)}${shadow(118, 154, 30, 4)}<path d="M90 132Q98 124 108 130Q118 124 130 128Q146 130 142 142Q146 154 130 152Q118 158 106 152Q90 156 92 144Q86 138 90 132Z" fill="#e3b48e"/><path d="M90 132Q98 124 108 130Q118 124 130 128Q146 130 142 142Q130 136 116 140Q100 136 92 144Q86 138 90 132Z" fill="#f0cba8"/>
    <rect x="160" y="0" width="160" height="180" fill="#7fb2cc"/><path d="M160 0H320V24Q300 30 280 24T240 24T200 24T160 24Z" fill="#dcebee"/><path d="M160 24q20 7 40 0t40 0t40 0t40 0V34q-20 7 -40 0t-40 0t-40 0t-40 0Z" fill="#a9d3e3"/><path d="M160 160Q200 150 240 158T320 154V180H160Z" fill="#c9ab74"/><path d="M196 164Q200 142 222 146Q240 138 262 148Q286 144 288 164Z" fill="#6f7a8e"/><path d="M196 164Q200 142 222 146Q230 142 240 143Q216 150 214 164Z" fill="#8a94a6"/>
    ${each([[214, 149, -16, 0.850], [230, 147, -5, 1.150], [250, 147, 5, 1.250], [270, 149, 14, 0.950]], ([x, y, r, s]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="none" stroke-linecap="round"><path d="M0 0Q-6 -16 0 -30T0 -62M-2 -12Q-10 -18 -16 -32M-2 -14Q8 -20 15 -34M-1 -28Q-10 -34 -13 -50M-1 -30Q8 -38 11 -52M1 -44Q-5 -50 -6 -62M1 -46Q6 -52 7 -62" stroke="#a8434c" stroke-width="2.600"/><path d="M-9 -20l-9 -2M-13 -26l-7 -6M-13 -26l1 -9M7 -21l10 -1M12 -28l8 -5M12 -28l-2 -9M-8 -36l-8 -5M-11 -43l-6 -8M-11 -43l4 -7M6 -38l8 -4M9 -45l7 -6M9 -45l-3 -7" stroke="#c96a70" stroke-width="1.700"/></g>`)}
    <path d="M174 72q8 -7 16 0q-8 7 -16 0ZM189 72l6 -5v10z" fill="#f0c27a"/><circle cx="179" cy="71" r="1" fill="${INK}"/>${each([[300, 90, 3], [304, 76, 2], [298, 64, 3]], ([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#cfe6ef"/>`)}
    <rect y="178" width="320" height="112" fill="#dcb888"/><rect y="178" width="320" height="6" fill="#efd3aa"/><rect y="252" width="320" height="38" fill="#c4946c"/>
    ${arrow(80, 206, 180, 30, '#e09d62', 9)}${arrow(240, 206, 180, 30, '#e09d62', 9)}
    ${shadow(82, 246, 50, 5)}<path d="M34 238L52 212H98L84 238Z" fill="#e8c878" opacity=".9"/><path d="M46 241L62 216H112L98 241Z" fill="#f4dfa4" opacity=".92"/><path d="M58 244L76 220H126L112 244Z" fill="#f2d88f" opacity=".92"/><path d="M58 244H112V247H58ZM112 244L126 220V223L112 247Z" fill="#cfa850"/><path d="M70 239L84 224M82 241L97 223M94 241L109 224" stroke="#fbf0cc" stroke-width="2" stroke-linecap="round"/>
    ${shadow(242, 246, 50, 5)}<path d="M194 224L206 213H292L280 224Z" fill="${WHITE}"/><path d="M194 224H280V244H194Z" fill="#eef0e6"/><path d="M280 224L292 213V233L280 244Z" fill="#cfd4c4"/><path d="M202 230q5 4 10 0M222 237q6 -4 12 0M244 230q6 4 12 0M262 239q5 -4 10 0M210 239h6" stroke="#cfd4c4" stroke-width="1.800" fill="none" stroke-linecap="round"/>
    ${tag(46, 166, 'ほね', 46, 141)}${tag(118, 166, 'かわ', 118, 143)}${tag(272, 48, 'かいそう', 252, 100)}
    ${T(80, 277, 'ゼラチン', 15, WHITE)}${T(240, 277, 'かんてん', 15, WHITE)}`);

  // ---------- くちの なかで とける ----------
  {
    const face = (x, hair, dark, inner, long) => `${long ? `<path d="M${x - 62} 100Q${x - 70} 160 ${x - 56} 196H${x + 56}Q${x + 70} 160 ${x + 62} 100Z" fill="${dark}"/>` : ''}<path d="M${x - 50} 206Q${x - 46} 176 ${x - 16} 170H${x + 16}Q${x + 46} 176 ${x + 50} 206Z" fill="${long ? '#e5b844' : '#5f9f7f'}"/><rect x="${x - 14}" y="156" width="28" height="22" fill="#e0ad86"/>
      <circle cx="${x - 58}" cy="112" r="9" fill="#f3cfae"/><circle cx="${x + 58}" cy="112" r="9" fill="#e8b993"/><path d="M${x} 48C${x + 40} 48 ${x + 60} 74 ${x + 60} 108C${x + 60} 146 ${x + 34} 172 ${x} 172S${x - 60} 146 ${x - 60} 108C${x - 60} 74 ${x - 40} 48 ${x} 48Z" fill="#f3cfae"/>
      <path d="M${x - 62} 102C${x - 70} 58 ${x - 40} 38 ${x} 38S${x + 70} 58 ${x + 62} 102C${x + 54} 76 ${x + 36} 66 ${x + 12} 68C${x - 16} 70 ${x - 48} 72 ${x - 62} 102Z" fill="${hair}"/><path d="M${x - 44} 60Q${x - 28} 47 ${x - 4} 46" stroke="${WHITE}" stroke-width="5" opacity=".18" fill="none" stroke-linecap="round"/>
      <circle cx="${x - 25}" cy="90" r="4" fill="${INK}"/><circle cx="${x + 25}" cy="90" r="4" fill="${INK}"/><circle cx="${x - 44}" cy="106" r="7" fill="#e3aab2"/><circle cx="${x + 44}" cy="106" r="7" fill="#e3aab2"/>
      <path d="M${x - 36} 106Q${x} 98 ${x + 36} 106Q${x + 40} 160 ${x} 162Q${x - 40} 160 ${x - 36} 106Z" fill="#7d2f2a"/><path d="M${x - 27} 106Q${x} 101 ${x + 27} 106Q${x + 25} 113 ${x} 113T${x - 27} 106Z" fill="${WHITE}"/><path d="M${x - 30} 146Q${x - 24} 130 ${x} 131T${x + 30} 146Q${x + 20} 161 ${x} 161T${x - 30} 146Z" fill="#e58f86"/>${inner}`;
    add('jelly-melt', '320 270', 'ゼラチンの ゼリーは くちの なかで とけ、かんてんは とけない', `
      ${bg(270, '#e4ecdf')}<rect x="160" width="160" height="270" fill="#dcebee"/>
      ${face(80, '#6b4a35', '#5a3d2c', `<path d="M57 144Q58 136 68 137Q70 128 82 130Q92 129 93 137Q104 137 103 145Q104 151 96 151Q95 159 91 158Q88 157 88 153Q80 156 74 153Q73 160 69 159Q66 158 66 152Q57 151 57 144Z" fill="#ec9a35"/><path d="M66 142Q74 134 84 135" stroke="#fbd9a0" stroke-width="3" fill="none" stroke-linecap="round"/>`)}
      ${face(240, '#4a3a30', '#3c2f27', `<path d="M224 127L231 120H261L254 127Z" fill="${WHITE}"/><path d="M224 127H254V149H224Z" fill="#dfe8d6"/><path d="M254 127L261 120V142L254 149Z" fill="#b3c2a6"/>`, true)}
      <rect y="200" width="320" height="70" fill="#cfa676"/><rect y="200" width="320" height="6" fill="#e6c79c"/>
      ${plate(26, 222, 22)}${jelly(26, 220, 0.360, ['#eba03f', '#c97f2e', '#f3bb74', '#f8cf92'])}${plate(294, 222, 22)}<path d="M279 208L284 203H309L304 208Z" fill="${WHITE}"/><path d="M279 208H304V221H279Z" fill="#dfe8d6"/><path d="M304 208L309 203V216L304 221Z" fill="#b3c2a6"/>
      ${tag(160, 20, 'くちの なかで', null, null, 13.500)}${T(80, 256, 'ゼラチン：とける', 13.500)}${T(240, 256, 'かんてん：とけない', 13.500)}`);
  }

  // ---------- なまの パイナップル ----------
  {
    const xs = [98, 122, 146, 170, 194, 218], ys = [108, 128, 148, 168];
    const hole = (x, y) => (Math.abs(x - 158) < 36 && y > 118 && y < 160);
    let net = '', dots = '';
    ys.forEach((y, j) => xs.forEach((x, i) => { const w = i % 2 ? 4 : -2; if (hole(x, y)) return; if (i < 5) { const x2 = xs[i + 1], w2 = (i + 1) % 2 ? 4 : -2; net += hole(x2, y) ? `M${x} ${y + w}l10 5` : `M${x} ${y + w}L${x2} ${y + w2}`; } if (j < 3) net += hole(x, ys[j + 1]) ? `M${x} ${y + w}l-3 8` : `M${x} ${y + w}V${ys[j + 1] + w}`; dots += `<circle cx="${x}" cy="${y + w}" r="2.600" fill="#c98a2e"/>`; }));
    net += 'M194 126l-9 7M194 146l-10 -4M146 172l-3 -8M170 172l4 -8';
    const chunk = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-12 -6L-6 -12H13L8 -6Z" fill="#f9e68f"/><path d="M-12 -6H8L5 11H-9Z" fill="#f0cf56"/><path d="M8 -6L13 -12L10 5L5 11Z" fill="#d3a934"/><path d="M-6 -2L-5 7M1 -2V7" stroke="#d3a934" stroke-width="1.500" stroke-linecap="round"/></g>`;
    add('pineapple-gelatin', '320 250', 'なまの パイナップルを いれると、ゼラチンの あみが きれて、ゼリーが かたまらない', `
      ${room(250, 150, '#dcebee', '#dcb888')}<rect y="146" width="320" height="7" fill="#efd3aa"/><rect y="212" width="320" height="38" fill="#c4946c"/><rect x="104" y="0" width="112" height="58" fill="#f3f8f8"/><path d="M160 0V58M104 28H216" stroke="#c4d8de" stroke-width="4"/>
      ${shadow(160, 199, 82, 7)}<path d="M78 82H238L224 188Q222 198 212 198H104Q94 198 92 188Z" fill="#f3f8f8"/><path d="M82 96H234L222 186Q220 194 211 194H105Q96 194 94 186Z" fill="#f6d9a0"/><path d="M212 96H234L222 186Q220 194 211 194H196Q212 160 212 96Z" fill="#e5bc74"/><path d="M82 96q19 -6 38 0t38 0t38 0t38 0L233 103H83Z" fill="#fbeccb"/>
      <path d="${net}" stroke="#b5741f" stroke-width="2.600" fill="none" stroke-linecap="round"/>${dots}
      ${chunk(158, 140, -6, 1.500)}
      ${each([[134, 130], [186, 138], [156, 166]], ([x, y]) => `<path d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/><path d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/>`)}
      <path d="M88 92L99 180" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      ${shadow(40, 199, 30, 5)}<path d="M40 126Q20 104 14 88Q30 94 36 108Q32 82 40 66Q48 82 44 108Q50 94 66 88Q60 104 40 126Z" fill="#5f9f7f"/><path d="M40 126Q46 100 40 66Q48 82 44 108Q50 94 66 88Q60 104 40 126Z" fill="#46806a"/><ellipse cx="40" cy="158" rx="27" ry="40" fill="#e0a83e"/><path d="M48 120Q67 126 67 158T44 198Q60 180 60 158T48 120Z" fill="#b97f28"/><path d="M18 136L58 186M14 154L46 197M28 122L66 168M62 136L22 186M66 154L34 197M52 122L14 168" stroke="#a86f22" stroke-width="1.600" opacity=".75"/>
      ${shadow(278, 199, 32, 4)}<path d="M248 190H310V196Q310 199 306 199H252Q248 199 248 196Z" fill="#b98f62"/>${chunk(264, 178, 0, 1)}${chunk(290, 179, 8, 1)}${chunk(277, 160, -8, 1)}
      ${tag(70, 40, 'なまの パイナップル', 45, 140)}${tag(252, 72, 'ゼラチンの あみ', 218, 112)}${tag(274, 134, 'きれる', 188, 138)}
      ${T(160, 236, 'なまを いれると、かたまらない', 14, WHITE)}`);
  }

  // ---------- ゼリーの れきし ----------
  add('jelly-history', '320 250', 'ほねを にて ゼラチンを つくる だいどころと、こなを まぜる だけの ゼリーの もと', `
    ${bg(250, '#c9b49a')}${each([[0, 12], [44, 12], [88, 12], [132, 12], [-20, 44], [24, 44], [68, 44], [112, 44], [0, 76], [44, 76], [88, 76], [132, 76], [-20, 108], [24, 108], [68, 108], [112, 108]], ([x, y]) => `<rect x="${x}" y="${y}" width="40" height="28" rx="4" fill="#bba488"/>`)}
    <rect x="160" width="160" height="250" fill="#f7e6cf"/><rect y="186" width="160" height="64" fill="#8a7a69"/><rect x="160" y="156" width="160" height="94" fill="#dcb888"/><rect x="160" y="156" width="160" height="6" fill="#efd3aa"/>
    <path d="M12 186V84Q12 56 40 56H116Q144 56 144 84V186Z" fill="#5a4a40"/><path d="M12 186V84Q12 56 40 56H52Q26 60 26 88V186Z" fill="#6f5d50"/>
    <path d="M36 186H122L116 178H42Z" fill="#6b4a35"/><path d="M42 180l70 -8M46 172l66 9" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><path d="M50 176Q42 158 54 150Q56 160 62 156Q60 144 70 138Q74 152 80 154Q82 144 92 140Q90 154 98 156Q102 152 102 146Q112 160 104 176Z" fill="#e09d62"/><path d="M62 176Q58 164 66 158Q72 166 78 162Q82 158 86 156Q88 166 94 164Q98 170 94 176Z" fill="#f2cf6b"/>
    <path d="M78 56V74" stroke="#2f3336" stroke-width="3"/><path d="M40 104Q42 74 78 74T116 104" stroke="#2f3336" stroke-width="3" fill="none"/><path d="M36 104H120Q122 150 100 152H56Q34 150 36 104Z" fill="#6f7f88"/><path d="M100 104H120Q122 150 100 152H80Q102 142 100 104Z" fill="#4f5d65"/><ellipse cx="78" cy="104" rx="42" ry="9" fill="#93a7b1"/><ellipse cx="78" cy="105" rx="37" ry="6.500" fill="#e6d3a8"/>
    ${bone(62, 95, 62, 0.580)}${bone(95, 96, -54, 0.580)}<path d="M36 106Q78 122 120 106Q120 114 118 120H38Z" fill="#6f7f88"/><path d="M41 106Q78 117 115 106" stroke="#e6d3a8" stroke-width="3" fill="none"/>${steam([73, 88], 92)}
    <rect x="176" y="20" width="60" height="52" fill="${WHITE}"/><rect x="181" y="25" width="50" height="42" fill="#cfe5ec"/><path d="M206 25V67" stroke="${WHITE}" stroke-width="4"/>
    ${shadow(222, 212, 48, 6)}<path d="M174 160H270Q266 210 240 210H204Q178 210 174 160Z" fill="#8fb6d3"/><path d="M250 160H270Q266 210 240 210H222Q250 200 250 160Z" fill="#6a98bd"/><ellipse cx="222" cy="160" rx="48" ry="11" fill="#c4dfe8"/><ellipse cx="222" cy="161" rx="42" ry="8" fill="#d9635c"/><path d="M196 161q14 -6 26 0t24 -1" stroke="#ee9f95" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M240 124Q226 134 222 158H230Q236 138 246 130Z" fill="#e88c82"/>${each([[220, 146], [234, 150], [217, 154], [238, 142]], ([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="#d9635c"/>`)}
    <g transform="translate(270 108) rotate(-52)"><path d="M-21 -26L-16 -34H27L22 -26Z" fill="#a84c39"/><path d="M-22 -26H22V32H-22Z" fill="#c9634e"/><path d="M22 -26L28 -34V24L22 32Z" fill="#a84c39"/><rect x="-22" y="-12" width="44" height="30" fill="${WHITE}"/><path d="M-22 -26H-12L-16 -36Z" fill="#e6d3b3"/>${jelly(0, 13, 0.360)}</g>
    
    ${arrow(172, 132, 90, 24, '#c9634e', 9)}
    ${tag(112, 34, 'ほね', 103, 84)}${tag(272, 48, 'こなの もと', 268, 100)}
    <rect y="220" width="320" height="30" fill="#7d5a44"/>${T(160, 240, 'ほねを にる から こなへ', 14.500, WHITE)}`);

  // ---------- ゼリーの ことば ----------
  add('jelly-words', '320 240', '「ゼリー」は「こおる」と いう いみの ことばから', `
    ${bg(240, '#f3e6d6')}<rect x="166" y="10" width="144" height="150" rx="4" fill="${WHITE}"/><rect x="174" y="18" width="128" height="134" fill="#8fb0c8"/><path d="M174 112Q206 98 238 108T302 104V152H174Z" fill="#e8f2f6"/><path d="M174 130Q220 118 302 128V152H174Z" fill="#cfe0ea"/>
    ${each([[192, 116, 1], [286, 114, 1.150]], ([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0h4v-8h-4z" fill="#6b4a35"/><path d="M0 -36L-13 -6H13Z" fill="#5f8f86"/><path d="M0 -36L-9 -16Q-4 -20 0 -15Q5 -20 9 -16Z" fill="${WHITE}"/><path d="M-12 -8Q-6 -13 0 -8Q6 -13 12 -8L13 -6H-13Z" fill="${WHITE}"/></g>`)}
    <path d="M174 18H302V24L298 44L293 25L287 54L281 25L275 40L269 24L262 34L256 24L248 30L240 23L230 29L222 24L214 36L208 24L202 50L196 25L190 42L185 25L179 56L174 26Z" fill="#dff0f6"/><path d="M302 24L298 44L296 26ZM287 54L284 36L290 26ZM202 50L200 34L205 25ZM179 56L177 36L183 26Z" fill="#b3d3e0"/>
    <g transform="translate(238 78)" stroke="${WHITE}" stroke-linecap="round" fill="none"><g stroke-width="4">${each([0, 60, 120, 180, 240, 300], r => `<path transform="rotate(${r})" d="M0 0V-30M0 -17L-8 -25M0 -17L8 -25"/>`)}</g></g>
    ${each([[196, 78, 2.500], [280, 72, 2.500], [212, 106, 2], [266, 104, 2.500], [200, 62, 1.800]], ([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>`)}
    <rect x="160" y="156" width="156" height="9" rx="2" fill="#e6d3b3"/>
    <rect y="176" width="320" height="64" fill="#cfa676"/><rect y="176" width="320" height="6" fill="#e6c79c"/><rect y="206" width="320" height="34" fill="#b98f62"/>
    ${plate(82, 186, 66)}${jelly(82, 180, 1.250)}<path d="M20 124Q13 138 17 152M144 124Q151 138 147 152" stroke="#e09d62" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${arrow(206, 132, 74, 44, '#c9634e', 9)}
    ${tag(82, 76, 'ゼリー', 82, 106, 13.500)}${tag(252, 136, 'こおる', 238, 82, 13.500)}
    ${T(160, 229, '「こおる」と いう ことばから', 14.500, WHITE)}`);

  // ---------- カカオの き ----------
  {
    const cacao = (x, y, r, s, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -8V4" stroke="#6b8a3a" stroke-width="5" stroke-linecap="round"/><path d="M0 0C18 6 24 28 20 48C16 66 6 74 0 78C-6 74 -16 66 -20 48C-24 28 -18 6 0 0Z" fill="${c[0]}"/><path d="M4 1.500C18 8 24 28 20 48C16 66 6 74 0 78C8 58 14 30 4 1.500Z" fill="${c[1]}"/><path d="M-6 3Q-15 36 -4 74M0 2V76M7 5Q14 38 5 72" stroke="${c[1]}" stroke-width="2" fill="none"/><path d="M-13 18Q-17 32 -14 48" stroke="${c[2]}" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>`;
    const O = ['#d98a45', '#ad6528', '#f0b57c'], Y = ['#e2b43e', '#b98a22', '#f5da8a'], R = ['#c25a44', '#933c2b', '#e29280'];
    const leaf = (x, y, r, s, c, d) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C10 -20 44 -22 70 0C44 22 10 20 0 0Z" fill="${c}"/><path d="M0 0H70C44 22 10 20 0 0Z" fill="${d}"/></g>`;
    const G = ['#5f9f7f', '#46806a'], G2 = ['#7ab38c', '#5a9574'];
    add('chocolate-cacao', '320 290', 'カカオの きの みきに、ラグビーボールの かたちの みが なって いる', `
      ${bg(290, '#cfe4d2')}<path d="M0 90Q40 60 90 84T200 74T320 84V220H0Z" fill="#a6cbaa"/>${each([[214, 190], [268, 184], [306, 192], [16, 190]], ([x, y]) => `<path d="M${x - 4} ${y}L${x - 2} 60H${x + 3}L${x + 5} ${y}Z" fill="#8bb092"/><ellipse cx="${x}" cy="70" rx="34" ry="22" fill="#8fbd98"/>`)}
      <path d="M0 192Q100 176 200 188T320 184V290H0Z" fill="#9c764e"/><path d="M0 206Q120 194 320 204V290H0Z" fill="#87633f"/>${each([[30, 222, 20], [176, 214, -16], [150, 246, 8], [300, 216, 30], [24, 250, -20]], ([x, y, r]) => `<ellipse transform="rotate(${r} ${x} ${y})" cx="${x}" cy="${y}" rx="9" ry="4" fill="#b98f5a"/>`)}
      ${shadow(96, 226, 56, 8)}<path d="M66 228Q78 206 78 160L72 40L34 0H76L94 34L112 0H152L120 44Q116 110 122 170Q122 206 138 228Q118 222 104 230Q88 222 66 228Z" fill="#8a6449"/><path d="M106 40L132 0H152L120 44Q116 110 122 170Q122 206 138 228Q118 222 104 230Q110 130 106 40Z" fill="#6b4a35"/><path d="M84 60Q90 120 86 196M98 76Q102 130 98 170" stroke="#a37c5c" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      ${leaf(40, 14, 150, 1, ...G)}${leaf(60, 10, 100, 0.850, ...G2)}${leaf(110, 6, 40, 0.800, ...G)}${leaf(134, 12, 12, 1.100, ...G2)}${leaf(142, 6, 48, 0.900, ...G)}${leaf(60, 2, 172, 0.900, ...G2)}${leaf(150, 2, -8, 1, ...G)}
      ${cacao(68, 76, 16, 0.900, O)}${cacao(128, 92, -16, 0.900, Y)}${cacao(98, 120, 2, 0.860, R)}
      ${shadow(238, 238, 66, 8)}<g transform="translate(236 208) rotate(-8)"><path d="M-68 0C-64 -26 -38 -34 0 -34S64 -26 74 0C64 26 38 34 0 34S-64 26 -68 0Z" fill="#ad6528"/><path d="M-68 0C-64 -26 -38 -34 0 -34S64 -26 74 0C64 18 38 25 0 25S-64 18 -68 0Z" fill="#d98a45"/><path d="M-57 -3C-52 -21 -32 -26 0 -26S52 -21 61 -3C52 14 32 19 0 19S-52 14 -57 -3Z" fill="#e8d2a4"/><path d="M-50 -4Q-48 -16 -36 -15Q-30 -23 -20 -18Q-12 -25 -2 -19Q8 -25 16 -18Q26 -23 32 -15Q46 -16 52 -4Q46 7 34 7Q28 14 18 11Q8 17 -2 12Q-12 17 -20 11Q-30 14 -36 7Q-48 7 -50 -4Z" fill="${WHITE}"/>
      ${each([[-36, -4], [-20, -10], [-20, 3], [-4, -11], [-4, 4], [13, -10], [13, 4], [29, -8], [28, 3], [42, -4]], ([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6.500" ry="4.600" fill="#7a4a34"/><ellipse cx="${x - 1.200}" cy="${y - 1.200}" rx="4" ry="2.200" fill="#a56f52"/>`)}</g>
      ${tag(36, 178, 'みき', 84, 184)}${tag(222, 100, 'カカオの み', 140, 126)}${tag(244, 154, 'まめ', 230, 201)}
      ${T(160, 275, 'みきに なる カカオの み', 14.500, WHITE)}`);
  }
})();
