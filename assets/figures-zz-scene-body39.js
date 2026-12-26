// 場面の図：おなかの おとの れきし（後半）・ことば・じかん
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#e6b58e', HR = '#5a4334', BK = '#3f3834', RED = '#c9634e', COAT = '#fffdf8';
  const g = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${c}</g>`;
  const line = (d, c, w, more = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
  // 2行の名札
  const tag2 = (cx, cy, a, b, w, size = 12) => `<g class="lb"><rect x="${cx - w / 2}" y="${cy - 18}" width="${w}" height="36" rx="12" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 12.5, b, size)}</g>`;
  // 正面の人の胸から上。(x, y) は顔のまんなか
  const bust = (x, y, s, o = {}) => {
    const { hair = HR, top = '#6a98bd', dark = '#4f7fa8', eyes = 'open', style = 'short', beard = '', mouth = 'M-8 26Q0 32 8 26', neck = '', over = '', look = 0, brow = '', body = true } = o;
    const hi = { [HR]: '#7d604c', [BK]: '#6a5f58' }[hair] || WHITE;
    const back = style === 'long' ? `<path d="M-58 -6C-62 -52 -34 -70 0 -70S62 -52 58 -6C58 26 64 48 56 64H-56C-64 48 -58 26 -58 -6Z" fill="${hair}"/>` : '';
    const cap = `<path d="M-52 4C-60 -44 -36 -70 0 -70S60 -44 52 4C51 -8 50 -14 46 -20C16 -14 -16 -14 -46 -20C-50 -14 -51 -8 -52 4Z" fill="${hair}"/>${style === 'mage' ? `<path d="M-32 -46C-22 -66 22 -66 32 -46C36 -32 26 -14 0 -14S-36 -32 -32 -46Z" fill="#e9c6a6"/><path d="M-9 -38C-10 -58 -8 -74 0 -80C8 -74 10 -58 9 -38Q0 -33 -9 -38Z" fill="${hair}"/>${line('M-9 -61H9', WHITE, 4)}` : line('M-38 -44C-30 -55 -18 -61 -4 -62', hi, 6, ' opacity=".55"')}`;
    const ey = eyes === 'open' ? [-19, 19].map(a => `<ellipse cx="${a + look}" cy="2" rx="5" ry="6.200" fill="${INK}"/><circle cx="${a + look - 1.5}" cy="-.5" r="1.900" fill="${WHITE}"/>`).join('') : line('M-27 1Q-19 8 -11 1M27 1Q19 8 11 1', INK, 3.2);
    return g(x, y, s, `${body ? `<path d="M-66 122C-66 80 -40 66 0 66S66 80 66 122Z" fill="${top}"/><path d="M34 70C56 78 66 92 66 122H30C40 102 42 84 34 70Z" fill="${dark}"/>` : ''}${back}<path d="M-15 40H15V66Q0 80 -15 66Z" fill="${SD}"/>${neck}<ellipse cx="-49" cy="6" rx="10" ry="13" fill="${SK}"/><ellipse cx="49" cy="6" rx="10" ry="13" fill="${SD}"/><path d="M-49 -8C-49 -40 -28 -56 0 -56S49 -40 49 -8C49 30 28 50 0 50S-49 30 -49 -8Z" fill="${SK}"/><path d="M40 -36C46 -28 49 -20 49 -8C49 30 28 50 0 50C-10 50 -19 47 -27 42C14 44 46 12 40 -36Z" fill="${SD}" opacity=".6"/><circle cx="-31" cy="18" r="8" fill="#eda9a0" opacity=".7"/><circle cx="31" cy="18" r="8" fill="#eda9a0" opacity=".7"/>${beard}${ey}${line('M-3 13Q0 16 3 13', SD, 3)}${line(brow || 'M-27 -11Q-19 -15 -12 -12M27 -11Q19 -15 12 -12', hair, 3)}${line(mouth, '#8e3b30', 3)}${cap}${over}`);
  };
  const SAD = 'M-10 31Q-5 25 0 30T10 28', MAD = 'M-26 -15L-12 -9M26 -15L12 -9', WOR = 'M-27 -9L-13 -15M27 -9L13 -15';
  const MUST = line('M-12 20Q-6 16 0 20Q6 16 12 20', HR, 5);
  const shirt = (c, t = '') => `<path d="M-24 66L0 104L24 66L15 60Q0 78 -15 60Z" fill="${c}"/>${t ? `<path d="M-5 80H5L7 104L0 112L-7 104Z" fill="${t}"/>` : ''}`;
  const lab = (o = {}) => ({ top: COAT, dark: '#cfd9de', neck: shirt('#a9c4d4', '#4f6f8c'), ...o });
  // みぎむきの イヌ。(x, y) は足もと
  const dog = (x, y, s, o = {}) => {
    const A = '#b98a5e', B = '#9a6d46', C = '#d9b48c';
    const head = `<path d="M24 -56L36 -84L52 -70L40 -48Z" fill="${A}"/><circle cx="43" cy="-78" r="17" fill="${A}"/><path d="M46 -88C56 -86 70 -80 73 -74C74 -66 64 -62 52 -63C44 -64 42 -84 46 -88Z" fill="${C}"/><ellipse cx="72" cy="-76" rx="4.600" ry="4" fill="${INK}"/>${line('M70 -67Q62 -64 57 -67', B, 2)}<circle cx="50" cy="-83" r="2.600" fill="${INK}"/><path d="M34 -94C22 -92 18 -74 24 -64C34 -62 41 -74 41 -88Z" fill="${B}"/>${line('M27 -58L45 -51', RED, 5)}`;
    return g(x, y, s, `${shadow(0, 0, 54, 6)}${line('M-28 -30L-25 -5M24 -32L26 -5', B, 11)}${line('M-24 -4h4M27 -4h4', B, 8)}${line('M-42 -48C-54 -52 -58 -64 -53 -76', B, 8)}<path d="M-46 -40C-48 -58 -30 -62 -8 -60C12 -59 22 -66 32 -72L48 -56C44 -40 38 -28 22 -27C6 -26 -8 -32 -22 -26C-36 -22 -45 -30 -46 -40Z" fill="${A}"/><path d="M-46 -40C-36 -34 -20 -42 0 -38C20 -34 34 -40 44 -50C40 -36 34 -28 22 -27C6 -26 -8 -32 -22 -26C-36 -22 -45 -30 -46 -40Z" fill="${B}" opacity=".6"/>${line('M-38 -32L-37 -5M15 -34L15 -5', A, 12)}${line('M-36 -4h5M16 -4h5', C, 8)}${o.eat ? `<g transform="translate(6 4) rotate(62 32 -58)">${head}</g>` : head}`);
  };
  // でんきの なみの まとまり
  const burst = (x, y, w = 22, h = 14) => `M${x} ${y}` + Array.from({ length: Math.round(w / 5) }, (_, i) => `l1.200 ${-h}l2.600 ${h * 1.3}l1.200 ${-h * .3}`).join('');
  const trace = (x0, x1, y, x, w, h, c = RED, sw = 1.7) => line(`M${x0} ${y}H${x}`, c, sw, ' opacity=".55"') + line(burst(x, y, w, h), c, sw) + line(`M${x + Math.round(w / 5) * 5} ${y}H${x1}`, c, sw, ' opacity=".55"');
  const bowl = (x, y, s = 1, c = '#6a98bd', d = '#4f7b9e') => g(x, y, s, `<path d="M-12 -8C-12 -17 12 -17 12 -8Z" fill="${WHITE}"/><path d="M-14 -9H14C14 0 8 3 6 4H-6C-8 3 -14 0 -14 -9Z" fill="${c}"/><path d="M14 -9C14 0 8 3 6 4H0C6 0 8 -4 8 -9Z" fill="${d}"/>`);
  const STO = 'M-6 -34C-6 -44 6 -44 6 -34C8 -26 14 -34 24 -30C42 -22 42 8 28 22C14 36 -8 34 -22 26C-28 23 -30 16 -26 12C-14 14 -4 8 -4 -4C-4 -14 -6 -24 -6 -34Z';
  const stomach = (x, y, s) => g(x, y, s, `<path d="${STO}" fill="#c97f7c" transform="translate(1.500 2)"/><path d="${STO}" fill="#e39a96"/><path d="M4 -32C8 -26 16 -28 22 -25C32 -20 32 4 22 15C12 27 -6 26 -18 20C4 20 8 6 6 -6C5 -16 2 -24 4 -32Z" fill="#fbdcd6"/>`);
  const board = (x, y, w, h, c = '#fbf5e4') => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="6" fill="#2a2924" opacity=".13"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#8a7a69"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="3" fill="${c}"/>`;
  const rings = (x, y, c = RED, s = 1) => line(`M${x} ${y - 7 * s}Q${x + 5 * s} ${y} ${x} ${y + 7 * s}M${x + 8 * s} ${y - 12 * s}Q${x + 16 * s} ${y} ${x + 8 * s} ${y + 12 * s}`, c, 3.4 * s);
  const bookC = (x, y, s, c, d, inner) => g(x, y, s, `<path d="M-20 -27H18Q21 -27 21 -24V27H-20Z" fill="${c}"/><path d="M-20 -27H-13V27H-20Z" fill="${d}"/><path d="M-17 27H21V22H-17Z" fill="${WHITE}"/>${inner}`);
  const lines = (x, y, w, n, c = '#cdbb98') => line(Array.from({ length: n }, (_, i) => `M${x} ${y + i * 7}h${w - (i === n - 1 ? 10 : 0)}`).join(''), c, 2);
  // 両耳の ちょうしんき。(x, y) は ふたまたの ところ
  const steth = (x, y, s, end = 'M0 0C0 34 26 26 32 44', ex = 32, ey = 52) => g(x, y, s, `${line('M-18 -44C-26 -20 -10 -4 0 0C10 -4 26 -20 18 -44', '#9fb0b8', 4.5)}${line('M-14 -10Q-6 -2 0 0Q6 -2 14 -10', '#4f6f8c', 6)}${line(end, '#4f6f8c', 6)}<circle cx="${ex}" cy="${ey}" r="12" fill="#8496a0"/><circle cx="${ex - 1}" cy="${ey - 1}" r="9.500" fill="#c3ced3"/><circle cx="${ex - 2}" cy="${ey - 2}" r="5" fill="${WHITE}"/>${line('M-18 -45l3 -4M18 -45l-3 -4', INK, 8)}`);
  // 木の つつ。左はしが 0
  const tube = (x, y, l, rot = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -11Q5 -7 12 -7H${l - 14}Q${l - 5} -7 ${l} -12V12Q${l - 5} 7 ${l - 14} 7H12Q5 7 0 11Z" fill="#b0835a"/><path d="M0 2H${l}V12Q${l - 5} 7 ${l - 14} 7H12Q5 7 0 11Z" fill="#8a6449"/><path d="M12 -5H${l - 14}" stroke="#d0a878" stroke-width="2.500"/><ellipse cx="${l}" rx="4" ry="12" fill="#d0a878"/><ellipse cx="${l}" rx="1.800" ry="4" fill="#5f4433"/><path d="M${l * .48} -7h5v14h-5z" fill="#6f4f38"/></g>`;

  // おなじ人を たくさん ならべる。服の色は fill、かみの色は color。o = [足もとx, y, s, 服, かみ, ながいか]
  const crowd = (id, list, legs = '#4f6f8c') => `<defs><g id="${id}">${legs ? `<path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${legs}"/>${line('M-5 -1.200h3.400M1.600 -1.200h3.400', INK, 2.8)}` : ''}<path d="M-5 -24H5Q9 -23 10 -13L7 -12L6.500 -17L7 -12.500Q0 -11 -7 -12.500L-6.500 -17L-7 -12L-10 -13Q-9 -23 -5 -24Z"/><circle cx="-8.700" cy="-12" r="1.800" fill="${SK}"/><circle cx="8.700" cy="-12" r="1.800" fill="${SK}"/><circle cy="-31" r="8.400" fill="${SK}"/><path d="M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C7.600 -34 5 -35.400 1.500 -35.200C-2 -35 -6.600 -34.500 -8.700 -30.500Z" fill="currentColor"/>${line('M-3 -30.400h.1M3 -30.400h.1', INK, 2)}${line('M-5.200 -28h.1M5.200 -28h.1', '#e3aab2', 2.6)}${line('M-1.800 -27.600Q0 -26 1.800 -27.600', INK, .9)}</g></defs>${list.map(([x, y, s, c, h, l]) => `<g transform="translate(${x} ${y}) scale(${s})">${l ? `<path d="M-8.600 -32C-9.600 -26 -9.400 -21 -8 -19H8C9.400 -21 9.600 -26 8.600 -32Z" fill="${h}"/>` : ''}<use href="#${id}" fill="${c}" style="color:${h}"/></g>`).join('')}`;

  // ---------- れきし ----------
  add('trh-carlson', '320 230', 'シカゴだいがくのカールソンは、しょくどうがふさがり、1897ねんからおなかのあなをとおしてしょくじをしていたブイしのいにふうせんをいれて、くうふくのちぢみをきろくし、1916ねんにほんにまとめた', `
    ${room(230, 188, '#d3dfda', '#c9a27c')}<rect x="126" y="18" width="44" height="54" fill="#b9d3dc"/><path d="M148 18V72M126 45H170" stroke="${WHITE}" stroke-width="3"/>
    <rect x="22" y="92" width="104" height="118" rx="14" fill="#8a6449"/>
    ${bust(74, 50, .55, { hair: BK, top: '#7f9f86', dark: '#5f8069', beard: MUST })}<path d="M38 112H110L116 200H32Z" fill="#7f9f86"/><path d="M96 104H110L116 200H98Q106 150 96 104Z" fill="#5f8069"/><path d="M32 196H116V230H32Z" fill="#5a5f70"/>
    <circle cx="74" cy="150" r="37" fill="${WHITE}"/><circle cx="74" cy="150" r="33" fill="#fbe6d8"/>${stomach(68, 152, .82)}
    <path d="M152 134H316V146H152Z" fill="#a8764c"/><path d="M152 144H316V148H152Z" fill="#7d5538"/><path d="M160 148h10v52h-10zM300 148h10v52h-10z" fill="#8a5b38"/>
    ${bust(236, 58, .63, lab({ beard: MUST }))}<path d="M190 134H282V136H190Z" fill="#cfd9de"/>
    <path d="M152 134H316V146H152Z" fill="#a8764c"/>
    <rect x="156" y="88" width="42" height="46" fill="#4a4f52"/><rect x="156" y="88" width="42" height="42" fill="#f6eed8"/><path d="M186 88H198V130H186Z" fill="#d9ccab"/><ellipse cx="177" cy="88" rx="21" ry="5" fill="#fffdf8"/>${line('M158 118q4 -1 6 0q3 -18 6 0q3 -20 6 0q3 -18 6 0q8 1 14 -1', RED, 2)}
    ${line('M84 152C104 158 112 176 130 168S146 124 157 118', '#e0b06a', 3.5)}<circle cx="82" cy="150" r="10" fill="#7fb0cc"/><circle cx="79" cy="147" r="4" fill="#cfe6ef"/>
    ${bookC(288, 109, .92, '#4f7fa8', '#3b6386', `<rect x="-9" y="-16" width="26" height="15" rx="2" fill="${WHITE}"/>`)}${T(292, 107, '1916', 11.5)}
    ${tag(122, 80, 'ふうせん', 83, 145)}${tag(74, 216, 'ブイし')}${tag(226, 168, 'カールソン（シカゴだいがく）', null, null, 11.5)}${T(236, 218, 'くうふくの ちぢみを きろく', 12)}`);

  add('trh-1969', '320 226', '1969ねん、アメリカのメイヨークリニックのシュルシェフスキが、イヌのしょうちょうで、きんにくのでんきのかつどうのまとまりが、ちょうをしたへつたわっていくのをみつけた', `
    ${room(226, 160, '#d6e2e6', '#c3b08c')}${tag(56, 26, '1969ねん', null, null, 13)}
    ${dog(59, 184, .98)}
    ${board(144, 14, 166, 164)}
    <path d="M164 30C176 44 152 56 164 72S152 98 164 112S176 140 164 162" stroke="#c97f7c" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M164 30C176 44 152 56 164 72S152 98 164 112S176 140 164 162" stroke="#f0b4ae" stroke-width="14" fill="none" stroke-linecap="round"/>
    ${[['うえ', 52, 0], ['まんなか', 98, 1], ['した', 146, 2]].map(([n, y, i]) => `<circle cx="${[162, 159, 169][i]}" cy="${y}" r="4.500" fill="${RED}" stroke="${WHITE}" stroke-width="1.500"/>${T(182, y + 4, n, 11.5, '', 'start')}${trace(234, 302, y, 236 + i * 23, 20, 20)}`).join('')}
    ${line('M250 60L262 76M273 106L285 122', '#e09d62', 4)}<path d="M267 82L257 78L266 70ZM290 128L280 124L289 116Z" fill="#e09d62"/>
    ${T(160, 212, 'でんきの まとまりが したへ つたわる', 13)}`);

  add('trh-code', '320 252', '1975ねん、コードとマーレットは、イヌのいとしょうちょうで、しょくじとしょくじのあいだだけおこるこのうごきを、いからちょうまでつづけてきろくした', `
    ${bg(252, '#e6dcc4')}<path d="M0 0H320V128H0Z" fill="#dfe9dc"/>
    ${dog(256, 78, .62)}
    <path d="M36 80C10 80 8 112 36 114C72 118 92 92 124 96S178 120 212 110S268 94 302 104" stroke="#c97f7c" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M36 80C10 80 8 112 36 114C72 118 92 92 124 96S178 120 212 110S268 94 302 104" stroke="#f0b4ae" stroke-width="14" fill="none" stroke-linecap="round"/>
    ${stomach(62, 58, 1.1)}
    ${board(8, 130, 304, 92)}<path d="M66 134V218M254 134V218" stroke="#e0d2ae" stroke-width="2"/>
    ${[['#c9634e', 82, 62, 146], ['#4f7fa8', 118, 96, 165], ['#5a8f6c', 196, 113, 184], ['#8a6fae', 284, 100, 203]].map(([c, x, y, ty], i) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="${WHITE}" stroke-width="2"/>${trace(72, 250, ty + 4, 88 + i * 36, 30, 11, c)}<circle cx="66" cy="${ty + 4}" r="4" fill="${c}"/>`).join('')}
    ${[37, 283].map(x => bowl(x, 176, 1.1, '#c9634e', '#a44a38') + T(x, 199, 'ごはん', 11.5)).join('')}
    ${tag(112, 24, 'い', 88, 40)}${tag(158, 68, 'しょうちょう', 158, 104)}${T(176, 29, '1975ねん', 14)}
    ${T(160, 241, 'いから ちょうまで つづけて きろく', 13)}`);

  add('trh-vantrappen', '320 232', '1977ねん、ベルギーのルーヴェンだいがくのファントラッペンたちが、けんこうなひと18にんでもおなじうごきをたしかめ、イヌのうごきとよくにているとほうこくした', `
    ${room(232, 116, '#e9dcc6', '#b9a27e')}
    ${[[8, 'ひと'], [194, 'イヌ']].map(([x, n], i) => `${board(x, 14, 118, 76, '#e4eef0')}${T(x + 84, 34, n, 13)}${trace(x + 8, x + 110, 76, x + 42, 40, 26)}`).join('')}
    ${g(30, 40, .27, bust(0, 0, 1, { body: false }))}<g transform="translate(200 78) scale(.52)"><g transform="translate(-14 14)"><circle cx="43" cy="-78" r="17" fill="#b98a5e"/><path d="M46 -88C56 -86 70 -80 73 -74C74 -66 64 -62 52 -63C44 -64 42 -84 46 -88Z" fill="#d9b48c"/><ellipse cx="72" cy="-76" rx="4.600" ry="4" fill="${INK}"/><circle cx="50" cy="-83" r="2.600" fill="${INK}"/><path d="M34 -94C22 -92 18 -74 24 -64C34 -62 41 -74 41 -88Z" fill="#9a6d46"/></g></g>
    ${T(160, 32, '1977ねん', 13)}${tag(160, 56, 'にて いる', null, null, 11.5)}${line('M142 76H178', '#c97f3e', 4)}<path d="M133 76L143 70V82ZM187 76L177 70V82Z" fill="#c97f3e"/>
    ${crowd('f-trh-vantrappen-x', Array.from({ length: 18 }, (_, n) => { const i = n % 9, r = n > 8 ? 1 : 0, k = i + r * 4; return [32 + i * 32, 157 + r * 47, .92, ['#6a98bd', '#e5b844', '#5f9f7f', '#c9634e', '#8f83bf'][k % 5], [HR, '#8a6449', BK, '#c99a4c'][k % 4], k % 3 === 1]; }))}
    ${T(160, 223, 'けんこうな ひと 18にん', 13)}`);

  const pig = (x, y, s) => g(x, y, s, `${shadow(0, 0, 40, 5)}${line('M-20 -14V-4M20 -14V-4', '#cf8f8c', 10)}${line('M-28 -14V-4M12 -14V-4', '#eab0ac', 10)}${line('M-37 -34q-9 -2 -7 -9q6 -3 6 4', '#cf8f8c', 3)}<ellipse cx="-4" cy="-30" rx="36" ry="21" fill="#eab0ac"/><path d="M-38 -24C-20 -14 14 -14 32 -28C30 -14 14 -9 -4 -9S-34 -14 -38 -24Z" fill="#cf8f8c" opacity=".6"/><circle cx="32" cy="-40" r="17" fill="#f0bcb6"/><path d="M22 -54L16 -66L32 -60ZM38 -56L50 -64L46 -50Z" fill="#cf8f8c"/><ellipse cx="44" cy="-36" rx="8" ry="6.500" fill="#dc9a96"/><path d="M42 -38v3M47 -38v3" stroke="#8e5450" stroke-width="2.200" stroke-linecap="round"/><circle cx="33" cy="-45" r="2.200" fill="${INK}"/>`);
  add('trh-motilin', '320 264', 'モチリンは、ブタのちょうからとった、いのうごきをつよめるものとして、1971ねんにカナダのざっしでほうこくされた。1977ねん、ぐんまだいがくのいとうぜんたちは、イヌで、しょくじのあいだはモチリンがたかく、たべるとさがることをしめした', `
    ${bg(264, '#dfe5cf')}<path d="M0 74H320V264H0Z" fill="#c9b48e"/><path d="M0 70H320V80H0Z" fill="#a8764c"/><path d="M0 80H320V84H0Z" fill="#8a5b38"/>
    ${pig(50, 70, .8)}${arrow(156, 48, 90, 34, '#c97f3e', 8)}
    <path d="M176 24H188V38L200 64Q202 70 196 70H168Q162 70 164 64L176 38Z" fill="#e6f0f2"/><path d="M171 50H193L200 64Q202 70 196 70H168Q162 70 164 64Z" fill="#e5b844"/><path d="M186 50H193L200 64Q202 70 196 70H186Z" fill="#c99a35"/><path d="M174 21H190V26H174Z" fill="#b0835a"/>
    ${T(128, 28, '1971ねん', 13)}${tag(258, 32, 'ブタの ちょうから')}${T(254, 60, 'モチリン', 14)}
    ${board(8, 92, 304, 164)}${T(20, 113, 'モチリン', 12, '#8a6417', 'start', 700)}${T(302, 113, '1977ねん いとうさんたち（イヌ）', 11.5, '', 'end')}
    <path d="M24 134H128C140 134 142 180 156 180H222C240 180 242 134 258 134H298V196H24Z" fill="#f3dc97"/>${line('M24 134H128C140 134 142 180 156 180H222C240 180 242 134 258 134H298', '#d9a52e', 4)}${line('M24 122V196H300', '#8a7a69', 2)}
    ${T(76, 156, 'たかい', 13)}${T(189, 172, 'ひくい', 13)}
    ${dog(72, 244, .46)}${dog(156, 244, .46, { eat: 1 })}${bowl(190, 242, .75, '#c9634e', '#a44a38')}${dog(270, 244, .46)}${T(224, 236, 'たべる', 12)}`);

  add('trh-erythro', '320 226', '1984ねん、いとうたちは、こうせいぶっしつのエリスロマイシンをイヌにてんてきすると、モチリンとおなじようにいちょうをうごかすことをみつけた。ぐうぜんのはっけんだった', `
    ${room(226, 170, '#e3dce8', '#b9a98c')}
    ${line('M32 188V26H56', '#8496a0', 4)}${line('M18 190H46', '#6f7f88', 5)}<path d="M44 30H70Q74 30 74 34V72Q74 82 62 84V88H52V84Q40 82 40 72V34Q40 30 44 30Z" fill="${WHITE}"/><path d="M40 50H74V72Q74 82 62 84V88H52V84Q40 82 40 72Z" fill="#a9d3e2"/><path d="M66 50H74V72Q74 82 64 84Q68 70 66 50Z" fill="#7fb3c8"/>
    ${dog(96, 188, .95)}${line('M57 88C56 130 84 128 94 142S106 158 110 163', '#8fb7c8', 2.6)}<path d="M103 159l12 -3l2 9l-12 3z" fill="${WHITE}"/>
    ${board(180, 14, 132, 104)}${T(190, 42, 'くすり', 12, '', 'start')}${T(190, 88, 'モチリン', 12, '', 'start')}${trace(244, 304, 46, 252, 40, 22, '#4f8fae', 2)}${trace(244, 304, 92, 252, 40, 22, '#c99a35', 2)}${tag(214, 65, 'おなじ', null, null, 12)}
    ${shadow(262, 194, 22, 4)}${person(262, 194, 1.75, { top: COAT, bottom: '#5a5f70', hair: BK, mouth: 'M-1.300 -26.600Q0 -28.500 1.300 -26.600Q0 -24.600 -1.300 -26.600Z', arm: `${line('M-6 -21L-12 -26M6 -21L12 -26', '#dfe6e6', 3.6)}<circle cx="-13" cy="-27" r="1.900" fill="${SK}"/><circle cx="13" cy="-27" r="1.900" fill="${SK}"/>` })}
    ${tag(108, 56, 'くすり', 66, 62)}${T(148, 215, '1984ねん ぐうぜんの はっけん', 13)}`);

  add('trh-ghrelin', '320 232', '1999ねん、おおさかのこくりつじゅんかんきびょうセンターけんきゅうじょのこじままさやすとかんがわけんじたちが、ネズミのいからグレリンをみつけた。なまえはそだつのもとのことばghreから', `
    ${bg(232, '#d5e3df')}${tag(54, 18, '1999ねん', null, null, 13)}
    ${bust(196, 62, .5, lab({ hair: BK, look: -4 }))}${bust(272, 62, .5, lab({ hair: BK, look: -4, neck: shirt('#e8dcc0', '#8a5b58') }))}
    <path d="M0 122H320V188H0Z" fill="#c9a27c"/><path d="M0 122H320V128H0Z" fill="#dcbc96"/><path d="M0 188H320V232H0Z" fill="#a8825c"/>
    ${shadow(84, 174, 74, 7)}${line('M22 162C-4 158 4 186 34 180', '#d9a19c', 5)}<path d="M18 160C16 108 60 84 98 94C116 84 142 104 156 134C160 142 154 150 144 152C132 160 126 172 108 173H34C24 173 18 170 18 160Z" fill="#b9bcbc"/><path d="M18 156C40 166 92 162 144 152C132 160 126 172 108 173H34C24 173 18 170 18 156Z" fill="#979c9e"/><circle cx="104" cy="94" r="16" fill="#a5a9ab"/><circle cx="104" cy="95" r="10.500" fill="#eab0ac"/><circle cx="130" cy="122" r="4" fill="${INK}"/><circle cx="128.700" cy="120.500" r="1.300" fill="${WHITE}"/><circle cx="156" cy="138" r="4.500" fill="#d98f8b"/>${line('M146 144l18 6M146 141l20 0', '#7d8385', 1.3)}${line('M56 172h14M106 172h14', '#eab0ac', 7)}
    <circle cx="66" cy="136" r="29" fill="${WHITE}"/><circle cx="66" cy="136" r="25.500" fill="#fbe6d8"/>${stomach(63, 138, .58)}
    ${line('M80 128C94 104 78 70 104 60', '#a893d0', 3, ' stroke-dasharray="1 7"')}${[[72, 134], [78, 142], [70, 146], [98, 64], [112, 54], [122, 68], [106, 74], [130, 52]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i < 3 ? 3.5 : 6}" fill="#8f78bf"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="${i < 3 ? 1 : 2}" fill="#d9cdf0"/>`).join('')}
    ${tag(134, 38, 'グレリン', 114, 57, 13)}${tag(196, 113, 'こじまさん', null, null, 11.5)}${tag(273, 113, 'かんがわさん', null, null, 11.5)}${tag(34, 104, 'い', 58, 128)}
    ${T(160, 214, 'なまえは ghre（「そだつ」の もと）から', 13, WHITE)}`);

  // ごはんの まえに 2ばいに なる 線。もとの たかさ b、ごはんの x
  const ghr = (y, b, x0, x1, meals, hr) => { let d = `M${x0} ${y - b}`, px = x0; meals.forEach((m, i) => { const st = Math.max(px, m - hr * 2.2); d += `L${st.toFixed(1)} ${y - b}C${(m - hr * 1.2).toFixed(1)} ${y - b} ${(m - hr * .6).toFixed(1)} ${y - b * 2} ${m} ${y - b * 2}C${(m + hr * .3).toFixed(1)} ${y - b * 2} ${(m + hr * .4).toFixed(1)} ${(y - b * .8).toFixed(1)} ${(m + hr * .95).toFixed(1)} ${(y - b * .8).toFixed(1)}`; px = m + hr; }); return `${d}Q${px + hr} ${(y - b * .8).toFixed(1)} ${x1} ${y - b}`; };
  add('trh-cummings', '320 240', '2001ねん、カミングスたちは、きまったじかんにしょくじをする10にんで、グレリンがまいしょくのちょくぜんにやく2ばいにあがり、しょくご1じかんいないにさがることをしめした', `
    ${bg(240, '#e8d6c0')}${board(10, 8, 300, 142, '#4f7a68')}
    ${T(160, 30, '2001ねん カミングスたち（10にん）', 13, WHITE)}
    ${line('M24 138H296', '#cfe0d4', 2)}${line('M24 104H296', '#a9c9b8', 1.5, ' stroke-dasharray="3 5"')}${line(ghr(138, 34, 26, 294, [108, 228], 26), '#d3c2f0', 4)}
    ${[108, 228].map(x => `<circle cx="${x}" cy="70" r="4" fill="${WHITE}"/>${T(x - 8, 62, '2ばい', 13, WHITE, 'end')}${T(x + 14, 90, 'さがる', 12, WHITE, 'start')}${bowl(x + 6, 132, .8, '#e09d62', '#c47f45')}`).join('')}${T(30, 122, 'グレリン', 11.5, '#d3c2f0', 'start')}
    ${crowd('f-trh-cummings-x', Array.from({ length: 10 }, (_, i) => [25 + i * 30, 212, 1.05, ['#6a98bd', '#e5b844', '#5f9f7f', '#c9634e', '#8f83bf'][i % 5], [HR, '#8a6449', BK][i % 3], i % 3 === 1]), '')}
    <path d="M0 196H320V208H0Z" fill="#c9a27c"/><path d="M0 206H320V240H0Z" fill="#a8764c"/>${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${25 + i * 30}" cy="201" rx="10" ry="3.200" fill="${WHITE}"/><ellipse cx="${25 + i * 30}" cy="199.500" rx="5.500" ry="2.600" fill="#e0a066"/>`).join('')}
    ${T(160, 227, 'たべて 1じかん いないに さがる', 13, WHITE)}`);

  add('trh-mohnike', '320 232', '1848ねん、オランダしょうかんのいしゃとしてながさきのでじまにきたドイツじんのモーニッケが、ちょうしんきをにっぽんにもたらした', `
    ${bg(232, '#cfe3ea')}${cloud(60, 58, .8)}${cloud(196, 26, .7)}<path d="M0 98Q30 68 74 84T156 78T236 86T320 72V120H0Z" fill="#9dbb98"/><path d="M0 106H320V232H0Z" fill="#7fb0cc"/>${line('M10 122h26M112 196h30M30 200h24M8 176h16M150 178h20', '#b9d8e4', 3)}
    <path d="M28 150Q96 106 176 142L186 160Q100 132 40 172Z" fill="#8c8474"/><path d="M28 146Q96 102 176 138L186 154Q100 126 40 166Z" fill="#d6c79b"/>
    ${[[80, 133, 34], [124, 131, 30], [156, 139, 22]].map(([x, y, w], i) => `<path d="M${x - w / 2} ${y - 20}H${x + w / 2}V${y}H${x - w / 2}Z" fill="${WHITE}"/><path d="M${x + w / 4} ${y - 20}H${x + w / 2}V${y}H${x + w / 4}Z" fill="#d9d2c2"/><path d="M${x - w / 2 - 4} ${y - 19}L${x - w / 2 + 4} ${y - 31}H${x + w / 2 - 4}L${x + w / 2 + 4} ${y - 19}Z" fill="${i % 2 ? '#7a7f86' : '#6b7076'}"/><path d="M${x - 5} ${y - 13}h7v6h-7z" fill="#8fa3ad"/>`).join('')}
    ${line('M104 128V88', '#8a6449', 2)}<path d="M105 88h20v5h-20z" fill="${RED}"/><path d="M105 93h20v4h-20z" fill="${WHITE}"/><path d="M105 97h20v5h-20z" fill="#4f7fa8"/>
    ${line('M78 196V152M58 196V162', '#6f4f38', 2.6)}<path d="M80 154C94 160 96 176 92 188H80ZM60 164C70 168 72 178 70 188H60ZM76 156L48 190H76Z" fill="${WHITE}"/><path d="M88 160C96 168 96 178 92 188H86Z" fill="#dcd5c4"/><path d="M34 190H108L100 208H44Z" fill="#8a5b38"/><path d="M36 196H106L100 208H44Z" fill="#6f4529"/><path d="M26 206Q36 200 46 206T66 206T86 206T106 206T120 206V214H26Z" fill="#7fb0cc"/>${line('M30 208Q38 203 46 208T66 208T86 208T106 208', '#b9d8e4', 2.5)}
    <path d="M188 232Q200 196 320 188V232Z" fill="#c9b283"/>
    ${bust(256, 86, .78, { hair: '#c99a4c', top: '#3f4a5a', dark: '#2f3846', look: -3, neck: `<path d="M-26 66L0 106L26 66L15 60Q0 76 -15 60Z" fill="${WHITE}"/><path d="M0 84L-14 76V94ZM0 84L14 76V94Z" fill="#8a3f3a"/>` })}<path d="M205 180H307V232H205Z" fill="#3f4a5a"/><path d="M280 180H307V232H284Z" fill="#2f3846"/>${line('M256 176V232', '#2f3846', 2)}<circle cx="262" cy="192" r="2.500" fill="#e5b844"/><circle cx="262" cy="208" r="2.500" fill="#e5b844"/>
    ${tube(176, 166, 74, 14, 1.05)}${line('M210 190L222 214L262 216', '#556275', 17)}<circle cx="211" cy="184" r="10" fill="${SK}"/>${line('M205 178l8 -4M205 183l10 -4', SD, 3)}
    ${T(62, 28, '1848ねん', 16, '', 'middle', 700)}${tag(33, 124, 'でじま', 50, 146, 12)}${tag(168, 212, 'ちょうしんき', 194, 174, 11.5)}${tag(258, 217, 'モーニッケ', null, null, 12)}`);

  add('trh-word', '320 262', 'ばくまつにはそっきょうき、ちょうきょうきとよばれ、のちにちょうしんきになった。1908ねんのしょうせつにちょうしんきがでてくる。りょうみみのかたちは1850ねんだいにひろまった', `
    ${bg(262, '#e6d7b8')}<path d="M0 0H320V12H0Z" fill="#8a5b38"/><path d="M0 146H320V262H0Z" fill="#b98a5e"/><path d="M0 146H320V152H0Z" fill="#d3a878"/>${line('M0 188H320M0 226H320', '#a8794e', 1.5)}
    ${[[34, 'そっきょうき', '#5f8069'], [92, 'ちょうきょうき', '#5f7fa0']].map(([x, n, c]) => `<path d="M${x - 20} 24h40v108h-40z" fill="#2a2924" opacity=".1" transform="translate(3 3)"/><path d="M${x - 21} 24h42v106h-42z" fill="${c}"/><path d="M${x - 14} 28h28v98h-28z" fill="#faf3df"/><path d="M${x - 25} 20h50v6h-50zM${x - 25} 128h50v6h-50z" fill="#6f4f38"/>${[...n].map((ch, i) => T(x + (/[ょっ]/.test(ch) ? 2 : 0), 42 + i * (n.length > 6 ? 13.4 : 15.5), ch, 13)).join('')}`).join('')}
    ${T(63, 168, 'ばくまつの よびな', 12.5, WHITE)}
    ${arrow(158, 78, 90, 30, RED, 9)}
    <g transform="translate(238 84)"><path d="M-68 -54H68V56H-68Z" fill="#8a3f3a"/><path d="M0 -50Q-34 -60 -64 -52V48Q-34 42 0 52Z" fill="#fbf5e4"/><path d="M0 -50Q34 -60 64 -52V48Q34 42 0 52Z" fill="#f0e6cc"/>${line('M0 -50V50', '#cdbb98', 2)}${line('M54 -42V36M44 -42V36M34 -42V20M14 -42V36', '#cdbb98', 2)}<path d="M17 -48h14v88h-14z" fill="#f4d58a"/></g>
    ${[...'ちょうしんき'].map((c, i) => T(262 + (c === 'ょ' ? 2 : 0), 48 + i * 14.2, c, 13, '#8a3f3a', 'middle', 700)).join('')}
    ${g(205, 62, .3, bust(0, 0, 1, { top: '#4a4f5a', dark: '#383d47', hair: BK, beard: MUST, neck: shirt(WHITE, '#8a3f3a') }))}${steth(205, 93, .2)}${lines(184, 112, 40, 2)}
    ${T(238, 168, '1908ねんの しょうせつ', 12.5, WHITE)}
    <g transform="translate(66 214) rotate(-74)">${steth(0, 0, .82, 'M0 0C0 34 -20 40 -14 72', -14, 82)}</g>
    ${tag2(230, 212, 'りょうみみの かたちは', '1850ねんだいに ひろまる', 162)}`);

  // [なまえ, x, 段, かみ, 服, シャツ, ネクタイ]
  const W = '#fffdf8', PPL = [['ラエネック', 36, 0, '#8a6449', '#4a4f5a', W], ['キャノン', 101, 0, '#6f5a45', '#5f7fa0', W, '#8a3f3a'], ['ウォッシュバーン', 183, 0, '#c99a4c', '#8aa67a', W, '#4f6f8c'], ['カールソン', 275, 0, HR, W, '#a9c4d4', '#4f6f8c'],
    ['シュルシェフスキ', 62, 1, '#8a6449', W, '#e8dcc0', '#5f8069'], ['コード', 160, 1, '#9b948a', '#7a6a86', W, '#c99a4c'], ['ファントラッペン', 258, 1, '#6f5a45', '#4f6f8c', W, '#c9634e'],
    ['いとう ぜんさん', 62, 2, BK, W, '#a9c4d4', '#4f6f8c'], ['こじまさん', 160, 2, BK, W, '#e8dcc0', '#8a5b58'], ['かんがわさん', 258, 2, BK, W, '#cfe0d4', '#4f6f8c']];
  add('trh-people', '320 292', 'すこしずついまのちしきにしたひとたち。ラエネック、キャノン、ウォッシュバーン、カールソン、シュルシェフスキ、コード、ファントラッペン、いとうぜん、こじまさん、かんがわさん', `
    ${bg(292, '#c3d0bf')}<path d="M0 0H320V6H0Z" fill="#8fa698"/><defs>
    <g id="f-trh-people-c"><path d="M-66 85C-60 70 -36 66 0 66S60 70 66 85V90H-66Z"/><path d="M34 69C54 72 62 78 66 85V90H38Q42 78 34 69Z" fill="#2f3846" opacity=".2"/></g>
    <g id="f-trh-people-h" transform="scale(.33)"><path d="M-15 40H15V64Q0 78 -15 64Z" fill="${SD}"/><ellipse cx="-49" cy="6" rx="10" ry="13" fill="${SK}"/><ellipse cx="49" cy="6" rx="10" ry="13" fill="${SD}"/><path d="M-49 -8C-49 -40 -28 -56 0 -56S49 -40 49 -8C49 30 28 50 0 50S-49 30 -49 -8Z" fill="${SK}"/><path d="M40 -36C46 -28 49 -20 49 -8C49 30 28 50 0 50C-10 50 -19 47 -27 42C14 44 46 12 40 -36Z" fill="${SD}" opacity=".6"/>${line('M-31 18h.1M31 18h.1', '#eda9a0', 16, ' opacity=".7"')}${line('M-19 1v3M19 1v3', INK, 10)}${line('M-3 13Q0 16 3 13', SD, 3)}${line('M-8 26Q0 32 8 26', '#8e3b30', 3)}${line('M-27 -11Q-19 -15 -12 -12M27 -11Q19 -15 12 -12', 'currentColor', 3)}<path d="M-52 4C-60 -44 -36 -70 0 -70S60 -44 52 4C51 -8 50 -14 46 -20C16 -14 -16 -14 -46 -20C-50 -14 -51 -8 -52 4Z" fill="currentColor"/>${line('M-38 -44C-30 -55 -18 -61 -4 -62', WHITE, 6, ' opacity=".25"')}</g></defs>
    ${PPL.map(([n, x, r, h, c, sh, t]) => `<g transform="translate(${x} ${42 + r * 91})"><path d="M-24 -26H31V35H-24Z" fill="#2a2924" opacity=".12"/><rect x="-28" y="-30" width="56" height="62" rx="3" fill="${['#c99a4c', '#a8764c', '#8a6449'][r]}"/><path d="M-24 -26H24V28H-24Z" fill="${['#e8dcc0', '#d3e0e4', '#eadbc6'][r]}"/><use href="#f-trh-people-c" fill="${c}" transform="translate(0 -1.700) scale(.33)"/><path d="M-7 20L0 28L7 20L4 17H-4Z" fill="${sh}"/>${t ? `<path d="M-1.600 23H1.600L2.200 28H-2.200Z" fill="${t}"/>` : ''}<use href="#f-trh-people-h" y="-2" style="color:${h}"/>${n === 'カールソン' ? line('M-4 4.600Q-2 3.300 0 4.600Q2 3.300 4 4.600', HR, 1.6) : ''}</g>${T(x, 90 + r * 91, n, 12)}`).join('')}
    <path d="M0 282H320V292H0Z" fill="#a8825c"/><path d="M0 279H320V283H0Z" fill="${WHITE}"/>`);

  add('trh-look', '320 236', 'えほんやびょういんのポスターでちょうしんきのえをみつけたら、みみにいれるくだが2ほん（りょうみみ）か、1ぽんのつつかをみる。ラエネックのさいしょのちょうしんきはかたみみできく1ぽんのきのつつだった', `
    ${room(236, 196, '#d9e6e8', '#c9b48e')}
    ${[[14, '#f6e6c4'], [174, '#dcebdc']].map(([x, c]) => `<rect x="${x + 3}" y="37" width="132" height="142" rx="4" fill="#2a2924" opacity=".12"/><rect x="${x}" y="33" width="132" height="142" rx="4" fill="${WHITE}"/><rect x="${x + 6}" y="39" width="120" height="130" fill="${c}"/><circle cx="${x + 66}" cy="35" r="3.500" fill="${RED}"/>`).join('')}
    ${T(160, 23, 'みみの ところは なんぼん？', 15)}
    ${tube(34, 100, 92, -16, 1)}<circle cx="122" cy="75" r="19" fill="none" stroke="${RED}" stroke-width="3.500"/>
    ${steth(236, 97, .76)}<circle cx="236" cy="63" r="24" fill="none" stroke="${RED}" stroke-width="3.500"/>
    ${T(80, 160, 'さいしょ：1ぽん', 13)}${T(240, 160, 'いま：みみに 2ほん', 12)}
    ${shadow(160, 226, 22, 4)}${person(160, 226, 1.75, { top: '#e5b844', bottom: '#4f6f8c', long: true, arm: `${line('M-6 -21L-12 -27M6 -21L9 -13', '#e5b844', 3.6)}<circle cx="-13" cy="-28" r="1.900" fill="${SK}"/><circle cx="9.200" cy="-12" r="1.900" fill="${SK}"/>` })}`);

  // ---------- ことば ----------
  // おなかの むし（みぎむき）。c = [体, かげ, 頭, 頭のかげ, 線]
  const MU = { green: ['#6fae8c', '#4f8f6f', '#7fbf9c', '#5f9f7f', '#477d63'], red: ['#d9776a', '#b8503c', '#e08d80', '#c9634e', '#9a4335'], purple: ['#a593cf', '#8371b3', '#b7a7dc', '#9584c4', '#6b5a9a'], orange: ['#e8ab72', '#c98548', '#f0bd8a', '#dd9a5c', '#a86a34'], gray: ['#b4b9c4', '#8d94a4', '#c9cdd6', '#a4abb8', '#6f7787'] };
  const mushi = (x, y, s, c, mood = 'cry', flip = 1) => { const [a, b, h, d, l] = MU[c]; return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${line('M-32 -6C-42 -12 -40 -24 -32 -26M-26 18l-7 9M-10 22l-3 10M6 21l3 10', l, 4)}<path d="M-38 8C-38 -10 -22 -16 -8 -12C6 -16 20 -12 24 -4C34 8 26 20 14 22C0 28 -36 28 -38 8Z" fill="${a}"/><path d="M-38 8C-38 -10 -22 -16 -8 -12C-16 -4 -20 12 -12 25C-28 25 -38 20 -38 8Z" fill="${b}"/>${line('M-22 -12Q-28 6 -20 24M-6 -13Q-12 6 -4 25', l, 3)}<circle cx="18" cy="-6" r="20" fill="${h}"/><path d="M30 -22A20 20 0 0 1 10 12C24 8 32 -6 30 -22Z" fill="${d}"/>${line('M10 -24C6 -34 2 -36 -1 -36M24 -25C26 -35 30 -38 33 -37', l, 3.5)}<circle cx="-1" cy="-36" r="3.500" fill="#e5b844"/><circle cx="33" cy="-37" r="3.500" fill="#e5b844"/><circle cx="12" cy="-10" r="2.800" fill="${INK}"/><circle cx="25" cy="-11" r="2.800" fill="${INK}"/>${mood === 'cry' ? '<path d="M11 -2H27C27 9 11 9 11 -2Z" fill="#8e3b30"/>' : mood === 'mad' ? line('M6 -19L15 -14M31 -19L23 -14M12 4Q19 -3 26 3', INK, 2.8) : line('M13 0Q19 5 25 -1', INK, 2.6)}</g>`; };
  // きものの からだ。首もと (x, y)
  const kimono = (x, y, s, c, d) => g(x, y, s, `<path d="M-74 130C-80 90 -78 40 -60 20C-46 4 -20 0 0 0S46 4 60 20C78 40 80 90 74 130Z" fill="${c}"/><path d="M38 6C52 10 56 14 60 20C78 40 80 90 74 130H50C62 80 62 36 38 6Z" fill="${d}"/><path d="M-16 -2L0 26L16 -2L26 4L4 46L-28 4Z" fill="${WHITE}"/><path d="M-13 -8H13V4L0 24L-13 4Z" fill="${SD}"/>`);
  const belly = (x, y, r, c = '#f8dfcf') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${(r * .91).toFixed(1)}" fill="${c}"/>`;

  add('trw-three', '320 232', 'はらのむしには、じしょで3つのいみがある。ちょうにいるきせいちゅう、くうふくでなくむし、はらだちのきもちをおこすむし', `
    ${bg(232, '#ead9b4')}<path d="M108 0H212V232H108Z" fill="#dbe3c6"/><path d="M212 0H320V232H212Z" fill="#f0cdb8"/><path d="M0 0H320V34H0Z" fill="#a8764c"/><path d="M0 32H320V37H0Z" fill="#8a5b38"/>${T(160, 23, '「はらの むし」の 3つの いみ', 14, WHITE)}
    ${[[54, '#5f7fa0', '#46658a', SAD, WOR], [160, '#7f9f86', '#5f8069', 'M-7 29Q0 25 7 29Q0 35 -7 29Z', WOR], [266, '#8f7fb0', '#6f6192', 'M-9 31Q0 23 9 31', MAD]].map(([x, c, d, m, b]) => `${kimono(x, 104, .66, c, d)}${bust(x, 78, .4, { body: false, style: 'mage', hair: BK, mouth: m, brow: b })}${belly(x, 158, 34)}`).join('')}
    ${line('M34 150C36 136 48 140 50 150S60 168 66 154S78 148 76 164S58 178 48 172', '#c9a08e', 7)}${line('M34 150C36 136 48 140 50 150S60 168 66 154S78 148 76 164S58 178 48 172', '#fbeee4', 4.5)}<circle cx="33.500" cy="149" r="1" fill="${INK}"/>
    ${mushi(160, 160, .6, 'green')}${rings(199, 150, RED, .8)}${mushi(266, 160, .6, 'red', 'mad')}<path d="M296 58l3 7l7 -3l-3 7l7 3l-7 3l3 7l-7 -3l-3 7l-3 -7l-7 3l3 -7l-7 -3l7 -3l-3 -7l7 3z" fill="${RED}"/>
    ${[['きせいちゅう', 54], ['くうふくで なく', 160], ['はらだち', 266]].map(([n, x]) => tag(x, 213, n, null, null, 12)).join('')}`);

  const tofu = (x, y, s) => g(x, y, s, `<path d="M-15 -8L-5 -15H17L7 -8Z" fill="${WHITE}"/><path d="M-15 -8H7V8H-15Z" fill="#f3ecdc"/><path d="M7 -8L17 -15V1L7 8Z" fill="#d9ceb6"/>`);
  add('trw-1650', '320 248', '1650ねんのはいかい。となりのひとがおいしそうにとうふをたべているのがうらやましくて、じぶんのはらのむしがただないている', `
    ${bg(248, '#efe0bd')}<path d="M0 0H320V14H0Z" fill="#a8764c"/><path d="M14 14H140V158H14Z" fill="#faf3df"/><path d="M46 14V158M77 14V158M108 14V158M14 62H140M14 110H140" stroke="#dcc79c" stroke-width="2.500" fill="none"/><path d="M168 14H320V200H168Z" fill="#dbc595"/><path d="M0 198H320V248H0Z" fill="#b9b06c"/><path d="M0 198H320V203H0Z" fill="#8f8a4e"/>
    ${kimono(76, 112, .82, '#c98a5a', '#a86d41')}${bust(76, 78, .56, { body: false, style: 'mage', hair: BK, eyes: 'shut', mouth: 'M-9 24Q0 36 9 24' })}
    <path d="M156 14H168V200H156Z" fill="#8a5b38"/><path d="M164 14H168V200H164Z" fill="#6f4529"/>
    <path d="M22 188H134V197H22Z" fill="#8a4a3a"/><path d="M32 197h9v20h-9zM115 197h9v20h-9z" fill="#6f3a2d"/><path d="M56 170H100C100 182 90 188 84 188H72C66 188 56 182 56 170Z" fill="#6a98bd"/><path d="M100 170C100 182 90 188 84 188H78C88 184 92 178 92 170Z" fill="#4f7b9e"/>${tofu(70, 166, .8)}${tofu(88, 167, .7)}
    ${tofu(100, 118, .72)}${line('M104 121L132 148M100 125L128 152', '#6f3a2d', 3)}${line('M126 178C140 172 142 162 132 152', '#a86d41', 17)}<circle cx="130" cy="151" r="8.500" fill="${SK}"/>
    ${kimono(240, 112, .86, '#5f7fa0', '#46658a')}${bust(240, 76, .58, { body: false, style: 'mage', hair: BK, look: -7, mouth: SAD, brow: WOR })}${belly(240, 176, 41)}${mushi(238, 178, .74, 'green', 'cry', -1)}${rings(292, 172, RED, 1)}
    ${tag(50, 28, 'となりの ひと', null, null, 11.5)}${tag(129, 48, 'とうふ', 106, 112, 11.5)}${T(80, 238, '1650ねんの はいかい', 13)}${T(240, 238, 'はらの むしが なく', 13)}`);

  add('trw-harikiki', '320 240', '1568ねん、せっつのくにのもとゆきというひとがまとめたはりのほん、はりききがきには、びょうきをおこすとかんがえられたむしのえが63てんある。うえのだんにむしのすがた、したのだんにとくちょうとなおしかた', `
    ${bg(240, '#a9a35f')}<path d="M0 0H320V30H0Z" fill="#98924f"/><path d="M0 24H320V206H0Z" fill="#a8764c"/><path d="M0 24H320V30H0Z" fill="#c49468"/><path d="M0 200H320V208H0Z" fill="#7d5538"/>
    <path d="M94 38H310V192H94Z" fill="#2a2924" opacity=".18"/><path d="M90 34H306V188H90Z" fill="#5f7f86"/><path d="M198 40Q150 34 94 39V182Q150 178 198 184Z" fill="#f2e4c0"/><path d="M198 40Q250 34 302 39V182Q250 178 198 184Z" fill="#e8d6aa"/>${line('M198 40V184', '#c4ad7c', 2.5)}${line('M100 120H192M204 120H296', '#c4ad7c', 1.5)}${line('M90 60h-5M90 95h-5M90 130h-5M90 165h-5', '#e8d6aa', 2.5)}
    ${mushi(144, 84, .82, 'purple', 'smile')}
    ${line('M224 104C214 84 236 66 248 82S266 112 280 96', '#a86a34', 17)}${line('M224 104C214 84 236 66 248 82S266 112 280 96', '#e8ab72', 12)}${line('M232 78l-7 -9M246 74l2 -11M256 98l-7 9M270 104l0 11', '#a86a34', 3)}<circle cx="280" cy="84" r="15" fill="#f0bd8a"/><path d="M290 73A15 15 0 0 1 272 97C284 96 291 84 290 73Z" fill="#dd9a5c"/><path d="M270 74L268 58L279 69ZM284 69L294 57L294 74Z" fill="#a86a34"/><circle cx="276" cy="82" r="2.300" fill="${INK}"/><circle cx="286" cy="81" r="2.300" fill="${INK}"/><path d="M274 89H288C286 97 276 97 274 89Z" fill="#8e3b30"/>
    ${[0, 1].map(k => line(Array.from({ length: 7 }, (_, i) => `M${112 + k * 104 + i * 12} 130v${[42, 36, 42, 28, 42, 38, 20][i]}`).join(''), '#8a7a5a', 2.4, ' stroke-dasharray="6 3.500"')).join('')}
    ${line('M20 190L68 176', '#c3ced3', 2.2)}${line('M20 196L70 186', '#c3ced3', 2.2)}${line('M20 190l12 -3.500M20 196l12 -2.400', '#8a5b38', 5)}
    ${tag(43, 66, 'すがた', 116, 80)}${tag2(44, 142, 'とくちょう・', 'なおしかた', 80, 11.5)}<path d="M84 142H112" stroke="${INK}" stroke-width="1.300"/><circle cx="112" cy="142" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>
    ${T(14, 19, '1568ねん', 13, WHITE, 'start', 700)}${T(306, 19, 'はりの ほん「はりききがき」', 13, WHITE, 'end')}${T(160, 229, 'むしの えが 63てん', 14)}`);

  add('trw-sanshi', '320 244', 'どうきょうのさんしは、からだのなかにすむ3びきのむし。こうしんのよる、ひとがねむったすきにからだからぬけだし、わるいことをてんのかみさまにしらせるという。ひとびとはそのよるねずにすごした', `
    ${bg(244, '#2f3a5a')}<path d="M0 0H320V60H0Z" fill="#263050"/>${[[20, 56], [136, 20], [150, 70], [200, 30], [236, 54], [300, 60], [108, 60], [176, 50]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.3 : 1.9}" fill="#f0e2b0"/>`).join('')}<path d="M286 14A15 15 0 1 0 300 38A13 13 0 0 1 286 14Z" fill="#f2cf6b"/>
    ${person(56, 54, .95, { legs: false, top: '#c9634e', hair: BK })}<path d="M48 17l3 -8l5 4l5 -4l3 8z" fill="#e5b844"/>${cloud(40, 50, 1.1, '#c9d3e4')}${cloud(74, 52, 1, '#dfe6f0')}
    <path d="M0 132H148V216H0Z" fill="#6b5a4c"/><path d="M8 140H140V204H8Z" fill="#4a4a5e"/><path d="M-6 134L10 112H138L156 134Z" fill="#4a4f66"/><path d="M8 196H140V210H8Z" fill="#8f8a4e"/>
    <path d="M158 132H320V216H158Z" fill="#8a6449"/><path d="M168 140H312V204H168Z" fill="#f2d592"/><path d="M152 134L168 112H314L330 134Z" fill="#5a5f76"/><path d="M168 196H312V210H168Z" fill="#b9b06c"/><path d="M0 210H320V244H0Z" fill="#4a4440"/>
    ${g(38, 183, .27, bust(0, 0, 1, { body: false, eyes: 'shut', hair: BK, mouth: 'M-5 28Q0 31 5 28' }).replace('scale(1)', 'scale(1) rotate(-18)'))}<path d="M18 196Q34 188 48 197Z" fill="${WHITE}"/><path d="M46 198C48 180 70 176 90 178S128 184 130 198Z" fill="#6a98bd"/><path d="M130 198C128 184 110 180 100 178Q112 188 108 198Z" fill="#4f7b9e"/><path d="M46 198C47 188 52 184 58 182L62 198Z" fill="${WHITE}"/>
    ${line('M76 172C96 150 88 128 104 112S96 76 84 58', '#dfe3ea', 2, ' stroke-dasharray="1 6"')}${mushi(90, 152, .36, 'gray', 'smile', -1)}${mushi(116, 108, .38, 'gray', 'smile', -1)}${mushi(92, 78, .36, 'gray', 'smile', -1)}
    ${line('M240 134V148', '#6f4f38', 2)}<path d="M231 148h18v20h-18z" fill="#fff3c4"/><path d="M229 146h22v4h-22zM229 166h22v4h-22z" fill="${RED}"/>
    ${crowd('f-trw-sanshi-x', [[190, 212, 1.05, '#5f7fa0', BK], [216, 212, 1.05, '#c98a5a', BK, 1], [264, 212, 1.05, '#7f9f86', BK], [290, 212, 1.05, '#8f7fb0', BK, 1]], '')}<path d="M206 194H274V199H206Z" fill="#8a4a3a"/>${bowl(230, 191, .5)}${bowl(250, 191, .5, '#c9634e', '#a44a38')}
    ${tag(196, 90, 'さんしの むし', 122, 106, 12)}${tag(146, 26, 'てんの かみさま', 65, 34, 11.5)}
    ${T(74, 231, 'ねむると ぬけだす', 13, WHITE)}${T(240, 231, 'ねないで すごす', 13, WHITE)}`);

  add('trw-idioms', '320 258', 'きもちをむしのせいにするいいまわし。むしのいどころがわるい、むしのしらせ、かんのむし', `
    ${bg(258, '#f2cfbf')}<path d="M0 86H320V172H0Z" fill="#d8d0ea"/><path d="M0 172H320V258H0Z" fill="#3f4a70"/><path d="M0 74H320V86H0Z" fill="#d9a48f"/><path d="M0 160H320V172H0Z" fill="#b4a8d0"/><path d="M0 246H320V258H0Z" fill="#2f3858"/>
    <defs><clipPath id="f-trw-idioms-x"><path d="M0 0H320V74H0Z"/></clipPath><clipPath id="f-trw-idioms-y"><path d="M0 86H320V160H0Z"/></clipPath></defs>
    <g clip-path="url(#f-trw-idioms-x)">${bust(50, 38, .42, { top: '#6a98bd', brow: MAD, mouth: 'M-9 32Q0 24 9 32' })}</g>${mushi(112, 46, .62, 'red', 'mad')}${line('M78 12l8 6M76 24l8 1', RED, 3)}
    <g clip-path="url(#f-trw-idioms-y)">${bust(50, 124, .42, { top: '#5f9f7f', dark: '#477d63', hair: BK, style: 'long', brow: WOR, mouth: 'M-5 29Q0 24 5 29Q0 35 -5 29Z' })}</g>${mushi(112, 132, .62, 'purple', 'cry', -1)}${T(84, 114, '！', 20, RED, 'middle', 700)}
    <path d="M284 182A10 10 0 1 0 294 198A9 9 0 0 1 284 182Z" fill="#f2cf6b"/><path d="M8 246C10 222 30 218 50 218S90 222 92 246Z" fill="#e5b844"/><path d="M70 220C84 224 91 232 92 246H76Q80 230 70 220Z" fill="#c99a35"/>${bust(50, 208, .42, { body: false, eyes: 'shut', hair: '#8a6449', brow: WOR, mouth: 'M-9 24H9Q8 38 0 38T-9 24Z', over: `<path d="M-9 24H9Q8 38 0 38T-9 24Z" fill="#8e3b30"/>${line('M-30 12v14M30 12v14', '#8fc3dd', 7)}` })}${mushi(112, 218, .62, 'orange', 'mad')}
    ${tag(230, 42, 'むしの いどころが わるい')}${tag(222, 126, 'むしの しらせ', null, null, 13)}${tag(214, 214, 'かんの むし', null, null, 13)}`);

  add('trw-guugu', '320 238', 'ぐうぐうは、くうふくでおなかがなるおと。17せいきよりまえのしがにっかいに、ききんでたべものがなく、ひとびとのおなかがぐうぐうなったとある', `
    ${bg(238, '#f0dcae')}<circle cx="282" cy="32" r="24" fill="#f2cf6b" opacity=".5"/><circle cx="282" cy="32" r="16" fill="#e8b04a"/><path d="M0 92Q60 64 130 84T260 76T320 84V130H0Z" fill="#cdb27c"/><path d="M0 112Q160 98 320 112V238H0Z" fill="#c49a66"/>
    ${line('M0 140L40 132L64 146L110 134L150 144M40 132L46 118M64 146L52 172L10 178M200 128L230 140L280 130L320 142M230 140L222 160M280 130L284 116M150 144L146 170L190 184M52 172L62 186M290 170L320 180M262 214L300 204L320 212', '#a47a48', 2.4)}
    ${line('M20 112V66M20 84L8 70M20 76L34 60M20 94L32 84', '#8a6a4a', 4)}
    ${[[196, '#8f9a7a', 0], [240, '#a8897a', 1], [284, '#7f92a0', 0]].map(([x, c, l], i) => shadow(x, 190, 22, 4) + person(x, 190, i === 1 ? 1.55 : 1.8, { top: c, bottom: '#8a7a69', hair: BK, long: l, mouth: 'M-2 -26.200Q-1 -27.800 0 -26.600T2 -26.800', arm: `${line('M-6 -21L-9 -16L-3 -15M6 -21L9 -16L3 -15', c, 3.4)}<circle cx="-2.500" cy="-15" r="1.700" fill="${SK}"/><circle cx="2.500" cy="-15" r="1.700" fill="${SK}"/>` })).join('')}
    ${T(238, 82, 'ぐうぐう', 26, RED, 'middle', 700)}${line('M171 150Q166 158 171 166M309 150Q314 158 309 166M216 160Q212 166 216 172M264 160Q268 166 264 172', RED, 3)}
    <g transform="translate(84 152) rotate(-5)"><path d="M-62 -48H66V56H-62Z" fill="#2a2924" opacity=".14"/><path d="M-66 -52H62V52H-66Z" fill="#5f7f86"/><path d="M-2 -47Q-32 -52 -62 -48V46Q-32 42 -2 47Z" fill="#f6ead0"/><path d="M-2 -47Q30 -52 58 -48V46Q30 42 -2 47Z" fill="#eadab4"/>${line('M-2 -47V47', '#c4ad7c', 2.5)}${line('M-52 -38V34M-40 -38V34M-28 -38V34M-16 -38V20M10 -38V34M48 -38V34M36 -38V24', '#a4947a', 2.2, ' stroke-dasharray="7 4"')}<path d="M16 -40h15v72h-15z" fill="#f4c98a"/>${[...'ぐうぐう'].map((c, i) => T(23.5, -24 + i * 16.5, c, 14, '#9a4335', 'middle', 700)).join('')}</g>
    ${T(106, 226, '17せいきより まえの ほん', 13)}${tag(262, 218, 'たべものが ない', null, null, 11.5)}`);

  add('trw-guu', '320 232', 'ぐうだけでもくうふくのおと。1950ねんのしょうせつに、はらのむしがグウとなったとある。ぐうぐうは、ふかくねむるいびきのおとにもつかう', `
    ${bg(232, '#f3dcc0')}<path d="M160 0H320V232H160Z" fill="#3f4a70"/><path d="M0 186H160V232H0Z" fill="#c9a27c"/><path d="M160 186H320V232H160Z" fill="#2f3858"/><path d="M157 0H163V232H157Z" fill="#b0835a"/>
    ${bust(66, 80, .56, { hair: BK, top: '#e8dfcc', dark: '#cbbfa4', mouth: SAD, brow: WOR })}<path d="M29 142H103V186H29Z" fill="#e8dfcc"/><path d="M90 138H103V186H92Q96 160 90 138Z" fill="#cbbfa4"/>${line('M35 142C22 164 26 176 50 174M97 142C110 164 106 176 82 174', '#cbbfa4', 14)}<circle cx="55" cy="174" r="8" fill="${SK}"/><circle cx="78" cy="174" r="8" fill="${SD}"/>
    ${T(118, 40, 'グウ', 28, RED, 'middle', 700)}${rings(116, 160, RED, 1)}
    ${bookC(130, 118, .7, '#8a6fae', '#6a5290', '')}${T(131, 122, '1950', 9.5, WHITE).replace('9.5px', '11.5px')}
    <path d="M196 14A12 12 0 1 0 208 34A11 11 0 0 1 196 14Z" fill="#f2cf6b"/><circle cx="290" cy="24" r="1.800" fill="#f0e2b0"/><circle cx="230" cy="18" r="1.500" fill="#f0e2b0"/>
    <path d="M168 176H314V194H168Z" fill="#e8dcc0"/><path d="M168 188H314V194H168Z" fill="#c4b594"/><path d="M172 176Q172 156 192 156H214Q228 158 226 176Z" fill="${WHITE}"/>${bust(200, 138, .46, { body: false, eyes: 'shut', hair: BK, mouth: 'M-7 27Q0 23 7 27Q6 36 0 36T-7 27Z', over: '<path d="M-7 27Q0 23 7 27Q6 36 0 36T-7 27Z" fill="#8e3b30"/>' }).replace('scale(0.46)', 'rotate(-14) scale(.46)')}
    <path d="M212 178C214 154 240 148 262 150S312 158 314 178Z" fill="#6a98bd"/><path d="M314 178C312 160 292 152 276 151Q292 162 290 178Z" fill="#4f7b9e"/><path d="M212 178C213 164 220 158 230 154L236 178Z" fill="${WHITE}"/>
    ${T(262, 92, 'ぐうぐう', 24, '#f2cf6b', 'middle', 700)}${line('M226 118Q234 112 232 104', '#f2cf6b', 3)}
    ${T(78, 216, 'おなかの おと', 13)}${T(242, 216, 'いびきの おと', 13, WHITE)}`);

  add('trw-fukumei', '320 224', 'いがくのことばはふくめい。じしょにあるいちばんふるいれいは1774ねん。はらなりともよむ。ちょうしんきできくちょうのおとはちょうおん、グルおんとよぶ', `
    ${bg(224, '#dfc99a')}<path d="M160 0H320V224H160Z" fill="#cfe3e6"/><path d="M0 160H160V224H0Z" fill="#a8764c"/><path d="M0 160H160V166H0Z" fill="#c49468"/>
    <path d="M22 34H146V166H22Z" fill="#2a2924" opacity=".15"/><path d="M16 28H140V160H16Z" fill="#5f7f86"/><path d="M78 34Q50 28 20 33V154Q50 150 78 156Z" fill="#f2e4c0"/><path d="M78 34Q108 28 136 33V154Q108 150 78 156Z" fill="#e8d6aa"/>${line('M78 34V156', '#c4ad7c', 2.5)}${line('M30 44V142M42 44V142M54 44V142M66 44V120M126 44V142', '#a4947a', 2.2, ' stroke-dasharray="7 4"')}<path d="M90 40h24v106h-24z" fill="#f4d58a"/>${[...'ふくめい'].map((c, i) => T(102, 62 + i * 23, c, 19, '#8a3f3a', 'middle', 700)).join('')}
    ${T(78, 20, '1774ねんの ほん', 13)}${tag(78, 184, '「はらなり」とも よむ', null, null, 11.5)}
    <path d="M160 176C180 118 206 104 240 104S302 118 320 170V224H160Z" fill="${SK}"/><path d="M262 107C290 114 306 134 320 170V224H280C296 180 292 136 262 107Z" fill="${SD}"/><path d="M160 192Q240 180 320 192V224H160Z" fill="#6a98bd"/><path d="M160 192Q240 180 320 192V200Q240 188 160 200Z" fill="#4f7b9e"/><ellipse cx="240" cy="166" rx="3.500" ry="4.500" fill="#c98d63"/>
    ${line('M320 52C296 60 304 116 272 132', '#4f6f8c', 6)}<circle cx="264" cy="138" r="16" fill="#8496a0"/><circle cx="263" cy="137" r="12.500" fill="#c3ced3"/><circle cx="261" cy="135" r="6" fill="${WHITE}"/>
    ${line('M238 126Q230 137 238 148M227 119Q215 137 227 155', RED, 3.8)}${tag2(230, 42, 'ちょうしんきで きく', 'ちょうの おと', 134, 12)}${tag2(214, 82, 'ちょうおん', '（グルおん）', 92, 12.5)}`);

  add('trw-borbo', '320 244', 'えいごのいがくのことばはボルボリグムス。こだいギリシャごのゴロゴロなるというどうしからきていて、おなかのおとをまねてつくられたとかんがえられている', `
    ${bg(244, '#cfe3ea')}<path d="M0 170H168V244H0Z" fill="#dccb9f"/><path d="M168 0H320V244H168Z" fill="#7f5f49"/><path d="M168 170H320V244H168Z" fill="#a8825c"/><path d="M4 30L80 8L156 30V38H4Z" fill="#efe6d2"/><path d="M20 30L80 13L140 30Z" fill="#d6c7a6"/>${[18, 142].map(x => `<path d="M${x - 9} 44h18v126h-18z" fill="#efe6d2"/><path d="M${x + 2} 44h7v126h-7z" fill="#d6c7a6"/><path d="M${x - 13} 38h26v7h-26zM${x - 12} 164h24v7h-24z" fill="#e2d5b8"/>`).join('')}
    ${bust(80, 82, .46, { hair: '#8a6449', top: '#f6f0e2', dark: '#d9ceb6', mouth: SAD, brow: WOR, beard: '<path d="M-49 6C-50 40 -30 66 0 68S50 40 49 6C42 18 32 20 22 20Q0 14 -22 20C-32 20 -42 18 -49 6Z" fill="#8a6449"/>' })}<path d="M50 136H110L120 201H40Z" fill="#f6f0e2"/><path d="M98 130L110 136L120 201H101Q106 160 98 130Z" fill="#d9ceb6"/>${line('M56 122C70 150 94 164 114 174', '#6a98bd', 8)}<ellipse cx="78" cy="160" rx="14" ry="10" fill="${SK}"/>${line('M52 134C38 154 48 166 68 164M108 134C122 154 112 166 92 164', SD, 11)}
    ${T(84, 189, 'ゴロゴロ', 19, RED, 'middle', 700)}${rings(124, 152, RED, .9)}
    ${arrow(196, 116, 90, 40, '#e09d62', 9)}
    <path d="M206 48H308V170H206Z" fill="#2a2924" opacity=".2" transform="translate(4 4)"/><path d="M204 46H304Q308 46 308 50V168H204Z" fill="#3f6f5b"/><path d="M204 46H214V168H204Z" fill="#2f5545"/><path d="M208 160H308V168H208Z" fill="${WHITE}"/><path d="M217 56H305V152H217Z" fill="none" stroke="#c9a85a" stroke-width="2"/>
    ${T(261, 92, 'borborygmus', 11.5, '#f3dc97', 'middle', 700)}${T(261, 112, 'ボルボリグムス', 11.5, WHITE)}${stomach(262, 134, .3)}
    ${T(84, 214, 'こだい ギリシャごの', 12.5)}${T(84, 230, '「ゴロゴロ なる」', 12.5)}${T(243, 26, 'えいごの いがくの ことば', 11.5, WHITE)}${T(246, 198, '1700ねんだいの', 12.5)}${T(246, 214, 'はじめから', 12.5)}`);

  add('trw-stetho', '320 240', 'ちょうしんきのえいごステトスコープは、ギリシャごのむねとみるから。むねのおとをみるどうぐ', `
    ${room(240, 206, '#dfe9dc', '#c9b48e')}
    ${[[14, '#f3cdbd'], [116, '#c9dfe8']].map(([x, c]) => `<rect x="${x + 2}" y="17" width="80" height="78" rx="8" fill="#2a2924" opacity=".12"/><rect x="${x}" y="14" width="80" height="78" rx="8" fill="${c}"/>`).join('')}
    <path d="M36 50C30 34 40 26 48 26H60C68 26 78 34 72 50Z" fill="#6a98bd"/><path d="M62 26C70 27 77 36 72 50H62Q68 36 62 26Z" fill="#4f7b9e"/><path d="M54 46C44 39 46 31 50 31Q53 31 54 34.500Q55 31 58 31C62 31 64 39 54 46Z" fill="${RED}"/>${T(54, 66, 'stēthos', 12.5)}${T(54, 84, 'むね', 14, '', 'middle', 700)}
    <path d="M130 40Q156 18 182 40Q156 60 130 40Z" fill="${WHITE}"/><circle cx="156" cy="39" r="10" fill="#8a5b38"/><circle cx="156" cy="39" r="5" fill="${INK}"/><circle cx="153" cy="36" r="2" fill="${WHITE}"/>${line('M130 40Q156 18 182 40', HR, 3.5)}${T(156, 66, 'skopos', 12.5)}${T(156, 84, 'みる', 14, '', 'middle', 700)}
    ${line('M105.500 49V59M100.500 54H110.500', '#c97f3e', 4)}${arrow(222, 54, 90, 18, '#c97f3e', 8)}${tag2(268, 54, 'ステト', 'スコープ', 80, 14)}
    ${bust(92, 142, .5, { top: '#e5b844', dark: '#c99a35' })}<path d="M59 202H125V206H59Z" fill="#e5b844"/>
    ${bust(232, 138, .54, lab({ hair: BK, style: 'long', look: -7 }))}<path d="M196 202H268V206H196Z" fill="${COAT}"/>
    ${line('M204 142C196 172 206 176 212 178C222 176 250 178 260 142', '#4f6f8c', 4)}${line('M212 178C200 206 176 172 152 186S118 196 104 194', '#4f6f8c', 4)}${line('M202 200C180 206 150 210 122 196', COAT, 13)}<circle cx="100" cy="193" r="9" fill="#8496a0"/><circle cx="99" cy="192" r="6.500" fill="#c3ced3"/><circle cx="114" cy="195" r="7" fill="${SD}"/>${line('M84 186Q78 193 84 200M76 182Q67 193 76 204', RED, 3)}
    <path d="M0 206H320V240H0Z" fill="#c9b48e"/>${T(160, 228, 'むねの おとを「みる」 どうぐ', 14)}`);

  add('trw-look', '320 238', 'えほんやまんがで、おなかがなるばめんのもじをさがす。グー、ぐうぐう、ゴロゴロ、キュルルのどれがおおいか、よそうしてからくらべる', `
    ${bg(238, '#c9a27c')}${line('M0 56H320M0 118H320M0 180H320', '#b58d66', 2)}
    <path d="M22 34L302 34L312 204H12Z" fill="#2a2924" opacity=".16"/><path d="M20 28H300V196H20Z" fill="#4f7fa8"/><path d="M160 34Q92 26 26 32V188Q92 182 160 192Z" fill="${WHITE}"/><path d="M160 34Q228 26 294 32V188Q228 182 160 192Z" fill="#f6eed8"/>${line('M160 34V192', '#cdbb98', 3)}
    <path d="M34 42H150V178H34Z" fill="#dfe9dc"/><path d="M34 146H150V178H34Z" fill="#d8bd97"/><path d="M170 42H226V104H170Z" fill="#f3dcc0"/><path d="M232 42H286V104H232Z" fill="#cfe3ea"/><path d="M170 112H286V178H170Z" fill="#e3dce8"/>
    <defs><clipPath id="f-trw-look-x"><path d="M34 42H150V178H34ZM170 42H226V104H170ZM232 42H286V104H232ZM170 112H286V178H170Z"/></clipPath></defs><g clip-path="url(#f-trw-look-x)">${bust(76, 112, .5, { top: '#6a98bd', brow: WOR, mouth: SAD })}${g(198, 93, .5, `${bowl(0, 0, 1.6)}`)}${mushi(258, 92, .42, 'green')}<path d="M150 200C160 150 196 142 232 144S290 160 296 200Z" fill="#e5b844"/><path d="M250 146C280 152 292 172 296 200H262Q270 166 250 146Z" fill="#c99a35"/></g>
    ${T(120, 74, 'グー', 24, RED, 'middle', 700)}<circle cx="120" cy="66" r="25" fill="none" stroke="${RED}" stroke-width="3.500"/>${T(198, 66, 'ぐうぐう', 13, '#4f7fa8', 'middle', 700)}${T(259, 60, 'ゴロゴロ', 12, '#477d63', 'middle', 700)}${T(228, 136, 'キュルル', 20, '#8371b3', 'middle', 700)}
    
    ${T(160, 224, 'どれが おおい？ よそうして くらべよう', 14)}`);

  // ---------- じかん ----------
  add('trt-cummings', '320 240', 'きまったじかんにしょくじをする10にんでは、グレリンがまいしょくのちょくぜんにやく2ばいにあがり、しょくご1じかんいないにさがった', `
    ${bg(240, '#fbe3c4')}<path d="M96 0H190V240H96Z" fill="#cfe6ef"/><path d="M190 0H320V240H190Z" fill="#46527c"/><path d="M0 170H320V240H0Z" fill="#c9a27c"/><path d="M190 170H320V240H190Z" fill="#8f7462"/><path d="M0 168H320V173H0Z" fill="${WHITE}"/>
    <circle cx="24" cy="92" r="12" fill="#f2b45f"/><circle cx="143" cy="50" r="12" fill="#f2cf6b"/><path d="M296 42A12 12 0 1 0 308 62A11 11 0 0 1 296 42Z" fill="#f2cf6b"/>${[[210, 60], [270, 48], [282, 96], [206, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="#f0e2b0"/>`).join('')}
    <path d="${ghr(166, 38, 0, 320, [66, 138, 230], 16)}V168H0Z" fill="#8f78bf" opacity=".32"/>${line(ghr(166, 38, 0, 320, [66, 138, 230], 16), '#8f78bf', 4.5)}${line('M0 128H320', WHITE, 1.6, ' stroke-dasharray="3 5"')}
    ${[[66, 'あさ', '#e5b844', INK], [138, 'ひる', '#e09d62', INK], [230, 'よる', '#c9634e', WHITE]].map(([x, n, c, f], i) => `<circle cx="${x}" cy="90" r="4.500" fill="${WHITE}" stroke="#8f78bf" stroke-width="2"/>${T(x, 78, '2ばい', 13, i === 2 ? WHITE : INK, 'middle', 700)}${shadow(x, 201, 26, 5)}<ellipse cx="${x}" cy="196" rx="25" ry="8" fill="${WHITE}"/><ellipse cx="${x}" cy="195" rx="18" ry="5" fill="#e4ddcc"/>${[`<path d="M${x - 14} 194Q${x - 16} 178 ${x - 8} 178H${x + 8}Q${x + 16} 178 ${x + 14} 194Z" fill="#c98548"/><path d="M${x - 11} 193Q${x - 12} 181 ${x - 7} 181H${x + 7}Q${x + 12} 181 ${x + 11} 193Z" fill="#f3dcb0"/><path d="M${x - 5} 183h10v7h-10z" fill="#f2cf6b"/>`, `<path d="M${x} 176Q${x + 5} 176 ${x + 15} 192Q${x + 14} 197 ${x} 197T${x - 15} 192Q${x - 5} 176 ${x} 176Z" fill="${WHITE}"/><path d="M${x + 3} 177Q${x + 7} 180 ${x + 15} 192Q${x + 14} 197 ${x} 197Q${x + 10} 192 ${x + 3} 177Z" fill="#dcd8cc"/><path d="M${x - 5} 187h10v10h-10z" fill="#3f4a42"/>`, `<path d="M${x - 18} 194C${x - 18} 180 ${x} 178 ${x + 2} 194Z" fill="${WHITE}"/><path d="M${x - 4} 195C${x - 6} 184 ${x + 18} 182 ${x + 19} 195Z" fill="#a8623c"/>`][i]}${T(x, 220, n, 14, f)}`).join('')}
    ${tag(39, 151, 'グレリン', 55, 104, 12)}${tag(212, 26, 'ごはんの まえに やく 2ばい', null, null, 12)}`);
})();
