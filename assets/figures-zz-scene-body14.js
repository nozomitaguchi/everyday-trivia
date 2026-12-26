// 場面の図：からだ（ろくおんした じぶんの こえ／おふろの ひびき）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const n1 = n => +n.toFixed(1), O = '#d98444', B = '#4a8bbf', G = '#4f9a78', V = '#8f83bf', SK = ['#f3cfae', '#e6b58e'];
  const HAIR = { b: ['#5a4334', '#7d604c'], k: ['#3f3834', '#6a5f58'], c: ['#7c5238', '#a3745a'], g: ['#8d8a84', '#b1aea7'] };
  const lb = s => `<g class="lb">${s}</g>`;
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rc = (x, y, w, h, c, r = 0, m = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}"${r ? ` rx="${r}"` : ''} fill="${c}"${m}/>`;
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // (x1,y1) から (x2,y2) への 太い矢印
  const arr = (x1, y1, x2, y2, c, w = 5) => arrow(x2, y2, n1(Math.atan2(x2 - x1, y1 - y2) * 180 / Math.PI), n1(Math.hypot(x2 - x1, y2 - y1)), c, w);
  // こえの なみ（a0〜a1 度、右が 0、下が 90）
  const arc = (cx, cy, r, a0, a1, c = O, w = 3, op = 1) => { const p = a => `${n1(cx + r * Math.cos(a * Math.PI / 180))} ${n1(cy + r * Math.sin(a * Math.PI / 180))}`; return `<path d="M${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${op < 1 ? ` opacity="${op}"` : ''}/>`; };
  // 2だんの 名札
  const tag2 = (cx, cy, a, b, tx, ty, size = 12) => { const w = Math.max(...[a, b].map(s => [...s].reduce((n, c) => n + (c === ' ' ? .35 : 1), 0))) * size + 16; return lb(`${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}${rc(cx - w / 2, cy - 18, w, 36, WHITE, 12)}${T(cx, cy - 2.5, a, size)}${T(cx, cy + 12.5, b, size)}`); };
  const spiral = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0c2 -3 5 0 4 3c-2 5 -9 4 -10 -2c-1 -8 9 -12 14 -6c6 8 0 17 -8 17" stroke="#8170b8" stroke-width="2.800" fill="none" stroke-linecap="round"/>`;

  // 横むき（右むき）の頭。原点は顔の まんなか、口は (38,29)、耳は (-12,14)
  const side = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'open', top = '#5f9f7f', topD = '#4a8267', body = true, flip = false, extra = '' } = o, [h, hl] = HAIR[hair];
    const m = { smile: limb('M24 24Q31 31 38 25', INK, 3), open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, flat: limb('M28 27H38', INK, 3) }[mouth];
    const e = eye === 'shut' ? limb('M17 4Q24 -5 30 4', INK, 3.4) : `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`;
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 114C-54 74 -30 58 -4 58S44 76 46 114Z" fill="${top}"/><path d="M-52 114C-54 86 -44 70 -28 63C-36 80 -36 96 -32 114Z" fill="${topD}"/>` : ''}<path d="M-20 36H16V58Q0 72 -20 60Z" fill="${SK[1]}"/>${style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#e5b844"/>` : style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${SK[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${SK[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/>${limb('M-40 -24C-34 -40 -20 -50 0 -51', hl, 6)}<ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${SK[0]}"/>${limb('M-15 8Q-7 9 -11 19', SK[1], 3)}${extra}</g>`;
  };
  // 横むきで たつ人。(x, y) は足もと、高さ 210*s。arm: down / clap / call / 自由な path
  const stand = (x, y, s, o = {}) => {
    const { top = '#d98c98', topD = '#bd6f7e', bottom = '#4f6f8c', arm = 'down', flip = false } = o;
    const A = { down: ['M-4 -86L-8 -54', -8, -52], clap: ['M-4 -86L18 -68L44 -84', 50, -88], call: ['M-4 -84L30 -84L46 -106', 48, -112], out: ['M-4 -84L20 -66L46 -66', 50, -66] }[arm];
    return `${shadow(x, y, 34 * s, 5 * s)}<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M-22 -54H20L18 -6H2L-1 -38L-6 -6H-22Z" fill="${bottom}"/><path d="M-22 -4H-2M4 -4H25" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M-24 -46L-22 -88Q-18 -101 -2 -101T20 -88L23 -46Q0 -40 -24 -46Z" fill="${top}"/><path d="M-24 -46L-22 -88Q-20 -96 -12 -99Q-16 -70 -10 -43Z" fill="${topD}"/>${side(0, -150, 1, { ...o, body: false, flip: false })}${arm === 'clap' ? limb('M12 -86L26 -70L46 -90', topD, 13) + limb('M40 -86L52 -98', SK[1], 12) : ''}${limb(A[0], arm === 'down' ? topD : top, 14)}<circle cx="${A[1]}" cy="${A[2]}" r="8.500" fill="${SK[0]}"/></g>`;
  };
  // 正面の頭と肩
  const head = (x, y, s, o = {}) => {
    const { hair = 'b', top = '#5f9f7f', topD = '#4a8267', extra = '' } = o, [h, hl] = HAIR[hair];
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-66 122C-66 80 -40 66 0 66S66 80 66 122Z" fill="${top}"/><path d="M34 70C56 78 66 92 66 122H30C40 102 42 84 34 70Z" fill="${topD}"/><path d="M-15 40H15V66Q0 80 -15 66Z" fill="${SK[1]}"/><path d="M-49 -8C-49 -40 -28 -56 0 -56S49 -40 49 -8C49 30 28 50 0 50S-49 30 -49 -8Z" fill="${SK[0]}"/><path d="M40 -36C46 -28 49 -20 49 -8C49 30 28 50 0 50C-10 50 -19 47 -27 42C14 44 46 12 40 -36Z" fill="${SK[1]}" opacity=".65"/><circle cx="-28" cy="18" r="8" fill="#eda9a0" opacity=".7"/><circle cx="28" cy="18" r="8" fill="#eda9a0" opacity=".7"/><ellipse cx="-18" cy="2" rx="5" ry="6.200" fill="${INK}"/><ellipse cx="18" cy="2" rx="5" ry="6.200" fill="${INK}"/><path d="M-13 20H13C13 34 7 40 0 40S-13 34 -13 20Z" fill="#8e3b30"/><path d="M-8 35Q0 28 8 35Q5 40 0 40T-8 35Z" fill="#e58f86"/><path d="M-52 0C-62 -44 -36 -70 2 -70S62 -44 52 0C50 -10 47 -18 41 -27C28 -22 8 -23 -6 -36C-12 -25 -32 -21 -42 -19C-47 -13 -50 -7 -52 0Z" fill="${h}"/>${limb('M-38 -44C-30 -55 -18 -61 -4 -62', hl, 6)}${extra}</g>`;
  };
  const phone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${rc(-16, -28, 32, 56, '#3f4448', 6)}${rc(-13, -23, 26, 42, '#bcdbe4', 2)}<path d="M-13 -23H13L-13 10Z" fill="#dcedf1"/><path d="M-5 -10L8 -2L-5 6Z" fill="${B}"/>${rc(-5, 21.5, 10, 2.6, '#8d979c', 1.3)}</g>`;
  const mark = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${G}"/>${limb(`M${x - r * .45} ${y}l${n1(r * .35)} ${n1(r * .4)}l${n1(r * .6)} ${n1(-r * .75)}`, WHITE, 3.4)}`;
  const bubble = (x, y, w, h, s, tx, ty, size = 13) => { const d = tx < x ? 1 : -1; return lb(`<path d="M${x - d * w * .3} ${y - 6}L${tx} ${ty}L${x - d * w * .12} ${y + 8}Z" fill="${WHITE}"/>${rc(x - w / 2, y - h / 2, w, h, WHITE, h / 2)}${T(x, y + size * .36, s, size)}`); };

  // ---------- ろくおんした こえ ----------
  add('vr-earmuff', '320 224', 'みみの あなを ふさがずに、くうきの おとだけを よわく する おおきな みみあてを つくって、くうきの みちと ほねの みちを はかった（2010ねん、スウェーデン）', `${bg(224, '#dce8e4')}${times(5, i => rc(i * 70 - 14, 0, 58, 160, i % 2 ? '#d3e1dc' : '#e5eeeb', 6))}
    ${rc(206, 122, 100, 56, '#4d5a61', 7)}${rc(211, 127, 90, 46, '#e9f1ee', 3)}${rc(246, 178, 20, 6, '#74828a')}${rc(232, 183, 48, 5, '#5b686f', 2)}
    ${limb('M218 139q4 -11 8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0', B, 2.6)}${limb('M218 160l5 -6l6 10l6 -12l6 11l6 -9l6 8l6 -10l6 10l6 -9l6 9l5 -5', O, 2.6)}
    ${side(114, 104, 1.02, { extra: `${limb('M-14 -20C-16 -58 -8 -68 6 -70', '#4d5a61', 9)}<path fill-rule="evenodd" d="M-17 -20A34 34 0 1 1 -17.100 -20ZM-17 -8A22 22 0 1 0 -16.900 -8Z" fill="#74868f"/><path d="M-17 -20A34 34 0 0 0 -51 14H-39A22 22 0 0 1 -17 -8Z" fill="#9db0b8"/><circle cx="-17" cy="14" r="22" fill="${WHITE}" opacity=".32"/>` })}
    ${rc(0, 186, 320, 38, '#c9a57c')}${rc(0, 186, 320, 5, '#e0c39f')}<g transform="translate(14)"><path d="M150 134C196 138 196 14 96 14C40 14 16 50 28 88" stroke="${WHITE}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>${limb('M150 134C196 138 196 14 96 14C40 14 16 50 28 88', B, 5)}<path d="M41 103L21 93L36 82Z" fill="${B}" stroke="${B}" stroke-width="2" stroke-linejoin="round"/>${limb('M52 110l11 4', '#cfe3ef', 2.4)}</g>
    ${limb('M148 138l-5 -8l-5 9l-6 -9l-5 8l-4 -7', O, 4.4)}${spiral(121, 124, .66)}
    ${tag(255, 24, 'おおきな みみあて', 119, 34)}${tag2(50, 160, 'みみの あなは', 'ふさがない', 100, 119)}${tag(200, 206, '10しゅるいの こえで はかった', undefined, undefined, 13)}`);

  add('vr-unknown', '320 226', 'おおくの こえで、ほねの みちが くうきの みちより おおきかったのは 1〜2キロヘルツの あたり。ほねや からだの なかを おとが どう つたわるかは、まだ きちんと きまって いない', `${bg(226, '#efe3cf')}${rc(0, 190, 320, 36, '#c9a57c')}${rc(0, 188, 320, 5, '#e0c39f')}
    ${rc(5, 10, 214, 158, '#a8855f', 5)}${rc(10, 15, 204, 148, '#f6f8f5')}${rc(24, 42, 52, 88, '#dcebf3')}${rc(116, 42, 60, 88, '#fae4cf')}
    ${rc(32, 80, 15, 50, B, 3)}${rc(53, 108, 15, 22, O, 3)}${rc(127, 104, 15, 26, B, 3)}${rc(149, 80, 15, 50, O, 3)}${rc(22, 129.5, 182, 2.6, '#6f6a60')}${times(3, i => rc([75, 115, 175][i], 128, 2, 7, '#6f6a60'))}
    ${lb(T(112, 33, 'ほねと くうき、どちらが おおきい？', 11.5) + T(50, 58, 'くうきが', 11.5, '#2f6a99') + T(50, 73, 'おおきい', 11.5, '#2f6a99') + T(146, 58, 'ほねが', 11.5, '#a3561d') + T(146, 73, 'おおきい', 11.5, '#a3561d') + T(76, 148, '0.5', 12) + T(116, 148, '1', 12) + T(176, 148, '2', 12) + T(146, 160, 'キロヘルツ', 11.5))}
    ${side(262, 108, .78, { mouth: 'open' })}${limb('M286 131l-5 -7l-5 8l-5 -8l-5 6', O, 4)}${spiral(259, 121, .6)}<path d="M276 142Q254 158 240 134M284 118Q276 92 246 96" stroke="${O}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/><circle cx="262" cy="34" r="17" fill="#e5b844"/>${lb(T(262, 41, '？', 20, INK, 'middle', 700))}
    ${rc(0, 188, 320, 38, '#c9a57c')}${rc(0, 188, 320, 4, '#e0c39f')}${tag2(160, 204, 'どう つたわるかの くわしい ことは', 'まだ きちんと きまって いない', undefined, undefined, 12.5)}`);

  add('vr-recognize', '320 250', 'みじかい「あ」の ろくおんを きいて、じぶんの こえに にて いるか こたえた。52にんの うち 9にんは、じぶんの こえを はんぶんも あてられなかった', `<defs><g id="f-vr-recognize-a"><path d="M-10 12C-10 3 -6 1 0 1S10 3 10 12Z"/><circle cy="-6" r="7.500" fill="${SK[0]}"/><path d="M-7.800 -5C-9 -17 9 -17 7.800 -5C5 -10 -1 -9 -3 -11C-4 -8 -7 -8 -7.800 -5Z" fill="#5a4334"/><path d="M-3 -4.500h.1M3 -4.500h.1" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g></defs>
    ${bg(250, '#dfe9e6')}${times(4, r => { const y = 72 + r * 32; return times(13, i => `<use href="#f-vr-recognize-a" x="${22 + i * 23}" y="${y}" fill="${r === 3 && i < 9 ? O : '#7fa9c4'}"/>`) + rc(0, y + 11, 320, 21, ['#c7ab86', '#c2a37b', '#bd9b70', '#b89366'][r]) + rc(0, y + 11, 320, 4, '#dcc6a6'); })}
    ${rc(0, 200, 320, 50, '#d8bd97')}${rc(8, 181, 208, 5, O, 2.5)}${tag(112, 184, '9にん', undefined, undefined, 13)}
    ${lb(T(160, 21, '52にんの うち 9にんは、じぶんの こえを', 13) + T(160, 40, 'はんぶんも あてられなかった', 13))}
    ${phone(24, 223, .72)}${arc(28, 222, 16, -35, 35, B)}${arc(28, 222, 24, -35, 35, B)}${tag(120, 223, '「あ」の ろくおん')}${bubble(244, 223, 118, 24, 'じぶんの こえ？', 206, 176, 12.5)}`);

  add('vr-bc-headphone', '320 226', 'じぶんの こえと しらない ひとの こえを まぜた こえを、ほねを ふるわせる こつでんどう ヘッドホンで きくと、じぶんの こえか どうかを みわけやすかった', `${bg(226, '#e6e1ee')}${rc(0, 190, 320, 36, '#c9a57c')}${rc(0, 188, 320, 5, '#e0c39f')}
    ${side(92, 92, 1.08, { style: 'tail', mouth: 'smile', eye: 'shut', top: '#6a98bd', topD: '#4f7b9e', extra: `${limb('M-46 40C-40 30 -34 -2 -20 -4C-10 -6 0 -4 5 4', '#3f4a50', 5)}${rc(-3, 1, 16, 22, '#3f4a50', 7)}${rc(-1, 3, 6, 16, '#6d7c84', 3)}` })}
    ${arc(98, 106, 14, -34, 30, O)}${arc(98, 106, 20, -28, 20, O)}
    ${rc(0, 190, 320, 36, '#c9a57c')}${rc(0, 188, 320, 5, '#e0c39f')}
    <circle cx="160" cy="62" r="4" fill="${WHITE}"/><circle cx="172" cy="55" r="6" fill="${WHITE}"/>${rc(177, 14, 139, 104, WHITE, 22)}<path d="M247 26V58" stroke="#d6cfe0" stroke-width="2" stroke-dasharray="3 4"/>
    ${side(214, 40, .3, { style: 'tail', body: false })}${side(282, 40, .3, { hair: 'k', body: false, flip: true })}${lb(T(247, 84, 'じぶんの こえ？', 12.5) + T(247, 105, 'ほかの ひとの こえ？', 12.5))}
    ${mark(202, 154, 14)}${lb(T(260, 151, 'みわけやすく', 13) + T(260, 168, 'なった', 13))}${tag(110, 209, 'こつでんどう ヘッドホン', 98, 109)}`);

  add('vr-look', '320 236', 'みてみよう：てのひらで みみを そっと おおって「あー」と いい、おおわない ときと くらべる。かぞくと じぶんの こえを ろくおんして ききくらべる。みみの あなに ゆびを いれない', `${bg(236, '#f3e6d6')}${rc(161, 0, 159, 236, '#dcebee')}
    ${head(76, 98, .84, { extra: [-1, 1].map(s => `<g transform="scale(${s} 1)">${limb('M62 112C92 92 88 52 66 26', s < 0 ? '#5f9f7f' : '#4a8267', 22)}<path d="M72 30C62 34 48 28 45 16C42 2 44 -12 49 -14C53 -15 54 -10 54 -5C54 -14 55 -20 60 -20S65 -12 65 -5C66 -12 68 -15 72 -13C77 -10 76 6 76 14C76 22 76 27 72 30Z" fill="${SK[s < 0 ? 0 : 1]}"/></g>`).join('') })}
    ${tag(76, 181, 'あー', undefined, undefined, 15)}
    ${side(202, 74, .42, { hair: 'k', style: 'long', top: '#c9634e', topD: '#a64e3c' })}${side(202, 152, .42)}${phone(284, 112, 1)}${arr(230, 88, 262, 100, B, 5)}${arr(230, 163, 262, 126, B, 5)}
    ${rc(0, 200, 320, 36, '#d8bd97')}${rc(160, 0, 2, 200, WHITE)}${tag(80, 17, 'てで そっと おおう')}${tag(241, 17, 'ろくおんして くらべる')}${tag(282, 63, 'かぞく', 203, 54, 11.5)}${tag(282, 182, 'じぶん', 212, 186, 11.5)}${lb(T(160, 223, 'みみの あなに ゆびや ものを いれない', 13.5))}`);

  // ---------- おふろの ひびき ----------
  const tiles = (x, y, w, h, st, c = '#dfe9ec', l = WHITE) => { let d = ''; for (let i = x + st; i < x + w - 1; i += st) d += `M${n1(i)} ${y}V${y + h}`; for (let j = y + st; j < y + h - 1; j += st) d += `M${x} ${n1(j)}H${x + w}`; return `${rc(x, y, w, h, c)}<path d="${d}" stroke="${l}" stroke-width="1.500"/>`; };
  const bathFloor = (y, h) => `${rc(0, y, 320, h - y, '#b3c1c6')}${rc(0, y, 320, 4, '#cfdade')}`;
  const tub = (x, y, w, h, water = true) => `<path d="M${x + 4} ${y + 4}H${x + w - 4}L${x + w - 9} ${y + h - 6}Q${x + w - 11} ${y + h} ${x + w - 18} ${y + h}H${x + 18}Q${x + 11} ${y + h} ${x + 9} ${y + h - 6}Z" fill="#f4f2ea"/><path d="M${x + w * .72} ${y + 4}H${x + w - 4}L${x + w - 9} ${y + h - 6}Q${x + w - 11} ${y + h} ${x + w - 18} ${y + h}H${x + w * .6}Q${x + w * .74} ${y + h * .6} ${x + w * .72} ${y + 4}Z" fill="#dcdcd4"/>${rc(x, y, w, 8, WHITE, 4)}${water ? rc(x + 8, y - 1, w - 16, 4, '#9ccbdc', 2) : ''}`;
  const futon = (x, y, w, n = 3) => times(n, i => { const c = [['#e9cf8c', '#cfb06a'], ['#dd9aa4', '#c07d89'], ['#a9c8b6', '#87aa97']][i % 3], yy = y - 15 - i * 14; return rc(x + i * 2, yy, w - i * 4, 15, c[0], 7) + `<path d="M${x + i * 2 + 5} ${yy + 12}H${x + w - i * 2 - 6}" stroke="${c[1]}" stroke-width="4" stroke-linecap="round"/>`; });
  const curtain = (x, y, w, h, c = ['#d98c98', '#e6a9b2', '#bd6f7e']) => { const n = Math.round(w / 12), s = w / n; return rc(x - 5, y - 6, w + 10, 5, '#8a6449', 2.5) + times(n, i => rc(x + i * s, y, s + .3, h, c[0]) + rc(x + i * s, y, s * .4, h, c[1]) + rc(x + i * s + s * .8, y, s * .2, h, c[2])); };
  const zab = (x, y, w, h = 9) => rc(x, y - h, w, h, V, n1(h * .45)) + rc(x + 2, y - h + 1, w - 4, h * .3, '#aba1d2', n1(h * .15));

  { const wall = 262, mx = 91, my = 122, vx = wall * 2 - mx;
    add('vb-bounce', '320 210', 'こどもの くちから オレンジの こえの なみが みぎへ ひろがり、タイルの かべに あたって、あおい なみに なって もどって くる', `${bg(210, '#e9f0ef')}<path d="M0 0H262V166H0Z" fill="#e6eeee"/><path d="M0 176L262 160L320 210H0Z" fill="#b3c1c6"/><path d="M0 176L262 160V164L0 181Z" fill="#cfdade"/>
    <path d="M262 0H320V210L262 160Z" fill="#c9d8dd"/><path d="M262 0h9V168l-9 -8Z" fill="#dfe9ec"/><path d="M281 0V176M301 0V194M262 20L320 6M262 48L320 44M262 76L320 80M262 104L320 117M262 132L320 154" stroke="${WHITE}" stroke-width="2"/>
    ${stand(70, 190, .56, { style: 'tail' })}${[22, 46, 70, 94, 118, 142].map((r, i) => arc(mx, my, r, -36, 20, O, 3.6, 1 - i * .08)).join('')}${[182, 204, 226].map((r, i) => arc(vx, my, r, 170 - i, 193 + i * -1, B, 3.6, 1 - i * .15)).join('')}
    ${arr(176, 32, 250, 32, O, 6)}${arr(238, 172, 168, 172, B, 6)}${tag(84, 17, 'こえ（くうきの ふるえ）', 113, 118)}${tag(200, 194, 'かべに あたって はねかえる', 288, 150)}`); }

  add('vb-hard-wall', '320 232', 'おふろの なかの、かべ・てんじょう・ゆか・よくそうを ゆびさして「かたくて つるつる」と かいた え', `${bg(232, '#d3dfe3')}<path d="M0 0H320L262 34H58Z" fill="#f3f3ec"/><path d="M0 232H320L262 172H58Z" fill="#a9b8be"/><path d="M58 172L0 232M109 172L88 232M160 172V232M211 172L232 232M44 187H276M26 206H294" stroke="#c6d2d6" stroke-width="2"/>${tiles(58, 34, 204, 138, 17, '#e3ecee')}
    <path d="M0 0L58 34V172L0 232Z" fill="#cfdce0"/><path d="M29 17V202M0 46L58 62M0 93L58 90M0 139L58 117M0 186L58 145M320 46L262 62M320 93L262 90M320 139L262 117M320 186L262 145M291 17V202" stroke="${WHITE}" stroke-width="1.800"/><path d="M320 0L262 34V172L320 232Z" fill="#b9cad0" opacity=".55"/>
    <path d="M70 52L112 40M74 64L96 57" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" opacity=".9"/>${rc(150, 12, 22, 8, '#fbeecb', 4)}
    ${limb('M232 58V128', '#93a3aa', 4)}<path d="M224 56C224 46 242 46 242 56L245 64H221Z" fill="#74868f"/>${shadow(142, 198, 74, 7)}${tub(72, 136, 140, 60)}<path d="M86 152Q86 172 92 184" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${rc(228, 178, 34, 6, '#c99a62', 2)}<path d="M231 184h6v14h-6zM253 184h6v14h-6z" fill="#a87a48"/>
    ${tag(275, 18, 'てんじょう', 214, 15)}${tag(290, 82, 'かべ', 214, 92)}${tag(38, 128, 'よくそう', 86, 160)}${tag(288, 218, 'ゆか', 206, 212)}${lb(rc(98, 60, 108, 54, WHITE, 16) + T(152, 83, 'かたくて', 17, '', 'middle', 700) + T(152, 104, 'つるつる', 17, '', 'middle', 700))}`);

  { const ys = [62, 92, 122];
    add('vb-absorb-rate', '320 216', 'きゅうおんりつ 0 の かべは あたった こえを ぜんぶ はねかえし、1 の かべは ぜんぶ すいこむ', `${bg(216, '#e4edee')}${rc(162, 0, 158, 216, '#f1e6d4')}${rc(0, 164, 160, 52, '#b3c1c6')}${rc(162, 164, 158, 52, '#cfae84')}${rc(0, 164, 160, 4, '#cfdade')}${rc(162, 164, 158, 4, '#e3cba6')}
    ${tiles(118, 0, 42, 172, 14, '#c3d3d9')}${rc(118, 0, 7, 172, '#eef4f5')}${ys.map(y => arr(18, y - 12, 114, y - 3, O, 4.5) + arr(114, y + 4, 22, y + 13, B, 4.5)).join('')}
    ${rc(276, 0, 44, 172, '#7fb498')}${times(9, i => `<path d="M278 ${i * 19}C262 ${i * 19} 262 ${i * 19 + 19} 278 ${i * 19 + 19}Z" fill="#9ccab2"/><path d="M290 ${i * 19 + 5}q5 5 0 10M305 ${i * 19 + 3}q5 5 0 10" stroke="#a9d3bd" stroke-width="2.600" fill="none" stroke-linecap="round"/>`)}${ys.map(y => arr(176, y - 10, 262, y, O, 4.5) + limb(`M272 ${y + 1}h9M288 ${y + 2}h5M300 ${y + 3}h1`, O, 4)).join('')}
    ${rc(160, 0, 3, 216, WHITE)}${lb(T(60, 34, '0', 28, '', 'middle', 700) + T(214, 34, '1', 28, '', 'middle', 700))}${tag(80, 193, 'ぜんぶ はねかえす', undefined, undefined, 13)}${tag(241, 193, 'ぜんぶ すう', undefined, undefined, 13)}`); }

  add('vb-absorb-bars', '320 246', '100 の こえの うち すいこむ かず。コンクリートは 2、カーペットは 20、カーテンは 50。のこりは はねかえる', `${bg(246, '#efe6d8')}${rc(0, 32, 320, 62, '#e0e4e3')}${rc(0, 94, 320, 62, '#e7ddcb')}${rc(0, 156, 320, 58, '#f0e0dc')}
    <path d="M14 44L24 38H84V74L76 82H14Z" fill="#8f989a"/>${rc(14, 44, 62, 38, '#b4bbbc')}<path d="M14 44L24 38H84L76 44Z" fill="#cdd2d2"/><path d="M26 55h.1M60 52h.1M42 66h.1M66 70h.1M22 74h.1" stroke="#939b9d" stroke-width="4" stroke-linecap="round"/>
    <path d="M12 140L26 108H86L78 140Z" fill="#b9604f"/><path d="M12 140H78V146H12Z" fill="#94493b"/><path d="M22 134L31 114H78L73 134Z" fill="#d18272"/><path d="M12 146v4m7 -4v4m7 -4v4m7 -4v4m7 -4v4m7 -4v4m7 -4v4m7 -4v4m7 -4v4m7 -4v4" stroke="#d9b98c" stroke-width="2"/>
    ${curtain(18, 166, 60, 42)}
    ${[[56, 'コンクリート', 2], [118, 'カーペット', 20], [180, 'カーテン', 50]].map(([y, s, v]) => `${rc(104, y, 200, 24, '#a9c9de', 4)}${rc(104, y, v * 2, 24, G, v > 5 ? 4 : 1)}${lb(T(104, y - 6, s, 12.5, '', 'start') + T(110 + v * 2, y + 17.5, v, 16, '', 'start', 700))}`).join('')}
    ${rc(72, 223, 14, 14, G, 3)}${rc(152, 223, 14, 14, '#a9c9de', 3)}${lb(T(160, 21, '100の こえの うち すいこむ かず', 14) + T(92, 235, 'すう', 13, '', 'start') + T(172, 235, 'はねかえる', 13, '', 'start'))}`);

  add('vb-soft-room', '320 214', 'ふとんと カーテンの ある へやで こどもが こえを だすと、こえの なみが ぬのに すいこまれて ちいさく なる', `${bg(214, '#f3e9d8')}${rc(0, 172, 320, 42, '#d3b17f')}${rc(0, 170, 320, 5, WHITE)}<path d="M0 196H320M70 175L52 214M170 175V214M270 175L290 214" stroke="#bf9a66" stroke-width="2"/>
    ${rc(118, 40, 46, 54, WHITE, 3)}${rc(122, 44, 18, 46, '#bcdbe4')}${rc(142, 44, 18, 46, '#bcdbe4')}
    ${curtain(236, 22, 76, 154)}${shadow(204, 194, 52, 6)}${futon(158, 194, 86, 4)}${stand(56, 200, .56, { style: 'tail' })}
    ${[[22, 1, 5], [42, .8, 4], [62, .6, 3], [82, .42, 2.2], [102, .3, 1.6]].map(([r, o, w]) => arc(77, 132, r, -48, 26, O, w, o)).join('')}
    ${limb('M212 98h.1M222 104h.1M186 122h.1M196 130h.1M228 90h.1', '#e8b48a', 4)}${tag(92, 20, 'ひびきが みじかい', undefined, undefined, 13)}${tag2(284, 192, 'ぬのが', 'すう', 262, 112, 13)}`);

  { const e = [45.6, 61.2, 78.1, 95, 111.9, 128.8];
    add('vb-mix', '320 224', 'じかんの じく。もとの こえの すぐあとに、はねかえった こえが 0.1びょうより はやく つぎつぎ もどり、ひとつの ながい おとに きこえる', `${tiles(0, 0, 320, 224, 20)}${rc(24, 26, 138, 134, '#fbeecb', 8)}${rc(0, 160, 320, 64, '#b3c1c6')}${rc(0, 160, 320, 4, '#7d8d94')}
    ${e.map((x, i) => rc(x, 118 + i * 5.4 + 8, 26, 34 - i * 5.4, ['#4a8bbf', '#5d98c7', '#72a6cf', '#88b4d6', '#9dc2de', '#b2cfe5'][i], 4)).reverse().join('')}${rc(30, 112, 26, 48, O, 4)}${rc(30, 112, 9, 48, '#e8a672', 4)}
    ${limb('M30 88V80H155V88', '#6f6a60', 2.2)}<path d="M161 24V160" stroke="#c9634e" stroke-width="2.200" stroke-dasharray="5 4"/>${side(238, 90, .72, { style: 'tail', mouth: 'smile', eye: 'shut', top: '#d98c98', topD: '#bd6f7e', flip: true })}${rc(170, 160, 150, 64, '#b3c1c6')}${rc(170, 160, 150, 4, '#7d8d94')}<path d="M306 155l9 7l-9 7Z" fill="#7d8d94"/>
    ${lb(T(43, 105, 'こえ', 13) + T(92, 72, 'ひとつの ながい おとに', 12) + T(30, 180, '0', 13) + T(161, 180, '0.1びょう', 13) + T(292, 180, '0.2', 13))}${tag(94, 38, 'のうが おぼえて いる')}${tag(112, 206, 'はねかえった こえ（あお）', 100, 152, 12.5)}`); }

  add('vb-17m', '320 240', 'うえは ながさ 17メートルの へや。かべまで いって かえる 34メートルに 0.1びょう かかる。したは おふろで、かべが ずっと ちかいので すぐ もどる', `${bg(240, '#f3e6d0')}${times(6, i => `<path d="M${40 + i * 46} 32h26v18h-26z" fill="#c5dfe6"/>`)}${rc(0, 98, 320, 24, '#cf9f63')}${rc(0, 98, 320, 3, '#e6c08b')}<path d="M0 0H12V122H0ZM308 0H320V122H308Z" fill="#b98f5e"/>
    ${limb('M16 16H304M22 11L15 16L22 21M298 11L305 16L298 21', '#6f6a60', 2)}${tag(160, 16, 'へやの ながさ 17メートル', undefined, undefined, 13)}
    ${stand(44, 114, .34, { style: 'tail' })}${arr(68, 61, 304, 61, O, 5)}${arr(304, 80, 68, 80, B, 5)}${lb(T(184, 114, 'いって かえって 34メートル ＝ 0.1びょう', 12.5))}
    ${rc(0, 122, 320, 118, '#8fa3ab')}${tiles(0, 126, 142, 88, 16, '#dfe9ec')}${rc(0, 210, 142, 30, '#b3c1c6')}${rc(134, 126, 10, 114, '#c3d3d9')}${tub(76, 196, 54, 28)}${stand(40, 226, .38, { style: 'tail' })}${arr(64, 168, 131, 168, O, 5)}${arr(131, 184, 64, 184, B, 5)}
    ${lb(T(232, 160, 'おふろの かべは', 13.5, WHITE) + T(232, 179, 'ずっと ちかい', 13.5, WHITE))}${tag(232, 208, 'すぐ もどって まざる', undefined, undefined, 13)}`);

  add('vb-echo', '320 220', 'ひだりの おかの うえで こどもが「ヤッホー」と さけび、とおくの がけで はねかえって、おくれて べつの「ヤッホー」が かえって くる', `${bg(220, '#cfe4ec')}${cloud(210, 26, .8)}<path d="M60 150L118 84L150 116L186 74L262 150Z" fill="#a9c4cf"/><path d="M118 84L150 116L128 150H84Z" fill="#bad1da"/><path d="M0 178C80 150 200 158 320 150V220H0Z" fill="#8fb78f"/><path d="M90 200C150 178 220 184 320 180V220H90Z" fill="#78a47c"/>${tree(150, 190, .7)}${tree(176, 196, .9, '#4f8f70')}${tree(204, 190, .65)}
    <path d="M236 220L244 150L256 96L252 62L270 30L292 20L320 10V220Z" fill="#b39a7e"/><path d="M236 220L244 150L256 96L252 62L270 30L276 72L268 118L274 160L262 220Z" fill="#d3bd9f"/><path d="M290 40L296 92L288 140L298 190M306 60L310 120" stroke="#977d62" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M266 30Q290 8 320 4V16Q296 20 272 34Z" fill="#7aa678"/>
    <path d="M0 146C30 132 70 134 92 146C104 154 104 190 116 220H0Z" fill="#6f9f6d"/><path d="M0 146C30 132 70 134 92 146C70 146 30 144 0 158Z" fill="#93bd86"/>${stand(46, 144, .46, { style: 'tail', arm: 'call' })}
    ${bubble(120, 24, 84, 26, 'ヤッホー', 68, 66, 15)}${arr(82, 68, 250, 68, O, 6)}${arr(250, 98, 82, 98, B, 6)}${bubble(172, 126, 98, 26, '…ヤッホー', 246, 100, 15)}
    ${tag(160, 205, 'とおいので おくれて べつの おとに', undefined, undefined, 12.5)}`);

  { const base = 166, hill = (x, up, tau, c, end) => { let d = `M${x} ${base}`; for (let i = 0; i <= 24; i++) { const t = i / 24 * (end - x), y = t < up ? 92 * t / up : 92 * Math.exp(-(t - up) / tau); d += `L${n1(x + t)} ${n1(base - y)}`; } return `<path d="${d}V${base}Z" fill="${c}"/>`; };
    const xs = [88, 138, 188];
    add('vb-overlap', '320 220', 'おとの おおきさの グラフ。あたらしい こえの やまが、きえかけの こえの すそに かさなって、こえが ながく のびる', `${tiles(0, 0, 320, 220, 20)}${rc(0, 180, 320, 40, '#b3c1c6')}
    ${stand(48, 206, .5, { style: 'tail' })}${arc(66, 145, 10, -35, 35)}${arc(66, 145, 17, -35, 35)}${xs.map(x => `<g opacity=".5">${hill(x, 12, 34, B, 304)}</g>`).join('')}${xs.map(x => hill(x, 10, 7, O, x + 42)).join('')}
    ${rc(82, 165, 226, 3, '#6f6a60')}<path d="M304 160l11 6.500l-11 6.500Z" fill="#6f6a60"/>${lb(T(308, 184, 'じかん', 12, '', 'end'))}${tag(112, 40, 'あたらしい こえ', 98, 90)}${tag(250, 76, 'きえかけの こえ', 232, 132)}${tag(196, 204, 'かさなって ながく ひびく', undefined, undefined, 13.5)}`); }

  add('vb-rt', '320 232', 'おとの おおきさが、おとを とめてから まっすぐ さがって いく グラフ。60デシベル さがるまでの じかんが ざんきょうじかん', `${bg(232, '#e9e2d0')}<path d="M0 40Q160 -30 320 40V0H0Z" fill="#d6cbb2"/>${rc(0, 176, 320, 56, '#c9a57c')}${rc(56, 34, 260, 142, '#f8f4e8', 6)}
    <path d="M58 56H104L254 158V174H58Z" fill="#f3cda8"/>${limb('M60 56H104L254 158', O, 5)}${rc(56, 30, 3, 146, '#6f6a60')}${rc(56, 174, 252, 3, '#6f6a60')}<path d="M104 40V194M254 128V194" stroke="#8a8478" stroke-width="1.600" stroke-dasharray="4 4"/>
    ${[[80, 92, 9], [124, 98, 7], [156, 109, 5], [208, 146, 4], [232, 158, 2.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${n1(r * .5)}" fill="${O}"/>${arc(x, y, r + 1, -50, 50, O, 2)}${arc(x, y, r + 1, 130, 230, O, 2)}`).join('')}
    <path d="M110 56H262" stroke="#c9634e" stroke-width="1.600" stroke-dasharray="2 5"/>${arr(262, 58, 262, 157, '#c9634e', 5)}${limb('M108 188H250M115 183L108 188L115 193M243 183L250 188L243 193', '#5b4634', 2.2)}
    ${lb(T(52, 60, 'おおきい', 11.5, '', 'end') + T(52, 170, 'ちいさい', 11.5, '', 'end') + T(290, 104, '60', 18, '#a94433', 'middle', 700) + T(291, 120, 'デシベル', 11.5, '#a94433'))}${tag(104, 22, 'おとを とめる', 104, 56)}${tag2(130, 146, 'エネルギーは', '100まんぶんの1に', undefined, undefined, 11.5)}${tag(179, 212, 'ざんきょうじかん', undefined, undefined, 14)}`);

  { const box = (x, y, w, h) => `${rc(x, y, w, h, '#f5ead6')}<path d="M${x} ${y}h${w}l-7 7h${-(w - 14)}Z" fill="#fffaf0"/><path d="M${x + w} ${y}v${h}l-7 -8v${-(h - 15)}Z" fill="#dccbad"/><path d="M${x} ${y + h}h${w}l-7 -8h${-(w - 14)}Z" fill="#c49a68"/><path d="M${x} ${y}v${h}l7 -8v${-(h - 15)}Z" fill="#e9dabd"/>`;
    const kd = (x, y) => `<use href="#f-vb-formula-k" x="${x}" y="${y}"/>`, go = (x, y) => arr(x, y, x + 20, y, '#8a7a62', 6), ec = (x, y, n) => times(n, i => arc(x, y, 9 + i * 8, -58, 12, O, 2.6, 1 - i * .09));
    add('vb-formula', '320 236', 'へやが おおきいほど ひびきは ながく、すう ものが おおいほど ひびきは みじかい', `${bg(236, '#d6e2dc')}${rc(0, 120, 320, 116, '#e2dcea')}
    <defs><g id="f-vb-formula-k">${stand(0, 0, .19)}</g></defs>${box(10, 54, 62, 54)}${kd(28, 105)}${ec(35, 82, 3)}${go(78, 82)}${box(104, 12, 112, 96)}${kd(122, 105)}${ec(129, 82, 8)}
    ${box(10, 146, 84, 76)}${zab(56, 217, 26, 8)}${kd(28, 219)}${ec(35, 196, 5)}${go(98, 186)}${box(124, 146, 92, 76)}${curtain(180, 160, 28, 52)}${zab(158, 217, 26, 8)}${zab(158, 209, 26, 8)}${zab(158, 201, 26, 8)}${zab(186, 217, 24, 8)}${zab(186, 209, 24, 8)}${kd(142, 219)}${ec(149, 196, 2)}
    ${lb(T(268, 44, 'へやが', 12.5) + T(268, 60, 'おおきい', 12.5) + T(268, 166, 'すう ものが', 12.5) + T(268, 182, 'おおい', 12.5))}${tag(268, 84, '→ ながく', undefined, undefined, 14)}${tag(268, 206, '→ みじかく', undefined, undefined, 14)}`); }

  { const seat = (x, y, c, h) => `<path d="M${x - 11} ${y + 14}C${x - 11} ${y + 3} ${x - 6} ${y} ${x} ${y}S${x + 11} ${y + 3} ${x + 11} ${y + 14}Z" fill="${c}"/><circle cx="${x}" cy="${y - 7}" r="8" fill="${h}"/>`;
    const violin = (x, y) => `<g transform="translate(${x} ${y}) rotate(-62)">${limb('M0 -12V-30', '#5a4334', 3)}<path d="M-6 -12C-8 -5 -3 -3 -4 1C-10 5 -9 15 0 15S10 5 4 1C3 -3 8 -5 6 -12Q0 -15 -6 -12Z" fill="#a8622f"/><path d="M0 -12V10" stroke="#ecd9b4" stroke-width="1.500"/></g>`;
    add('vb-good', '320 236', 'ちょうど いい ひびきの ながさ。はなしを きく へやは 1びょう いか、おんがくは 1から 2びょう くらい', `${bg(236, '#dfe9dc')}${rc(0, 94, 320, 94, '#ecd8c4')}${rc(0, 188, 320, 48, '#cdb48f')}
    ${rc(12, 28, 58, 32, '#44695c', 2)}${limb('M20 38h22M20 46h14', '#c4d6cd', 2)}${person(82, 82, 1.05, { top: '#4f7b9e', hair: '#3f3834', arm: `<path d="M-6 -21.500L-15 -27M6 -21.500L8.600 -13.500" stroke="#4f7b9e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-16" cy="-28" r="1.900" fill="${SK[0]}"/>` })}${rc(0, 82, 116, 12, '#c4a27a')}${seat(20, 80, '#c98a5c', '#5a4334')}${seat(44, 80, '#7fa9c4', '#7c5238')}
    <path d="M0 94H14Q22 140 8 184H0ZM116 94H104Q96 140 108 184H116Z" fill="#b9554a"/>${rc(0, 180, 116, 8, '#a8764c')}${person(50, 180, 1.2, { top: '#3f4a5c', bottom: '#3f4a5c', arm: '<path d="M-6 -21L-13 -17L-14 -23M6 -21L12 -16L2 -17" stroke="#33405a" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' })}${violin(37, 150)}${limb('M26 161L58 154', '#7a5638', 1.8)}${person(83, 180, 1.2, { long: true, hair: '#7c5238', top: '#8f5f8c', bottom: '#8f5f8c', mouth: 'M-2 -28Q0 -23 2 -28Z' })}
    ${rc(126, 36, 180, 48, '#f3f6ee', 6)}${rc(126, 132, 180, 48, '#f7eadc', 6)}${rc(132, 48, 80, 24, B, 5)}${rc(212, 144, 80, 24, O, 5)}<path d="M132 34V200M212 34V200M292 34V200" stroke="#8a8478" stroke-width="1.500" stroke-dasharray="3 4"/>${rc(128, 199, 178, 3, '#6f6a60')}
    ${lb(T(138, 22, 'はなしを きく', 13.5, '', 'start') + T(218, 65, 'いか', 13, '', 'start') + T(138, 120, 'おんがく', 13.5, '', 'start') + T(132, 219, '0', 14) + T(212, 219, '1', 14) + T(288, 219, '2びょう', 14))}`); }

  { const seat = (x, y, i) => `<path d="M${x - 11} ${y + 14}C${x - 11} ${y + 3} ${x - 6} ${y} ${x} ${y}S${x + 11} ${y + 3} ${x + 11} ${y + 14}Z" fill="${['#5f7a94', '#8a6f5c', '#6f8a7a'][i % 3]}"/><circle cx="${x}" cy="${y - 7}" r="8" fill="${['#5a4334', '#3f3834', '#7c5238'][i % 3]}"/>`;
    const bench = (r, xs, c) => `${xs.map((x, i) => seat(x, n1(56 + Math.sqrt(Math.max(0, r * r - (x - 160) ** 2)) * .62), i)).join('')}<path d="M${160 - r} 66A${r} ${n1(r * .62)} 0 0 0 ${160 + r} 66V78A${r} ${n1(r * .62)} 0 0 1 ${160 - r} 78Z" fill="${c}"/>`;
    add('vb-fogg', '320 216', '1895ねんに できた はんえんの こうぎしつ。せんせいの ことばが ひびいて、きいて いる ひとには「？」に きこえる。からっぽで 5.62びょう ひびいた', `${bg(216, '#a98d6b')}<path d="M0 0H320V72H0Z" fill="#efe2c6"/><path d="M0 66A160 112 0 0 0 320 66Z" fill="#cdb28a"/>${rc(104, 34, 112, 34, '#4d6a5f', 3)}${rc(0, 66, 320, 4, '#d9c39c')}<ellipse cx="160" cy="84" rx="48" ry="17" fill="#b98f5e"/><ellipse cx="160" cy="81" rx="48" ry="16" fill="#d6b27f"/>
    ${person(160, 88, 1.12, { hair: '#3f3834', top: '#4a4f63', bottom: '#4a4f63', mouth: 'M-2.500 -28Q0 -22 2.500 -28Z' })}
    ${bench(94, [90, 124, 160, 196, 230], '#9a6f45')}${bench(136, [46, 84, 122, 160, 198, 236, 274], '#87603b')}
    ${[26, 46, 66].map((r, i) => arc(160, 56, r, 196, 232, O, 3, 1 - i * .2) + arc(160, 56, r, 308, 344, O, 3, 1 - i * .2)).join('')}${[[24, 44, -30, 30], [296, 44, 150, 210]].map(([x, y, a, b]) => arc(x, y, 14, a, b, B) + arc(x, y, 24, a, b, B)).join('')}${bubble(60, 88, 46, 24, '？？', 82, 116, 15)}${bubble(260, 88, 46, 24, '？？', 238, 116, 15)}
    ${tag(160, 15, '1895ねん ハーバードだいがくの こうぎしつ', undefined, undefined, 12.5)}${tag(160, 199, 'からっぽで 5.62びょう ひびいた', undefined, undefined, 14)}`); }

  // パイプと じぶんの はなしの ひと
  const organ = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${rc(-24, -26, 48, 26, '#94683f', 3)}${rc(-24, -26, 48, 6, '#b98a58', 3)}<path d="M-9 -42L-4 -26H4L9 -42Z" fill="#a4aeb0"/>${rc(-9, -112, 18, 71, '#c5cdcd', 2)}${rc(-6, -110, 5, 66, '#e9eeee', 2)}${rc(4, -112, 5, 71, '#9ba6a8', 2)}<path d="M-6 -46Q0 -58 6 -46Z" fill="#55595c"/><ellipse cy="-112" rx="9" ry="3" fill="#6f7a7d"/></g>`;
  const SAB = { hair: 'k', top: '#3f4f73', topD: '#303d5b', bottom: '#4a4a55', mouth: 'flat' };
  add('vb-sabine', '320 236', 'よなかの こうぎしつ。オルガンの パイプで おとを ならして とめ、きこえなく なるまでの じかんを はかる。となりの げきじょうから ざぶとんを はこびこむ', `${bg(236, '#6d7894')}<path d="M40 192L70 40H230L250 192Z" fill="#8791a8" opacity=".55"/>${rc(0, 186, 320, 50, '#7a5f4b')}${rc(0, 186, 320, 4, '#99795f')}
    ${rc(114, 18, 72, 62, '#c9b28c', 4)}${rc(119, 23, 62, 52, '#2f3b5c')}<path d="M162 34a11 11 0 1 0 6 19a13 13 0 0 1 -6 -19Z" fill="#f2cf6b"/><path d="M130 34h.1M140 62h.1M174 30h.1" stroke="#f6e7b4" stroke-width="2.600" stroke-linecap="round"/>${rc(148.500, 23, 3, 52, '#c9b28c')}
    ${rc(232, 62, 82, 126, '#5a4334')}${rc(238, 68, 70, 120, '#e7bf74')}<path d="M308 68V188L320 198V58Z" fill="#94683f"/><path d="M238 188H308L320 210H222Z" fill="#c79c60" opacity=".75"/>
    ${shadow(46, 208, 28, 4)}${organ(46, 208, 1.05)}${arc(56, 150, 18, -35, 35)}${arc(56, 150, 28, -35, 35)}
    ${rc(156, 158, 48, 6, '#b98a58', 2)}<path d="M160 164h5v44h-5zM195 164h5v44h-5z" fill="#94683f"/><circle cx="180" cy="142" r="17" fill="#c9a24c"/><circle cx="180" cy="142" r="13.500" fill="${WHITE}"/>${limb('M180 142V133M180 142L187 146', INK, 2)}<path d="M180 130.500v2M191.500 142h-2M180 153.500v-2M168.500 142h2" stroke="${INK}" stroke-width="1.500"/>
    ${stand(122, 210, .56, { ...SAB, arm: 'out' })}${shadow(270, 210, 36, 5)}${times(5, i => zab(240 + (i % 2) * 3, 208 - i * 12, 56, 12))}<path d="M224 191l-9 7l9 7" stroke="#f2d9a6" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tag(36, 18, 'まよなか', undefined, undefined, 13)}${tag2(47, 62, 'オルガンの', 'パイプ', 46, 98)}${tag(258, 44, 'ざぶとんを はこぶ', 270, 158, 11.5)}${tag(128, 223, 'きこえなく なるまで はかる', undefined, undefined, 12.5)}`);

  { const row = (y, n) => times(2, r => times(4, i => { const x = 10 + i * 20 + r * 3, yy = y + r * 21, k = r * 4 + i; return rc(x, yy, 17, 13, r ? '#a8764c' : '#94683f', 3) + rc(x - 1, yy + 11, 19, 6, '#c4935f', 2) + (k >= 8 - n ? zab(x - .5, yy + 13, 18, 7) : ''); }));
    add('vb-cushions', '320 246', 'ざぶとんが ないとき 5.62びょう、8.2メートル ならべると 5.33びょう、ぜんぶの せきに おくと 2.03びょう。ざぶとんが ふえるほど ひびきは みじかい', `${bg(246, '#efe2c6')}${rc(0, 32, 320, 60, '#e6d5b4')}${rc(0, 92, 320, 60, '#eee0c4')}${rc(0, 152, 320, 60, '#e6d5b4')}
    ${[[0, 'なし', 5.62, O], [2, '8.2メートル', 5.33, V], [8, 'ぜんぶの せき', 2.03, V]].map(([n, s, v, c], i) => { const y = 32 + i * 60; return row(y + 11, n) + rc(106, y + 26, v * 23, 24, c, 5) + rc(106, y + 26, v * 23, 7, WHITE, 5, ' opacity=".22"') + lb(T(106, y + 19, s, 13, '', 'start') + T(112 + v * 23, y + 43, `${v}びょう`, 13, '', 'start', 700)); }).join('')}
    ${zab(62, 236, 30, 12)}${lb(T(160, 21, 'ざぶとんと ひびきの ながさ', 14.5) + T(100, 235, 'ざぶとんが ふえると みじかく', 13, '', 'start'))}`); }

  add('vb-window', '320 232', 'ひらいた まどから でて いった おとは もどって こないので、ぜんぶ すうのと おなじ。ざぶとんは おなじ ひろさの まどの 0.8ばい すう', `${bg(232, '#efe2cc')}${rc(162, 0, 158, 232, '#e3deec')}${rc(0, 178, 160, 54, '#cba577')}${rc(162, 178, 158, 54, '#bda5a8')}
    ${rc(16, 40, 108, 116, '#a8764c', 3)}${rc(22, 46, 96, 104, '#c3e0ea')}${cloud(48, 66, .5)}<path d="M22 126Q60 104 118 122V150H22Z" fill="#8fbf95"/>${tree(42, 134, .6)}<path d="M124 40L150 30V170L124 156Z" fill="#a8764c"/><path d="M129 47L145 41V157L129 150Z" fill="#d6ebf0"/>${rc(12, 154, 116, 7, '#c4935f', 2)}
    ${times(5, i => arr(112 - (i % 2) * 5, 66 + i * 17, 66 - (i % 2) * 8, 62 + i * 15, O, 4))}
    ${rc(196, 40, 108, 116, '#7a6da9', 16)}${rc(196, 40, 104, 111, V, 16)}<path d="M208 50Q250 44 288 50" stroke="#b5abd8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="249" cy="96" r="5" fill="#6a5e98"/><path d="M249 96l-14 -10M249 96l14 -10M249 96v16" stroke="#6a5e98" stroke-width="2.600" stroke-linecap="round"/>
    ${[58, 76, 94, 112].map(y => arr(168, y, 208, y, O, 4) + limb(`M216 ${y}h7M229 ${y}h.1`, '#e8a672', 4)).join('')}${arr(168, 128, 193, 134, O, 4)}${arr(193, 142, 168, 150, B, 4)}
    ${rc(160, 0, 3, 232, WHITE)}${tag(80, 18, 'ひらいた まど', undefined, undefined, 13)}${tag(241, 18, 'ざぶとん', undefined, undefined, 13)}${lb(T(80, 198, 'もどって こない', 13) + T(80, 219, '＝ ぜんぶ すう（1）', 14, '', 'middle', 700) + T(241, 198, 'まどの 0.8ばい', 14, '', 'middle', 700) + T(241, 219, 'すう', 14, '', 'middle', 700))}`);

  // シンフォニーホール。れんがの たてものと はしらの げんかん。(0,0) が まんなかの 足もと
  const hall = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-128 -96H128V0H-128Z" fill="#b5674f"/><path d="M72 -96H128V0H72Z" fill="#9c5341"/><path d="M-74 -122L0 -150L74 -122V-90H-74Z" fill="#c27459"/><path d="M-80 -118L0 -150L80 -118V-124L0 -158L-80 -124Z" fill="#e9dcc3"/><path d="M-132 -102H-74V-94H-132ZM74 -102H132V-94H74Z" fill="#e9dcc3"/>${[-114, -92, 80, 102].map(a => `<path d="M${a} -46V-70a6 6 0 0 1 12 0V-46Z" fill="#f0e6d0"/><path d="M${a + 2} -47V-70a4 4 0 0 1 8 0V-47Z" fill="#6f8794"/>${rc(a, -32, 12, 22, '#6f8794', 1)}`).join('')}${[-48, -20, 8, 36].map(a => `<path d="M${a} -92V-106a6 6 0 0 1 12 0V-92Z" fill="#6f8794"/>`).join('')}${rc(-72, -84, 144, 12, '#f0e6d0')}${rc(-76, -88, 152, 5, WHITE)}${rc(-66, -72, 132, 66, '#7d4334')}${[-48, -16, 16].map(a => rc(a, -46, 32, 40, '#5a3529') + rc(a + 4, -42, 11, 36, '#e2b266') + rc(a + 17, -42, 11, 36, '#e2b266')).join('')}${[-66, -40, -14, 14, 40, 66].map(a => rc(a - 4.5, -69, 9, 62, '#e9dcc3') + rc(a - 4.5, -69, 3.6, 62, WHITE) + rc(a - 7, -73, 14, 5, '#f0e6d0', 2)).join('')}${rc(-78, -7, 156, 4, '#ddd2bd')}${rc(-84, -3.500, 168, 4, '#c8bca6')}</g>`;
  add('vb-hall', '320 240', 'ボストンの シンフォニーホールの そとがわ。1900ねんに できた、セービンの アドバイスで たてた さいしょの ホール', `${bg(240, '#cfe3ea')}${cloud(46, 26, .8)}${cloud(280, 40, .7)}<path d="M0 120H24V170H0ZM292 104H320V170H292Z" fill="#b7c6c9"/>${rc(0, 172, 320, 68, '#c9bfae')}${rc(0, 184, 320, 56, '#bfb7a8')}${rc(0, 184, 320, 3, '#ddd5c6')}
    ${hall(160, 176, 1)}${tree(16, 178, 1.2)}${tree(304, 178, 1.2)}${shadow(76, 187, 10)}${person(76, 187, .72, { long: true, top: '#8f5f8c', bottom: '#8f5f8c' })}${person(96, 188, .78, { hair: '#3f3834', top: '#4a4f63', bottom: '#4a4f63' })}${person(236, 188, .75, { top: '#5f9f7f' })}
    ${limb('M250 38V22l9 4M272 56V42l8 3', O, 2.6)}<ellipse cx="246" cy="39" rx="5" ry="3.600" fill="${O}"/><ellipse cx="268.500" cy="57" rx="4.500" ry="3.200" fill="${O}"/>
    ${tag(160, 203, 'シンフォニーホール（1900ねん）', undefined, undefined, 14)}${lb(T(160, 231, 'セービンの アドバイスで たてた さいしょの ホール', 12))}`);

  { const col = (x, c, d, y1, a, b) => `${rc(x, 0, 104, 176, c)}${rc(x, 136, 104, 40, d)}${tag(x + 52, 18, y1, undefined, undefined, 14)}${lb(T(x + 52, 193, a, 12.5) + T(x + 52, 210, b, 12.5))}`;
    const bk = (x, y, c, h) => `<path d="M${x - 11} ${y + 14}C${x - 11} ${y + 3} ${x - 6} ${y} ${x} ${y}S${x + 11} ${y + 3} ${x + 11} ${y + 14}Z" fill="${c}"/><circle cx="${x}" cy="${y - 7}" r="8" fill="${h}"/>`;
    add('vb-history', '320 250', 'ねんぴょう。1895ねん こうぎしつが ひびきすぎる、1898ねん ひびきの しきを みつける、1900ねん シンフォニーホールが できる', `${bg(250, '#e3cfab')}${col(0, '#efe2c6', '#c4a27a', '1895ねん', 'こうぎしつが', 'ひびきすぎる')}${col(108, '#7c87a3', '#7a5f4b', '1898ねん', 'はかって', 'しきを みつける')}${col(216, '#cfe3ea', '#b5ab9b', '1900ねん', 'シンフォニー', 'ホールが できる')}
    ${rc(20, 64, 64, 40, '#4d6a5f', 3)}${person(52, 134, 1.15, { hair: '#3f3834', top: '#4a4f63', bottom: '#4a4f63', mouth: 'M-2.500 -28Q0 -22 2.500 -28Z' })}${[18, 28, 38].map((r, i) => arc(52, 98, r, -32, 32, O, 3, 1 - i * .15) + arc(52, 98, r, 148, 212, O, 3, 1 - i * .15)).join('')}${bk(20, 150, '#5f7a94', '#5a4334')}${bk(52, 150, '#8a6f5c', '#7c5238')}${bk(84, 150, '#6f8a7a', '#3f3834')}${rc(0, 160, 104, 16, '#9a6f45')}${lb(rc(29, 38, 46, 20, WHITE, 10) + T(52, 53, '？？', 14))}
    ${rc(114, 40, 34, 40, '#c9b28c', 3)}${rc(118, 44, 26, 32, '#2f3b5c')}<path d="M132 50a7 7 0 1 0 5 13a9 9 0 0 1 -5 -13Z" fill="#f2cf6b"/>${organ(130, 166, .62)}${stand(168, 168, .46, { ...SAB, arm: 'out' })}<circle cx="198" cy="136" r="9" fill="#c9a24c"/><circle cx="198" cy="136" r="7" fill="${WHITE}"/>${limb('M198 136V131.500M198 136L201.500 138', INK, 1.5)}${times(3, i => zab(186, 170 - i * 7, 24, 7))}
    ${rc(216, 146, 104, 30, '#a39c90')}${cloud(238, 48, .55)}${hall(268, 150, .39)}${tree(224, 152, .6)}${tree(313, 152, .6)}${person(252, 168, .5, { long: true, top: '#8f5f8c', bottom: '#8f5f8c' })}${person(284, 168, .5, { top: '#5f9f7f' })}
    ${rc(104, 0, 4, 176, '#e3cfab')}${rc(212, 0, 4, 176, '#e3cfab')}${tag(160, 233, 'まえに こまって いた こと → いまの ホールへ', undefined, undefined, 12)}`); }

  add('vb-look', '320 244', 'ひだりは おゆを ためて いない おふろで てを パンと たたくと ワーンと のこる。みぎは ふとんと カーテンの へやで パンと すぐ きえる。おふろは すべるので はしらない', `${tiles(0, 0, 159, 172, 16)}${rc(0, 164, 159, 24, '#b3c1c6')}${rc(0, 164, 159, 4, '#cfdade')}${rc(161, 0, 159, 172, '#f3e9d8')}${rc(161, 164, 159, 24, '#d3b17f')}${rc(161, 164, 159, 4, WHITE)}
    ${tub(88, 138, 68, 40, false)}${stand(48, 182, .48, { style: 'tail', arm: 'clap', mouth: 'smile' })}${[14, 26, 38, 50, 62, 74].map((r, i) => arc(76, 138, r, -72, -14, O, 3.2, 1 - i * .12)).join('')}
    ${curtain(276, 40, 38, 128)}${futon(250, 180, 60, 3)}${stand(207, 182, .48, { style: 'tail', arm: 'clap', mouth: 'smile' })}${arc(235, 138, 13, -72, 0, O, 3.2)}
    ${rc(159, 0, 3, 188, WHITE)}${rc(0, 188, 320, 56, '#dcc49c')}${tag(80, 17, 'おふろ', undefined, undefined, 14)}${tag(241, 17, 'ふとんの へや', undefined, undefined, 14)}${tag(116, 52, 'ワーン', undefined, undefined, 15)}${tag(256, 98, 'パン', undefined, undefined, 13)}
    ${lb(T(160, 210, 'どっちが ながく のこる？', 15, '', 'middle', 700) + T(160, 232, 'おふろは すべるので はしらない・おとなと いっしょ', 12))}`);
})();
