// 場面の図：いきもの（どんぐりの話：しぶい・むかし・なまえ、ミミズのきほん）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, drop, person, add } = window.AHA_SCENE;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const dots = (c, l) => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const P = (c, d) => `<path d="${d}" fill="${c}"/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})">${svg}</g>`;
  const put = (x, y, s, svg, cx, cy, r = 0, f = 1) => at(x, y, s, `<g transform="translate(${-cx} ${-cy})">${svg}</g>`, r, f);
  const paint = (svg, l) => l.reduce((a, [p, q]) => a.replaceAll(p, q), svg);
  const f1 = n => +n.toFixed(1);
  // くりかえす絵。def で入れて use で置く
  const def = (n, svg) => `<defs><g id="f-${n}-x">${svg}</g></defs>`;
  const use = (n, x, y, s, r = 0) => `<use href="#f-${n}-x" transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})"/>`;

  // ---------- どんぐり（duet の図と おなじ形） ----------
  const nut = (w, h) => `<path d="M${-w} 0C${-w - 1} ${f1(h * 0.5)} ${f1(-w * 0.5)} ${f1(h * 0.88)} 0 ${h}C${f1(w * 0.5)} ${f1(h * 0.88)} ${w + 1} ${f1(h * 0.5)} ${w} 0Z" fill="#c98a4e"/><path d="M${f1(w * 0.3)} 0H${w}C${w + 1} ${f1(h * 0.5)} ${f1(w * 0.5)} ${f1(h * 0.88)} 0 ${h}C${f1(w * 0.3)} ${f1(h * 0.7)} ${f1(w * 0.45)} ${f1(h * 0.4)} ${f1(w * 0.3)} 0Z" fill="#a4682f"/><path d="M-2.500 ${h - 2}L0 ${h + 8}L2.500 ${h - 2}Z" fill="#7a4c26"/>${line(`M${f1(-w * 0.62)} 14C${f1(-w * 0.66)} ${f1(h * 0.34)} ${f1(-w * 0.5)} ${f1(h * 0.54)} ${f1(-w * 0.34)} ${f1(h * 0.68)}`, '#ecc393', 5)}`;
  const cup = (w, h) => `<path d="M${-w} 6C${-w} ${f1(-h * 0.8)} ${f1(-w * 0.5)} ${-h} 0 ${-h}S${w} ${f1(-h * 0.8)} ${w} 6Q0 18 ${-w} 6Z" fill="#96755a"/><path d="M${f1(w * 0.2)} ${f1(-h * 0.98)}C${f1(w * 0.7)} ${f1(-h * 0.9)} ${w} ${f1(-h * 0.7)} ${w} 6Q${f1(w * 0.5)} 13 ${f1(w * 0.1)} 12C${f1(w * 0.6)} -4 ${f1(w * 0.5)} ${f1(-h * 0.6)} ${f1(w * 0.2)} ${f1(-h * 0.98)}Z" fill="#75573f"/>`;
  const stem = h => line(`M0 ${-h + 2}C0 ${-h - 8} 2 ${-h - 12} 7 ${-h - 16}`, '#6b4a35', 6);
  const scales = `${stem(28)}${cup(33, 30)}${[[-24, -2], [-12, 3], [0, 5], [12, 3], [24, -2], [-20, -14], [-7, -10], [7, -10], [20, -14], [-12, -23], [0, -22], [12, -23]].map(([x, y]) => `<path d="M${x - 5} ${y - 3}Q${x} ${y + 6} ${x + 5} ${y - 3}Z" fill="${x > 9 ? '#a58163' : '#c2a283'}"/>`).join('')}`;
  const NUT = `${P('#dcb98c', 'M-27 1C-20 -11 20 -11 27 1Z')}${nut(27, 62)}`;
  const ACN = `${nut(27, 62)}${scales}`;
  const SHIMA = `${nut(27, 62)}${stem(28)}${cup(33, 30)}${line('M-31 -4Q0 11 31 -4M-28 -13Q0 0 28 -13M-22 -21Q0 -10 22 -21', '#d0b495', 3.4)}`;
  const HIGE = `${nut(36, 60)}${P('#8a6950', 'M-46 4C-44 -26 -22 -34 0 -34S44 -26 46 4Q0 20 -46 4Z')}${Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (1.08 - i / 14 * 1.16), l = 54 + (i % 2) * 6, c = Math.cos(a), s = Math.sin(a); return `<path d="M${f1(c * 34 - s * 6)} ${f1(-s * 24 - c * 6)}L${f1(c * l)} ${f1(-s * l * .68 - 6)}L${f1(c * 34 + s * 6)} ${f1(-s * 24 + c * 6)}Z" fill="${i < 9 ? '#96755a' : '#75573f'}"/>`; }).join('')}`;

  // ---------- は・き・つち ----------
  const leaf = (x, y, r, c, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -20C14 -10 12 12 0 24C-12 12 -14 -10 0 -20Z" fill="${c}"/><path d="M0 -20C14 -10 12 12 0 24Z" fill="#2a2924" opacity=".12"/><path d="M0 -14V30" stroke="#f6e2b8" stroke-width="1.800" opacity=".8"/></g>`;
  const FALL = ['#c9834a', '#dba548', '#b5673f', '#d6975a', '#c4903a'];
  const pile = (x, y, w, n, s = .7, k = 0) => Array.from({ length: n }, (_, i) => { const t = n > 1 ? i / (n - 1) * 2 - 1 : 0; return leaf(f1(x + t * w), f1(y - (1 - t * t) * 7 + (i % 2) * 5), 62 + (i * 47 + k * 31) % 60, FALL[(i + k) % 5], s); }).join('');
  const oak = (x, y, s, c = '#8fae5a', d = '#6f9148', n = '') => at(x, y, s, `${P('#7d5a42', 'M-12 0C-6 -20 -8 -40 -8 -60H10C8 -40 8 -18 16 0Z')}${P('#5f4232', 'M2 -60H10C8 -40 8 -18 16 0H4Z')}${dots(d, [[-34, -74, 24], [34, -72, 25], [0, -66, 26]])}${dots(c, [[-28, -92, 26], [6, -106, 30], [36, -90, 24], [0, -80, 24]])}${n ? [[-40, -84], [-18, -100], [8, -116], [32, -100], [44, -76], [-6, -78], [18, -86], [-26, -68]].slice(0, n[1]).map(([a, b]) => use(n[0], a, b, .2)).join('') : ''}`);
  const soil = (y, h, top = '#7fae5e') => `<path d="M0 ${y}Q90 ${y - 7} 180 ${y - 2}T320 ${y - 4}V${h}H0Z" fill="#a37a56"/><path d="M0 ${y}Q90 ${y - 7} 180 ${y - 2}T320 ${y - 4}V${y + 5}Q240 ${y + 8} 160 ${y + 5}T0 ${y + 9}Z" fill="${top}"/>`;

  // ザリガニ（crayfish-basics と おなじ）
  const CRAY = '<path d="M-7 -44C-14 -74 -20 -96 -6 -116M7 -44C14 -74 14 -96 24 -118" stroke="#a83d31" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M-5 -46L-9 -64M5 -46L9 -64" stroke="#a83d31" stroke-width="2.5" stroke-linecap="round"/><path d="M18 -14L52 -22L72 -6" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 -2L56 -2L76 14" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 10L54 18L70 38" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 20L46 36L58 58" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="scale(-1 1)"><path d="M18 -14L52 -22L72 -6" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 -2L56 -2L76 14" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 10L54 18L70 38" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 20L46 36L58 58" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M22 -30L46 -36L56 -56" stroke="#a83d31" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 -54C36 -72 38 -96 54 -114C60 -104 60 -94 58 -84C62 -88 66 -96 72 -104C80 -88 78 -66 68 -54C62 -48 52 -48 46 -54Z" fill="#d5604c"/><path d="M68 -54C62 -48 52 -48 46 -54C44 -58 42 -62 41 -67C52 -58 66 -70 72 -104C80 -88 78 -66 68 -54Z" fill="#b04335"/><path d="M45 -74Q45 -88 52 -98" stroke="#f0a898" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="scale(-1 1)"><path d="M22 -30L46 -36L56 -56" stroke="#a83d31" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 -54C36 -72 38 -96 54 -114C60 -104 60 -94 58 -84C62 -88 66 -96 72 -104C80 -88 78 -66 68 -54C62 -48 52 -48 46 -54Z" fill="#d5604c"/><path d="M68 -54C62 -48 52 -48 46 -54C44 -58 42 -62 41 -67C52 -58 66 -70 72 -104C80 -88 78 -66 68 -54Z" fill="#b04335"/><path d="M45 -74Q45 -88 52 -98" stroke="#f0a898" stroke-width="4" fill="none" stroke-linecap="round"/></g><path d="M0 78L-34 88C-38 102 -28 110 -18 108L-4 86ZM0 78L34 88C38 102 28 110 18 108L4 86Z" fill="#b04335"/><path d="M-11 80C-16 98 -10 112 0 112S16 98 11 80Z" fill="#d5604c"/><path d="M-26 92l-3 12M26 92l3 12M0 90V106" stroke="#8e3026" stroke-width="2" stroke-linecap="round"/><path d="M-14 68Q0 62 14 68L17 79Q0 87 -17 79Z" fill="#c4523f"/><path d="M4.9 65L14 68L17 79Q9.8 83 4.9 83Z" fill="#a83d31"/><path d="M-15.7 58.5Q0 52.5 15.7 58.5L18.7 69.5Q0 77.5 -18.7 69.5Z" fill="#d5604c"/><path d="M5.5 55.5L15.7 58.5L18.7 69.5Q10.99 73.5 5.5 73.5Z" fill="#a83d31"/><path d="M-17.4 49Q0 43 17.4 49L20.4 60Q0 68 -20.4 60Z" fill="#c4523f"/><path d="M6.1 46L17.4 49L20.4 60Q12.18 64 6.1 64Z" fill="#a83d31"/><path d="M-19.1 39.5Q0 33.5 19.1 39.5L22.1 50.5Q0 58.5 -22.1 50.5Z" fill="#d5604c"/><path d="M6.7 36.5L19.1 39.5L22.1 50.5Q13.37 54.5 6.7 54.5Z" fill="#a83d31"/><path d="M-20.8 30Q0 24 20.8 30L23.8 41Q0 49 -23.8 41Z" fill="#c4523f"/><path d="M7.3 27L20.8 30L23.8 41Q14.56 45 7.3 45Z" fill="#a83d31"/><path d="M-22.5 20.5Q0 14.5 22.5 20.5L25.5 31.5Q0 39.5 -25.5 31.5Z" fill="#d5604c"/><path d="M7.9 17.5L22.5 20.5L25.5 31.5Q15.75 35.5 7.9 35.5Z" fill="#a83d31"/><path d="M-26 20C-30 -8 -22 -36 0 -52C22 -36 30 -8 26 20Q0 32 -26 20Z" fill="#d5604c"/><path d="M6 -47C24 -34 30 -8 26 20Q14 26 2 26C18 6 18 -24 6 -47Z" fill="#b04335"/><path d="M-22 -4Q0 12 22 -4" stroke="#8e3026" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-17 -16Q-14 -28 -6 -36" stroke="#f0a898" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-14" cy="-38" r="5" fill="#3a3833"/><circle cx="-15.6" cy="-39.8" r="1.7" fill="#fffdf8"/><circle cx="14" cy="-38" r="5" fill="#3a3833"/><circle cx="12.4" cy="-39.8" r="1.7" fill="#fffdf8"/>';
  const PIG = '<ellipse cx="0" cy="-8" rx="23" ry="14" fill="#edb8b4"/><path d="M-21 -2Q0 10 21 -2Q14 6 0 6T-21 -2Z" fill="#d99a97"/><path d="M-14 0h6v11h-6zM8 0h6v11h-6z" fill="#d99a97"/><circle cx="-19" cy="-13" r="11" fill="#f2c6c2"/><path d="M-27 -21L-25 -29L-19 -23ZM-16 -23L-9 -27L-11 -19Z" fill="#d99a97"/><ellipse cx="-23" cy="-10" rx="5" ry="4" fill="#d99a97"/><circle cx="-25" cy="-10" r="1" fill="#a86c6c"/><circle cx="-21" cy="-10" r="1" fill="#a86c6c"/><circle cx="-24" cy="-17" r="1.300" fill="#3a3833"/><circle cx="-15" cy="-17" r="1.300" fill="#3a3833"/><path d="M22 -12q6 -4 4 2t4 2" stroke="#d99a97" stroke-width="2" fill="none" stroke-linecap="round"/>';
  const uses = (n, l, s) => l.map(([x, y, r = 0, k = s]) => use(n, x, y, k, r)).join('');
  const cap = (y, s, z = 14) => tag(160, y, s, null, null, z);
  const lab = (x, y, s, z = 13) => tag(x, y, s, null, null, z);
  // じょうもんの どき（acorn-history と おなじ）。そこの まんなかが (0, 0)、たかさ 64
  const POT = put(0, 0, 1, `${P('#b8734e', 'M234 118H286L280 136Q284 164 270 172H250Q236 164 240 136Z')}${P('#965636', 'M272 118H286L280 136Q284 164 270 172H260Q276 150 272 118Z')}${P('#b8734e', 'M232 120l6 -10l8 7l8 -9l8 8l8 -8l8 9l6 -5l4 8Z')}${line('M240 138q5 -6 10 0t10 0t10 0t9 0M241 150q5 -6 10 0t10 0t10 0t8 0', '#e0a882', 2.8)}`, 260, 172);
  const FIRE = put(0, 0, 1, `${P('#e09d62', 'M242 188C236 176 246 170 244 158C256 164 256 172 262 162C268 168 266 178 274 172C280 180 278 186 276 188Z')}${P('#f2cf6b', 'M250 188C248 180 254 178 256 170C262 176 268 180 266 188Z')}${line('M240 189L278 186M242 185L276 190', '#5a4030', 5)}`, 260, 190);
  const steam = (x, y, s = 1) => at(x, y, s, line('M-10 0q-6 -8 0 -16t0 -16M10 0q-6 -8 0 -16t0 -16', WHITE, 3.6, ' opacity=".9"'));
  // たてあなの いえ：そこの まんなかが (0, 0)
  const HUT = `${P('#b8935a', 'M0 -68L62 0H-62Z')}${P('#96744a', 'M0 -68L62 0H16Z')}${line('M-10 -78L4 -58M10 -78L-4 -58', '#7a5638', 4)}${line('M-18 -42L-42 -4M-6 -52L-22 -2M18 -42L40 -4', '#d6b67e', 2.4)}${P('#5a4030', 'M-14 0Q-12 -24 0 -26T14 0Z')}`;
  const JO = { top: '#c9a26a', bottom: '#a87c50', hair: '#3a2f2a' };
  const arms = (c, a, b, skin = '#f3cfae') => { const p = [a, b].map((q, i) => q && [i ? 6 : -6, ...q]).filter(Boolean); return p.map(([x, X, Y]) => `<path d="M${x} -21.500L${X} ${Y}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${X}" cy="${Y}" r="1.900" fill="${skin}"/>`).join(''); };
  const COAL = [['#c98a4e', '#4a443f'], ['#a4682f', '#2f2b28'], ['#ecc393', '#857b72'], ['#7a4c26', '#262220'], ['#dcb98c', '#5d554e']];
  const stones = (c, l) => l.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * .7)}" fill="${c}"/>`).join('');
  // まるた・いたの ゆか
  const planks = (y, h, c, d, l) => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="5" fill="${l}"/>${line(`M0 ${y + 30}H320`, d, 1.5)}`;

  // ---------- しぶい（みてみよう） ----------
  {
    const glass = (x, y, w, w2, rim) => `${shadow(x, y + 104, 46, 5, .2)}<path d="M${x - 38} ${y}H${x + 38}L${x + 30} ${y + 104}H${x - 30}Z" fill="#e4f1f3" opacity=".8"/><path d="M${x - 36} ${y + 28}H${x + 36}L${x + 30} ${y + 102}H${x - 30}Z" fill="${w}"/><ellipse cx="${x}" cy="${y + 28}" rx="36" ry="5" fill="${w2}"/>${uses('dgt-look-n', [[x - 4, y + 91, 82], [x + 5, y + 91, -83], [x + 8, y + 75, 74]], .35)}${line(`M${x - 38} ${y}L${x - 30} ${y + 104}H${x + 30}L${x + 38} ${y}`, rim, 3)}${line(`M${x - 28} ${y + 12}L${x - 23} ${y + 76}`, WHITE, 4, ' opacity=".8"')}`;
    add('dgt-look', '320 236', 'どんぐりを ぬるい みずに つけて おき、みずの いろが かわるか みる。のまない', `${def('dgt-look-n', NUT)}${room(236, 160, '#dfe8d8', '#c9a27c')}<rect x="222" y="12" width="84" height="86" rx="4" fill="${WHITE}"/><path d="M228 18H261V92H228ZM267 18H300V92H267Z" fill="#b9dce6"/>
      ${person(258, 218, 3.9, { legs: false, top: '#5f9f7f', long: true, mouth: 'M-1.300 -27Q0 -26.200 1.300 -27' })}${planks(160, 236, '#c9a27c', '#b58c64', '#dcb98f')}
      ${glass(56, 76, '#c4e3ec', '#e2f3f7', '#8fa9b0')}${glass(166, 76, '#cfa56a', '#e2c08c', '#8fa9b0')}${arrow(121, 128, 90, 18, '#c97f3e', 9)}
      ${lab(56, 54, 'さいしょ')}${lab(166, 54, 'つぎの ひ')}${lab(262, 196, 'のまない')}${cap(218, 'みずの いろは かわるかな')}`);
  }

  // ---------- むかしの ごはん ----------
  {
    // 16・15・16・15…の 10れつで ちょうど 155こ
    const pr = n => Array.from({ length: n }, (_, j) => `<use href="#f-dgh-pit-p-x" x="${f1((j - (n - 1) / 2) * 18.6)}"/>`).join('');
    const pits = Array.from({ length: 10 }, (_, i) => { return use(i % 2 ? 'dgh-pit-o' : 'dgh-pit-e', 160, f1(84 + i * 11.6 + i * i * .22), +(.66 + i * .04).toFixed(2)); }).join('');
    add('dgh-pit', '320 262', 'やく8000ねんまえの ひがしみょう いせき。どんぐりを ためた あなが 155こ みつかった', `<defs><g id="f-dgh-pit-p-x"><ellipse cy="-1" rx="8.400" ry="5.800" fill="#d9b98c"/><ellipse rx="7.400" ry="5" fill="#5a3f2c"/><path d="M-6 1.500Q-4 -2 0 -1.500T6 1.500Q3 4.800 0 4.800T-6 1.500Z" fill="#c98a4e"/><path d="M-3 1.500l2 2M2 .5l2 2" stroke="#7a4c26" stroke-width="1"/></g></defs>${def('dgh-pit-e', pr(16))}${def('dgh-pit-o', pr(15))}${bg(262, '#cfe3dc')}${cloud(286, 26, .7)}<path d="M0 58Q70 34 150 46T320 36V90H0Z" fill="#a9c7a0"/>${at(56, 66, .62, HUT)}
      <path d="M0 66Q90 60 180 64T320 60V262H0Z" fill="#b98f63"/><path d="M0 66Q90 60 180 64T320 60V68Q180 72 0 74Z" fill="#8fb870"/><path d="M50 76H270L322 224H-2Z" fill="#a87d54"/>${pits}
      ${person(284, 100, 1.15, { ...JO, long: true })}${person(26, 118, 1.15, JO)}${lab(170, 30, 'あなが 155こ', 15)}${cap(244, 'やく8000ねんまえの あな')}`);
  }

  {
    const rows = [0, 1, 2, 3, 4, 5, 6].map(i => { const y = 122 + i * 14, a = 58 - i * 1.4; return Array.from({ length: 9 }, (_, j) => `<path d="M${f1(150 - a + j * a * 2 / 9)} ${y}q${f1(a / 9)} ${(j + i) % 2 ? -5 : 4} ${f1(a * 2 / 9)} 0" stroke="${j > 6 ? '#8f6a42' : (j + i) % 2 ? '#dcb884' : '#a67c4e'}" stroke-width="6"/>`).join(''); }).join('');
    add('dgh-basket', '320 262', 'たかさ 80センチより おおきい かごに どんぐりを いれて、みずに つけて ためたらしい', `${def('dgh-basket-n', NUT)}${bg(262, '#cfe3dc')}<path d="M0 110Q80 78 170 96T320 80V170H0Z" fill="#a9c7a0"/>${at(38, 128, .56, HUT)}
      <path d="M0 152H320V262H0Z" fill="#a37a56"/><path d="M0 152H320V160H0Z" fill="#8fb870"/>${stones('#8f6947', [[20, 200, 8], [52, 238, 6], [304, 214, 7], [270, 246, 6], [36, 176, 5]])}
      <path d="M66 152H236C232 200 226 224 214 226H88C76 224 70 200 66 152Z" fill="#6b4a35"/><path d="M71 172H231C228 204 222 220 212 222H90C80 220 74 204 71 172Z" fill="#8fc0cf"/>
      ${P('#7a5532', 'M92 114Q150 100 208 114V122H92Z')}${uses('dgh-basket-n', [[104, 112, 84], [130, 104, 70], [156, 104, 96], [180, 106, 82], [204, 108, 100], [118, 110, 95], [144, 110, 80], [170, 112, 88], [196, 113, 78]], .36)}
      ${P('#c39a62', 'M90 116H210C210 160 206 200 196 216H104C94 200 90 160 90 116Z')}${P('#a67c4e', 'M184 116H210C210 160 206 200 196 216H174Q186 170 184 116Z')}<g fill="none" stroke-linecap="round">${rows}</g>${line('M90 117Q150 126 210 117', '#8a6238', 7)}${line('M90 115Q150 124 210 115', '#d9b57c', 3)}
      <path d="M71 172H231C228 204 222 220 212 222H90C80 220 74 204 71 172Z" fill="#8fc0cf" opacity=".45"/>${line('M74 174q8 -4 16 0M212 174q8 -4 16 0', '#e2f1f4', 2.6)}
      ${shadow(274, 157, 22, 3, .2)}${person(274, 156, 2.7, { ...JO, long: true, arm: arms('#b58c54', [-15, -16], [9, -13]) })}
      ${line('M246 122V216M241 122H251M241 216H251', WHITE, 2.6)}<g class="lb"><rect x="254" y="180" width="62" height="20" rx="10" fill="${WHITE}"/>${T(285, 194.5, '80センチ', 12)}</g>${cap(244, 'おおきな かごに いれて')}`);
  }

  add('dgh-aku', '320 256', 'しぶい どんぐりを、みずに さらしたり、きの はいや おゆを つかったり して たべられる ように した', `${def('dgh-aku-n', NUT)}${bg(256, '#7d5f47')}<path d="M0 0H320L300 136H20Z" fill="#a37f58"/>${line('M60 0L70 136M120 0L124 136M200 0L196 136M260 0L250 136', '#8f6d49', 5)}${line('M6 40H314M12 88H308', '#c2a072', 2.5)}<path d="M0 134H320V256H0Z" fill="#c29b6e"/><path d="M0 134H320V140H0Z" fill="#d6b388"/><ellipse cx="164" cy="182" rx="92" ry="17" fill="#a87f55"/>
    ${shadow(38, 182, 30, 5, .2)}${at(36, 118, .86, NUT)}${dots('#8a6a9c', [[26, 128, 3.4], [41, 136, 3.4], [30, 147, 3.4], [44, 154, 3.2], [36, 164, 2.8]])}
    ${P('#c9a070', 'M86 136H150Q148 174 132 180H104Q88 174 86 136Z')}${P('#a87c50', 'M132 136H150Q148 174 132 180H118Q134 168 132 136Z')}<ellipse cx="118" cy="136" rx="32" ry="8" fill="#a9d3e2"/>${uses('dgh-aku-n', [[112, 134, 70], [138, 136, 96]], .24)}${line('M94 136q5 -3 10 0', '#e2f1f4', 2.4)}
    ${at(198, 192, .94, FIRE)}${at(198, 172, .9, POT)}${steam(198, 106, .8)}<ellipse cx="236" cy="190" rx="13" ry="5" fill="#8f6947"/>${P('#d8d5cd', 'M225 188Q232 176 238 177T247 188Q236 193 225 188Z')}
    ${shadow(284, 184, 32, 5, .2)}${P('#8a6040', 'M252 172H316L306 184H262Z')}${P('#b98a5c', 'M250 169H318V174H250Z')}${[[266, 160], [284, 160], [302, 160], [275, 146], [293, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#b98f66"/><circle cx="${x - 2}" cy="${y - 2}" r="7.500" fill="#d3ae84"/>`).join('')}
    ${arrow(82, 122, 90, 11, '#f2cf6b', 8)}${arrow(260, 122, 90, 14, '#f2cf6b', 8)}
    ${lab(38, 206, 'しぶい')}${lab(160, 212, 'しぶを ぬく')}${lab(280, 206, 'おだんご')}${lab(110, 58, 'みず', 12)}${lab(206, 58, 'きの はいと おゆ', 12)}${line('M110 70V122', WHITE, 1.6)}${cap(238, 'くふうして たべられる ように')}`);

  add('dgh-nara', '320 250', '1960ねんに ふくしまで ほりだされた まっくろな どんぐりは、775ねんごろの ものだった', `${def('dgh-nara-n', paint(NUT, COAL))}${bg(250, '#cfe3ea')}${cloud(60, 26, .8)}<path d="M0 74L46 40L90 66L142 30L214 70L320 48V110H0Z" fill="#9dbb9a"/><path d="M0 92H320V250H0Z" fill="#b98f63"/><path d="M0 92H320V100H0Z" fill="#8fb870"/><path d="M0 206H320V250H0Z" fill="#8f6947"/>${stones('#a37a56', [[18, 128, 7], [302, 190, 8], [300, 126, 5], [20, 186, 6]])}
    ${person(250, 164, 2.9, { legs: false, top: '#8a9a5f', arm: arms('#75854d', [-20, -11], [10, -10]) })}${P('#e5c67a', 'M210 68Q214 32 250 32T290 68Z')}${P('#c9a653', 'M196 65Q250 75 304 65Q306 73 250 75T196 65Z')}
    <path d="M34 112H206C204 160 194 200 176 204H66C46 200 38 160 34 112Z" fill="#6b4a35"/><path d="M34 112H48C52 160 62 196 82 204H66C46 200 38 160 34 112Z" fill="#553827"/>${P('#b98f63', 'M210 130H320V206H176C194 200 204 170 206 130Z')}
    ${uses('dgh-nara-n', [[78, 192, 84], [110, 194, 96], [140, 192, 80], [172, 192, 98], [70, 176, 100], [98, 178, 78], [128, 178, 92], [158, 176, 86], [186, 176, 100], [88, 162, 90], [116, 162, 104], [146, 162, 82], [172, 160, 94]], .42)}
    <g transform="translate(192 132) rotate(48)"><rect x="-4" y="-22" width="8" height="24" rx="3.500" fill="#a9774c"/>${P('#a9b1b5', 'M-9 2H9V16Q0 32 -9 16Z')}${P('#7f898e', 'M2 2H9V16Q5 25 2 25Z')}</g><circle cx="201" cy="126" r="6" fill="#f3cfae"/>
    ${lab(92, 108, '775ねんごろ')}${lab(92, 131, 'ならじだい', 12)}${tag(262, 170, '1960ねん', null, null, 12)}${cap(230, 'ならじだいにも ためて いた')}`);

  {
    const rice = (x, y, s, f) => at(x, y, s, `${line('M0 0Q-2 -30 10 -46M0 0Q-8 -22 -20 -32M0 0Q6 -18 20 -24', '#c2a56a', 3)}${line('M10 -46Q18 -50 22 -40M-20 -32Q-28 -34 -30 -24', '#a98a50', 3)}`, 0, f);
    add('dgh-famine', '320 250', 'おこめや むぎが とれない としに、どんぐりが いのちを たすけた', `${def('dgh-famine-n', NUT)}${bg(250, '#c9d0cf')}${cloud(54, 34, 1.1, '#aab4b6')}${cloud(136, 22, .9, '#b7c0c1')}<path d="M0 96L60 58L120 86L186 48L320 92V130H0Z" fill="#98a893"/><path d="M0 104H320V250H0Z" fill="#c4a77c"/>${line('M8 150L40 140L62 156L98 144L130 160M40 140L46 116M62 156L54 186L20 194M54 186L92 196L98 144M92 196L132 186', '#9c7f57', 2.6)}
      ${rice(34, 142, .9, 1)}${rice(76, 134, .85, -1)}${rice(118, 146, .9, 1)}${rice(24, 184, 1.05, -1)}${rice(74, 180, 1.1, 1)}${rice(122, 190, 1.05, -1)}
      <path d="M170 250C160 200 164 150 184 104H320V250Z" fill="#b08c5e"/>${P('#8a6a49', 'M196 96V40H320V96Z')}${P('#b8935a', 'M178 48L212 6H320V48Z')}${P('#96744a', 'M178 48H320V56H182Z')}<path d="M206 60H320V150H206Z" fill="#7d5f47"/>
      ${person(244, 184, 2.7, { top: '#6f8aa0', bottom: '#5a6f82', legs: false, hair: '#3a2f2a' })}${person(292, 184, 2.2, { top: '#c98a6a', legs: false, long: true, hair: '#3a2f2a' })}
      <path d="M186 158H320V214H172Z" fill="#c99f6e"/><path d="M186 158H320V163H185Z" fill="#dfbc8c"/>${shadow(250, 206, 46, 6, .2)}${uses('dgh-famine-n', [[222, 178, 84], [246, 172, 96], [270, 174, 78], [290, 179, 98], [234, 166, 88], [260, 164, 80], [282, 170, 90]], .36)}${P('#c9634e', 'M202 180H300Q296 206 270 208H232Q206 206 202 180Z')}${P('#a84c39', 'M278 180H300Q296 206 270 208H252Q278 202 278 180Z')}${line('M202 181H300', '#dc8470', 3)}
      ${arrow(182, 136, 90, 22, '#e09d62', 10)}${lab(70, 205, 'おこめが ない')}${lab(250, 194, 'どんぐり')}${cap(232, 'こまった ときの ごはん')}`);
  }

  add('dgh-1940', '320 256', '1940ねん、こどもに どんぐりを あつめて と よびかけた。アルコールや どうぶつの えさに つかう ため', `${def('dgh-1940-n', NUT)}${bg(256, '#d9e2cf')}<path d="M0 70Q60 44 140 60T320 48V130H0Z" fill="#a9bf8d"/>${oak(26, 128, .8, '#d8b45a', '#bd9040')}${P('#a9855e', 'M66 62H176V116H66Z')}${P('#7d6a5c', 'M58 64L78 42H164L184 64Z')}${[76, 100, 134, 156].map(x => `<rect x="${x}" y="76" width="14" height="16" fill="#e3ecdf"/>`).join('')}${P('#6b4a35', 'M116 84H130V116H116Z')}
    <path d="M0 114Q160 106 320 114V256H0Z" fill="#c9b07c"/><path d="M196 0H320V256H196Z" fill="#e9d3a6"/><path d="M196 124H320V128H196Z" fill="#cfb27c"/><path d="M196 206H320V256H196Z" fill="#c9b07c"/><path d="M0 206H320V256H0Z" fill="#b0955f"/>
    ${shadow(94, 204, 80, 7, .18)}${person(38, 202, 2.1, { top: '#f1ead8', bottom: '#4f5f73', hair: '#2f2a28', arm: arms('#e0d6bd', [-10, -13], [13, -15]) })}${person(152, 202, 2.1, { top: '#b8707a', bottom: '#54566b', hair: '#2f2a28', long: true, arm: arms('#a35c67', [-13, -15], [10, -13]) })}
    ${uses('dgh-1940-n', [[78, 164, 80], [98, 158, 94], [116, 160, 84], [90, 152, 76], [110, 151, 100], [124, 166, 96]], .32)}${P('#c39a62', 'M66 166H126L120 202H72Z')}${P('#a67c4e', 'M112 166H126L120 202H106Z')}${line('M66 167H126', '#e0bd86', 4)}${line('M70 179H122M72 190H120M82 169L84 200M96 169V200M110 169L108 200', '#8f6a42', 1.8)}
    ${arrow(200, 88, 60, 18, '#c97f3e', 10)}${arrow(204, 168, 90, 18, '#c97f3e', 10)}
    ${shadow(262, 92, 28, 4, .2)}${P('#c6e2e8', 'M253 28H271V44Q284 50 284 62V92H240V62Q240 50 253 44Z')}${P('#8fbfcc', 'M241 66H283V91H241Z')}${P('#a9cfd8', 'M272 45Q284 50 284 62V92H272Z')}${P('#a9774c', 'M254 20H270V30H254Z')}${line('M247 58V84', WHITE, 4)}
    ${shadow(264, 180, 36, 5, .2)}${at(270, 164, 1.4, PIG)}${P('#a9774c', 'M212 170H242L238 182H216Z')}${uses('dgh-1940-n', [[222, 169, 84], [238, 168, 96], [230, 165, 90]], .16)}
    ${lab(262, 108, 'アルコール')}${lab(262, 196, 'えさ')}${lab(96, 24, '1940ねん', 15)}${cap(232, 'こどもたちが あつめた')}`);

  {
    // きの みは 18パーセント（65ど）
    const X = 118, Y = 122, R = 78, a = 65 * Math.PI / 180, ex = f1(X + R * Math.sin(a)), ey = f1(Y - R * Math.cos(a));
    const rice = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="12" fill="#e9e2d0"/><ellipse cx="${x - 2}" cy="${y - 3}" rx="14" ry="9" fill="${WHITE}"/>`;
    const imo = (x, y, r) => at(x, y, 1, `<ellipse rx="13" ry="9" fill="#a8855c"/><ellipse cx="-2" cy="-2" rx="9" ry="5.500" fill="#c9a77a"/>`, r);
    const dai = (x, y, r) => at(x, y, 1, `${P('#e6e4d6', 'M-22 -7Q8 -10 24 0Q8 10 -22 7Z')}${P(WHITE, 'M-22 -7Q8 -10 24 0Q0 -2 -22 -1Z')}${P('#6fa35a', 'M-20 -6L-38 -12L-32 -2L-40 4L-20 6Z')}`, r);
    add('dgh-iwate', '320 252', '1955ねんから 1974ねんごろの いわて。たべものの 5ぶんの1ちかくを きの みで まかなう いえも あった', `${def('dgh-iwate-n', NUT)}${bg(252, '#a87f55')}${line('M0 42H320M0 86H320M0 130H320M0 174H320M0 218H320M70 0V42M220 42V86M44 86V130M250 130V174M90 174V218', '#93693f', 2)}
      <ellipse cx="${X + 4}" cy="${Y + 7}" rx="92" ry="91" fill="#2a2924" opacity=".2"/><circle cx="${X}" cy="${Y}" r="90" fill="#8a3f34"/><circle cx="${X}" cy="${Y}" r="84" fill="#b5594a"/><circle cx="${X}" cy="${Y}" r="${R}" fill="#efdcae"/><path d="M${X} ${Y}V${Y - R}A${R} ${R} 0 0 1 ${ex} ${ey}Z" fill="#7d5a42"/>
      ${uses('dgh-iwate-n', [[128, 56, -20], [146, 58, 30], [160, 70, -40], [130, 78, 10], [148, 80, -15], [168, 84, 60], [130, 98, -10]], .24)}
      ${line(`M${X} ${Y - R}V${Y}L${ex} ${ey}`, '#fffdf8', 3)}${rice(94, 70)}${rice(66, 98)}${rice(172, 118)}${dai(98, 160, -14)}${imo(150, 158, 20)}${imo(134, 178, -14)}${imo(174, 146, -30)}${''}
      <rect x="222" y="66" width="88" height="82" rx="4" fill="#6b4a35"/><rect x="227" y="71" width="78" height="72" fill="#cfe3ea"/><path d="M227 112L250 92L270 106L305 88V143H227Z" fill="#8fae7d"/>${at(266, 134, .55, `${P('#d9c7a4', 'M-50 0V-30H50V0Z')}${P('#8a6a49', 'M-62 -26L-34 -66H34L62 -26Z')}${P('#6e5338', 'M14 -66H34L62 -26H26Z')}${P('#5a4030', 'M-12 0V-22H10V0Z')}`)}
      ${tag(236, 42, 'きの み', 158, 66, 14)}${lab(106, 130, 'ほかの たべもの', 12)}${lab(264, 162, 'いわての いえ', 11.5)}${cap(234, '60ねんほど まえまで たべた')}`);
  }

  add('dgh-now', '320 250', 'いまは、こうえんで どんぐりを しらべて、ばしょと しゅるいを みんなで きろくする', `${bg(250, '#c5dbc9')}${cloud(150, 24, .8)}<path d="M0 100Q90 78 180 92T320 82V250H0Z" fill="#b9cf9c"/>${oak(34, 122, .95, '#d8b45a', '#bd9040')}${oak(296, 112, .85, '#c98a5a', '#a86c42')}${P('#a9774c', 'M88 98H146V104H88ZM92 104H97V116H92ZM137 104H142V116H137ZM88 84H146V90H88Z')}<path d="M0 142Q110 126 320 138V250H0Z" fill="#cdb878"/>${pile(260, 182, 46, 6, .5, 2)}
    ${shadow(212, 154, 16, 3, .2)}${person(212, 152, 1.25, { top: '#e0a94a', arm: arms('#c9923a', [-9, -12], [12, -11]) })}
    ${person(72, 260, 4.2, { legs: false, long: true, top: '#c9634e', arm: arms('#a84c39', [-10, -11]) })}
    <g transform="translate(124 74) rotate(3)"><rect x="3" y="5" width="128" height="132" rx="6" fill="#2a2924" opacity=".16"/><rect width="128" height="132" rx="6" fill="#a9774c"/><rect x="6" y="8" width="116" height="118" fill="${WHITE}"/><rect x="46" y="-5" width="36" height="13" rx="4" fill="#8b949a"/>${[[ACN, 34, '#c9634e'], [SHIMA, 72, '#6a98bd'], [HIGE, 110, '#5f9f7f']].map(([a, y, c], i) => `${at(28, y - 8, .3, a)}${line(`M52 ${y - 7}H${90 - i * 6}M52 ${y + 4}H80`, '#b9b4a6', 3)}${P(c, `M108 ${y + 9}C98 ${y - 2} 99 ${y - 11} 108 ${y - 11}S118 ${y - 2} 108 ${y + 9}Z`)}<circle cx="108" cy="${y - 3}" r="3.200" fill="${WHITE}"/>`).join('')}</g>
    ${line('M88 180Q106 206 124 196', '#a84c39', 16)}<circle cx="128" cy="194" r="9" fill="#f3cfae"/>
    ${lab(286, 156, 'きろく')}${cap(232, 'みつけて、くらべて、きろくする')}`);

  {
    const H = 45, row = (i, c, d, yr, act, art) => `<rect y="${i * H}" width="320" height="${H}" fill="${c}"/><rect y="${i * H + 34}" width="320" height="11" fill="${d}"/>${art(i * H + 38)}${tag(58, i * H + 21, yr, null, null, 12)}${tag(272, i * H + 21, act, null, null, 13)}`;
    const N = 'dgh-table-n';
    add('dgh-table', '320 262', 'ねんぴょう。8000ねんまえ ためる、じょうもん しぶぬき、775ねんごろ ふくしま、1940ねん あつめる、いま しらべて あそぶ', `${def(N, NUT)}${def('dgh-table-k', paint(NUT, COAL))}${bg(262, '#8f6947')}
      ${row(0, '#d5e4cc', '#a37a56', '8000ねんまえ', 'ためる', y => `${at(200, y - 4, .34, HUT)}${P('#5a3f2c', `M138 ${y - 5}H176L170 ${y + 6}H144Z`)}${uses(N, [[152, y - 1, 84], [166, y - 1, 96], [174, y - 2, 80], [158, y - 6, 88]], .17)}${person(126, y - 3, .8, JO)}`)}
      ${row(1, '#dccbb0', '#b08a5e', 'じょうもん', 'しぶぬき', y => `${at(182, y, .55, FIRE)}${at(182, y - 8, .42, POT)}${P('#c9a070', `M126 ${y - 14}H158Q156 ${y + 1} 150 ${y + 1}H134Q128 ${y + 1} 126 ${y - 14}Z`)}<ellipse cx="142" cy="${y - 14}" rx="16" ry="4" fill="#a9d3e2"/>${use(N, 146, y - 15, .15, 80)}`)}
      ${row(2, '#d9dcc0', '#a89a62', '775ねんごろ', 'ためる', y => `${P('#a9855e', `M166 ${y - 12}V${y - 24}H206V${y - 12}Z`)}${P('#7d5f47', `M160 ${y - 23}L172 ${y - 35}H200L212 ${y - 23}ZM169 ${y - 12}h4v12h-4zM199 ${y - 12}h4v12h-4z`)}${P('#5a3f2c', `M122 ${y - 4}H156L151 ${y + 6}H127Z`)}${[[134, y, 84], [146, y, 96], [154, y - 1, 82], [140, y - 5, 90]].map(([a, b, r]) => use('dgh-table-k', a, b, .17, r)).join('')}`)}
      ${row(3, '#e6d6ae', '#c0a368', '1940ねん', 'あつめる', y => `${person(136, y, .86, { top: '#f1ead8', bottom: '#4f5f73', hair: '#2f2a28' })}${person(196, y, .86, { top: '#b8707a', bottom: '#54566b', hair: '#2f2a28', long: true })}${uses(N, [[162, y - 13, 84], [172, y - 14, 96], [178, y - 12, 80]], .17)}${P('#c39a62', `M150 ${y - 13}H182L178 ${y + 2}H154Z`)}`)}
      ${row(4, '#c5dcd3', '#8fb870', 'いま', 'しらべる', y => `${person(144, y, .9, { top: '#c9634e', arm: arms('#a84c39', [-9, -13], [12, -15]) })}${at(180, y - 14, .24, ACN)}${line(`M157 ${y - 13}L169 ${y - 11}`, '#6b4a35', 3)}<circle cx="180" cy="${y - 11}" r="11" fill="#e2f3f7" opacity=".45"/><circle cx="180" cy="${y - 11}" r="11" fill="none" stroke="#5d6c75" stroke-width="2.500"/>`)}
      ${cap(243, 'ごはんから あそびへ')}`);
  }

  add('dgh-look', '320 244', 'はくぶつかんで、じょうもんの どきや、くろくなった どんぐりを ガラスごしに みる', `${def('dgh-look-n', paint(NUT, COAL))}${room(244, 200, '#cfd6cf', '#a88c6c')}${P('#f6ecc8', 'M84 0H168L206 60H46Z').replace('/>', ' opacity=".5"/>')}${P('#f6ecc8', 'M178 0H236L262 60H160Z').replace('/>', ' opacity=".4"/>')}
    ${shadow(156, 206, 142, 6, .2)}${P('#7d5f47', 'M24 142H288V204H24Z')}${P('#5f4634', 'M262 142H288V204H262Z')}${P('#e6e2d4', 'M24 34H288V142H24Z')}${P('#d3cdb9', 'M24 128H288V142H24Z')}
    ${shadow(74, 134, 36, 5, .2)}${at(74, 134, 1.4, POT)}${shadow(158, 134, 42, 5, .2)}${P('#fffdf8', 'M116 126H202L194 136H124Z')}${uses('dgh-look-n', [[146, 122, 84], [170, 123, 96], [194, 121, 80], [158, 109, 92], [182, 109, 84]], .38)}
    <rect x="24" y="34" width="264" height="108" fill="#bfe0ea" opacity=".22"/>${P(WHITE, 'M136 34H160L112 142H88Z').replace('/>', ' opacity=".28"/>')}${P(WHITE, 'M172 34H180L132 142H124Z').replace('/>', ' opacity=".28"/>')}<path d="M24 34H288V142H24Z" fill="none" stroke="#7f98a0" stroke-width="4"/>
    ${[[240, 246, 3.4, '#6a98bd', '#4f7fa8', '#5a4334'], [290, 244, 2.7, '#e0a94a', '#c9923a', '#3f3029']].map(([x, y, s, a, b, h]) => at(x, y, s, `${P(a, 'M-5 -24H5Q8.500 -23 9.500 -12V2H-9.500V-12Q-8.500 -23 -5 -24Z')}${P(b, 'M5 -24Q8.500 -23 9.500 -12V2H4Q7 -12 3 -24Z')}<circle cy="-31" r="8.600" fill="${h}"/><circle cx="-8.600" cy="-30" r="1.700" fill="#f3cfae"/><circle cx="8.600" cy="-30" r="1.700" fill="#f3cfae"/>${P('#f3cfae', 'M-3 -24.500H3V-22Q0 -20.500 -3 -22Z')}${P('#fffdf8', 'M-6 -35Q-3 -38.500 1 -38.500Q-3 -36.500 -5 -33.500Z').replace('/>', ' opacity=".18"/>')}`)).join('')}
    ${tag(110, 50, 'どき', 84, 72, 13)}${tag(208, 56, 'くろい どんぐり', 170, 108, 12)}${lab(106, 222, 'はくぶつかんで みて みよう', 13)}`);

  // ---------- なまえの はなし ----------
  {
    const T2 = (x, y, a, b) => `<g class="lb"><rect x="${x - 46}" y="${y}" width="92" height="42" rx="12" fill="${WHITE}"/>${T(x, y + 17, a, 13)}${T(x, y + 34, b, 13)}</g>`;
    const spin = (x, y, w) => `${line(`M${x - w} ${y - 6}C${x - w - 6} ${y + 8} ${x - w * .3} ${y + 14} ${x + w * .5} ${y + 11}`, WHITE, 3.6)}${P(WHITE, `M${f1(x + w * .5 - 2)} ${y + 3}L${f1(x + w * .5 + 12)} ${y + 9}L${f1(x + w * .5)} ${y + 19}Z`)}`;
    add('dgw-theory', '320 252', 'なまえの もとは 3つの せつ。こまの「つむぐり」、まわる いし、ちょうせんごの「まるい」', `${room(252, 150, '#dfe6cc', '#b98856')}<path d="M0 104H320V112H0Z" fill="#c29366"/><path d="M0 112H320V117H0Z" fill="#96693f"/>
      <g transform="translate(56 62) rotate(10)">${line('M0 -32V0', '#e6cfa0', 5)}${at(0, 0, .72, `${P('#c98a4e', 'M-33 -6C-34 30 -16 50 0 56C16 50 34 30 33 -6Z')}${P('#a4682f', 'M12 -6H33C34 30 16 50 0 56C14 38 18 16 12 -6Z')}${P('#e2c098', 'M-33 -6C-30 -20 30 -20 33 -6C28 4 -28 4 -33 -6Z')}<circle cy="-9" r="4" fill="#7a4c26"/>`)}</g>${spin(56, 80, 32)}
      ${shadow(160, 104, 30, 3, .2)}${P('#a9b1b0', 'M128 84C126 62 144 50 162 52S196 66 192 86S174 104 158 104S130 100 128 84Z')}${P('#838d8d', 'M172 54C190 60 194 72 192 86S174 104 158 104C176 94 184 76 172 54Z')}${line('M138 72Q144 62 154 60', '#d3d9d6', 5)}${spin(160, 80, 36)}
      ${shadow(264, 104, 24, 3, .2)}<circle cx="264" cy="78" r="26" fill="#c9634e"/>${P('#a84c39', 'M274 54A26 26 0 0 1 250 100Q284 92 274 54Z')}<circle cx="255" cy="68" r="6" fill="#eba08f"/>
      ${T2(56, 122, 'こま', 'つむぐり')}${T2(160, 122, 'まわる', 'いし')}${T2(264, 122, 'まるい', 'ちょうせんご')}
      ${lab(160, 192, 'どれかは わからない')}${at(48, 190, .42, ACN)}${at(272, 190, .42, ACN)}${cap(230, 'なまえの もとは 3つの せつ')}`);
  }

  add('dgw-old', '320 244', '1379ねんから 1391ねんごろの ほんに「どんぐり」の よみが かいて ある', `${room(244, 136, '#e3d3b4', '#a87f55')}${P('#8a6449', 'M176 12H312V124H176Z')}${P('#6b4a35', 'M176 112H312V124H176Z')}${[0, 1, 2].map(j => [0, 1, 2, 3].map(i => `<rect x="${182 + i * 32}" y="${18 + j * 32}" width="28" height="28" rx="2" fill="${(i + j) % 2 ? '#b98a5c' : '#c49769'}"/><circle cx="${196 + i * 32}" cy="${34 + j * 32}" r="3" fill="#5a4030"/>`).join('')).join('')}
    <path d="M0 150H320V244H0Z" fill="#a87048"/><path d="M0 150H320V156H0Z" fill="#c98f62"/>
    <path d="M22 62L118 56L210 62V198L118 192L22 198Z" transform="translate(5 8)" fill="#2a2924" opacity=".2"/><path d="M18 60Q70 46 116 60V196Q70 182 18 196Z" fill="#f3e6c4"/><path d="M116 60Q162 46 214 60V196Q162 182 116 196Z" fill="#eadab2"/><path d="M104 56L116 60V196L104 191Z" fill="#dcc99c"/><path d="M116 60L126 56V191L116 196Z" fill="#d3bf90"/>
    <g class="lb">${[...'どんぐり'].map((c, i) => T(168, 92 + i * 25, c, 21, '#3a3833', 'middle', 700)).join('')}</g>${line('M196 74V176M140 72V160', '#a8966c', 3, ' stroke-dasharray="9 5"')}
    ${at(60, 100, .7, NUT)}${leaf(42, 98, -50, '#7fa35c', .9)}${leaf(78, 96, 50, '#8fae5a', .9)}${line('M60 100V82', '#6b4a35', 4)}${line('M32 164V176M46 162V174M60 161V178M74 162V172M88 164V176', '#a8966c', 3)}
    ${P('#4a4a55', 'M242 178H298V204H242Z')}${P('#2f3036', 'M248 183H278V198H248Z')}${line('M288 200L306 152', '#c9a26a', 5)}${line('M288 200L284 210', '#2f3036', 6)}
    ${lab(266, 76, '600ねんより', 12)}${lab(266, 100, 'もっと まえ', 12)}${cap(224, 'ふるい くすりの ほん')}`);

  add('dgw-narrow', '320 256', 'ひろい いみでは いろいろな きの み、せまい いみでは まるい クヌギの み だけ', `${bg(256, '#b9a266')}<path d="M0 0H320V40Q160 60 0 34Z" fill="#a89055"/>${leaf(26, 60, 40, FALL[0], .9)}${leaf(296, 40, -40, FALL[2], .9)}${leaf(24, 178, 100, FALL[1], .9)}${leaf(300, 196, 20, FALL[3], .8)}
    <ellipse cx="162" cy="116" rx="136" ry="98" fill="#2a2924" opacity=".14"/><ellipse cx="160" cy="112" rx="134" ry="96" fill="#e5d7a4"/><ellipse cx="160" cy="112" rx="134" ry="96" fill="none" stroke="#8a6238" stroke-width="7"/><ellipse cx="160" cy="112" rx="134" ry="96" fill="none" stroke="#d9b57c" stroke-width="5" stroke-dasharray="9 4"/>
    <ellipse cx="212" cy="124" rx="60" ry="62" fill="#f6eed2"/><ellipse cx="212" cy="124" rx="60" ry="62" fill="none" stroke="#a84c39" stroke-width="6"/><ellipse cx="212" cy="124" rx="60" ry="62" fill="none" stroke="#dc8470" stroke-width="4" stroke-dasharray="8 4"/>
    ${[[62, 142], [112, 160], [134, 78]].map(([x, y], i) => shadow(x, y + (i < 1 ? 2 : 0), 16, 3, .14)).join('')}${at(62, 104, .56, ACN)}${at(112, 122, .56, SHIMA)}${at(134, 48, .46, ACN)}${shadow(212, 160, 28, 4, .16)}${at(212, 108, .82, HIGE)}
    ${tag(58, 26, 'ひろい いみ', 74, 40, 13)}${lab(212, 174, 'クヌギだけ')}${tag(262, 26, 'せまい いみ', 236, 67, 13)}${cap(234, 'ひろい いみと せまい いみ')}`);

  add('dgw-shida', '320 246', 'やまの むらでは、ナラの みを「シダミ」と よんで たべて いた', `${def('dgw-shida-n', NUT)}${bg(246, '#cfe3dc')}<path d="M0 90L54 34L98 72L160 18L226 74L270 40L320 80V150H0Z" fill="#8fae9a"/><path d="M160 18L226 74L190 66L176 92L160 60Z" fill="#7d9c89"/><path d="M0 118Q80 94 170 110T320 98V246H0Z" fill="#a9c08c"/>${oak(296, 150, .8, '#d8b45a', '#bd9040', 0)}
    ${at(74, 150, 1.05, `${P('#d9c7a4', 'M-46 0V-32H46V0Z')}${P('#8a6a49', 'M-62 -28L-32 -72H32L62 -28Z')}${P('#6e5338', 'M12 -72H32L62 -28H26Z')}${line('M-32 -72H32', '#5a4030', 5)}${P('#6b4a35', 'M-34 0V-24H-12V0ZM8 -24H32V-8H8Z')}${line('M20 -24V-8', '#d9c7a4', 2)}`)}
    <path d="M0 148Q120 138 320 148V246H0Z" fill="#c2a56e"/><path d="M0 196H320V246H0Z" fill="#a88a55"/>
    ${person(186, 206, 2.7, { ...JO, top: '#6f8aa0', bottom: '#5a6f82', hair: '#b9b4ab', arm: arms('#5a758c', [-13, -14], [10, -13]) })}
    ${shadow(110, 208, 56, 6, .2)}${uses('dgw-shida-n', [[82, 176, 84], [102, 170, 96], [124, 171, 80], [144, 176, 98], [92, 164, 90], [114, 161, 84], [134, 166, 94]], .36)}${P('#c39a62', 'M58 176H154Q150 204 132 208H80Q62 204 58 176Z')}${P('#a67c4e', 'M132 176H154Q150 204 132 208H112Q134 198 132 176Z')}${line('M58 177H154', '#e0bd86', 4)}${line('M64 188H149M70 198H143', '#8f6a42', 2)}
    ${P(WHITE, 'M226 90H298Q310 90 310 102V122Q310 134 298 134H232L214 142L222 126Q220 122 220 116V102Q220 90 226 90Z')}<g class="lb">${T(265, 119, 'シダミ', 20, '#8a5a34', 'middle', 700)}</g>${cap(228, 'たべる ときの なまえ')}`);

  {
    const face = `<circle cx="-11" cy="24" r="3.400" fill="${INK}"/><circle cx="11" cy="24" r="3.400" fill="${INK}"/><circle cx="-19" cy="31" r="4.500" fill="#e3aab2" opacity=".8"/><circle cx="19" cy="31" r="4.500" fill="#e3aab2" opacity=".8"/>${line('M-5 32Q0 37 5 32', INK, 2.4)}`;
    // せの たかさは ほんの すこしだけ ちがう
    const k = [.62, .605, .63, .615];
    add('dgw-height', '320 230', 'おなじ くらいの どんぐりが せいくらべ。みんな にたり よったり', `${def('dgw-height-n', HIGE)}${bg(230, '#c5dbc9')}${cloud(60, 26, .8)}<path d="M0 90Q90 60 190 78T320 66V170H0Z" fill="#a9c79c"/>${oak(20, 146, 1.1, '#d8b45a', '#bd9040')}${oak(306, 142, 1, '#c98a5a', '#a86c42')}<path d="M0 142Q160 130 320 142V230H0Z" fill="#cdb878"/><path d="M0 188H320V230H0Z" fill="#b39c5c"/>
      ${line('M6 93H314', '#c9634e', 3, ' stroke-dasharray="7 7"')}${k.map((s, i) => { const x = 49 + i * 74; return `${shadow(x, 168, 20, 4, .2)}${use('dgw-height-n', x, f1(166 - 68 * s), s)}${at(x, f1(166 - 68 * s), s, face)}`; }).join('')}
      ${cap(204, 'どれも おなじ くらい')}`);

    add('dgw-look', '320 246', 'どんぐりを せの たかさの じゅんに ならべて、くらべる', `${def('dgw-look-n', HIGE)}${room(246, 118, '#dce7ea', '#c9a27c')}<rect x="20" y="14" width="86" height="74" rx="4" fill="${WHITE}"/><path d="M26 20H60V82H26ZM66 20H100V82H66Z" fill="#b9dce6"/>${P('#8fb870', 'M26 82V64Q44 56 60 66V82ZM66 82V62Q84 58 100 68V82Z')}
      ${person(206, 164, 3.7, { legs: false, top: '#e0a94a', arm: `<path d="M-6 -21.500L-15 -11M6 -21.500L15 -11" stroke="#c9923a" stroke-width="4" stroke-linecap="round"/>` })}${planks(118, 246, '#c9a27c', '#b58c64', '#dcb98f')}
      <path d="M24 186H296V200H24Z" fill="#f0dca4"/><path d="M24 197H296V200H24Z" fill="#d3b970"/>${line(Array.from({ length: 28 }, (_, i) => `M${30 + i * 9.6 | 0} 187V${i % 5 ? 191 : 194}`).join(''), '#8a6f3c', 1.4)}
      ${[.4, .43, .46, .49, .52].map((s, i) => { const x = 52 + i * 54; return `${shadow(x, 183, 18, 3, .2)}${use('dgw-look-n', x, f1(183 - 68 * s), s)}`; }).join('')}
      ${cap(224, 'ほんとうに おなじ くらい？')}`);
  }

  {
    const kuri = (x, y, s, r = 0) => at(x, y, s, `${P('#7a3f2a', 'M0 -20C14 -14 24 0 20 14Q0 22 -20 14C-24 0 -14 -14 0 -20Z')}${P('#5f2e1f', 'M0 -20C14 -14 24 0 20 14Q12 18 4 18Q14 2 0 -20Z')}${P('#d3b088', 'M-20 13Q0 6 20 13Q0 23 -20 13Z')}${line('M-12 -2Q-8 -10 -3 -13', '#b8755a', 3)}`, r);
    const buna = (x, y, s, r = 0) => at(x, y, s, `${P('#a9774c', 'M0 -20L14 8L0 18L-14 8Z')}${P('#7d5232', 'M0 -20L14 8L0 18Z')}`, r);
    const ear = (x, y, s, r) => at(x, y, s, `${line('M0 34V-20', '#c9a24a', 3)}${[0, 1, 2, 3].map(i => `<ellipse cx="-6" cy="${10 - i * 10}" rx="4.500" ry="7.500" fill="#e5b844" transform="rotate(-24 -6 ${10 - i * 10})"/><ellipse cx="6" cy="${10 - i * 10}" rx="4.500" ry="7.500" fill="#cf9c30" transform="rotate(24 6 ${10 - i * 10})"/>`).join('')}<ellipse cy="-30" rx="4.500" ry="8" fill="#e5b844"/>${line('M-8 -30L-13 -46M0 -36V-52M8 -30L13 -46', '#c9a24a', 1.6)}`, r);
    const oleaf = (x, y, s, r) => at(x, y, s, `${P('#7fa35c', 'M0 -36C8 -36 8 -28 12 -26C20 -26 18 -16 14 -13C24 -12 22 -1 15 1C24 4 20 14 12 14C10 22 4 24 0 26C-4 24 -10 22 -12 14C-20 14 -24 4 -15 1C-22 -1 -24 -12 -14 -13C-18 -16 -20 -26 -12 -26C-8 -28 -8 -36 0 -36Z')}${line('M0 -30V38M0 -12L10 -20M0 -12L-10 -20M0 4L12 -4M0 4L-12 -4', '#dcecc4', 2)}`, r);
    add('dgw-acorn', '320 256', 'えいごの エイコーンは、もとは もりの きの み ぜんぶの こと。オーク と コーンに にて いるので つづりが かわった', `${bg(256, '#cfe0cc')}<path d="M0 0H112V256H0Z" fill="#a9c79c"/>${[[14, 1.1], [58, 1.25], [100, 1.05]].map(([x, s]) => oak(x, 96, s, '#7fa86a', '#5f8f58')).join('')}<path d="M0 92Q60 84 114 92V256H0Z" fill="#b5a468"/>
      ${shadow(58, 164, 46, 6, .2)}${kuri(34, 146, .8, -8)}${buna(62, 148, .8, 10)}${at(88, 128, .44, ACN)}${buna(46, 122, .7, -14)}${kuri(70, 122, .66, 10)}
      <path d="M112 0H224V256H112Z" fill="#ecdcb4"/><path d="M224 0H320V256H224Z" fill="#cfdfe3"/><path d="M224 162H320V256H224Z" fill="#c9a27c"/><path d="M224 162H320V167H224Z" fill="#dcb98f"/>
      ${oleaf(140, 92, .92, -8)}${ear(194, 96, .9, 8)}${arrow(194, 156, 90, 40, '#c97f3e', 12)}
      ${shadow(272, 188, 34, 5, .22)}${at(272, 110, 1.05, ACN)}
      ${lab(56, 30, 'エイカーン')}${lab(56, 184, 'もりの きの み', 12)}${lab(168, 30, 'かんちがい')}${lab(141, 136, 'オーク', 11.5)}${lab(195, 136, 'コーン', 11.5)}${lab(272, 30, 'エイコーン')}<path d="M0 208H320V256H0Z" fill="#8f7a4c"/>${cap(232, 'かんちがいで つづりが かわった')}`);
  }

  {
    const fish = (x, y, s, a, b, r = 0) => at(x, y, s, `${P(b, 'M30 0L56 -18Q50 0 56 18Z')}${P(a, 'M-40 0C-26 -22 10 -22 34 0C10 22 -26 22 -40 0Z')}${P(b, 'M34 0C10 22 -26 22 -40 0Q0 10 34 0ZM-6 -16L10 -26L16 -12Z')}<circle cx="-24" cy="-4" r="3.600" fill="${INK}"/><circle cx="-25" cy="-5" r="1.200" fill="${WHITE}"/>${line('M-14 -9Q-9 0 -14 9', WHITE, 2, ' opacity=".6"')}`, r);
    const st = (x, y, r) => `<ellipse cx="${x}" cy="${f1(y + r * .2)}" rx="${r}" ry="${f1(r * .62)}" fill="#8d9a94"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * .62)}" fill="#a9b5af"/>`;
    add('dgw-cray', '320 240', 'ザリガニの えいご クレイフィッシュも、さかなの フィッシュと かんちがいされた なまえ', `${bg(240, '#9ccad3')}<path d="M0 0H320V26Q160 40 0 24Z" fill="#c4e3e8"/>${line('M20 52q12 -5 24 0t24 0M250 100q12 -5 24 0t24 0M130 40q10 -4 20 0', '#d9eff2', 3)}<path d="M0 118Q90 100 180 112T320 104V240H0Z" fill="#cdbb8e"/><path d="M0 134Q90 118 180 130T320 122V240H0Z" fill="#dccb9f"/>${st(28, 132, 24)}${st(298, 192, 24)}${st(20, 208, 18)}${line('M302 120C294 100 308 88 300 70M290 122C286 108 280 104 282 92', '#5f9a6f', 5)}
      ${fish(92, 72, .9, '#8fa9bd', '#64829a')}<ellipse cx="150" cy="172" rx="82" ry="28" fill="#2a2924" opacity=".14"/>${at(146, 154, .68, CRAY, 84)}
      ${P(WHITE, 'M186 42H298Q310 42 310 54V72Q310 84 298 84H222L206 96L208 84H186Q174 84 174 72V54Q174 42 186 42Z')}<g class="lb">${T(242, 69, 'フィッシュ？', 17, '#8a4a3c', 'middle', 700)}</g>${lab(66, 104, 'さかな', 12)}${cap(222, 'ザリガニも かんちがいの なまえ', 13)}`);
  }

  // ---------- ミミズの きほん（earthworm-words と おなじ いろ） ----------
  // d は しっぽから あたまへ。band は [はじめ, ながさ]（100で ぜんたい）
  const worm = (d, w, hx, hy, r, band) => { const p = (c, k, o = '') => line(d, c, f1(w * k), o), b = k => ` pathLength="100" stroke-dasharray="0 ${band[0]} ${band[1]} 200" style="stroke-linecap:butt"`; return `${p('#b86a6a', 1)}<g transform="translate(0 ${f1(-w * .08)})">${p('#d98f8c', .8)}</g><path d="${d}" stroke="#b86a6a" stroke-width="${f1(w * .9)}" fill="none" stroke-dasharray="${f1(w * .06 + .4)} ${f1(w * .3)}"/>${band ? `${p('#cf9a80', 1.06, b())}<g transform="translate(0 ${f1(-w * .09)})">${p('#ecc0ab', .84, b())}</g>` : ''}<g transform="translate(0 ${f1(-w * .24)})">${p('#f2bfb8', .12, ' opacity=".7"')}</g>${at(hx, hy, w / 46, `<path d="M-20 -23Q34 -25 34 0Q34 23 -20 23Q-6 0 -20 -23Z" fill="#b86a6a"/><path d="M-18 -23Q31 -24 31 -2Q30 17 -14 17Q-6 0 -18 -23Z" fill="#d98f8c"/><path d="M-4 -14Q10 -16 20 -9" stroke="#f2bfb8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 11Q24 12 28 4" stroke="#8e4a4c" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, r)}`; };
  const grass = l => l.map(([x, y]) => line(`M${x} ${y}q4 -16 -4 -26M${x + 12} ${y}q-2 -14 7 -22`, '#5f974f', 4)).join('');
  const dirt = (y, h) => `<path d="M0 ${y}Q80 ${y - 10} 160 ${y - 4}T320 ${y - 8}V${h}H0Z" fill="#8b6549"/><path d="M0 ${y}Q80 ${y - 10} 160 ${y - 4}T320 ${y - 8}V${y + 2}Q200 ${y + 8} 0 ${y + 10}Z" fill="#7fae5e"/>`;

  {
    const X = 44, W = 20, n = 11, seg = i => X + i * W, each = f => Array.from({ length: n }, (_, i) => f(seg(i), i)).join('');
    add('ewb-segments', '320 270', 'かんけいどうぶつの からだは たいせつが つながり、ふしごとに しんけい・けっかん・きんにくが ならぶ', `${bg(270, '#cfe3c4')}${grass([[20, 24], [282, 22]])}${dirt(26, 270)}<path d="M0 172H320V270H0Z" fill="#735039"/>${stones('#ab8565', [[14, 60, 6], [306, 158, 6], [12, 152, 5]])}
      <path d="M30 78Q12 80 12 106T30 134H${seg(n)}V78Z" fill="#b86a6a"/>${each((x) => `<rect x="${x}" y="74" width="${W - 1.5}" height="64" rx="7" fill="#c97a78"/><rect x="${x + 2}" y="81" width="${W - 5.5}" height="50" rx="5" fill="#f6dccb"/>`)}
      <path d="M${seg(n) - 1} 78Q300 78 302 102Q302 134 ${seg(n) - 1} 134Z" fill="#b86a6a"/><path d="M${seg(n) - 1} 78Q297 79 298 100Q297 126 ${seg(n) - 1} 128Z" fill="#d98f8c"/>${line('M284 122Q292 122 296 114', '#8e4a4c', 2.6)}${line('M270 86Q280 84 288 90', '#f2bfb8', 4)}<path d="M30 80Q15 84 15 104T30 128H43V80Z" fill="#d98f8c"/>
      ${line('M42 107H264', '#d9b98c', 13)}${line('M42 105H264', '#ecd6ae', 7)}
      ${line('M34 90H272', '#c4504a', 4)}${each(x => line(`M${x + 9} 90V101`, '#c4504a', 2.4))}
      ${line('M34 125H272', '#d9a02e', 3)}${each(x => `<circle cx="${x + 9.2}" cy="125" r="4.200" fill="#f2cf6b" stroke="#d9a02e" stroke-width="1.400"/>`)}
      ${tag(70, 50, 'きんにく', 73, 77, 12)}${tag(160, 50, 'けっかん', 173, 90, 12)}${tag(250, 50, 'しんけい', 233, 125, 12)}${lab(160, 156, 'ふしが つながる')}
      ${worm('M18 204C30 190 44 214 58 200S78 196 86 200', 13, 88, 200, 4, [66, 16])}
      ${P('#4f5a48', 'M122 210C126 192 150 184 176 190Q200 194 202 204Q196 214 176 212C152 210 138 206 130 212Q122 216 122 210Z')}${P('#6c7a60', 'M128 206C134 194 154 188 176 193Q190 196 194 201C170 198 144 200 128 206Z')}${line('M142 194l3 12M152 191l2 13M162 190l1 14M172 190v16M182 192l-1 16', '#3f4839', 1.6)}
      ${line(Array.from({ length: 13 }, (_, i) => { const x = 232 + i * 5.6, y = 202 + Math.sin(i / 2) * 5; return `M${f1(x)} ${f1(y - 9)}V${f1(y + 9)}`; }).join(''), '#8f4f46', 2.2)}${line('M230 202Q240 210 250 206T272 198T298 201', '#c4776a', 8)}${line('M298 201L307 195M298 202L307 206', '#8f4f46', 2)}
      ${lab(160, 240, 'ミミズ・ヒル・ゴカイの なかま', 13)}`);
  }

  {
    // 1メートル＝128。2.2メートル＝282、10センチ＝13、こども 1.1メートル＝140 くらい
    add('ewb-size', '320 260', 'せかいに やく 2700しゅ。たいちょう 10センチ、ふし 100〜200くらいが おおい。0.44ミリから 2.2メートルまで', `${bg(260, '#cfe3dc')}${sun(292, 28, 12)}<path d="M0 140Q80 110 170 126T320 112V200H0Z" fill="#a9c79c"/>${dirt(176, 260)}
      ${shadow(160, 176, 26, 4, .2)}${person(160, 176, 3.4, { top: '#e0a94a', arm: arms('#c9923a', [-14, -20], [9, -13]) })}${worm('M104 105Q108 102 112 105', 3.4, 113, 105, 0)}
      <ellipse cx="160" cy="200" rx="146" ry="8" fill="#6b4a35"/>${worm('M19 200Q50 193 88 199T160 198T230 200T294 197', 6.5, 295, 197, 0)}
      
      ${lab(160, 18, 'せかいに 2700しゅ')}
      ${tag(68, 78, 'ふし 100〜200', 106, 101, 11.5)}${lab(68, 56, '10センチくらい', 12)}
      ${line('M258 104L280 134', '#7a5638', 8)}<circle cx="242" cy="84" r="25" fill="#5d6c75"/><circle cx="242" cy="84" r="20.500" fill="#dff0f2"/>${worm('M231 88Q240 79 250 85', 7, 251, 85.500, 20)}
      ${lab(242, 48, '0.44ミリ', 12)}${tag(160, 236, '2.2メートル（オーストラリア）', 160, 201, 12)}`);
  }

  {
    const br = (x, y, r) => at(x, y, 1, line('M-3 0L-5 11M3 0L5 11', '#5a3a28', 2.4), r);
    add('ewb-setae', '320 254', 'あたまには めも しょっかくも ない。ふしごとに こまかい ごうもうが 4つの たばで ついて いる', `${bg(254, '#c9a27c')}${line('M0 60H320M0 130H320M0 200H320', '#b58c64', 2)}<path d="M14 26L304 18L312 178L20 186Z" fill="#2a2924" opacity=".14"/><path d="M10 20L300 12L308 172L16 180Z" fill="${WHITE}"/>
      <ellipse cx="146" cy="133" rx="132" ry="8" fill="#2a2924" opacity=".12"/>${line(Array.from({ length: 24 }, (_, i) => `M${26 + i * 9.4 | 0} 124l-3 10`).join(''), '#5a3a28', 1.8)}
      ${worm('M26 112C70 108 110 116 150 112S210 112 244 112', 32, 246, 112, 0, [66, 12])}
      ${line('M40 146q8 -5 16 0t16 0M96 148q8 -5 16 0t16 0', '#c97f3e', 2.6)}
      ${line('M206 122L228 176', INK, 1.3)}<circle cx="258" cy="184" r="54" fill="#5d6c75"/><circle cx="258" cy="184" r="48" fill="#e4eed8"/>${br(243, 208, 22)}${br(273, 208, -22)}${br(228, 190, 72)}${br(288, 190, -72)}<circle cx="258" cy="182" r="30" fill="#b86a6a"/><circle cx="257" cy="180" r="26" fill="#d98f8c"/>${line('M240 170Q246 161 256 159', '#f2bfb8', 5)}
      ${tag(248, 44, 'めは ない', 262, 106, 13)}${lab(80, 44, 'ガサガサ', 14)}${line('M56 60l-6 14M80 60v14M104 60l6 14', '#c97f3e', 3)}${tag(136, 164, 'ごうもう', 146, 131, 13)}${tag(160, 200, '4つの たば', 239, 215, 11.5)}${lab(108, 230, 'めは ないけど ごうもう', 13)}`);
  }

  {
    const o2 = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#4f7fa8"/><g class="lb">${T(x, y + 5, 'O₂', 13, '#fff', 'middle', 700)}</g>${arrow(x, y + 40, 180, 12, '#4f7fa8', 7)}`;
    add('ewb-skin', '320 236', 'ミミズには はいも えらも なく、しめった ひふで いきを する', `${bg(236, '#c4dbe0')}${cloud(40, 24, .8, '#a9b9c4')}${cloud(286, 22, .8, '#a9b9c4')}${grass([[14, 112], [292, 108]])}${dirt(114, 236)}<path d="M0 186Q160 178 320 186V236H0Z" fill="#735039"/>${stones('#ab8565', [[22, 164, 7], [302, 160, 6], [160, 190, 5]])}<ellipse cx="160" cy="140" rx="134" ry="17" fill="#5f4634"/>${line('M40 148q8 -4 16 0M256 150q8 -4 16 0', '#a9d3e2', 2.6)}
      ${worm('M42 128C80 122 104 134 140 128S208 122 252 128', 36, 256, 128, 0, [70, 12])}${[[62, 112], [118, 114], [154, 112], [210, 110]].map(([x, y]) => drop(x + 12, y + 10, 3.4, 0, '#cfeaf4')).join('')}
      ${o2(68, 58)}${o2(122, 58)}${o2(176, 58)}${o2(230, 58)}${tag(74, 178, 'しめった ひふ', 100, 134, 13)}${cap(214, 'ひふで いきを する')}`);
  }

  add('ewb-clitellum', '320 246', 'おとなに なると からだの まえの ほうの ふしが ふとく なり、おび「かんたい」が できる', `${bg(246, '#cfe3c4')}${grass([[20, 26], [120, 20], [284, 22]])}${dirt(28, 246)}<path d="M0 178Q160 170 320 178V246H0Z" fill="#735039"/>${stones('#ab8565', [[20, 62, 7], [300, 176, 7], [130, 190, 5], [36, 226, 5]])}
    ${line('M34 134C70 168 104 120 142 108S208 128 262 88', '#5f4634', 58)}${worm('M34 130C70 164 104 116 142 104S208 124 258 86', 40, 262, 83, -36, [66, 15])}
    ${line('M42 192C60 184 76 202 98 190', '#5a3f2e', 26)}${worm('M42 190C60 182 76 200 98 188', 13, 100, 187, -14)}
    ${tag(246, 156, 'かんたい', 213, 113, 14)}${tag(284, 46, 'あたま', 272, 72, 13)}${tag(154, 176, 'こども', 104, 187, 12)}${lab(84, 78, 'おとな', 13)}${lab(176, 222, 'おとなの しるし', 14)}`);
  // なんども でて くる かたちは、1枚の図に 1回だけ書く
  for (const n of ['dgh-table']) {
    const count = {}, re = /<path d="([^"]{40,})"/g;
    const fig = window.AHA_FIGURES[n], old = fig.svg;
    for (const m of old.matchAll(re)) count[m[1]] = (count[m[1]] || 0) + 1;
    const twice = Object.keys(count).filter(d => count[d] > 1);
    const svg = old.replace(re, (m, d) => count[d] > 1 ? `<use href="#f-${n}-p${twice.indexOf(d)}"` : m);
    const defs = twice.map((d, i) => `<path id="f-${n}-p${i}" d="${d}"/>`).join('');
    fig.svg = `<defs>${defs}</defs>${svg}`;
  }
})();
