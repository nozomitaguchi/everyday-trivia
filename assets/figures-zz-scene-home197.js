// 場面の図 おうちのなか：とけいの ことば（cw）と でんぱどけい（cr）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const lb = s => `<g class="lb">${s}</g>`;
  const pol = (x, y, r, deg) => { const a = deg * Math.PI / 180; return [f1(x + r * Math.sin(a)), f1(y - r * Math.cos(a))]; };
  const hand = (x, y, r, deg, w, c = INK) => `<path d="M${x} ${y}L${pol(x, y, r, deg).join(' ')}" stroke="${c}" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
  // とけい。h じ m ふん（みじかい はりは ふんの ぶんも すすむ）
  const clock = (x, y, r, h, m, o = {}) => {
    const { rim = '#6a98bd', dk = '#436f95', nums = false, sec = null, face = WHITE, drop = true } = o, R = r * 1.17;
    const tk = Array.from({ length: 12 }, (_, i) => `M${pol(x, y, r * 0.93, i * 30).join(' ')}L${pol(x, y, r * (i % 3 ? 0.85 : 0.79), i * 30).join(' ')}`).join('');
    return `${drop ? `<circle cx="${f1(x + r * 0.09)}" cy="${f1(y + r * 0.12)}" r="${f1(R)}" fill="#2a2924" opacity=".15"/>` : ''}<circle cx="${x}" cy="${y}" r="${f1(R)}" fill="${dk}"/><circle cx="${f1(x - r * 0.03)}" cy="${f1(y - r * 0.04)}" r="${f1(R * 0.96)}" fill="${rim}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#d9d3c4"/><circle cx="${f1(x + r * 0.015)}" cy="${f1(y + r * 0.03)}" r="${f1(r * 0.97)}" fill="${face}"/><path d="${tk}" stroke="${INK}" stroke-width="${f1(Math.max(1, r * 0.04))}"/>${nums ? lb(Array.from({ length: 12 }, (_, i) => { const p = pol(x, y, r * 0.67, (i + 1) * 30); return T(p[0], f1(p[1] + 4.2), i + 1, 11.5, '', 'middle', 700); }).join('')) : ''}${hand(x, y, r * (nums ? 0.36 : 0.44), (h % 12 + m / 60) * 30, Math.max(2, r * 0.1))}${hand(x, y, r * (nums ? 0.53 : 0.72), m * 6, Math.max(1.5, r * 0.065))}${sec == null ? '' : hand(x, y, r * 0.78, sec * 6, 1.4, '#c9634e')}<circle cx="${x}" cy="${y}" r="${f1(Math.max(1.6, r * 0.075))}" fill="${sec == null ? INK : '#c9634e'}"/>`;
  };
  // みぎへ すすむ でんぱ
  const waves = (x, y, n, c = '#8fc0dc', dir = 1, w = 3, o = 1) => `<path d="${Array.from({ length: n }, (_, i) => `M${x + dir * i * 10} ${y - 7 - i * 4}q${dir * (5 + i * 2)} ${7 + i * 4} 0 ${14 + i * 8}`).join('')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  // でんぱの とう。(x, y) が ねもと
  const tower = (x, y, h, c = '#dfe6e8') => { const w = h * 0.17; return `<path d="M${f1(x - w)} ${y}L${x} ${y - h}L${f1(x + w)} ${y}M${f1(x - w * 0.8)} ${f1(y - h * 0.2)}L${f1(x + w * 0.55)} ${f1(y - h * 0.45)}L${f1(x - w * 0.32)} ${f1(y - h * 0.68)}M${f1(x + w * 0.8)} ${f1(y - h * 0.2)}L${f1(x - w * 0.55)} ${f1(y - h * 0.45)}L${f1(x + w * 0.32)} ${f1(y - h * 0.68)}M${f1(x - w * 0.8)} ${f1(y - h * 0.2)}H${f1(x + w * 0.8)}M${f1(x - w * 0.55)} ${f1(y - h * 0.45)}H${f1(x + w * 0.55)}" fill="none" stroke="${c}" stroke-width="${f1(Math.max(1.4, h * 0.028))}" stroke-linejoin="round"/><circle cx="${x}" cy="${y - h}" r="${f1(h * 0.09)}" fill="#c9634e" opacity=".35"/><circle cx="${x}" cy="${y - h}" r="${f1(Math.max(2.4, h * 0.05))}" fill="#c9634e"/>`; };
  const stars = (a, c = '#f0e2b0') => `<path d="${a.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
  // げんしどけいの きかい。(x, y) が ひだりうえ
  const rack = (x, y, w, h, c = '#b7c3ca', d = '#8d9ca4') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${d}"/><rect x="${x}" y="${y}" width="${f1(w * 0.84)}" height="${h}" rx="2" fill="${c}"/><rect x="${f1(x + w * 0.12)}" y="${f1(y + h * 0.13)}" width="${f1(w * 0.6)}" height="${f1(h * 0.22)}" rx="1" fill="#33464f"/><path d="M${f1(x + w * 0.2)} ${f1(y + h * 0.24)}h${f1(w * 0.36)}" stroke="#8fd0a8" stroke-width="1.4"/><circle cx="${f1(x + w * 0.26)}" cy="${f1(y + h * 0.5)}" r="${f1(w * 0.09)}" fill="#5f9f7f"/><circle cx="${f1(x + w * 0.56)}" cy="${f1(y + h * 0.5)}" r="${f1(w * 0.09)}" fill="#e5b844"/><path d="M${f1(x + w * 0.16)} ${f1(y + h * 0.7)}h${f1(w * 0.52)}M${f1(x + w * 0.16)} ${f1(y + h * 0.82)}h${f1(w * 0.52)}" stroke="${d}" stroke-width="1.4"/>`;
  const JP = [[[130, 33.5], [131, 33.9], [131.8, 33.4], [131.9, 32.7], [131.4, 31.4], [130.7, 31.1], [130.2, 31.4], [130.4, 32.3], [129.8, 32.7], [129.6, 33.2]], [[132.4, 33.6], [133, 34.1], [134.2, 34.4], [134.7, 34], [134.2, 33.3], [133.5, 33.5], [132.9, 32.8], [132.5, 33.1]], [[131, 34.3], [132.6, 35.4], [133.4, 35.6], [135.2, 35.7], [136, 35.8], [136.7, 36.8], [137.2, 37.5], [137.1, 36.8], [138.4, 37.2], [139.4, 38.2], [140, 39.6], [139.9, 40.5], [140.4, 41.2], [141.4, 41.4], [142, 39.6], [141.5, 38.4], [141, 37.8], [140.9, 36.8], [140.6, 36.2], [140.8, 35.7], [140.3, 35.1], [139.8, 35], [139.7, 35.5], [139.1, 35.2], [138.8, 34.7], [138.2, 34.7], [137, 34.7], [136.8, 34.3], [135.8, 33.5], [135.2, 34], [135.3, 34.6], [134, 34.6], [132.4, 34.2], [131, 34]], [[140.1, 41.5], [140.4, 42.6], [141.3, 43.3], [141.7, 44.4], [141.8, 45.4], [143, 44.4], [144.4, 44], [145.3, 44.2], [145.3, 43.3], [143.6, 42.7], [143.2, 42], [141.8, 42.6], [141, 42.4], [140.9, 41.8]]];
  const at = (x0, y0, k, o, l) => [f1(x0 + (o - 129) * k), f1(y0 - (l - 31) * k * 1.24)];
  const japan = (x0, y0, k) => { const p = `<path d="${JP.map(a => `M${a.map(([o, l]) => at(x0, y0, k, o, l).join(' ')).join('L')}Z`).join('')}"`; return `${p} transform="translate(2 3)" fill="#4f7f94" opacity=".45"/>${p} fill="#8fb88a" stroke="#8fb88a" stroke-width="2" stroke-linejoin="round"/>`; };
  const EAST = [140.85, 37.37], WEST = [130.18, 33.46];
  const NIGHT = '#3c4b6e';
  // かみの ふだ
  const plate = (cx, y, w, h, s, size) => `<rect x="${cx - w / 2 + 2}" y="${y + 3}" width="${w}" height="${h}" rx="3" fill="#2a2924" opacity=".14"/><rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="3" fill="${WHITE}"/>${lb(T(cx, y + h / 2 + size * 0.36, s, size, '', 'middle', 700))}`;

  // ---------- とけいの ことば ----------
  add('clock-cw-table', '320 238', 'かきかたの うつりかわり。土圭（もと）、時計（えどじだい）、時器・時辰儀・時辰表（えどの おわり〜めいじの はじめ）', `
    <rect width="108" height="238" fill="#cfe3e6"/><rect x="106" width="108" height="238" fill="#ecdcc0"/><rect x="214" width="106" height="238" fill="#d3ddd0"/>
    <path d="M0 146Q30 128 60 140T106 134V206H0Z" fill="#a8c79c"/>${sun(20, 74, 9)}
    <path d="M106 60H214M106 168H214M124 60V168M196 60V168" stroke="#c9ab80" stroke-width="3"/>
    <rect x="106" y="168" width="108" height="38" fill="#c9b27e"/><path d="M214 164H320V206H214Z" fill="#b58d64"/>
    ${shadow(54, 178, 40, 8)}<path d="M18 160V170A36 11 0 0 0 90 170V160Z" fill="#98958a"/><ellipse cx="54" cy="160" rx="36" ry="11" fill="#d2cdbf"/><path d="M54 160L78 164L75 167Z" fill="#6f6c64"/><path d="M51.500 160L54 124L56.500 160Z" fill="#8a6449"/><path d="M54 124L56.500 160H54Z" fill="#6b4a35"/>
    ${shadow(160, 180, 26, 5)}<path d="M146 132H174L182 178H138Z" fill="#8a5f42"/><path d="M160 132H174L182 178H160Z" fill="#74492f"/><rect x="144" y="100" width="32" height="34" rx="2" fill="#d9ae4c"/><rect x="168" y="100" width="8" height="34" fill="#b98f36"/><circle cx="158" cy="118" r="11.500" fill="${WHITE}"/><path d="M158 118V109" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/><path d="M158 107.500v2M158 126.500v2M147.500 118h2M166.500 118h2" stroke="${INK}" stroke-width="1.400"/><path d="M149 97Q149 87 160 87T171 97Z" fill="#c79a3d"/><path d="M160 87V82M160 97V100" stroke="#8a6a2a" stroke-width="2"/>
    <path d="M232 172H304V178H232ZM238 178H244V204H238ZM292 178H298V204H292Z" fill="#7d553a"/><path d="M246 172V138Q246 114 268 114T290 138V172Z" fill="#8a5f42"/><path d="M282 172V122Q290 128 290 138V172Z" fill="#6b4530"/>${clock(267, 139, 14, 9, 0, { rim: '#d9ae4c', dk: '#b98f36', drop: false })}<rect x="258" y="159" width="18" height="9" rx="2" fill="#efd9a8"/><circle cx="267" cy="163.500" r="3" fill="#c79a3d"/>
    ${plate(54, 16, 62, 34, '土圭', 23)}${plate(160, 16, 62, 34, '時計', 23)}
    ${plate(267, 10, 80, 30, '時辰儀', 20)}${plate(240, 48, 40, 23, '時器', 15)}${plate(290, 48, 50, 23, '時辰表', 14)}
    <rect y="204" width="320" height="34" fill="#8a7258"/>
    ${tag(54, 194, 'もと')}${tag(160, 194, 'えど')}
    ${lb(`<rect x="218" y="181" width="98" height="33" rx="10" fill="${WHITE}"/>${T(267, 195, 'えどの おわり〜', 11.5)}${T(267, 209, 'めいじの はじめ', 11.5)}`)}
    ${lb(T(160, 230, 'いまは 「時計」', 13, WHITE))}`);

  add('cw-kanji', '320 224', '「時」は おとを あらわす「寺」を もつ じ。「計」は「言」と「十」を あわせた じで、かぞえる・はかるの いみ', `
    ${bg(224, '#c39a6d')}<path d="M0 52H320M0 118H320M0 184H320" stroke="#b1875b" stroke-width="2"/>
    <defs><clipPath id="cw-kanji-a"><rect x="69" y="20" width="60" height="110"/></clipPath><clipPath id="cw-kanji-b"><rect x="205" y="20" width="60" height="110"/></clipPath></defs>
    ${[[82, '時', 'a'], [208, '計', 'b']].map(([x, s, id]) => `<path d="M${x - 50} 21H${x + 54}V139H${x - 50}Z" fill="#2a2924" opacity=".16"/><rect x="${x - 54}" y="16" width="106" height="120" fill="${WHITE}"/><rect x="${x - 54}" y="16" width="106" height="7" fill="#3f5a4a"/><g class="lb">${T(x, 110, s, 86, id === 'a' ? INK : '#4f7fa8', 'middle', 700)}</g><g class="lb" clip-path="url(#cw-kanji-${id})">${T(x, 110, s, 86, '#c9634e', 'middle', 700)}</g>`).join('')}
    <path d="M276 92Q273 80 280 74L292 74Q297 84 290 96Q286 106 283 110Q278 102 276 92Z" fill="${INK}" transform="translate(12 4)"/><path d="M291 78L293 14H301L304 78Z" fill="#a8743f"/><path d="M298 14H301L304 78H299Z" fill="#8a5a2e"/>
    <rect x="274" y="130" width="38" height="50" rx="5" fill="#4a4f52"/><rect x="278" y="134" width="30" height="42" rx="3" fill="#5d6568"/><path d="M282 156H304V168Q293 175 282 168Z" fill="#26282a"/>
    ${tag(82, 160, 'おとは 「寺（じ）」', 100, 116)}
    ${tag(208, 160, '「言」 ＋ 「十」')}
    ${tag(208, 190, 'かぞえる・はかる')}`);

  const bell = (x, y, s, c = '#d9ae4c', d = '#b0852f') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="33" r="6" fill="#6b5030"/><path d="M-30 30C-20 20 -23 -24 0 -26C23 -24 20 20 30 30Z" fill="${c}"/><path d="M4 -26C23 -24 20 20 30 30H10C15 10 15 -16 4 -26Z" fill="${d}"/><path d="M-12 -10Q-15 6 -19 18" stroke="#f3dc9a" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-33" y="27" width="66" height="6" rx="3" fill="${d}"/><rect x="-5" y="-33" width="10" height="9" rx="3" fill="${d}"/></g>`;
  add('cw-clock-bell', '320 232', 'えいごの クロックは、ちゅうせいの ラテンごで「かね」を あらわす クロッカから', `
    ${bg(232, '#cfe3e6')}${cloud(178, 26, 0.8)}${cloud(290, 34, 0.6)}
    <path d="M0 196Q80 176 160 190T320 180V232H0Z" fill="#9cbf8e"/>
    <path d="M36 62H136V206H36Z" fill="#d8c8ab"/><path d="M116 62H136V206H116Z" fill="#b9a583"/><path d="M26 64L86 14L146 64Z" fill="#b5553f"/><path d="M86 14L146 64H110Z" fill="#983f2c"/><rect x="30" y="62" width="112" height="7" fill="#a98f6b"/>
    <path d="M48 154V108Q48 76 82 76T116 108V154Z" fill="#5d5145"/><path d="M48 98H116" stroke="#8a6449" stroke-width="6"/>${bell(82, 118, 0.85)}
    <path d="M36 158H136" stroke="#a98f6b" stroke-width="5"/>
    <path d="M44 106q-10 12 0 26M35 100q-14 18 0 38M124 106q10 12 0 26M133 100q14 18 0 38" fill="none" stroke="#e09d62" stroke-width="3" stroke-linecap="round"/>
    ${arrow(196, 114, 90, 30, '#c97f3e', 9)}
    <path d="M206 232V74Q206 62 218 62H320V232Z" fill="#f3e6d6"/><path d="M206 74Q206 62 218 62H222Q212 64 212 74V232H206Z" fill="#dcc8a8"/><rect x="212" y="206" width="108" height="26" fill="#d8bd97"/>
    ${clock(266, 114, 33, 10, 0, { rim: '#c9634e', dk: '#9c4534' })}
    ${tag(82, 180, 'クロッカ（かね）')}${lb(T(82, 220, 'ちゅうせいの ラテンご', 12.5))}
    ${tag(266, 171, 'クロック', null, null, 13)}${lb(T(266, 197, 'とけい', 12.5) + T(266, 223, 'えいご', 12.5))}`);

  add('cw-oclock', '320 226', '3じを スリー・オクロックと いう ときの オクロックは、オブ・ザ・クロック（とけいの）を みじかく した もの', `
    ${room(226, 188, '#dfe9dc')}
    ${clock(80, 80, 52, 3, 0, { rim: '#c99a5e', dk: '#96693a', nums: true })}
    ${shadow(120, 215, 18)}${person(120, 214, 1.55, { top: '#6a98bd', bottom: '#5a5f70', arm: '<path d="M-6 -21.500L-12 -30M6 -21.500L8.600 -13.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-12.500" cy="-31.500" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>', mouth: 'M-1.500 -27.400Q0 -25 1.500 -27.400Z' })}
    ${tag(58, 170, '3じ', 59, 136)}
    ${lb(`<path d="M150 184L139 178L152 172Z" fill="${WHITE}"/><rect x="150" y="162" width="156" height="30" rx="15" fill="${WHITE}"/>${T(228, 182, 'スリー・オクロック', 14)}`)}
    <rect x="156" y="26" width="152" height="34" rx="6" fill="#b08d52" opacity=".35"/><rect x="153" y="23" width="152" height="34" rx="6" fill="#f0dfb2"/>
    ${lb(T(229, 45, 'オブ・ザ・クロック', 14))}
    ${arrow(229, 86, 180, 14, '#c97f3e', 8)}
    <rect x="182" y="93" width="100" height="34" rx="6" fill="#b08d52" opacity=".45"/><rect x="179" y="90" width="100" height="34" rx="6" fill="#e5b844"/>
    ${lb(T(229, 112, 'オクロック', 15, '', 'middle', 700) + T(229, 146, '1720ねん ごろから', 12.5) + T(178, 78, 'とけいの', 12))}`);

  add('cw-watch', '320 224', 'ウォッチは、ふるい えいごの「みはる、めを さまして いる」から。「ねて いる ひとを おこす とけい」から「ちいさな とけい」の いみに なった', `
    ${bg(224, '#cdb48e')}<rect width="105" height="178" fill="${NIGHT}"/><rect x="109" width="103" height="178" fill="#56688a"/><rect x="216" width="104" height="178" fill="#e6d3b4"/>
    ${stars([[14, 20], [40, 34], [90, 18], [60, 14], [24, 60]])}<path d="M84 36a10 10 0 1 0 8 14a8 8 0 0 1 -8 -14z" fill="#f0e2b0"/>
    <path d="M0 146H12V136H24V146H36V136H48V146H60V136H72V146H84V136H96V146H105V178H0Z" fill="#8a8578"/><path d="M0 160H105M20 146V160M52 146V160M84 146V160M36 160V178M68 160V178" stroke="#746f64" stroke-width="1.500"/>
    <circle cx="77" cy="106" r="22" fill="#f2cf6b" opacity=".25"/>${person(48, 148, 1.75, { top: '#8a4f43', bottom: '#4a4f52', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15 -26" stroke="#8a4f43" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="16" cy="-26.500" r="1.900" fill="#f3cfae"/>' })}<path d="M71 104h12v15h-12z" fill="#f7e2a0"/><path d="M69 104L77 97L85 104ZM70 119h14v3H70ZM77 104v15" fill="#5d5145" stroke="#5d5145"/>
    <path d="M109 162H212V178H109Z" fill="#8a6449"/><path d="M112 118H118V164H112ZM118 146H178V164H118Z" fill="#a8743f"/><rect x="118" y="136" width="58" height="12" rx="4" fill="${WHITE}"/><ellipse cx="129" cy="133" rx="12" ry="6" fill="#f0e8da"/>
    <circle cx="131" cy="125" r="11" fill="#f3cfae"/><path d="M120 125Q119 112 131 113Q143 113 142 122Q136 118 129 119Q124 120 120 125Z" fill="#5a4334"/><path d="M126 126q2 2 4 0M134 126q2 2 4 0" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/><path d="M128 148Q146 128 176 140V156H122Z" fill="#c9634e"/><path d="M150 135Q164 134 176 140V156H156Z" fill="#a84d3b"/>
    <path d="M184 128H208V133H184ZM187 133h4V162h-4ZM201 133h4V162h-4Z" fill="#6b4a35"/><rect x="185" y="102" width="22" height="26" rx="2" fill="#b98f36"/><circle cx="196" cy="115" r="9" fill="${WHITE}"/>${hand(196, 115, 4, 180, 2)}${hand(196, 115, 6.5, 0, 1.5)}<path d="M188 101Q188 91 196 91T204 101Z" fill="#d9ae4c"/><path d="M181 96l-6 -4M182 89l-4 -6M210 97l2 -1M207 87l3 -5" stroke="#f2cf6b" stroke-width="2.400" stroke-linecap="round"/>
    <rect x="216" y="142" width="104" height="36" fill="#a8743f"/><path d="M216 142H320V148H216Z" fill="#c08c58"/>
    <path d="M268 70Q284 50 300 74T306 142Q300 156 286 150" fill="none" stroke="#b98f36" stroke-width="3" stroke-dasharray="4 2.500"/>
    <circle cx="265" cy="74" r="6" fill="none" stroke="#b98f36" stroke-width="3"/><rect x="261" y="78" width="8" height="8" fill="#b98f36"/>${clock(265, 112, 24, 7, 0, { rim: '#d9ae4c', dk: '#a87d2c' })}
    ${arrow(118, 24, 90, 16, '#e09d62', 7)}${arrow(225, 24, 90, 16, '#c97f3e', 7)}
    ${lb(T(52, 198, 'みはる・', 12.5) + T(52, 214, 'めを さます', 12.5) + T(160, 198, 'ひとを おこす', 12.5) + T(160, 214, 'とけい', 12.5) + T(268, 206, 'ちいさな とけい', 12.5))}`);

  add('cw-clockwise', '320 226', '「とけいまわり」は、とけいの はりと おなじ ほうこうに まわる こと、みぎまわり。えいごの クロックワイズは 1882ねんから', `
    ${room(226, 194, '#f0dccb', '#c9a27c')}
    ${clock(106, 101, 56, 1, 0, { rim: '#5f9f7f', dk: '#437a5e', nums: true })}
    ${[-52, 68, 188].map(a => { const p = pol(106, 101, 80, a), q = pol(106, 101, 80, a + 74), t = pol(106, 101, 80, a + 86), i = pol(106, 101, 71, a + 73), o = pol(106, 101, 89, a + 73); return `<path d="M${p.join(' ')}A80 80 0 0 1 ${q.join(' ')}" fill="none" stroke="#e08a4e" stroke-width="7" stroke-linecap="round"/><path d="M${i.join(' ')}L${t.join(' ')}L${o.join(' ')}Z" fill="#e08a4e" stroke="#e08a4e" stroke-width="2" stroke-linejoin="round"/>`; }).join('')}
    <rect x="207" y="25" width="106" height="60" rx="6" fill="#2a2924" opacity=".12"/><rect x="204" y="22" width="106" height="60" rx="6" fill="${WHITE}"/>
    ${lb(T(257, 47, 'とけいまわり', 15, '', 'middle', 700) + T(257, 69, '＝ みぎまわり', 13))}
    <rect x="207" y="101" width="106" height="54" rx="6" fill="#2a2924" opacity=".12"/><rect x="204" y="98" width="106" height="54" rx="6" fill="#cfe0ea"/>
    ${lb(T(257, 121, 'クロックワイズ', 13) + T(257, 141, '1882ねんから', 12.5))}
    ${shadow(214, 216, 14)}${person(214, 215, 1.25, { top: '#e5b844', bottom: '#4f6f8c', long: true })}<path d="M250 200H304V206H250ZM256 206h4V220h-4ZM294 206h4V220h-4Z" fill="#8a6449"/>${plant(278, 200)}`);

  {
    const cx = 160, cy = 126, R = 100, N = ['ね', 'うし', 'とら', 'う', 'たつ', 'み', 'うま', 'ひつじ', 'さる', 'とり', 'いぬ', 'い'];
    const wedge = (i, c) => `<path d="M${cx} ${cy}L${pol(cx, cy, R, i * 30 - 15).join(' ')}A${R} ${R} 0 0 1 ${pol(cx, cy, R, i * 30 + 15).join(' ')}Z" fill="${c}"/>`;
    const C = ['#56688a', '#5f7396', '#7f92ae', '#e3c9a8', '#efdcb4', '#f3e5bd', '#e9b93f', '#f3e5bd', '#efdcb4', '#e3c0a0', '#7f92ae', '#5f7396'];
    add('cw-uma', '320 288', 'しょうごは、じゅうにしの うまの こくの まんなか。うまの こくは いまの 11じから 13じ', `
      ${bg(288, '#4a5a7d')}<path d="M0 112Q160 88 320 112V288H0Z" fill="#e9c9a2"/><path d="M0 150Q160 130 320 150V288H0Z" fill="#bcdbe3"/><path d="M0 232Q90 214 200 228T320 222V288H0Z" fill="#9cbf8e"/>
      ${stars([[22, 24], [50, 60], [292, 20], [274, 58], [70, 20], [304, 84]])}<path d="M30 74a11 11 0 1 0 9 15a9 9 0 0 1 -9 -15z" fill="#f0e2b0"/>
      <circle cx="${cx + 3}" cy="${cy + 5}" r="109" fill="#2a2924" opacity=".18"/><circle cx="${cx}" cy="${cy}" r="108" fill="#8a5f42"/><circle cx="${cx - 1}" cy="${cy - 2}" r="105" fill="#b0835a"/>
      ${N.map((_, i) => wedge(i, C[i])).join('')}
      <path d="${N.map((_, i) => `M${cx} ${cy}L${pol(cx, cy, R, i * 30 + 15).join(' ')}`).join('')}" stroke="${WHITE}" stroke-width="1.500" opacity=".7"/>
      <path d="M${cx} ${cy}V${cy + 58}" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="#6b4a35"/>
      <path d="M${cx} ${cy + 66}l-6 -11h12z" fill="#c9634e" stroke="#c9634e" stroke-linejoin="round"/>
      ${lb(N.map((s, i) => { const p = pol(cx, cy, i === 6 ? 84 : 78, i * 30); return T(p[0], f1(p[1] + (i === 6 ? 7 : 4.5)), s, i === 6 ? 15 : 12.5, [0, 1, 2, 10, 11].includes(i) ? WHITE : '', 'middle', i === 6 ? 700 : ''); }).join(''))}
      ${sun(292, 178, 10)}
      <g transform="translate(18 -4)"><path d="M10 226Q6 214 14 210H40L46 190Q48 184 55 185L68 192Q71 196 67 200L58 199L54 218Q52 226 44 227L45 250H40L36 230H22L18 250H13L14 230Z" fill="#a8693f"/><path d="M13 230L14 226Q30 231 44 227L45 250H40L36 230H22L18 250H13Z" fill="#8a5230"/><path d="M50 183Q40 190 36 210L42 210Q48 196 53 187ZM11 212Q0 218 4 238Q10 230 12 222Z" fill="#4a3428"/><path d="M50 186l1 -7l5 6z" fill="#a8693f"/><circle cx="58" cy="191" r="1.200" fill="${INK}"/></g>
      ${tag(216, 244, '11じ', ...pol(cx, cy, R, 165))}${tag(104, 244, '13じ', ...pol(cx, cy, R, 195))}
      ${tag(160, 270, 'しょうご（12じ）', cx, cy + 100, 12)}`);
  }

  add('cw-gozen-gogo', '320 214', 'ごぜん・ごごの「ご」も うまの こくで しょうごの こと。ごぜんは よるの 12じから しょうごまで、ごごは しょうごから よるの 12じまで', `
    <defs><linearGradient id="cw-gozen-gogo-s"><stop offset="0" stop-color="#34425f"/><stop offset=".16" stop-color="#4f6187"/><stop offset=".27" stop-color="#e3b592"/><stop offset=".38" stop-color="#bcdbe3"/><stop offset=".62" stop-color="#bcdbe3"/><stop offset=".73" stop-color="#e0a27c"/><stop offset=".84" stop-color="#4f6187"/><stop offset="1" stop-color="#34425f"/></linearGradient><linearGradient id="cw-gozen-gogo-g"><stop offset="0" stop-color="#2a3f3a"/><stop offset=".38" stop-color="#2a3f3a" stop-opacity="0"/><stop offset=".62" stop-color="#2a3f3a" stop-opacity="0"/><stop offset="1" stop-color="#2a3f3a"/></linearGradient></defs>
    <rect width="320" height="214" fill="url(#cw-gozen-gogo-s)"/>
    ${stars([[12, 60], [30, 24], [48, 48], [290, 26], [308, 58], [272, 50]])}<path d="M20 78a10 10 0 1 0 8 14a8 8 0 0 1 -8 -14zM300 78a10 10 0 1 0 8 14a8 8 0 0 1 -8 -14z" fill="#f0e2b0"/>
    <path d="M86 138C100 32 220 32 234 138" fill="none" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 5" opacity=".8"/>
    <circle cx="86" cy="138" r="12" fill="#e58a55"/>${sun(160, 58, 15)}<circle cx="234" cy="138" r="12" fill="#d8683f"/>
    <path d="M0 142Q80 126 160 138T320 134V214H0Z" fill="#7fa878"/><path d="M0 142Q80 126 160 138T320 134V214H0Z" fill="url(#cw-gozen-gogo-g)"/>
    ${tree(126, 150, 0.8)}${tree(196, 150, 0.7)}${shadow(160, 160, 12)}${person(160, 160, 1, { top: '#c9634e' })}
    <rect y="164" width="320" height="50" fill="#5d7f63"/><path d="M20 172H300" stroke="${WHITE}" stroke-width="4"/><circle cx="20" cy="172" r="5" fill="#f0e2b0"/><circle cx="300" cy="172" r="5" fill="#f0e2b0"/><circle cx="160" cy="172" r="6" fill="#e9b93f"/>
    ${lb(T(34, 198, 'よる12じ', 12.5, WHITE) + T(160, 199, 'しょうご', 14, WHITE, 'middle', 700) + T(286, 198, 'よる12じ', 12.5, WHITE))}
    ${tag(90, 172, 'ごぜん', null, null, 14)}${tag(230, 172, 'ごご', null, null, 14)}
    ${tag(160, 20, '「ご」 ＝ うま（しょうご）')}`);

  add('cw-oyatsu', '320 226', '「やつ」は むかしの じこくの なまえで、いまの ごご2じごろ。おやつは やつどきに たべた ことから、ごご3じ ぜんごの かんしょく', `
    <rect width="158" height="226" fill="#cfe3e6"/><rect x="162" width="158" height="226" fill="#f3e0d2"/>
    <path d="M0 132Q50 116 158 128V200H0Z" fill="#a8c79c"/><path d="M0 0H158V10L0 22Z" fill="#7d6a55"/><rect x="142" y="8" width="10" height="150" fill="#a8743f"/>
    <path d="M0 158H158V168H0Z" fill="#c99a66"/><path d="M0 168H158V200H0Z" fill="#8a6449"/>
    <path d="M38 158V132Q38 126 45 125H61Q68 126 68 132V158Z" fill="#4f6f8c"/><path d="M53 125L48 158H58Z" fill="#3f5a74"/><path d="M36 158H72V166Q54 170 36 166Z" fill="#3f5a74"/><path d="M42 166V186M64 166V186" stroke="#f3cfae" stroke-width="7" stroke-linecap="round"/><path d="M38 190h9M60 190h9" stroke="#b08d52" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(0 0)"><path d="M65 131L80 128" stroke="#4f6f8c" stroke-width="8" stroke-linecap="round"/><circle cx="84" cy="126" r="4" fill="#f3cfae"/><path d="M84 132V104" stroke="#a8743f" stroke-width="1.800"/><circle cx="84" cy="105" r="5" fill="#e8a9ac"/><circle cx="84" cy="113" r="5" fill="${WHITE}"/><circle cx="84" cy="121" r="4.600" fill="#8fb88a"/><circle cx="53" cy="112" r="15" fill="#f3cfae"/><path d="M37 113Q35 96 53 95T69 113Q64 103 53 104T37 113Z" fill="#3f3a36"/><circle cx="53" cy="93" r="5" fill="#3f3a36"/><circle cx="48" cy="112" r="1.500" fill="${INK}"/><circle cx="59" cy="112" r="1.500" fill="${INK}"/><circle cx="44" cy="117" r="2.400" fill="#e3aab2"/><circle cx="63" cy="117" r="2.400" fill="#e3aab2"/><path d="M50 118Q53.500 121 57 118" stroke="${INK}" stroke-width="1.400" fill="none" stroke-linecap="round"/></g>
    <rect x="64" y="12" width="76" height="84" rx="10" fill="#fffdf8"/>${clock(102, 54, 17, 2, 0, { rim: '#c99a5e', dk: '#96693a', drop: false })}
    ${tag(33, 46, 'やつ', null, null, 15)}${lb(T(102, 28, 'いまの', 11.5) + T(102, 89, 'ごご 2じ ごろ', 11.5))}<rect y="200" width="158" height="26" fill="#c9b591"/>
    <rect x="162" y="190" width="158" height="36" fill="#d8bd97"/>
    ${clock(288, 46, 21, 3, 0, { rim: '#6a98bd', dk: '#436f95' })}
    ${person(204, 206, 2, { top: '#e5b844', bottom: '#4f6f8c', long: true, legs: false, mouth: 'M-2 -27.800Q0 -24.800 2 -27.800Z' })}
    <path d="M178 170H314V178H178Z" fill="#b58d64"/><path d="M184 178h7V214h-7ZM301 178h7V214h-7Z" fill="#96693a"/>
    <ellipse cx="262" cy="170" rx="34" ry="5" fill="#9fb8c4"/><ellipse cx="262" cy="168" rx="34" ry="5" fill="${WHITE}"/><path d="M240 167V146Q262 136 284 146V167Q262 173 240 167Z" fill="#f2d79a"/><path d="M240 156Q262 163 284 156V161Q262 168 240 161Z" fill="#d98472"/><path d="M238 148Q240 136 262 136T286 148Q280 155 274 149T262 151T250 150T238 148Z" fill="${WHITE}"/><path d="M262 124Q271 124 269 131Q267 138 262 139Q257 138 255 131Q253 124 262 124Z" fill="#c9634e"/><path d="M256 125L262 121L268 125L262 128Z" fill="#5f9f7f"/>
    ${tag(202, 28, 'おやつ', null, null, 15)}${lb(T(250, 94, 'ごご 3じ ぜんご', 12.5))}
    <rect x="156" width="6" height="226" fill="${WHITE}"/>
    ${lb(T(78, 216, 'むかしの じこくの なまえ', 11.5, INK))}`);

  add('clock-cw-look', '320 226', 'いえの とけいや うでどけいの もじばんに、クロックや ウォッチの もじが ないか みる。おきどけいと うでどけいで くらべる', `
    ${bg(226, '#d5e3dc')}<rect y="134" width="320" height="92" fill="#c39a6d"/><rect y="134" width="320" height="7" fill="#d6b184"/>
    ${shadow(84, 178, 62, 9)}<path d="M26 174V86Q26 24 84 24T142 86V174Z" fill="#9c6a44"/><path d="M130 174V58Q142 70 142 86V174Z" fill="#7d5132"/><path d="M36 64Q46 34 78 32" stroke="#c0905f" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="18" y="168" width="132" height="11" rx="3" fill="#7d5132"/>
    ${clock(82, 90, 40, 10, 10, { rim: '#d9ae4c', dk: '#b0852f', drop: false })}<rect x="54" y="142" width="56" height="20" rx="4" fill="#f3e3ba"/>${lb(T(82, 157, '？', 14, '#9c4534', 'middle', 700))}
    <path d="M216 26H252V170H216Z" fill="#2a2924" opacity=".15" transform="translate(5 5)"/><path d="M216 32Q216 26 222 26H246Q252 26 252 32V70H216Z" fill="#4f7fa8"/><path d="M216 130H252V172L234 184L216 172Z" fill="#4f7fa8"/><path d="M242 26H246Q252 26 252 32V70H242ZM242 130H252V172L242 179Z" fill="#3d6586"/><path d="M234 146h.1M234 156h.1M234 166h.1" stroke="#2f4f6a" stroke-width="4" stroke-linecap="round"/><rect x="267" y="96" width="8" height="9" rx="2" fill="#8d9ca4"/>
    ${clock(234, 100, 31, 10, 10, { rim: '#c3cdd2', dk: '#8d9ca4', drop: false })}<rect x="221" y="110" width="26" height="15" rx="3" fill="#dfe9ee"/>${lb(T(234, 122, '？', 12.5, '#9c4534', 'middle', 700))}
    <path d="M255 142L290 174" stroke="#6b4a35" stroke-width="8" stroke-linecap="round"/><circle cx="238" cy="126" r="22" fill="#ffffff" opacity=".22"/><circle cx="238" cy="126" r="22" fill="none" stroke="#c9634e" stroke-width="4.500"/><path d="M221 131Q223 138 229 142" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M306 226Q300 200 288 192Q276 184 276 174Q278 164 288 166Q300 166 306 176L320 188V226Z" fill="#f3cfae"/><path d="M279 176q8 -6 14 0M280 184q8 -5 14 1" stroke="#dba982" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${tag(84, 204, 'おきどけい', null, null, 13)}${tag(228, 204, 'うでどけい', null, null, 13)}`);

  // ---------- でんぱどけい ----------
  add('cr-atomic', '320 240', 'じょうほうつうしんけんきゅうきこうは、さいだい 4だいの すいそメーザ、やく 18だいの セシウムげんしどけい、1だいの ストロンチウムこうこうしどけいで にほんひょうじゅんじを きめて いる', `
    ${bg(240, '#d9e4e6')}<path d="M0 0H320V14H0Z" fill="#c2d0d4"/><path d="M20 5H140M180 5H300" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    <rect y="150" width="320" height="90" fill="#b3bfc1"/><path d="M0 150H320" stroke="#c9d3d5" stroke-width="4"/>
    <rect x="8" y="50" width="196" height="108" rx="3" fill="#8b999f"/><path d="M8 100H204" stroke="#a9b6bb" stroke-width="5"/>
    <defs><g id="cr-atomic-r">${rack(0, 0, 18, 42)}</g></defs>${Array.from({ length: 18 }, (_, i) => `<use href="#cr-atomic-r" x="${f1(12 + (i % 9) * 21.2)}" y="${i < 9 ? 56 : 108}"/>`).join('')}<rect x="8" y="150" width="196" height="8" fill="#75838a"/>
    ${[0, 1, 2, 3].map(i => rack(214 + i * 25, 78, 22, 78, '#e0b98a', '#b98a58')).join('')}
    ${shadow(92, 220, 70, 7)}<rect x="24" y="190" width="130" height="10" rx="2" fill="#5d6c75"/><path d="M32 200h8V218h-8ZM138 200h8V218h-8Z" fill="#4a565d"/><rect x="30" y="176" width="26" height="14" rx="2" fill="#7f74ad"/><path d="M56 183H82" stroke="#c9634e" stroke-width="2.400"/><circle cx="96" cy="176" r="14" fill="#c7d3d8"/><circle cx="96" cy="176" r="9" fill="#5b7fa8"/><path d="M92 173h.1M96 173h.1M100 173h.1M92 178h.1M96 178h.1M100 178h.1" stroke="#cde2e8" stroke-width="2.400" stroke-linecap="round"/><path d="M110 183H128" stroke="#c9634e" stroke-width="2.400"/><rect x="126" y="172" width="16" height="18" rx="2" fill="#8d9ca4"/>
    ${tag(108, 34, 'セシウムげんしどけい やく 18だい', null, null, 11.5)}
    ${lb(`<rect x="214" y="34" width="98" height="36" rx="10" fill="${WHITE}"/>${T(263, 49, 'すいそメーザ', 12)}${T(263, 64, 'さいだい 4だい', 12)}`)}
    ${lb(`<path d="M190 200L142 184" stroke="${INK}" stroke-width="1.300"/><circle cx="142" cy="184" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="174" y="178" width="140" height="38" rx="10" fill="${WHITE}"/>${T(244, 193, 'ストロンチウム', 12)}${T(244, 209, 'こうこうしどけい 1だい', 11.5)}`)}`);

  add('cr-utc9', '320 230', 'げんしどけいの じこくを 1じかんに 1かい へいきんして きょうていせかいじを つくる。にほんひょうじゅんじは それを 9じかん すすめた じこく', `
    ${bg(230, '#dfe7ea')}<rect y="172" width="320" height="58" fill="#a9b7bb"/><path d="M0 172H320" stroke="#c9d3d5" stroke-width="4"/>
    ${shadow(46, 176, 40, 5)}${[0, 1, 2].map(i => rack(10 + i * 25, 110, 22, 64)).join('')}
    <path d="M22 110V84H104M47 110V84M72 110V84" stroke="#5d6c75" stroke-width="2.400" fill="none"/>${arrow(112, 84, 90, 12, '#5d6c75', 6)}
    <rect x="114" y="58" width="66" height="50" rx="5" fill="#4a565d"/><rect x="118" y="62" width="58" height="42" rx="3" fill="#dff0e6"/><path d="M122 70Q134 66 146 80H172M122 94Q134 98 146 81M122 82H146" fill="none" stroke="#5f9f7f" stroke-width="2.400" stroke-linecap="round"/><path d="M142 108h10v14h12v5h-34v-5h12z" fill="#6f7f88"/><path d="M112 127H184V134H112ZM118 134h6V174h-6ZM172 134h6V174h-6Z" fill="#8a7a69"/>
    ${arrow(204, 82, 90, 16, '#c97f3e', 8)}
    ${clock(262, 58, 26, 1, 0, { rim: '#8d9ca4', dk: '#66757d' })}
    ${arrow(290, 132, 180, 18, '#c9634e', 9)}
    ${clock(262, 168, 26, 10, 0, { rim: '#c9634e', dk: '#9c4534' })}
    ${tag(46, 200, 'げんしどけい', 46, 166)}${tag(147, 40, 'へいきん', 147, 64)}${lb(T(148, 192, '1じかんに', 12) + T(148, 207, '1かい', 12))}
    ${tag(258, 18, 'せかいの じこく')}
    ${tag(232, 114, '＋9じかん', null, null, 12.5)}
    ${tag(250, 214, 'にほんひょうじゅんじ', null, null, 12)}`);

  add('cr-second', '320 232', '1びょうの ながさは 1967ねんから、セシウム133の げんしが だす でんじは 9,192,631,770かいぶんの じかん。それより まえは ちきゅうの じてんや こうてんで きめた', `
    <rect width="132" height="232" fill="${NIGHT}"/><rect x="132" width="188" height="232" fill="#dfe7ea"/><rect x="132" y="150" width="188" height="82" fill="#a9b7bb"/>
    ${stars([[16, 56], [110, 50], [22, 150], [118, 154], [60, 46], [96, 26]])}
    <ellipse cx="66" cy="106" rx="54" ry="38" fill="none" stroke="#8fa3c4" stroke-width="2" stroke-dasharray="4 4"/>${sun(66, 106, 13)}
    <path d="M12 114Q16 138 42 145" fill="none"/>
    <circle cx="102" cy="134" r="17" fill="#5b8fb8"/><path d="M90 126Q96 118 106 119Q110 126 102 130Q96 136 90 126ZM104 138Q112 134 116 138Q112 147 106 148Z" fill="#7fb088"/><path d="M106 117.500A17 17 0 0 1 106 150.500A24 24 0 0 0 106 117.500Z" fill="#33506e" opacity=".5"/>
    <path d="M95 109L109 159" stroke="#f0e2b0" stroke-width="1.800"/>
    <path d="M84 146Q102 162 119 142" fill="none" stroke="#e09d62" stroke-width="3" stroke-linecap="round"/><path d="M124 135l-1 10l-8 -5z" fill="#e09d62"/>
    ${arrow(52, 140, -76, 14, '#e09d62', 5).replace('rotate(-76)', 'rotate(98)')}
    ${tag(66, 24, 'まえ')}${lb(T(66, 188, 'ちきゅうの', 13, WHITE) + T(66, 206, 'まわりかた', 13, WHITE))}
    ${shadow(174, 156, 30, 5)}${rack(152, 62, 44, 92)}
    <path d="M200 100${'q4 -22 8 0t8 0'.repeat(6)}" fill="none" stroke="#c9634e" stroke-width="3"/>
    <path d="M200 124V130H296V124" fill="none" stroke="${INK}" stroke-width="1.600"/>
    ${tag(226, 24, '1967ねんから')}${tag(254, 62, 'セシウムの げんし', 185, 80, 11.5)}${lb(T(248, 145, '1びょう', 13, '', 'middle', 700))}
    ${lb(T(226, 188, '9,192,631,770かい', 15.5, '', 'middle', 700) + T(226, 208, 'ふるえる じかん', 13))}
    <path d="M132 0V232" stroke="${WHITE}" stroke-width="5"/>`);

  add('cr-two', '320 214', 'ひょうじゅんでんぱ（ジェイジェイワイ）は、2かしょの そうしんじょから でて いる', `
    ${bg(214, '#c4dde4')}${cloud(160, 34, 0.9)}${cloud(36, 26, 0.6)}<path d="M0 150Q80 120 160 138T320 126V214H0Z" fill="#a9c9b8"/>
    <path d="M-20 200L52 116Q80 96 108 116L176 200Z" fill="#6fa27c"/><path d="M80 101Q96 104 108 116L176 200H92Q104 150 80 101Z" fill="#4f8464"/>
    <path d="M150 200L212 108Q240 88 268 108L344 200Z" fill="#7fae7c"/><path d="M240 93Q256 97 268 108L344 200H256Q266 146 240 93Z" fill="#5c9068"/>
    ${tower(80, 106, 60, '#66757d')}${tower(240, 98, 72, '#66757d')}
    ${waves(96, 48, 3, '#4f7fa8')}${waves(64, 48, 3, '#4f7fa8', -1)}${waves(256, 28, 3, '#4f7fa8')}${waves(224, 28, 3, '#4f7fa8', -1)}
    <path d="M100 116h16v9h-16zM264 108h16v9h-16z" fill="#f3e6d6"/><path d="M97 116l11 -7l11 7zM261 108l11 -7l11 7z" fill="#c9634e"/>
    ${tree(16, 178, 0.9)}${tree(32, 180, 0.7)}${tree(306, 178, 0.9)}${tree(160, 179, 0.8)}
    <rect y="176" width="320" height="38" fill="#4f7359"/>
    ${tag(80, 150, 'にし', null, null, 13)}${tag(240, 150, 'ひがし', null, null, 13)}
    ${lb(T(80, 200, '60キロヘルツ', 14, WHITE, 'middle', 700) + T(240, 200, '40キロヘルツ', 14, WHITE, 'middle', 700))}`);

  {
    const X = 84, Y = 240, K = 11.4, e = at(X, Y, K, ...EAST), w = at(X, Y, K, ...WEST);
    const sea = h => `${bg(h, '#a9cfdb')}<path d="M14 ${h - 22}q6 -5 12 0t12 0M282 ${h - 90}q6 -5 12 0t12 0M20 30q6 -5 12 0t12 0" stroke="${WHITE}" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`;
    add('cr-stations', '320 262', 'ひょうじゅんでんぱは 2かしょから でる。ふくしまけんの おおたかどややまから 40キロヘルツ、さがけんと ふくおかけんの さかいの はがねやまから 60キロヘルツ', `
      ${sea(262)}${japan(X, Y, K)}
      ${[e, w].map(p => `${tower(p[0], p[1] + 2, 34, '#4a565d')}${waves(p[0] + 8, p[1] - 32, 2, '#c9634e', 1, 2.4)}${waves(p[0] - 8, p[1] - 32, 2, '#c9634e', -1, 2.4)}<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#c9634e" stroke="${WHITE}" stroke-width="1.500"/>`).join('')}
      ${lb(`<path d="M260 206L${e[0]} ${e[1]}" stroke="${INK}" stroke-width="1.300"/><circle cx="${e[0]}" cy="${e[1]}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="206" y="198" width="110" height="54" rx="10" fill="${WHITE}"/>${T(261, 213, 'ふくしまけん', 11.5)}${T(261, 229, 'おおたかどややま', 12)}${T(261, 246, '40キロヘルツ', 13, '#a84d3b', 'middle', 700)}`)}
      ${lb(`<path d="M66 126L${w[0]} ${w[1]}" stroke="${INK}" stroke-width="1.300"/><circle cx="${w[0]}" cy="${w[1]}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="4" y="62" width="130" height="68" rx="10" fill="${WHITE}"/>${T(69, 77, 'さがけんと', 11.5)}${T(69, 92, 'ふくおかけんの さかい', 11.5)}${T(69, 107, 'はがねやま', 12)}${T(69, 124, '60キロヘルツ', 13, '#a84d3b', 'middle', 700)}`)}`);
    const k = 6.4, x = 122, y = 190, E = at(x, y, k, ...EAST), W = at(x, y, k, ...WEST), R = f1(1000 / 111 * k * 1.24);
    add('cr-range', '320 252', 'でんりょくは どちらも 50キロワット。でんぱの とどく はんいは、おきどけいで およそ 1000キロメートル', `
      ${sea(252)}${japan(x, y, k)}
      ${[[E, '#4f7fa8'], [W, '#c9634e']].map(([p, c]) => `<circle cx="${p[0]}" cy="${p[1]}" r="${R}" fill="${c}" opacity=".17"/><circle cx="${p[0]}" cy="${p[1]}" r="${R}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="6 4"/>`).join('')}
      <path d="M${E[0]} ${E[1]}H${f1(E[0] + R)}M${W[0]} ${W[1]}H${f1(W[0] - R)}" stroke="${INK}" stroke-width="1.800"/><path d="M${f1(E[0] + R - 6)} ${E[1] - 4}l6 4l-6 4M${f1(W[0] - R + 6)} ${W[1] - 4}l-6 4l6 4" fill="none" stroke="${INK}" stroke-width="1.800"/>
      ${tower(E[0], E[1] + 1, 30, '#4a565d')}${tower(W[0], W[1] + 1, 30, '#4a565d')}
      ${tag(58, 48, '50キロワット', W[0], W[1] - 29)}${tag(262, 24, '50キロワット', E[0], E[1] - 29)}
      ${lb(`<rect x="203" y="205" width="110" height="38" rx="10" fill="${WHITE}"/>${T(258, 220, 'おきどけいで', 12)}${T(258, 236, 'およそ 1000キロ', 12.5, '', 'middle', 700)}`)}
      ${lb(T(f1(E[0] + R / 2 + 6), E[1] + 15, '1000キロ', 11.5) + T(f1(W[0] - R / 2 - 4), W[1] + 15, '1000キロ', 11.5))}`);
  }

  {
    // つよい ところと よわい ところの なみ
    const amp = (x, y, w, on, A, a, c1, c2) => { const seg = (x0, l, h, c) => { const n = Math.max(1, Math.round(l / 5)), d = l / n / 4; return `<path d="M${f1(x0)} ${y}${`q${f1(d)} ${-h * 2} ${f1(d * 2)} 0t${f1(d * 2)} 0`.repeat(n)}" fill="none" stroke="${c}" stroke-width="2.200"/>`; }; return seg(x, w * on, A, c1) + seg(x + w * on, w * (1 - on), a, c2); };
    const S = [[0.8, '0'], [0.5, '1'], [0.2, 'めじるし'], [0.5, '1']];
    add('cr-pulse', '320 224', 'でんぱは 1びょうに 1かい つよく なったり よわく なったり する。つよい じかんの ながさで 0か 1か めじるしかを おくる', `
      ${bg(224, NIGHT)}${stars([[14, 20], [60, 14], [300, 16], [250, 12]])}
      <path d="M0 200L0 176Q26 150 44 176L70 200Z" fill="#4f8464"/><path d="M0 194Q100 176 200 190T320 184V224H0Z" fill="#35574a"/>
      ${tower(24, 170, 50)}
      ${S.map(([on], i) => `<rect x="${50 + i * 65}" y="66" width="${65 * on}" height="70" fill="#8fc0dc" opacity=".22"/>`).join('')}
      ${S.map(([on], i) => amp(50 + i * 65, 101, 65, on, 28, 4, '#a9dcf0', '#7f92b8')).join('')}
      <path d="M50 56V146M115 56V146M180 56V146M245 56V146M310 56V146" stroke="#f0e2b0" stroke-width="1.500" stroke-dasharray="3 3"/>
      ${S.map(([, s], i) => tag(50 + i * 65 + 32, 160, s, null, null, s.length > 1 ? 11.5 : 15)).join('')}
      ${tag(88, 44, 'つよい', 76, 76)}${tag(150, 44, 'よわい', 164, 99)}
      ${lb(T(244, 48, '1びょうごとに ひとつ', 12.5, WHITE) + T(170, 210, 'つよい じかんの ながさで おくる', 13, WHITE))}`);
    add('cr-pulse-table', '320 232', 'パルスの ながさが 0.8びょうなら 0、0.5びょうなら 1、0.2びょうなら めじるし（ポジションマーカー）', `
      ${bg(232, '#e3d3b8')}<rect y="196" width="320" height="36" fill="#b58d64"/><rect y="196" width="320" height="5" fill="#cda67b"/>
      <rect x="8" y="12" width="230" height="188" rx="10" fill="#4a565d"/><rect x="8" y="12" width="230" height="182" rx="10" fill="#66757d"/><rect x="16" y="20" width="214" height="166" rx="5" fill="#2f3f55"/><path d="M36 200h20v6H36zM190 200h20v6h-20z" fill="#33464f"/>
      ${[[0.8, '0'], [0.5, '1'], [0.2, 'めじるし']].map(([v, s], i) => { const y = 48 + i * 47; return `<rect x="22" y="${y - 17}" width="200" height="34" rx="3" fill="#41557a"/><rect x="22" y="${y - 17}" width="${200 * v}" height="34" rx="3" fill="#6fa9cc"/>${amp(22, y, 200, v, 11, 2, '#dff2fa', '#7f92b8')}${next(246, y)}<g class="lb"><rect x="${22 + 200 * v - (v > .3 ? 70 : -6)}" y="${y - 10}" width="64" height="20" rx="10" fill="${WHITE}"/>${T(22 + 200 * v - (v > .3 ? 38 : -38), y + 4.4, `${v}びょう`, 12)}</g>${s.length > 1 ? lb(`<rect x="260" y="${y - 14}" width="56" height="28" rx="8" fill="#c9634e"/>${T(288, y + 4.4, s, 12, '#fff', 'middle', 700)}`) : `<rect x="268" y="${y - 17}" width="38" height="36" rx="6" fill="#b08d52" opacity=".5"/>${lb(`<rect x="266" y="${y - 19}" width="38" height="36" rx="6" fill="${WHITE}"/>${T(285, y + 7, s, 22, '', 'middle', 700)}`)}`}`; }).join('')}
      <path d="M22 168V174H222V168" fill="none" stroke="#f0e2b0" stroke-width="1.800"/>${lb(`<rect x="94" y="164" width="56" height="20" fill="#2f3f55"/>${T(122, 179, '1びょう', 12.5, '#f0e2b0')}`)}
      ${lb(T(160, 221, 'つよい ところの ながさで きまる', 13))}`);
  }

  {
    const cx = 126, cy = 125, r = 78, u = f1(2 * Math.PI * r / 60 * 1000) / 1000, M = [0, 9, 19, 29, 39, 49, 59];
    const cell = 2 * Math.PI * r / 60;
    add('cr-frame', '320 250', '60びょう（60ビット）で ひとまとまり。まいふん 0びょうと、9・19・29・39・49・59びょうに めじるしが はいる', `
      ${bg(250, '#d3ddd0')}<rect y="222" width="320" height="28" fill="#c9a27c"/><rect y="218" width="320" height="5" fill="${WHITE}"/>
      <circle cx="${cx + 5}" cy="${cy + 7}" r="115" fill="#2a2924" opacity=".14"/><circle cx="${cx}" cy="${cy}" r="115" fill="#436f95"/><circle cx="${cx - 2}" cy="${cy - 2}" r="112" fill="#6a98bd"/><circle cx="${cx}" cy="${cy}" r="106" fill="${WHITE}"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#a9c4d4" stroke-width="16" stroke-dasharray="${(cell - 2).toFixed(3)} 2" transform="rotate(${f1(-93 + 0.75)} ${cx} ${cy})"/>
      ${M.map(i => `<rect x="${cx - 3.5}" y="${cy - r - 11}" width="7" height="22" rx="1.500" fill="#c9634e" transform="rotate(${i * 6} ${cx} ${cy})"/>`).join('')}
      ${lb(M.map(i => { const p = pol(cx, cy, 97, i === 59 ? 350 : i === 0 ? 3 : i * 6); return T(p[0], f1(p[1] + 4.3), i, 12, '#9c4534', 'middle', 700); }).join(''))}
      ${lb(T(cx, cy - 6, '60びょうで', 15, '', 'middle', 700) + T(cx, cy + 15, 'ひとまとまり', 15, '', 'middle', 700))}
      <path d="M${pol(cx, cy, 58, -20).join(' ')}A58 58 0 0 1 ${pol(cx, cy, 58, 38).join(' ')}" fill="none" stroke="#e09d62" stroke-width="4" stroke-linecap="round"/><path d="M${pol(cx, cy, 58, 48).join(' ')}L${pol(cx, cy, 51, 37).join(' ')}L${pol(cx, cy, 65, 37).join(' ')}Z" fill="#e09d62"/>
      ${tag(280, 106, 'めじるし', ...pol(cx, cy, r, 54))}
      ${lb(T(280, 134, 'あかい', 12.5) + T(280, 150, 'ところ', 12.5))}
      ${shadow(278, 238, 18)}${person(278, 237, 1.7, { top: '#e5b844', bottom: '#4f6f8c' })}`);
  }

  add('cr-code', '320 224', 'めじるしの あいだの 0と 1の くみあわせで じこくを おくる。うるうびょうの よこくも おくる', `
    ${bg(224, NIGHT)}${stars([[20, 18], [92, 22], [120, 14], [298, 20], [170, 24], [250, 14]])}
    <path d="M0 98Q30 72 56 78Q96 88 130 130H0Z" fill="#4f8464"/><path d="M50 77Q96 88 130 130H66Q74 100 50 77Z" fill="#3d6b52"/>${tower(44, 80, 50)}${waves(60, 34, 3)}
    <rect y="124" width="320" height="100" fill="#7d6a55"/><rect y="124" width="320" height="5" fill="#96806a"/>
    <path d="M196 62H310V120H196Z" fill="#c9634e"/><path d="M300 62H310V120H300Z" fill="#9c4534"/><path d="M206 120h14v5h-14zM284 120h14v5h-14z" fill="#6b3226"/><rect x="199" y="70" width="98" height="42" rx="3" fill="#dfe9dc"/>
    ${lb(T(248, 86, 'じこく', 12.5) + T(248, 104, 'なんじ なんぷん', 11.5, '', 'middle', 700))}
    ${[...'0110100010'].map((s, i) => { const x = 11 + i * 30; return `<rect x="${x + 1.5}" y="143" width="27" height="34" rx="4" fill="#2a2924" opacity=".3"/><rect x="${x}" y="140" width="27" height="34" rx="4" fill="${s === '1' ? '#4f7fa8' : WHITE}"/>${lb(T(x + 13.5, 164, s, 19, s === '1' ? '#fff' : INK, 'middle', 700))}`; }).join('')}
    ${arrow(190, 92, 90, 44, '#e09d62', 8)}
    ${tag(160, 200, 'うるうびょうの よこくも おくる', null, null, 12.5)}
    ${tag(150, 64, 'くみあわせ', null, null, 11.5)}`);

  {
    const P = [[2, NIGHT, '#2f3b58'], [3, NIGHT, '#2f3b58'], [6, '#dba98c', '#8a7a69'], [10, '#bcdbe3', '#8fb88a'], [14, '#bcdbe3', '#8fb88a'], [18, '#d8906c', '#7d6a55'], [22, '#34425f', '#2a3550']];
    add('cr-seven', '320 244', 'でんぱおきどけいは、まいにち 7かい、ごぜん 2・3・6・10じと ごご 2・6・10じの 16ふんに じどうで じゅしんを はじめる', `
      ${bg(244, '#b58d64')}
      ${P.map(([h, c, g], i) => { const x = (i % 4) * 80, y = i < 4 ? 0 : 122, X = x + 40, n = [2, 3, 22].includes(h); return `<rect x="${x}" y="${y}" width="79" height="110" fill="${c}"/>${n ? stars([[x + 10, y + 36], [x + 70, y + 30], [x + 12, y + 74]]) + `<path d="M${x + 66} ${y + 42}a7 7 0 1 0 5 10a6 6 0 0 1 -5 -10z" fill="#f0e2b0"/>` : h === 6 ? `<circle cx="${x + 14}" cy="${y + 80}" r="8" fill="#e9b93f"/>` : h === 18 ? `<circle cx="${x + 67}" cy="${y + 80}" r="8" fill="#c9493a"/>` : sun(x + (h === 10 ? 12 : 68), y + 36, 6)}<rect x="${x}" y="${y + 84}" width="79" height="26" fill="${g}"/><path d="M${X - 13} ${y + 84}l-5 10M${X + 13} ${y + 84}l5 10" stroke="#6b3226" stroke-width="5" stroke-linecap="round"/>${clock(X, y + 62, 22, h, 16, { rim: '#c9634e', dk: '#9c4534', drop: false })}`; }).join('')}
      <path d="M0 110H320V122H0ZM0 232H240V244H0Z" fill="#9c7550"/><path d="M0 110H320M0 232H240" stroke="#cda67b" stroke-width="3"/>
      ${P.map(([h], i) => lb(`<rect x="${(i % 4) * 80 + 4}" y="${i < 4 ? 5 : 127}" width="71" height="20" rx="10" fill="${WHITE}"/>${T((i % 4) * 80 + 39.5, i < 4 ? 19.2 : 141.2, `${h < 12 ? 'ごぜん' : 'ごご'} ${h > 12 ? h - 12 : h}じ`, 11.5)}`)).join('')}
      <rect x="240" y="122" width="80" height="122" fill="#efe0c2"/>
      ${lb(T(280, 150, '1にち', 14) + T(280, 178, '7かい', 23, '#9c4534', 'middle', 700) + T(280, 204, 'どれも', 12.5) + T(280, 222, '16ふんから', 12.5))}`);
  }

  add('cr-night', '320 236', 'なつ いがいは、そらに はねかえって とどく でんぱが つよく なるので、でんぱどけいは よるに じゅしんしやすい', `
    ${bg(236, '#2c3854')}<path d="M0 60Q160 0 320 60V236H0Z" fill="#3c4b6e"/>
    <path d="M0 52Q160 -8 320 52" fill="none" stroke="#8f83bf" stroke-width="13" opacity=".75"/><path d="M0 47Q160 -13 320 47" fill="none" stroke="#b9afdf" stroke-width="3" opacity=".7"/>
    ${stars([[20, 86], [60, 66], [262, 78], [300, 100], [128, 80], [196, 82]])}<path d="M24 100a11 11 0 1 0 9 15a9 9 0 0 1 -9 -15z" fill="#f0e2b0"/>
    <path d="M0 172Q160 138 320 172V236H0Z" fill="#8fa3b8"/><path d="M0 200Q160 170 320 200V236H0Z" fill="#5d6f8a"/>
    <path d="M30 170Q66 128 102 158L112 172Z" fill="#dfe6e8"/><path d="M70 146Q92 146 112 172H86Q84 156 70 146Z" fill="#b7c6d0"/>${tower(70, 148, 46)}
    <path d="M74 100L160 32L236 112" fill="none" stroke="#a9dcf0" stroke-width="4" stroke-dasharray="9 6" stroke-linecap="round" stroke-linejoin="round"/><path d="M246 122l-15 -4l9 -9z" fill="#a9dcf0" stroke="#a9dcf0" stroke-width="2" stroke-linejoin="round"/>
    <rect x="222" y="138" width="72" height="54" fill="#e3cfa8"/><rect x="282" y="138" width="12" height="54" fill="#c4ab80"/><path d="M212 140L258 108L304 140Z" fill="#9c4534"/><path d="M212 140L258 108L304 140L296 141L258 116L220 141Z" fill="${WHITE}"/>
    ${clock(252, 165, 18, 2, 16, { drop: false })}
    <path d="M176 198l9 -24l9 24z" fill="#4f8464"/><path d="M181 185l4 -11l4 11q-4 3 -8 0z" fill="${WHITE}"/>
    ${tag(160, 104, 'そらで はねかえる', 160, 32)}
    ${lb(T(160, 223, 'なつ いがいの よるは とどきやすい', 13.5, WHITE))}`);

  add('cr-between', '320 226', 'じゅしんしない あいだは、ふつうの クオーツどけいとして すいしょうの ふるえで ときを かぞえる', `
    ${room(226, 186, '#dbe6ea', '#d1b48c')}
    <rect x="10" y="14" width="44" height="54" rx="3" fill="${WHITE}"/><rect x="14" y="18" width="36" height="46" fill="#a9d3e2"/>${sun(41, 30, 4)}<path d="M32 18V64" stroke="${WHITE}" stroke-width="3"/>
    ${clock(104, 110, 44, 10, 10, { sec: 35 })}
    <path d="M122 116L190 44M122 128L200 158" stroke="${WHITE}" stroke-width="2.500" opacity=".9"/><circle cx="118" cy="122" r="8" fill="none" stroke="${WHITE}" stroke-width="3"/>
    <circle cx="233" cy="99" r="67" fill="#2a2924" opacity=".13"/><circle cx="230" cy="95" r="67" fill="${WHITE}"/><circle cx="230" cy="95" r="62" fill="#33536b"/>
    <path d="M214 136V146H200M246 136V146H260" stroke="#d9ae4c" stroke-width="3" fill="none"/><rect x="208" y="126" width="44" height="12" rx="3" fill="#8d9ca4"/>
    <path d="M212 126V60Q212 53 219 53T226 60V102Q230 107 234 102V60Q234 53 241 53T248 60V126Z" fill="#cde8f0"/><path d="M221 53.500Q226 55 226 60V102Q230 107 230 126H222Z" fill="#9cc6d6"/><path d="M243 53.500Q248 55 248 60V126H241Z" fill="#9cc6d6"/><path d="M216 62V96M238 62V96" stroke="${WHITE}" stroke-width="2" stroke-linecap="round"/>
    <path d="M203 58q-6 9 0 18M195 53q-9 14 0 28M257 58q6 9 0 18M265 53q9 14 0 28" fill="none" stroke="#f0c987" stroke-width="3" stroke-linecap="round"/>
    ${lb(`<rect x="160" y="172" width="150" height="38" rx="10" fill="${WHITE}"/>${T(235, 187, 'すいしょうの ふるえ', 12)}${T(235, 203, '32,768ヘルツ', 13, '', 'middle', 700)}`)}
    ${lb(`<rect x="22" y="172" width="126" height="38" rx="10" fill="${WHITE}"/>${T(85, 187, 'じゅしんしない', 12)}${T(85, 203, 'あいだ', 12)}`)}`);

  add('cr-concrete', '320 240', 'てっきんの たてものの なかでは でんぱが おおきく よわまる。テレビ・エアコン・けいこうとう・パソコンなどは ざつおんの もとに なる', `
    ${bg(240, '#c4dde4')}${cloud(42, 58, 0.7)}<rect y="212" width="320" height="28" fill="#8a9a82"/>
    <path d="M96 26H320V214H96Z" fill="#a5a8a4"/><path d="M96 26H320V32H96Z" fill="#bfc2bd"/><rect x="116" y="46" width="204" height="152" fill="#efe3cf"/><rect x="116" y="176" width="204" height="22" fill="#d1b48c"/>
    <path d="M103 32V210M110 32V210M100 36H320M100 41H320M100 203H320M100 208H320" stroke="#7a5f50" stroke-width="1.800"/><path d="M101 56h11M101 72h11M101 88h11M101 104h11M101 120h11M101 136h11M101 152h11M101 168h11M101 184h11" stroke="#7a5f50" stroke-width="1.500"/>
    ${waves(20, 110, 6, '#4f7fa8', 1, 4)}${waves(124, 110, 2, '#8fb3cc', 1, 2, 0.8)}
    ${clock(168, 110, 20, 10, 10)}
    <rect x="230" y="54" width="80" height="20" rx="4" fill="${WHITE}"/><path d="M230 68H310V70Q310 74 306 74H234Q230 74 230 70Z" fill="#c7d3d8"/><path d="M238 70H302" stroke="#8d9ca4" stroke-width="2"/>
    <rect x="132" y="46" width="70" height="5" fill="#c7d3d8"/><rect x="136" y="51" width="62" height="6" rx="3" fill="#fff6c9"/>
    <rect x="206" y="160" width="108" height="6" fill="#a8743f"/><path d="M212 166h5v24h-5zM303 166h5v24h-5z" fill="#8a5a2e"/>
    <rect x="210" y="118" width="54" height="35" rx="3" fill="#33383b"/><path d="M214 122H260L244 149H214Z" fill="#5b7f9a"/><path d="M214 149H260V122Z" fill="#48697f"/><path d="M232 153h10v7h-10z" fill="#33383b"/>
    <path d="M275 134H307V156H275Z" fill="#66757d"/><path d="M278 137H304V153H278Z" fill="#a9d3e2"/><path d="M270 156H312L314 160H268Z" fill="#8d9ca4"/>
    <path d="M206 112l5 -6l3 7l5 -6M266 126l4 -5l2 7l4 -5M224 80l5 4l1 -7l6 5M206 56l5 -5l2 8l5 -5" fill="none" stroke="#d8683f" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>
    ${tag(74, 14, 'てっきんで よわまる', 103, 44)}
    ${tag(168, 74, 'けいこうとう', 160, 54, 11.5)}${tag(278, 92, 'エアコン', 278, 66, 11.5)}
    ${tag(222, 180, 'テレビ', 228, 142, 11.5)}${tag(283, 180, 'パソコン', 291, 148, 11.5)}
    ${lb(T(196, 230, 'ざつおんの もとも ある', 13))}<path d="M112 226l5 -6l3 7l5 -6" transform="translate(-8 3)" fill="none" stroke="#d8683f" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`);
})();
