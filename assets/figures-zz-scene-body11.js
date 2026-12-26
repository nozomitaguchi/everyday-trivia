// 残りの説明図：からだ（かさぶたの した・いろ・れきし）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f = n => +n.toFixed(1), U = undefined;
  const head = (y, s, size = 14) => tag(160, y, s, U, U, size);
  const line = (d, c, w, more = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
  const at = (x, y, s, body, rot = 0) => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''} scale(${s})">${body}</g>`;
  const SK = '#f3cfae', SD = '#e2b089', PK = '#f6b8b0';
  const BROWN = ['#8f4c38', '#b56a50', '#6f3829'];
  // ---------- ひふの だんめん ----------
  // きずの くぼみ：左右の ふち (xl, y) (xr, y)、ふかさ d
  const notch = (xl, xr, y, d) => { const w = xr - xl, m = xl + w / 2; return `M${xl} ${y}C${f(xl + w * 0.05)} ${f(y + d * 0.8)} ${f(xl + w * 0.16)} ${y + d} ${m} ${y + d}S${f(xr - w * 0.05)} ${f(y + d * 0.8)} ${xr} ${y}`; };
  const skin = (y, h, sky, o = {}) => {
    const { xl = 80, xr = 240, d = 0, ep = 20, fat = 0, fill = sky, bed = PK } = o, top = `M0 ${y + 3}Q${f(xl / 2)} ${y - 4} ${xl} ${y}H${xr}Q${f((xr + 320) / 2)} ${y - 4} 320 ${y + 3}`;
    return `${bg(h, sky)}<path d="${top}V${h}H0Z" fill="#eebd96"/><path d="${top}V${y + ep}H0Z" fill="#f9ddc4"/><path d="M0 ${y + ep}H320" stroke="#dca07c" stroke-width="3"/>${fat ? `<path d="M0 ${fat}Q40 ${fat - 7} 80 ${fat}T160 ${fat}T240 ${fat}T320 ${fat}V${h}H0Z" fill="#f0dfa6"/>` : ''}${d ? `<path d="${notch(xl, xr, y, d)}" fill="${fill}" stroke="${bed}" stroke-width="7"/><path d="M${xl - 5} ${y - 6}H${xr + 5}V${y - .5}H${xl - 5}Z" fill="${sky}"/>` : ''}`;
  };
  const hair = (x, y, s = 1) => line(`M${x} ${y}c${-2 * s} -18 ${4 * s} -30 ${14 * s} -38`, '#7d604c', 2.4);
  const vessel = (y, w = 6) => `${line(`M-4 ${y}Q40 ${y - 8} 80 ${y}T160 ${y}T240 ${y}T324 ${y}`, '#d9786a', w)}${line(`M-4 ${y - 1}Q40 ${y - 9} 80 ${y - 1}T160 ${y - 1}T240 ${y - 1}T324 ${y - 1}`, '#eda79c', w * .35)}`;
  // あたらしい ひふの さいぼう。face で かお
  const cell = (x, y, r = 8, rot = 0, face = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><ellipse rx="${r}" ry="${f(r * .8)}" fill="#fde6da" stroke="#e58f86" stroke-width="1.600"/>${face ? `<path d="M-3 -1h.1M3 -1h.1" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/><path d="M-2 2Q0 4 2 2" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/>` : `<circle r="${f(r * .28)}" fill="#d9786a"/>`}</g>`;
  // くぼみの そこを はう さいぼう。from=1 左から、-1 右から
  const crawl = (xl, xr, y, d, n, from = 1, r = 8, s0 = 6, face = 1) => {
    const w = xr - xl, P = [[0, 0], [w * .05, d * .8], [w * .16, d], [w / 2, d]], pts = [];
    for (let i = 0; i <= 100; i++) { const t = i / 100, u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; pts.push([0, 1].map(k => c.reduce((a, q, j) => a + q * P[j][k], 0))); }
    let out = '', L = 0, k = 0;
    for (let i = 1; i <= 100 && k < n; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], q = Math.hypot(bx - ax, by - ay); L += q;
      if (L >= s0 + k * r * 1.9) { const nx = (by - ay) / q, ny = -(bx - ax) / q, a = Math.atan2(by - ay, bx - ax) * 57.3, last = k === n - 1; const x = bx + nx * r * .7, yy = by + ny * r * .7; out += cell(from > 0 ? xl + x : xr - x, y + yy, last && face ? r * 1.15 : r, from * a, last && face); k++; }
    }
    return out;
  };
  // かさぶた（よこから）。はば 124
  const scab = (x, y, sx = 1, sy = sx, c = BROWN, rot = 0) => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''} scale(${sx} ${sy}) translate(-160 -94)"><path d="M98 94C104 84 116 86 124 80C136 74 146 80 158 75C172 72 182 80 194 80C204 84 216 84 222 94C212 100 204 104 196 110C184 120 172 121 160 121C146 121 134 119 124 110C116 102 106 100 98 94Z" fill="${c[0]}"/><path d="M98 94C104 84 116 86 124 80C136 74 146 80 158 75C172 72 182 80 194 80C204 84 216 84 222 94C206 90 190 92 176 88C160 84 140 92 126 90C114 90 106 92 98 94Z" fill="${c[1]}"/>${line('M140 84L146 94L141 104M174 84L170 96L178 106M122 92L128 100M198 88L194 98', c[2], 2.2)}</g>`;
  // かさぶた（うえから）。はば 56
  const patch = (x, y, s = 1, c = BROWN) => at(x, y, s, `<ellipse cy="1" rx="33" ry="25" fill="${PK}" opacity=".7"/><path d="M-26 -8C-24 -20 -10 -18 -4 -20C8 -24 22 -16 26 -6C30 4 24 14 14 17C4 22 -12 20 -20 14C-29 8 -29 0 -26 -8Z" fill="${c[0]}"/><path d="M-24 -7C-22 -18 -10 -16 -4 -18C8 -22 20 -14 23 -6C14 -10 6 -4 -4 -5C-12 -6 -18 -2 -24 -7Z" fill="${c[1]}"/>${line('M-10 -12L-6 -1L-13 8M9 -13L6 -1L13 9M-2 6L2 14', c[2], 1.8)}`);
  // ちの しみ（うえから）
  const blot = (x, y, s, c, hi) => at(x, y, s, `<path d="M-4 -17C6 -21 18 -14 18 -3C20 8 12 17 0 17C-12 19 -20 10 -18 0C-19 -10 -12 -15 -4 -17Z" fill="${c}"/><circle cx="23" cy="12" r="3" fill="${c}"/><circle cx="-21" cy="-14" r="2.400" fill="${c}"/>${line('M-10 -2Q-9 -9 -2 -11', hi, 3)}`);
  // うえむきの うで（てくびが 原点）。sleeve で そで
  const arm = (len, slv, c, cd) => `<path d="M-17 0C-18 30 -25 60 -25 ${len}H25C25 60 18 30 17 0Z" fill="${SK}"/>${line('M-17 -32V-54M-6 -32V-62M5 -32V-60M16 -30V-50', SK, 10)}${line('M14 -4L32 -26', SK, 11)}<path d="M-17 4C-19 -8 -24 -16 -22 -34H21C23 -16 19 -6 17 4Z" fill="${SK}"/><path d="M-17 0C-18 30 -25 60 -25 ${len}H-16C-16 60 -10 30 -10 0C-13 -10 -17 -22 -16 -34H-22C-24 -16 -19 -8 -17 0Z" fill="${SD}" opacity=".7"/>${line('M-11.500 -36V-46M-.5 -36V-48M10.500 -36V-46', SD, 1.6)}<path d="M-32 ${slv}Q0 ${slv - 6} 32 ${slv}L40 ${len + 90}H-40Z" fill="${c}"/><path d="M-32 ${slv}Q0 ${slv - 6} 32 ${slv}V${slv + 9}Q0 ${slv + 3} -32 ${slv + 9}Z" fill="${cd}"/><path d="M-33 ${slv + 8}L-40 ${len + 90}H-26L-20 ${slv + 6}Z" fill="${cd}" opacity=".6"/>`;
  // ひざ（原点が ひざの まんなか）
  const knee = (c = '#c9634e', cd = '#a84a38') => `<path d="M-28 -56C-29 -20 -26 0 -25 14C-27 40 -21 70 -19 110H19C21 70 27 40 25 14C26 0 29 -20 28 -56Z" fill="${SK}"/><path d="M28 -56C29 -20 26 0 25 14C27 40 21 70 19 110H9C11 70 15 40 14 14C14 0 18 -20 17 -56Z" fill="${SD}" opacity=".75"/>${line('M-15 23Q0 30 15 23', SD, 3)}<path d="M-34 -110H34L33 -36Q0 -28 -33 -36Z" fill="${c}"/><path d="M34 -110L33 -36Q26 -33.500 18 -32.500L20 -110Z" fill="${cd}"/><path d="M-33 -43Q0 -35 33 -43V-36Q0 -28 -33 -36Z" fill="${cd}"/>`;
  const batsu = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/>${line(`M${x - r * .4} ${y - r * .4}L${x + r * .4} ${y + r * .4}M${x + r * .4} ${y - r * .4}L${x - r * .4} ${y + r * .4}`, WHITE, 3)}`;
  const eye = (x, y) => `<path d="M${x - 13} ${y}Q${x} ${y - 13} ${x + 13} ${y}Q${x} ${y + 13} ${x - 13} ${y}Z" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="5.500" fill="#4f7fa8"/><circle cx="${x}" cy="${y}" r="2.600" fill="${INK}"/>`;

  // ========== かさぶたの した ==========
  add('sc-u-edge', '320 214', 'あたらしい ひょうひは、きずの ふちから はうように のびて、はんたいがわから きた さいぼうと ぶつかる ところで とまる', `${skin(92, 214, '#dcebee', { xl: 62, xr: 258, d: 42 })}${vessel(166)}
    ${hair(24, 92)}${hair(290, 92, .8)}${crawl(62, 258, 92, 42, 6, 1, 9)}${crawl(62, 258, 92, 42, 6, -1, 9)}
    ${arrow(148, 98, 90, 30)}${arrow(172, 98, 270, 30)}
    ${head(30, 'ふちから のびて まんなかで あう')}${tag(160, 192, 'ぶつかったら とまる', U, U, 13)}`);

  add('sc-u-islands', '320 230', 'あたらしい ひふは、きずの ふちと、きずの なかに のこった けの ねもと（もうほう）や あせの でぐちからも ひろがる', (() => {
    const Y = 114, foll = x => `<path d="M${x - 6} ${Y - 2}C${x - 6} 140 ${x - 5} 152 ${x - 9} 162A10 11 0 1 0 ${x + 9} 162C${x + 5} 152 ${x + 6} 140 ${x + 6} ${Y - 2}Z" fill="#d99c78"/><path d="M${x} 168C${x - 1} 140 ${x} 120 ${x + 2} 92" stroke="#7d604c" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="${x}" cy="168" rx="5.500" ry="6" fill="#7d604c"/>`;
    return `${skin(88, 230, '#e6ebd6', { xl: 36, xr: 284, d: 28 })}${foll(98)}${foll(222)}
    ${line('M160 114C156 126 164 134 160 146C152 150 150 158 158 158S170 164 162 168S148 170 154 176S168 178 168 172', '#6a98bd', 5)}${line('M160 114C156 126 164 134 160 146', '#a9cde0', 1.8)}
    ${crawl(36, 284, 88, 28, 2, 1, 8, 8, 0)}${crawl(36, 284, 88, 28, 2, -1, 8, 8, 0)}
    ${[98, 222].map(x => cell(x - 22, Y - 4, 8) + cell(x - 9, Y - 4, 8) + cell(x + 9, Y - 4, 8) + cell(x + 23, Y - 4, 8)).join('')}${cell(150, Y - 3, 8)}${cell(170, Y - 3, 8)}
    ${head(24, 'あたらしい ひふは どこから？', 13)}${tag(42, 58, 'ふち', 47, 101)}${tag(278, 58, 'ふち', 273, 101)}${tag(160, 58, 'あせの でぐち', 160, 113)}${tag(66, 206, 'けの ねもと', 97, 171)}${tag(254, 206, 'けの ねもと', 223, 171)}`;
  })());

  add('sc-u-under', '320 220', 'かわいた かさぶたの ある きずでは、ひょうひの さいぼうは かさぶたの したを くぐって すすむ', `${skin(92, 220, '#f3e6d0', { xl: 66, xr: 520, d: 62, fill: '#f7cfc4' })}${vessel(190)}
    ${crawl(66, 520, 92, 62, 9, 1, 10)}
    <path d="M52 90C60 74 76 78 90 66C112 56 130 68 152 58C178 50 200 66 226 58C254 50 280 62 320 54V130C280 134 240 134 200 132C160 131 128 130 110 120C94 110 84 96 52 90Z" fill="${BROWN[0]}"/><path d="M52 90C60 74 76 78 90 66C112 56 130 68 152 58C178 50 200 66 226 58C254 50 280 62 320 54V78C290 76 268 84 240 78C206 72 180 86 150 78C120 78 96 88 52 90Z" fill="${BROWN[1]}"/>${line('M118 68L130 90L120 108M196 66L188 92L202 114M262 62L272 88L260 112M158 84L164 100M232 88L228 104M302 76L296 96', BROWN[2], 3)}
    ${hair(24, 92)}${arrow(306, 145, 90, 34, '#e07b2e', 8)}
    ${tag(182, 26, 'かわいた ところは とおれない', 214, 74, 13)}${tag(160, 200, 'かさぶたの したを くぐる', 188, 148, 14)}`);

  add('sc-u-pink', '320 236', 'かさぶたが とれた ばかりの ところは、あたらしい ちくだが おおくて ピンクに みえる', `${bg(236, '#d6e6dc')}<path d="M0 66Q80 58 160 60T320 64V122H0Z" fill="#f9ddc4"/><path d="M0 66Q80 58 160 60T320 64V74Q240 66 160 68T0 76Z" fill="#fdeeda"/><rect y="118" width="320" height="118" fill="#eebd96"/><rect y="116" width="320" height="16" fill="#f3cdae"/><path d="M0 132H320" stroke="#dca07c" stroke-width="2.500"/>
    <path d="M92 118C92 94 122 82 160 82S228 94 228 118Z" fill="#f5b3b4"/><path d="M92 117H228V132H92Z" fill="#ea9a9e"/><path d="M102 112C106 98 130 89 160 89S214 98 218 112" fill="#f8c6c4"/>
    ${vessel(182, 9)}${[104, 120, 136, 152, 168, 184, 200, 216].map((x, i) => line(`M${x} 180C${x - 7} 168 ${x + 7} 156 ${x + (i % 2 ? 3 : -3)} ${i % 2 ? 128 : 136}`, i % 2 ? '#d9574a' : '#e0705f', 4)).join('')}${line('M36 178C30 168 40 160 36 150M284 178C290 168 280 160 284 150', '#d9786a', 3)}
    ${hair(34, 90, .8)}${hair(278, 88, .8)}${hair(58, 106, .6)}
    ${head(28, 'ちくだが おおいと ピンク')}${tag(254, 156, 'ちくだ', 219, 156)}${tag(160, 212, 'ちくだが へると いろが うすく なる', U, U, 13)}`);

  add('sc-u-fade', '320 254', 'きりきずの あとは、はじめは あかく すこし もりあがった せんで、だんだん しろっぽく たいらに なる。2ねんほど かかる ことも ある', `${bg(254, '#cfe0d4')}
    ${[[86, 'はじめ'], [152, 'だんだん'], [218, '2ねん ほど']].map(([y, s], i) => `${shadow(150, y + 27, 130, 5, .12)}${at(72, y, 1, arm(170, 148, '#6a98bd', '#4f7b9e'), -90)}${[
      `${line(`M104 ${y + 4}L188 ${y - 3}`, '#c98a70', 11)}${line(`M104 ${y + 1}L188 ${y - 6}`, '#d9574a', 9)}${line(`M108 ${y - 1.5}L184 ${y - 8}`, '#f0948a', 2.5)}`,
      line(`M104 ${y + 1}L188 ${y - 6}`, '#ee9d9c', 7),
      line(`M104 ${y + 1}L188 ${y - 6}`, '#fdeee4', 5)][i]}${tag(272, y, s)}`).join('')}
    <path d="M136 115H156L146 126ZM136 181H156L146 192Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="3" stroke-linejoin="round"/>
    ${head(24, 'あかい せん → しろっぽく たいら', 13)}`);

  add('sc-u-strength', '320 216', 'なおった あとの つよさは、3かげつを すぎても、もとの ひふの やく80パーセント', (() => {
    const lens = (y, scar) => `<circle cx="36" cy="${y}" r="26" fill="${WHITE}"/><circle cx="36" cy="${y}" r="23" fill="${SK}"/><path d="M36 ${y + 23}A23 23 0 0 0 59 ${y}A30 30 0 0 1 36 ${y + 23}Z" fill="${SD}"/>${scar ? line(`M22 ${y + 6}L50 ${y - 6}`, '#ee9d9c', 6) : line(`M26 ${y - 2}q1 -7 5 -9M42 ${y + 6}q1 -7 5 -9`, '#7d604c', 1.6)}`;
    const bar = (y, n, a, b, c) => `<rect x="70" y="${y - 16}" width="230" height="34" rx="4" fill="#b9cdd4"/>${Array.from({ length: n }, (_, i) => `<path d="M${70 + i * 23 + 1} ${y - 16}h21v34h-21z" fill="${b}"/><path d="M${70 + i * 23 + 1} ${y - 16}h21v9h-21z" fill="${a}"/><path d="M${70 + i * 23 + 1} ${y + 13}h21v5h-21z" fill="${c}"/>`).join('')}`;
    return `${bg(216, '#d3e2e6')}<rect y="170" width="320" height="46" fill="#bfa67f"/><rect y="166" width="320" height="5" fill="${WHITE}"/>${lens(78, 0)}${lens(136, 1)}${bar(78, 10, '#f9ddc4', '#eebd96', '#dca07c')}${bar(136, 8, '#fbd9d4', '#f3b5af', '#dd918a')}<path d="M254 112V162" stroke="${INK}" stroke-width="1.600" stroke-dasharray="4 3"/>${head(26, 'なおった あとの つよさ')}${tag(185, 79, 'もとの ひふ 100')}${tag(162, 137, 'きずあと 80')}${tag(160, 194, '3かげつ すぎても もどりきらない', U, U, 13)}`;
  })());

  add('sc-u-itch', '320 230', 'けがを すると ヒスタミンが でて、えんしょうと かゆみを おこす。ひふが かわくと かゆみが つよく なる', `${bg(230, '#dfe9dc')}<path d="M0 150Q80 138 160 148T320 144V230H0Z" fill="#a9c99a"/>
    ${at(238, 112, 1.25, knee('#6a98bd', '#4f7b9e') + patch(-2, -6, .62))}
    ${line('M280 86q7 -6 1 -12t2 -11M294 98q8 -5 4 -12t4 -11M192 90q-7 -6 -1 -12t-2 -11', '#e07b2e', 3.2)}
    <path d="M150 74L230 96L148 146Z" fill="${WHITE}" opacity=".55"/><circle cx="92" cy="110" r="68" fill="${WHITE}"/><clipPath id="f-sc-u-itch-x"><circle cx="92" cy="110" r="64"/></clipPath><g clip-path="url(#f-sc-u-itch-x)"><rect x="20" y="40" width="150" height="140" fill="#eef4ee"/><path d="M20 96H164V180H20Z" fill="#eebd96"/><path d="M20 96H164V112H20Z" fill="#f9ddc4"/><path d="M20 112H164" stroke="#dca07c" stroke-width="2.500"/><path d="M42 96C50 130 134 130 142 96Z" fill="${PK}"/>${scab(92, 95, .82)}${line('M20 166Q56 156 92 164T166 160', '#d9786a', 7)}</g>
    ${[[60, 128], [74, 138], [89, 130], [104, 140], [118, 130], [66, 150], [96, 152], [128, 146], [46, 142]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.600" fill="#8f7fc0"/><circle cx="${x - 1.4}" cy="${y - 1.4}" r="1.500" fill="#d3caec"/>`).join('')}
    ${head(24, 'かゆいのは なおる とちゅう')}${tag(283, 52, 'むずむず')}${tag(66, 190, 'ヒスタミン', 66, 150)}${tag(208, 212, 'ひふが かわくと もっと かゆい')}`);

  add('sc-u-pick', '320 236', 'かさぶたを はがすと、したで すすんで いた しゅうりを こわして、また きずつける。なんども つくりなおすと あとが のこりやすい', `${skin(122, 236, '#e4e3ee', { xl: 88, xr: 232, d: 32, bed: '#ee9c96' })}${vessel(184, 6)}
    ${crawl(88, 232, 122, 32, 2, 1, 8, 6, 0)}${crawl(88, 232, 122, 32, 2, -1, 8, 6, 0)}${cell(146, 138, 8, 38)}${cell(172, 144, 8, -30)}
    ${line('M126 134l5 6l-3 7M190 132l-5 7l4 6M158 126l3 6', '#d9574a', 2)}
    ${scab(180, 88, 1.05, 1.05, BROWN, -28)}${cell(180, 118, 7, -20)}${cell(196, 112, 7, -35)}${cell(162, 121, 7, -8)}
    ${line('M330 26L282 40L240 57', SD, 25)}${line('M330 24L282 37L240 54', SK, 22)}${line('M334 78L286 82L246 72', SD, 23)}${line('M334 76L286 79L247 69', SK, 20)}<path d="M232 50Q240 44 248 47L247 55Q239 60 232 58Z" fill="#fbe6dc"/>
    ${line('M108 118q-8 -14 2 -26M96 112q-8 -10 -2 -20', '#c9634e', 2.6)}${hair(34, 122)}${hair(286, 122, .7)}${batsu(82, 66, 14)}
    ${tag(112, 26, 'はがすと やりなおし', U, U, 14)}${tag(160, 212, 'なんども はがすと あとが のこりやすい', U, U, 13)}`);

  add('sc-look-under', '320 198', 'みて みよう。かさぶたが とれた ところの いろを、まわりの ひふと、1しゅうかんご、1かげつごに くらべる', `${bg(198, '#f0e2bd')}<rect y="150" width="320" height="72" fill="#cda97c"/><rect y="146" width="320" height="5" fill="${WHITE}"/>
    ${[[58, 'とれた ひ', '#ee8f98'], [160, '1しゅうかん'], [262, '1かげつ']].map(([x, s], i) => `${line(`M${x + 28} 132L${x + 40} 154`, '#8a6449', 9)}<circle cx="${x}" cy="102" r="47" fill="#7f95a0"/><circle cx="${x}" cy="102" r="42" fill="#cfe3ea"/><clipPath id="f-sc-look-under-${i}x"><circle cx="${x}" cy="102" r="42"/></clipPath><g clip-path="url(#f-sc-look-under-${i}x)">${at(x, 106, .98, knee('#5f9f7f', '#47806a') + `<path d="M-18 -8C-14 -18 12 -18 17 -8C22 4 10 12 0 12S-22 4 -18 -8Z" fill="${['#ee8f98', '#f3aeae', '#f3c5b2'][i]}"/>`)}</g>${line(`M${x - 34} 88Q${x - 28} 72 ${x - 14} 67`, WHITE, 4, ' opacity=".8"')}${tag(x, 170, s)}`).join('')}
    ${next(106, 100)}${next(208, 100)}
    ${eye(34, 28)}${tag(180, 28, 'まわりの ひふと いろを くらべる', U, U, 13)}`);

  // ========== かさぶたの いろ ==========
  // せっけっきゅう
  const rbc = (x, y, s, rot = 0) => at(x, y, s, `<ellipse rx="30" ry="25" fill="#c13f3c"/><ellipse cx="-1.500" cy="-2" rx="27.500" ry="22" fill="#db5650"/><ellipse cx="1" cy="1" rx="14" ry="10" fill="#b83a38"/><ellipse cx="2" cy="3" rx="12" ry="7.500" fill="#cf4b46"/>${line('M-21 -8Q-15 -18 -4 -20', '#f2958c', 4)}`, rot);
  // ヘモグロビン：もこもこの たま、まんなかに てつ
  const HB = { red: ['#e0403f', '#f0756c', '#b52b31'], mid: ['#a8553c', '#c67b5f', '#833c2a'], dark: ['#5f3324', '#855140', '#432117'] };
  const hb = (x, y, r, k, iron = '#aeb9be', s = 'てつ') => { const [c, l, d] = HB[k], a = r * .4, q = r * .58; return `<path d="${[[-a, -a], [a, -a], [-a, a], [a, a]].map(([u, v]) => `M${f(x + u - q)} ${f(y + v + 3)}a${f(q)} ${f(q)} 0 1 0 ${f(2 * q)} 0a${f(q)} ${f(q)} 0 1 0 ${f(-2 * q)} 0`).join('')}" fill="${d}"/>${[[-a, -a], [a, -a], [-a, a], [a, a]].map(([u, v]) => `<circle cx="${f(x + u)}" cy="${f(y + v)}" r="${f(q)}" fill="${c}"/>`).join('')}<circle cx="${x}" cy="${y}" r="${f(q)}" fill="${c}"/>${line(`M${f(x - r * .75)} ${f(y - r * .4)}Q${f(x - r * .7)} ${f(y - r * .75)} ${f(x - r * .35)} ${f(y - r * .8)}`, l, f(r * .13))}${iron ? `<circle cx="${x}" cy="${y}" r="16" fill="${d}"/><circle cx="${x}" cy="${y}" r="14.500" fill="${iron}"/><path d="M${x - 10} ${y - 5}Q${x - 7} ${y - 11} ${x} ${y - 11}" stroke="${WHITE}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>${s ? `<g class="lb">${T(x, y + 4.5, s, 12)}</g>` : ''}` : ''}`; };
  const o2 = (x, y, r = 8) => `<circle cx="${x - r * .7}" cy="${y}" r="${r}" fill="#5f9cc4"/><circle cx="${x + r * .7}" cy="${y}" r="${r}" fill="#7db4d6"/><circle cx="${x - r}" cy="${y - r * .35}" r="${r * .25}" fill="${WHITE}"/><circle cx="${x + r * .4}" cy="${y - r * .35}" r="${r * .25}" fill="${WHITE}"/>`;

  add('sc-c-hb', '320 224', 'せっけっきゅうの なかの ヘモグロビン。まんなかに てつが あり、さんそを つかむと あざやかな あか', `${bg(224, '#eebd96')}<path d="M0 44Q80 34 160 42T320 40V190Q240 198 160 190T0 192Z" fill="#d9786a"/><path d="M0 54Q80 44 160 52T320 50V180Q240 188 160 180T0 182Z" fill="#fbe3d6"/>
    ${rbc(20, 78, .5, -20)}${rbc(148, 164, .45, 24)}${rbc(302, 168, .5, 10)}
    <path d="M84 104L190 62V170Z" fill="${WHITE}" opacity=".8"/>${rbc(66, 112, 1.35)}
    <circle cx="220" cy="116" r="59" fill="${WHITE}"/><circle cx="220" cy="116" r="55" fill="#f9d6ca"/>${hb(214, 120, 42, 'red')}${line('M225 110L237 98M230 118L247 106', '#aeb9be', 5)}${o2(248, 93, 9)}
    ${head(20, 'さんそを つかむと あざやかな あか', 13)}${tag(66, 170, 'せっけっきゅう')}${tag(220, 192, 'ヘモグロビン')}${tag(284, 66, 'さんそ', 253, 90)}`);

  add('sc-c-steps', '320 206', 'さんそヘモグロビン（あざやかな あか）から、メトヘモグロビン（ちゃいろがかった あか）、ヘミクロム（こげちゃ）へと かわる', `${bg(206, '#f7dcd4')}<path d="M108 0H214V206H108Z" fill="#efd3bb"/><path d="M212 0H320V206H212Z" fill="#dcc4a8"/>
    ${[56, 160, 266].map(x => shadow(x, 140, 34, 5)).join('')}${hb(56, 98, 40, 'red')}${line('M66 88L76 76', '#aeb9be', 5)}${o2(82, 68, 7.5)}${hb(160, 98, 40, 'mid', '#c98f5a')}
    ${hb(266, 98, 40, 'dark', 0)}<circle cx="266" cy="98" r="14.500" fill="#a07a58"/><g class="lb">${T(266, 102.5, 'てつ', 12, WHITE)}</g>${line('M240 68L252 78L246 88M292 74L282 84L290 92M250 126L256 114M284 124L278 114', '#dcc4a8', 3)}<path d="M302 118l8 3l-3 8l-8 -3ZM226 122l6 5l-6 5l-4 -5ZM304 66l6 2l-2 6l-6 -2Z" fill="#5f3324"/>
    ${arrow(118, 98, 90, 12, '#c97f3e', 8)}${arrow(222, 98, 90, 12, '#c97f3e', 8)}
    ${[[56, ['あざやかな', 'あか']], [160, ['ちゃいろ', 'がかった あか']], [266, ['こげちゃ']]].map(([x, l]) => `<g class="lb">${l.map((s, i) => T(x, l.length > 1 ? 22 + i * 17 : 30, s, 13)).join('')}</g>`).join('')}
    ${[[56, ['さんそ', 'ヘモグロビン']], [160, ['メト', 'ヘモグロビン']], [266, ['ヘミクロム']]].map(([x, l]) => `<g class="lb"><rect x="${x - 47}" y="152" width="94" height="40" rx="12" fill="${WHITE}"/>${l.map((s, i) => T(x, l.length > 1 ? 168 + i * 17 : 176, s, 13)).join('')}</g>`).join('')}`);

  add('sc-c-stain', '320 220', 'ちの しみは あざやかな あかから こげちゃいろへ かわる。ほういがくで しみの じかんを しらべる てがかりに なる', `${bg(220, '#7f95a0')}<path d="M0 0H320V40Q160 60 0 40Z" fill="#8fa5af"/><path d="M22 58L300 50L306 168L16 176Z" fill="#5f747f" opacity=".5"/><path d="M20 52Q90 46 160 50T298 46Q300 104 304 160Q230 168 160 164T14 168Q18 110 20 52Z" fill="#fbf6ea"/><path d="M26 58Q160 50 292 52M20 162Q160 160 298 154" stroke="#dfe6e4" stroke-width="3" fill="none" stroke-dasharray="6 4"/><path d="M112 50Q106 110 110 166M210 48Q214 108 208 164" stroke="#ece3d0" stroke-width="4" fill="none"/>
    ${blot(62, 96, .95, '#e0353c', '#f3827e')}${blot(158, 96, .95, '#b04a36', '#cf7a62')}
    ${line('M284 126L322 172', '#4a4f52', 13)}${line('M282 122L320 168', '#6b7276', 6)}<circle cx="258" cy="96" r="38" fill="#4a5a63"/><circle cx="258" cy="96" r="33" fill="#f4f8f4"/>${blot(258, 97, 1.2, '#6b3a26', '#94604a')}${line('M233 84Q240 70 254 68', WHITE, 4)}
    <path d="M322 146C308 142 296 146 294 154C290 158 292 164 296 166C294 172 298 176 303 176C304 184 312 188 322 186Z" fill="#8fc0dc"/>${line('M296 166Q304 162 310 164M303 176Q308 172 314 174', '#6a98bd', 2)}
    ${next(110, 96)}${next(206, 96)}
    ${head(24, 'ちの しみの いろが かわる')}${tag(62, 142, 'すぐ')}${tag(158, 142, 'しばらく')}${tag(246, 150, 'もっと あと')}${tag(160, 197, 'しみの じかんを しらべる てがかり', U, U, 13)}`);

  // くぎ（よこむき、あたまが 左）
  const nail = (x, y, c, l, d) => `<path d="M${x} ${y - 9}h6v5.500h62l14 3.500l-14 3.500h-62v5.500h-6Z" fill="${c}"/><path d="M${x + 6} ${y - 3.5}h60v2.500h-60Z" fill="${l}"/><path d="M${x + 6} ${y + 1.5}h70l-8 2h-62Z" fill="${d}"/>`;
  const ironBall = (x, y, c, l, d, s) => `<circle cx="${x}" cy="${y}" r="31" fill="${d}"/><circle cx="${x - 1.5}" cy="${y - 2}" r="28.500" fill="${c}"/>${line(`M${x - 20} ${y - 8}Q${x - 16} ${y - 20} ${x - 4} ${y - 23}`, l, 5)}<g class="lb">${T(x, y + 6, s, 16, '', 'middle', 700)}</g>`;
  add('sc-c-iron', '320 240', 'てつが 2かから 3かに かわる（さびるのと おなじ むき）。3かの てつは さんそでは なく みずを つかみ、ちゃいろっぽく なる', `${bg(240, '#f8d8d0')}<path d="M160 0H320V240H160Z" fill="#e6cfae"/><rect y="162" width="320" height="78" fill="#b98f62"/><rect y="162" width="320" height="4" fill="#d3ab7c"/>
    ${line('M62 82L70 62M92 82L86 62M222 82L228 62M252 82L246 62', '#8f9ea6', 6)}
    ${ironBall(77, 104, '#b4bfc4', '#eef2f2', '#8a989f', 'てつ 2')}${ironBall(237, 104, '#c07a45', '#e0a878', '#96562c', 'てつ 3')}<path d="M220 118h.1M246 126h.1M258 96h.1M226 92h.1" stroke="#96562c" stroke-width="4" stroke-linecap="round" opacity=".6"/>
    ${o2(78, 52, 12)}${drop(237, 50, 12)}${line('M230 54Q231 60 236 61', '#cfe3ee', 2.5)}
    ${arrow(184, 108, 90, 44, '#e07b2e', 11)}
    ${shadow(76, 192, 40, 3)}${nail(38, 183, '#c2ccd0', '#f1f5f5', '#94a2a9')}${shadow(240, 192, 40, 3)}${nail(202, 183, '#b56b3a', '#d6935f', '#84451f')}<path d="M220 182h.1M238 185h.1M254 181h.1M206 188h.1" stroke="#84451f" stroke-width="3.400" stroke-linecap="round"/>${next(156, 184, '#fbead3')}
    ${tag(78, 20, 'さんそ')}${tag(237, 16, 'みず')}${tag(155, 82, 'さびる むき')}${tag(77, 152, 'あざやかな あか')}${tag(240, 152, 'ちゃいろっぽい')}${tag(160, 217, '3に なると もう さんそを はこべない', U, U, 13)}`);

  add('sc-c-speed', '320 232', 'いろの かわりかたは、はじめが はやく、すうじかん たつと ゆっくりに なる。10じかんほどで かわりかたが きりかわった', (() => {
    const c = ['#e0353c', '#c23f38', '#a8493a', '#9a4a38', '#8f4835'], l = ['#f3827e', '#de7c70', '#c97a66', '#bd7a64', '#b27660'];
    const p = [[46, 62], [76, 112], [118, 146], [196, 158], [272, 164]];
    return `${bg(232, '#b98f62')}<path d="M0 60H320M0 130H320M0 200H320" stroke="#a87e53" stroke-width="2"/><rect x="14" y="12" width="298" height="210" rx="5" fill="#8a6449" opacity=".45"/><rect x="10" y="8" width="298" height="210" rx="5" fill="#eef3ea"/><path d="M34 66H300M34 88H300M34 110H300M34 132H300M34 154H300M76 44V178M118 44V178M160 44V178M202 44V178M244 44V178M286 44V178" stroke="#d3e0d6" stroke-width="1.200"/><path d="M34 44H118V178H34Z" fill="#f6cfc4" opacity=".6"/>
    <path d="M34 42V178H302" stroke="#6b7276" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 46V178" stroke="#6b7276" stroke-width="1.600" stroke-dasharray="4 3"/>
    ${line('M36 50Q58 128 118 146T300 166', '#b0503c', 4)}${p.map(([x, y], i) => blot(x, i ? y : 84, .5, c[i], l[i])).join('')}
    <g class="lb">${T(20, 34, 'さんそヘモグロビンの のこり', 13, '', 'start')}${T(118, 200, '10じかん', 13)}${T(298, 200, 'じかん →', 13, '', 'end')}</g>${tag(88, 68, 'はやい', U, U, 13)}${tag(218, 118, 'ゆっくり', U, U, 13)}`;
  })());

  // こうそ：なおしやさん（みどりの ぼうし、スパナ）
  const enz = (x, y, s, ok) => at(x, y, s, `<path d="M-17 2C-18 -14 -8 -20 0 -20S18 -14 17 2C17 14 10 18 0 18S-17 14 -17 2Z" fill="${ok ? '#e5b844' : '#c3b9a2'}"/><path d="M8 -18C16 -14 18 -6 17 2C17 14 10 18 0 18C10 12 14 -4 8 -18Z" fill="${ok ? '#c4952c' : '#a39a86'}"/><path d="M-15 -12C-14 -24 14 -24 15 -12Z" fill="${ok ? '#5f9f7f' : '#97a39b'}"/><path d="M-19 -12H15" stroke="${ok ? '#47806a' : '#7f8a83'}" stroke-width="3" stroke-linecap="round"/>${ok ? `<path d="M-6 -3h.1M6 -3h.1" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${line('M-5 5Q0 10 5 5', INK, 2)}` : `${line('M-8 -5l5 5m0 -5l-5 5M3 -5l5 5m0 -5l-5 5', INK, 1.8)}${line('M-5 9Q0 5 5 9', INK, 2)}${line('M2 -20L-2 -12L4 -6M15 6L9 10L11 16', '#f1e6cf', 2.4)}`}`, ok ? 0 : 24);
  add('sc-c-repair', '320 232', 'からだの なかでも、ヘモグロビンの いちぶは まいにち メトヘモグロビンに なるが、こうそが すぐ もとに もどす。そとの しみでは こうそが こわれて はたらかない', `${bg(232, '#f3b9aa')}<circle cx="78" cy="116" r="76" fill="#c9504a"/><circle cx="76" cy="113" r="72" fill="#dd6a62"/><circle cx="77" cy="115" r="62" fill="#f2a79c"/>
    <path d="M160 0H320V232H160Z" fill="#cdd9dc"/><path d="M160 0H166V232H160Z" fill="${WHITE}"/><path d="M176 70Q244 60 308 72Q304 116 310 164Q244 172 174 162Q180 112 176 70Z" fill="#fbf6ea"/><path d="M182 76Q244 68 302 78M180 156Q244 164 304 158" stroke="#e2d8c2" stroke-width="2.500" fill="none" stroke-dasharray="5 4"/>
    ${hb(44, 118, 21, 'mid', 0)}${hb(112, 118, 21, 'red', 0)}${line('M52 90Q78 70 100 88', '#fdf0dc', 5)}<path d="M108 95L104 81L94 90Z" fill="#fdf0dc" stroke="#fdf0dc" stroke-width="2" stroke-linejoin="round"/>${line('M106 146Q80 162 58 147', '#a8553c', 3.5, ' stroke-dasharray="5 5"')}<path d="M50 141L62 141L55 151Z" fill="#a8553c"/>
    ${enz(78, 116, .9, 1)}${blot(212, 114, 1.5, '#8f4a34', '#b77a62')}${enz(272, 122, .9, 0)}${batsu(292, 92, 9)}
    ${head(24, 'もとに もどす こうそ')}${tag(39, 58, 'こうそ', 72, 102)}${tag(248, 56, 'こわれた こうそ', 268, 106)}
    ${tag(78, 196, 'からだの なか', U, U, 13)}${tag(242, 186, 'からだの そと', U, U, 13)}${tag(78, 218, 'すぐ もどす')}${tag(242, 210, 'もどせない')}`);

  const YEL = ['#d9ac45', '#f2d27a', '#b3842b'], WHT = ['#e3dccb', '#faf6ea', '#c4bba5'], GRN = ['#7f9a45', '#a9bf6b', '#5a7230'], DRK = ['#4f2a1d', '#7a4633', '#341a11'];
  add('sc-c-colors', '320 206', 'かさぶたの いろ。あかちゃ〜こげちゃは ち、きいろっぽいのは しょうえきや うみ、しろっぽいのは みずけ', `${bg(206, '#c8dcd8')}<path d="M0 92Q80 78 160 82T320 90V206H0Z" fill="${SK}"/><path d="M0 178Q160 164 320 176V206H0Z" fill="${SD}"/><path d="M0 92Q80 78 160 82T320 90V98Q240 90 160 90T0 100Z" fill="#fbe3cb"/>
    ${patch(56, 138, 1.25)}${patch(160, 134, 1.25, YEL)}${patch(264, 138, 1.25, WHT)}
    ${drop(56, 64, 9, 0, '#d9453f')}${drop(150, 64, 9, 0, '#f0cf62')}${drop(171, 66, 7, 0, '#dfe0a4')}${drop(264, 64, 9, 0, '#6fa8cc')}
    ${[56, 160, 264].map(x => arrow(x, 101, 180, 13, '#c97f3e', 7)).join('')}${line('M108 108q0 -9 5 -13M212 106q0 -9 5 -13M106 168q0 -8 5 -12M210 170q0 -8 5 -12', '#7d604c', 1.8)}
    ${head(24, 'いろで ちがう なかみ')}${tag(56, 187, 'ち', U, U, 13)}${tag(160, 187, 'しょうえき・うみ')}${tag(264, 187, 'みずけ', U, U, 13)}`);

  add('sc-c-yellow', '320 206', 'きいろは しょうえきや うみ、ちゃいろから くろは ちが かわいた もの', `${skin(108, 206, '#dcebee', { ep: 18, fat: 182 })}
    ${[[80, YEL], [240, DRK]].map(([x, c]) => `<path d="M${x - 58} 107C${x - 46} 140 ${x - 26} 148 ${x} 148S${x + 46} 140 ${x + 58} 107Z" fill="${PK}"/>${scab(x, 108, .98, 1.15, c)}`).join('')}
    ${line('M-4 170Q40 162 80 170T160 168T240 170T324 166', '#d9786a', 5)}<path d="M160 0V206" stroke="${WHITE}" stroke-width="5"/>${hair(146, 108, -.5)}${hair(306, 108, -.6)}
    ${tag(80, 24, 'きいろ', U, U, 14)}${tag(240, 24, 'ちゃいろ〜くろ', U, U, 14)}${tag(80, 54, 'しょうえき・うみ', 80, 104)}${tag(240, 54, 'ち', 240, 104)}`);

  const germ = (x, y, r) => at(x, y, 1, `${line('M8 0q4 -4 7 0t7 0', '#47806a', 1.8)}<rect x="-10" y="-5.500" width="20" height="11" rx="5.500" fill="#5f9f7f"/><path d="M-6 -2.500H3" stroke="#a6cdb0" stroke-width="2" stroke-linecap="round"/><path d="M-3 1h.1M3 1h.1" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>`, r);
  add('sc-c-green', '320 220', 'みどりいろの かさぶたは、ばいきんが はいって いる しるし。びょういんに みせる', `${bg(220, '#cfe3ea')}${cloud(178, 58, .6)}<path d="M0 158Q90 148 180 156T320 152V220H0Z" fill="#a9c99a"/><path d="M150 220C170 196 214 186 246 170H282C276 190 262 206 250 220Z" fill="#e3d3b0"/>
    <rect x="198" y="76" width="112" height="96" fill="#f7f0e0"/><rect x="292" y="76" width="18" height="96" fill="#dccfb4"/><rect x="193" y="70" width="122" height="9" rx="3" fill="#6a98bd"/>${[208, 278].map(x => [104, 134].map(y => `<rect x="${x}" y="${y}" width="20" height="17" rx="2" fill="#8fc0dc"/><path d="M${x} ${y + 17}L${x + 14} ${y}H${x}Z" fill="#c6e0ec"/>`).join('')).join('')}<rect x="236" y="132" width="34" height="40" fill="#7fa9c4"/><path d="M253 132V172" stroke="${WHITE}" stroke-width="2.500"/><rect x="238" y="86" width="30" height="30" rx="6" fill="#5f9f7f"/><path d="M249.500 91h7v6.500h6.500v7h-6.500v6.500h-7v-6.500h-6.500v-7h6.500Z" fill="${WHITE}"/>
    ${shadow(212, 208, 14)}${person(198, 208, 1.05, { top: '#6a98bd', bottom: '#5a5f70' })}${person(222, 207, .8, { top: '#e5b844', bottom: '#c9634e', hair: '#6b4a35' })}
    <circle cx="86" cy="118" r="70" fill="${WHITE}"/><clipPath id="f-sc-c-green-x"><circle cx="86" cy="118" r="66"/></clipPath><g clip-path="url(#f-sc-c-green-x)"><rect x="16" y="48" width="140" height="140" fill="#f6dcae"/>${at(86, 122, 1.6, knee())}${patch(84, 114, 1, GRN)}</g>${germ(54, 90, -20)}${germ(120, 96, 24)}${germ(52, 140, 16)}${germ(118, 142, -24)}
    ${arrow(186, 124, 90, 20, '#e07b2e', 10)}${tag(112, 24, 'みどりは ばいきんの しるし', U, U, 13)}${tag(254, 48, 'びょういんへ', U, U, 13)}`);

  add('sc-look-color', '320 262', 'みて みよう。できた ばかりの かさぶたと すうじつごの いろ、ばんそうこうの ガーゼの ちの しみの いろを くらべる', (() => {
    const aid = (x, y, c, l) => `${shadow(x + 2, y + 21, 58, 5, .16)}<rect x="${x - 60}" y="${y - 18}" width="120" height="36" rx="18" fill="#e3b287"/><rect x="${x - 60}" y="${y - 18}" width="120" height="32" rx="16" fill="#efc9a0"/><rect x="${x - 25}" y="${y - 16}" width="50" height="31" rx="3" fill="#fffdf8"/><path d="M${x - 25} ${y - 6}h50M${x - 25} ${y + 5}h50M${x - 9} ${y - 16}v31M${x + 8} ${y - 16}v31" stroke="#ebe3d2" stroke-width="1.200"/><path d="M${x - 48} ${y - 6}h.1M${x - 38} ${y - 6}h.1M${x - 48} ${y + 4}h.1M${x - 38} ${y + 4}h.1M${x + 38} ${y - 6}h.1M${x + 48} ${y - 6}h.1M${x + 38} ${y + 4}h.1M${x + 48} ${y + 4}h.1" stroke="#cf9a6c" stroke-width="3" stroke-linecap="round"/>${blot(x, y, .62, c, l)}`;
    const lens = (x, c, i) => `<circle cx="${x}" cy="78" r="37" fill="${WHITE}"/><clipPath id="f-sc-look-color-${i}x"><circle cx="${x}" cy="78" r="34"/></clipPath><g clip-path="url(#f-sc-look-color-${i}x)"><rect x="${x - 40}" y="40" width="80" height="80" fill="#bcd6df"/>${at(x, 84, 1.05, knee('#c9634e', '#a84a38'))}${patch(x - 1, 78, .66, c)}</g>`;
    return `${bg(262, '#dfe9dc')}<rect y="126" width="320" height="136" fill="#cda97c"/><rect y="124" width="320" height="5" fill="#e6c79c"/><path d="M0 182H70M96 182H320M0 238H180M210 238H320" stroke="#b89264" stroke-width="2"/>
    ${lens(80, ['#a83a34', '#cc5f54', '#842a28'], 0)}${lens(240, DRK, 1)}${next(156, 78)}${aid(80, 180, '#e0353c', '#f3827e')}${aid(240, 180, '#7f4630', '#ab745c')}${next(156, 180, '#8a5a30')}
    ${tag(80, 24, 'できた ばかり')}${tag(240, 24, 'なんにちか あと')}${tag(80, 144, 'とりかえた ひ')}${tag(240, 144, 'つぎの ひ')}${eye(32, 228)}${tag(180, 228, 'しみの いろを くらべる（みるだけ）', U, U, 13)}`;
  })());

  // ========== むかしの てあて ==========
  // ながい ふくの ひと
  const robe = (x, y, s, c, d, o = {}, extra = '') => `${at(x, y, s, `<path d="M-7 -16H7L10 -1Q0 1 -10 -1Z" fill="${c}"/><path d="M2 -16H7L10 -1Q7 0 4 0Z" fill="${d}"/>${line('M-5 0h3M2 0h3', '#8a6449', 2)}`)}${person(x, y, s, { top: c, legs: false, ...o })}${extra ? at(x, y, s, extra) : ''}`;
  const beard = c => `<path d="M-8 -29C-8 -20 -4 -17 0 -16.500S8 -20 8 -29C5 -26 3 -26.500 0 -26.500S-5 -26 -8 -29Z" fill="${c}"/><path d="M-1.500 -24.500Q0 -23.600 1.500 -24.500" stroke="#8e3b30" stroke-width="1" fill="none" stroke-linecap="round"/>`;

  add('sc-h-egypt', '320 252', 'エジプトの パピルスには、ひらいた きずに まず なまの にく、その あと はちみつと あぶらの ぬりぐすりと かいて ある', `${bg(252, '#f3dfb4')}${sun(288, 62, 13)}<path d="M150 134L206 66L262 134Z" fill="#dcb878"/><path d="M206 66L262 134H222Z" fill="#bf9757"/><path d="M236 134L272 92L308 134Z" fill="#e2c188"/><path d="M272 92L308 134H282Z" fill="#c8a163"/><path d="M0 132Q80 122 160 130T320 128V252H0Z" fill="#e2c58d"/>
    ${robe(128, 176, 2.1, '#fbf6ea', '#ddd3bd', { hair: '#2f2a28', long: true, skin: '#cf9a6c' }, `<path d="M-6 -23Q0 -18 6 -23L5 -20Q0 -15.500 -5 -20Z" fill="#4f8fa8"/>`)}
    <path d="M18 60H94V164H18Z" fill="#c9a765"/><path d="M14 58Q54 54 98 58V66Q54 62 14 66ZM14 160Q54 156 98 160V170Q54 166 14 170Z" fill="#b08a48"/><path d="M20 66Q54 62 92 66V160Q54 156 20 160Z" fill="#ecd9a2"/>${[78, 92, 106, 120, 134, 148].map((y, i) => line(`M28 ${y}h6m5 -3l4 6m5 -3h${i % 2 ? 8 : 4}m6 -3v6m5 -5h8m${i % 2 ? 4 : 6} 0l3 4`, '#8a5f3a', 2)).join('')}
    <path d="M0 186H320V252H0Z" fill="#b98f62"/><path d="M0 182H320V190H0Z" fill="#d3ab7c"/>
    <ellipse cx="196" cy="184" rx="30" ry="6" fill="#a8683f"/><path d="M172 176C174 162 192 160 204 163C218 164 224 174 218 181C206 186 178 186 172 176Z" fill="#c4534f"/><path d="M178 175C180 167 194 165 204 168" stroke="#f0aba0" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="208" cy="175" r="4" fill="#fbeedb"/>
    <path d="M249 158H271V162Q279 166 277 178Q275 187 268 187H252Q245 187 243 178Q241 166 249 162Z" fill="#c67b45"/><path d="M265 162Q273 168 270 187H268Q275 187 277 178Q279 166 271 162Z" fill="#9c5a2e"/><path d="M247 154H273V160H247Z" fill="#f2b84a"/><path d="M252 158V171A3 3 0 0 0 258 171V158Z" fill="#f2b84a"/>
    <path d="M284 168H314L310 187H288Z" fill="#8fa5af"/><path d="M304 168H314L310 187H302Z" fill="#6f858f"/><path d="M284 168Q292 158 299 162Q308 160 314 168Z" fill="#fbf1d2"/>
    ${head(24, '3500ねんくらい まえの てあて', 13)}${tag(56, 186, 'パピルス', 56, 156)}${tag(152, 210, 'まず なまの にく', 192, 180)}<g class="lb"><path d="M250 232L258 180M282 232L299 180" stroke="${INK}" stroke-width="1.3"/><circle cx="258" cy="180" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/><circle cx="299" cy="180" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/></g>${tag(256, 234, 'はちみつ ＋ あぶら', U, U, 11.5)}`);

  add('sc-h-hippocrates', '320 236', 'ヒポクラテスの なで つたわる ほんは、かわいた ものは けんこうに ちかいと し、きずを スポンジで かわかして かわいた ぬのを あてた', `${bg(236, '#bfdbe6')}${sun(294, 72, 14)}<path d="M0 142Q60 130 120 138T240 136T320 132V236H0Z" fill="#8fb9cd"/><path d="M0 160Q160 146 320 158V236H0Z" fill="#dccdaa"/>
    ${[18, 126].map(x => `<rect x="${x - 11}" y="66" width="22" height="116" fill="#f7f1e2"/><path d="M${x + 4} 66h7v116h-7Z" fill="#d8ceb7"/><path d="M${x - 5} 70V180M${x + 1} 70V180" stroke="#e4dac4" stroke-width="2"/><path d="M${x - 16} 58h32v8h-32ZM${x - 16} 180h32v8h-32Z" fill="#ebe2cd"/>`).join('')}<rect y="46" width="146" height="13" fill="#f7f1e2"/><rect y="56" width="146" height="4" fill="#d8ceb7"/>
    ${shadow(72, 200, 26)}${robe(72, 200, 2.5, '#f6efe0', '#d9cdb4', { hair: '#d5cfc4', mouth: 'M0 0' }, `${beard('#e4dfd5')}<path d="M-6 -23.500L6 -13L7 -17L-2 -24Z" fill="#6a98bd"/>`)}
    <path d="M150 164H312V174H150Z" fill="#a9794e"/><path d="M150 164H312V168H150Z" fill="#c99a69"/><path d="M160 174h9l-2 38h-6ZM294 174h9l-1 38h-6Z" fill="#8a6449"/>
    <path d="M168 154C164 142 172 132 184 134C192 126 210 128 214 136C224 138 224 154 216 160C206 166 176 166 168 154Z" fill="#e8b24a"/><path d="M214 136C224 138 224 154 216 160C206 166 184 165 174 160C196 160 212 154 214 136Z" fill="#c78e2e"/><path d="M180 144h.1M190 139h.1M201 143h.1M186 153h.1M198 152h.1M209 148h.1M174 151h.1" stroke="#a87322" stroke-width="4.500" stroke-linecap="round"/>
    <path d="M240 148Q270 142 300 148V163H240Z" fill="#fbf8ef"/><path d="M240 155Q270 150 300 155V163H240Z" fill="#e6dfcf"/><path d="M288 147Q296 147 300 148V163H288Z" fill="#d4ccb9"/><path d="M240 148Q270 142 300 148Q270 152 240 148Z" fill="${WHITE}"/>
    ${tag(160, 24, '「かわいた ほうが けんこうに ちかい」', U, U, 13)}${tag(188, 98, 'スポンジ', 196, 136)}${tag(268, 122, 'かわいた ぬの', 270, 148)}<g class="lb">${T(226, 226, 'かわかして から ぬのを あてる', 11.5)}</g>`);

  // てんとの なか
  const tent = (h, y, a = '#e6d2a8', b = '#d6bd8c') => `${bg(h, a)}<path d="M0 0H60L20 ${y}H0ZM130 0H190L196 ${y}H124ZM260 0H320V${y}H300Z" fill="${b}"/><rect y="${y}" width="320" height="${h - y}" fill="#a88a62"/><path d="M0 ${y}H320V${y + 5}H0Z" fill="#947750"/>`;
  const cap = `<path d="M-9.500 -33C-12 -42 -4 -44 1 -43C9 -43 12 -38 9.500 -33C4 -36 -4 -36 -9.500 -33Z" fill="#5a4a5f"/>`;
  add('sc-h-oil', '320 240', '16せいきには、てっぽうの きずは かやくの どくに やられて いると かんがえられ、ニワトコの あぶらを にえたつほど あつく して そそいだ', `${tent(240, 158)}
    ${shadow(76, 204, 24)}${robe(76, 204, 2.4, '#7a5a78', '#5f4460', { hair: '#6b4a35', mouth: 'M0 0' }, `${beard('#6b4a35')}${cap}<path d="M-4 -24L0 -20L4 -24Z" fill="${WHITE}"/>`)}
    <path d="M146 204L166 96M246 204L226 96" stroke="#6b4a35" stroke-width="5" stroke-linecap="round"/><path d="M156 98H236" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><path d="M196 98V112" stroke="#4a4f52" stroke-width="3"/>${line('M162 136Q196 92 230 136', '#4a4f52', 3)}
    <path d="M176 210C168 196 180 192 180 180C190 186 190 192 192 196C194 186 200 180 198 170C212 180 212 192 212 198C216 194 217 190 216 186C226 196 222 206 216 210Z" fill="#e07b2e"/><path d="M186 210C182 202 190 198 192 202C196 196 200 192 200 186C208 196 208 206 204 210Z" fill="#f2cf6b"/><path d="M164 212L230 204M166 204L228 213" stroke="#6b4a35" stroke-width="8" stroke-linecap="round"/>
    <path d="M154 136H238C240 166 226 186 196 186S152 166 154 136Z" fill="#4f5a61"/><path d="M216 136H238C240 166 226 186 196 186C212 178 220 160 216 136Z" fill="#363f45"/><ellipse cx="196" cy="136" rx="43" ry="9" fill="#6b7880"/><ellipse cx="196" cy="137" rx="37" ry="6.500" fill="#d9a032"/><path d="M174 135a6 6 0 0 1 12 0ZM192 139a7 7 0 0 1 14 0ZM211 136a5 5 0 0 1 10 0Z" fill="#f2cf6b"/>${line('M160 148Q162 162 170 170', '#8b979d', 4)}
    ${line('M176 120q-6 -7 0 -13t0 -12M212 120q6 -7 0 -13t0 -12', '#fbf4e2', 4)}
    <path d="M292 206C288 188 290 176 286 164M289 184L302 172M289 178L276 170" stroke="#6b8a52" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M302 172c10 -4 12 -12 12 -14c-10 0 -14 8 -12 14ZM276 170c-10 -2 -13 -9 -14 -12c10 -1 15 5 14 12ZM289 192c10 2 16 -3 18 -6c-8 -5 -16 -1 -18 6Z" fill="#5f9f7f"/><path d="M280 162h.1M287 157h.1M293 163h.1M284 168h.1M291 170h.1" stroke="#4a3558" stroke-width="7" stroke-linecap="round"/>
    ${head(24, 'むかしの てっぽうの きずの てあて', 13)}${tag(70, 60, '「かやくの どく」', U, U, 12)}<circle cx="74" cy="78" r="3.500" fill="${WHITE}"/><circle cx="75" cy="88" r="2.300" fill="${WHITE}"/>${tag(256, 62, 'ニワトコの あぶら', 222, 136)}<g class="lb">${T(276, 122, 'ぐつぐつ', 15)}</g>`);

  add('sc-h-pare-egg', '320 236', 'パレは あぶらを きらして、たまごの きみ、バラの あぶら、テレビンゆを まぜた ぬりぐすりを つかった', `${tent(236, 112, '#cfc4a8', '#bdb08f')}<path d="M0 126H320V236H0Z" fill="#a9794e"/><path d="M0 126H320V132H0Z" fill="#c99a69"/><path d="M0 170H140M170 170H320M0 208H60M90 208H320" stroke="#966a42" stroke-width="2"/>
    ${robe(52, 128, 1.95, '#7a5a78', '#5f4460', { hair: '#6b4a35', mouth: 'M0 0' }, `${beard('#6b4a35')}${cap}<path d="M-4 -24L0 -20L4 -24Z" fill="${WHITE}"/>`)}<path d="M0 126H110V132H0Z" fill="#c99a69"/><path d="M0 132H110V150H0Z" fill="#a9794e"/>
    <g transform="translate(116 104) rotate(-72)"><path d="M-20 -14H20C22 6 14 16 0 16S-22 6 -20 -14Z" fill="#4f5a61"/><path d="M8 -14H20C22 6 14 16 0 16C8 10 12 0 8 -14Z" fill="#363f45"/><ellipse cy="-14" rx="21" ry="5.500" fill="#6b7880"/><ellipse cy="-13.500" rx="17" ry="3.800" fill="#2f363b"/></g>
    ${shadow(54, 184, 34, 5)}<path d="M20 172C22 154 86 154 88 172C84 188 24 188 20 172Z" fill="${WHITE}"/><path d="M88 172C84 188 24 188 20 172C36 180 72 180 88 172Z" fill="#e3dccb"/><circle cx="54" cy="167" r="14" fill="#eda63a"/><circle cx="52.500" cy="165" r="11.500" fill="#f6c04f"/>${line('M46 162Q49 157 54 157', '#fdebb4', 3)}
    ${shadow(160, 187, 24, 4)}<path d="M144 146H158V156Q168 160 168 172V182Q168 187 163 187H139Q134 187 134 182V172Q134 160 144 156Z" fill="#dbe9ea"/><path d="M136 170H166V181Q166 185 162 185H140Q136 185 136 181Z" fill="#ef9fae"/><rect x="143" y="139" width="16" height="9" rx="2" fill="#8a6449"/><path d="M178 170C166 168 166 152 176 148C184 142 198 148 197 159C198 169 188 173 178 170Z" fill="#d4566e"/><path d="M181 165C173 164 173 154 180 152C187 150 191 156 189 161Z" fill="#ee8fa0"/>${line('M184 157Q181 155 181 159T187 161', '#b53c56', 2)}<path d="M180 171Q178 180 184 186" stroke="#5f9f7f" stroke-width="3" fill="none"/><path d="M181 178c8 -5 14 0 15 3c-6 4 -12 2 -15 -3Z" fill="#5f9f7f"/>
    ${shadow(268, 187, 32, 4)}<path d="M246 146H260V156Q270 160 270 172V182Q270 187 265 187H241Q236 187 236 182V172Q236 160 246 156Z" fill="#dbe9ea"/><path d="M238 170H268V181Q268 185 264 185H242Q238 185 238 181Z" fill="#e5b95a"/><rect x="245" y="139" width="16" height="9" rx="2" fill="#8a6449"/><path d="M289 187V178" stroke="#8a6449" stroke-width="6"/><path d="M289 138L300 156H295L304 170H298L307 182H271L280 170H274L283 156H278Z" fill="#5f9f7f"/><path d="M289 138L300 156H295L304 170H298L307 182H292Z" fill="#47806a"/>
    <g class="lb">${T(111, 178, '＋', 20, WHITE, 'middle', 700)}${T(216, 178, '＋', 20, WHITE, 'middle', 700)}</g>
    ${tag(210, 26, '1537ねん あぶらが なくなった', U, U, 12)}${tag(200, 76, 'からっぽ', 126, 96)}${tag(54, 208, 'たまごの きみ')}${tag(163, 208, 'バラの あぶら')}<g class="lb"><rect x="222" y="196" width="92" height="36" rx="12" fill="${WHITE}"/>${T(268, 211, 'まつやにの', 12)}${T(268, 226, 'テレビンゆ', 12)}</g>`);

  add('sc-h-pare-morning', '320 240', 'つぎの あさ、ぬりぐすりの へいたいは いたみが すくなく はれて いなかった。あぶらの へいたいは ねつを だして ひどく はれて いた', (() => {
    const bed = (x, c, d, body) => `<rect x="${x - 58}" y="104" width="116" height="66" rx="8" fill="#8a6449"/><path d="M${x - 44} 120Q${x} 108 ${x + 44} 120V160H${x - 44}Z" fill="#fbf6ea"/>${body}<path d="M${x - 60} 166Q${x} 150 ${x + 60} 166V204H${x - 60}Z" fill="${c}"/><path d="M${x - 60} 166Q${x} 150 ${x + 60} 166V175Q${x} 159 ${x - 60} 175Z" fill="#fbf6ea"/><path d="M${x + 40} 171L${x + 60} 175V204H${x + 34}Z" fill="${d}"/><path d="M${x - 56} 204h8v10h-8ZM${x + 48} 204h8v10h-8Z" fill="#6b4a35"/>`;
    const sk = '#f3cfae';
    return `${tent(240, 150)}<path d="M160 34L128 150H192Z" fill="#cfe6ee"/><path d="M134 128Q160 118 186 128L192 150H128Z" fill="#a9c99a"/><circle cx="160" cy="116" r="22" fill="#f6dc8a" opacity=".6"/><circle cx="160" cy="118" r="13" fill="#f2cf6b"/><path d="M134 126Q160 120 186 126L192 150H128Z" fill="#a9c99a"/>${line('M160 92V84M140 100L134 94M180 100L186 94', '#f2cf6b', 3)}
    ${bed(76, '#6a98bd', '#4f7b9e', person(76, 188, 2.1, { legs: false, top: '#e8dcc0', hair: '#7c5238', arm: `<path d="M-6 -21.500L-9.500 -14M6 -21.500L9.500 -14" stroke="#e8dcc0" stroke-width="4" stroke-linecap="round"/><path d="M8 -18L9.800 -13.500" stroke="${WHITE}" stroke-width="4.600"/>` }))}
    ${bed(244, '#b9785f', '#985a44', person(244, 188, 2.1, { legs: false, skin: '#f2b69c', top: '#e8dcc0', mouth: 'M-2.200 -25.600Q0 -27.800 2.200 -25.600', arm: `<path d="M-6 -21.500L-9.500 -14M6 -21.500L10.500 -15" stroke="#e8dcc0" stroke-width="4" stroke-linecap="round"/><ellipse cx="11" cy="-16" rx="4.800" ry="5.600" transform="rotate(-30 11 -16)" fill="${WHITE}"/><path d="M7.600 -18.500L14 -13.500M7.200 -15L12 -11.500" stroke="#d8ceb7" stroke-width="1"/>` }) + `<path d="M230 111Q244 104 258 111L257 120Q244 114 231 120Z" fill="#a9cde0"/>${line('M235 124L241 127M253 124L247 127', INK, 1.8)}${drop(222, 128, 3)}${drop(266, 118, 3)}`)}
    ${line('M280 128q5 -5 0 -10M289 134q6 -6 2 -13', '#c9634e', 2.6)}${line('M212 100q-5 -5 0 -9t0 -9M276 100q5 -5 0 -9t0 -9', '#e07b2e', 3)}
    <circle cx="76" cy="76" r="12" fill="#5f9f7f"/>${line('M70 76l4.500 4.500l7.500 -8', WHITE, 3)}${batsu(244, 76, 12)}
    ${head(24, 'つぎの あさ')}${tag(80, 50, 'ぬりぐすり', U, U, 13)}${tag(244, 50, 'あぶら', U, U, 13)}${tag(80, 224, 'いたみが すくない')}${tag(244, 224, 'ねつが でて はれた')}`;
  })());
})();
