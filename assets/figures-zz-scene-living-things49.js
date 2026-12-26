// いきものの説明図（うしの ことば・ひまわりの きほん・ひまわりと ひがし・ひまわりの はなの つくり）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const P = (c, d) => `<path d="${d}" fill="${c}"/>`;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${f1(s * f * 100) / 100} ${s})">${svg}</g>`;
  const hills = (y, h, a = '#a3c77f', b = '#86b36a', d = 24) => `<path d="M0 ${y}Q90 ${y - 14} 180 ${y - 6}T320 ${y - 12}V${h}H0Z" fill="${a}"/><path d="M0 ${y + d}Q90 ${y + d - 10} 180 ${y + d - 4}T320 ${y + d - 10}V${h}H0Z" fill="${b}"/>`;

  // ---------- うし ----------
  const K = { b: '#4b4543', d: '#35302f', k: '#2f2a29', m: '#857b78' };
  const BULL = line('M-52 -72C-62 -62 -60 -44 -60 -30', K.d, 4) + P(K.k, 'M-60 -36C-66 -28 -66 -20 -60 -14C-55 -20 -55 -28 -60 -36Z')
    + P(K.d, 'M-34 -40h12l-1 40h-10ZM20 -40h13l-1 40h-11Z') + P('#5b524e', 'M-33.500 -6h11v6h-10.500ZM20.500 -6h12v6h-11.500Z')
    + P(K.b, 'M-52 -74C-46 -84 -18 -80 4 -84C16 -100 44 -104 56 -88C60 -62 52 -38 34 -32C10 -27 -22 -29 -40 -34C-56 -42 -58 -62 -52 -74Z') + P(K.d, 'M-50 -46C-20 -38 30 -36 55 -62C54 -48 46 -36 34 -32C10 -27 -22 -29 -40 -34Q-47 -38 -50 -46Z') + line('M0 -79C14 -92 32 -96 44 -92', '#6d6562', 4)
    + P(K.b, 'M-53 -62C-46 -66 -31 -62 -32 -46L-35 0H-46L-46 -28C-53 -38 -56 -52 -53 -62ZM28 -56H48L45 0H32Z') + P('#6b625e', 'M-46 -7h11l-.5 7h-10.500ZM31.500 -7h14l-.5 7h-13Z') + line('M-41 -6V0M38.500 -6V0', '#35302f', 1.300);
  const BHEAD = P(K.b, 'M30 -90C40 -106 50 -108 58 -104L74 -74C66 -56 54 -46 42 -40Z') + P(K.d, 'M74 -74C66 -56 54 -46 42 -40L40 -47C54 -56 60 -66 64 -78Z')
    + P('#8f3f3a', 'M62 -74L90 -70L84 -58L62 -66Z') + P(K.d, 'M54 -72L66 -66L84 -60C88 -56 84 -51 78 -53L58 -58Z')
    + P(K.k, 'M56 -100C44 -108 36 -102 34 -96C40 -88 50 -88 58 -92Z') + P('#e8d9b2', 'M56 -102C50 -114 56 -124 68 -126C64 -118 66 -110 70 -105Z')
    + P(K.b, 'M52 -98C56 -108 70 -108 77 -99L92 -84C99 -76 94 -68 84 -69L62 -72C52 -76 48 -86 52 -98Z') + P(K.m, 'M84 -92L92 -84C99 -76 94 -68 84 -69C78 -73 78 -84 84 -92Z') + `<circle cx="70" cy="-93" r="4" fill="${WHITE}"/><circle cx="70.800" cy="-93" r="2.700" fill="#3a3833"/><circle cx="90" cy="-79" r="1.800" fill="#3a3331"/>`;
  add('ush-bull', '320 230', 'おすの うしは ブル。「ほえる」と いう ことばと なかまかも しれない', `${bg(230, '#b9dce6')}${cloud(44, 34, .8)}<path d="M0 104Q80 86 160 98T320 88V230H0Z" fill="#b8ce86"/>${line('M0 106H320M0 122H320', '#d9b98f', 4)}${P('#c49a6c', 'M20 96h7v38h-7ZM298 96h7v38h-7Z')}<path d="M0 140Q90 132 180 138T320 134V230H0Z" fill="#94b766"/>
    ${shadow(112, 184, 84, 8, .22)}${at(104, 184, 1.36, `${BULL}<g transform="rotate(-10 40 -70)">${BHEAD}</g>`)}
    ${line('M238 74Q246 84 242 96M252 66Q264 82 258 102M266 58Q282 80 274 108', WHITE, 4)}
    <g class="lb"><rect x="222" y="16" width="90" height="32" rx="16" fill="#c9634e"/>${T(267, 38, 'ブオー', 18, '#fff', 'middle', 700)}</g>
    ${tag(262, 158, 'ブル（おす）', 140, 118, 13)}${tag(160, 210, 'ほえる こえが なまえに？', null, null, 14)}`);

  // ひだりがわの うしだけ あかく
  const hid = (id, x, y, s) => `<clipPath id="f-ush-look-words-${id}"><rect x="${x - 28}" y="${y - 52}" width="25" height="70"/></clipPath><g class="lb">${T(x, y, s, 48, INK, 'middle', 700)}</g><g class="lb" clip-path="url(#f-ush-look-words-${id})">${T(x, y, s, 48, '#c9634e', 'middle', 700)}</g><rect x="${x - 29}" y="${y - 50}" width="27" height="62" rx="13" fill="none" stroke="#c9634e" stroke-width="3"/>`;
  add('ush-look-words', '320 240', 'かんじの なかから うしの じを さがす', `${bg(240, '#c3e0e6')}${cloud(40, 30, .8)}<path d="M0 104Q90 88 180 96T320 90V240H0Z" fill="#b8ce86"/><path d="M0 170Q90 160 180 166T320 162V240H0Z" fill="#94b766"/>
    ${shadow(206, 200, 90, 6, .2)}${P('#7a5a3e', 'M118 60h10v140h-10ZM284 60h10v140h-10Z')}${P('#8a6246', 'M94 40H314V168H94Z')}${P('#6d4b34', 'M94 160H314V168H94Z')}${P('#f8efd8', 'M102 48H306V160H102Z')}${P('#6d4b34', 'M86 42L110 26H298L317 42Z')}
    <g class="lb">${T(132, 122, '牛', 48, '#c9634e', 'middle', 700)}</g>${line('M163 66V144', '#d9caa6', 3)}${hid('a', 201, 122, '牧')}${hid('b', 271, 122, '物')}
    ${shadow(48, 206, 22, 4, .2)}${person(48, 204, 2.500, { top: '#6a98bd', bottom: '#5b4636', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -27" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="14.300" cy="-28" r="1.900" fill="#f3cfae"/>' })}
    ${tag(160, 222, 'うしの じが かくれて いるよ', null, null, 14)}`);

  // ---------- ひまわり ----------
  const poly = (n, off, l) => Array.from({ length: n }, (_, i) => { const a = (off + 360 / n * i) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return l.map(([k, ...p]) => k + p.map(([x, y]) => `${f1(x * c - y * s)} ${f1(x * s + y * c)}`).join(' ')).join('') + 'Z'; }).join('');
  const pet = (n, off, a, b, w) => poly(n, off, [['M', [0, -a]], ['C', [-w, -a - (b - a) * .35], [-w * .7, -a - (b - a) * .8], [0, -b]], ['C', [w * .7, -a - (b - a) * .8], [w, -a - (b - a) * .35], [0, -a]]]);
  const GA = Math.PI * (3 - Math.sqrt(5));
  const pt = (i, n, r) => { const a = i * GA, q = r * Math.sqrt((i + .5) / n); return [q * Math.cos(a), q * Math.sin(a), a]; };
  const spots = (n, r, from = 0) => Array.from({ length: n - from }, (_, i) => { const [x, y] = pt(i + from, n, r); return `M${f1(x)} ${f1(y)}h.1`; }).join('');
  // おおきな はな（まえむき、はんけい 80）。きほんの図と おなじ
  const PET = P('#d99a32', pet(20, 9, 34, 80, 15)) + P('#f2c84b', pet(20, 0, 32, 76, 15));
  const SF = `${PET}<circle r="43" fill="#8a5a38"/><path d="M30 -31A43 43 0 0 1 -31 30C6 32 34 6 30 -31Z" fill="#6d4429"/><circle r="17" fill="#a88446" opacity=".55"/>${line(spots(60, 37), '#4e3020', 4)}${line('M-33 -14Q-27 -28 -14 -34', '#c08a5c', 4.500)}`;
  const LEAFR = P('#6ba55a', 'M0 0C12 -26 34 -30 54 -20C46 2 22 12 0 0Z') + P('#528a45', 'M0 0C16 -8 36 -16 54 -20C46 2 22 12 0 0Z');
  const leaf = (x, y, s, f = 1, r = 0) => at(x, y, s, LEAFR, r, f);
  const stem = (d, w = 10) => line(d, '#5f974f', w) + `<g transform="translate(${f1(w * .25)} 0)">${line(d, '#497d3e', w * .4)}</g>`;
  // よこむきの はな（ひだり＝ひがしを むく、はんけい 32）
  const SIDE = P('#5f974f', 'M2 -21C13 -19 20 -9 20 0S13 19 2 21Z') + P('#497d3e', 'M19 4C18 13 11 20 2 21L4 8Z') + `<g transform="scale(.5 1)">${P('#d99a32', pet(14, 13, 6, 34, 11))}${P('#f2c84b', pet(14, 0, 6, 32, 11))}</g><ellipse cx="-2.500" rx="8" ry="15" fill="#6d4429"/><ellipse cx="-3.500" cy="-1" rx="5.500" ry="11.500" fill="#8a5a38"/>`;
  // よこむきの ひとかぶ（ねもとが 0、たかさ 100 くらい）
  const PLANT = stem('M6 0C2 -34 20 -44 14 -68', 5.500) + at(5, -14, .5, LEAFR) + at(6, -26, .5, LEAFR, 0, -1) + `<g transform="translate(-3 -72) rotate(12)">${SIDE}</g>`;
  const defs = (name, svg) => `<defs><g id="f-${name}-x">${svg}</g></defs>`;
  const use = (name, x, y, s = 1, f = 1, o = '') => `<use href="#f-${name}-x" transform="translate(${x} ${y}) scale(${f1(s * f * 100) / 100} ${s})"${o}/>`;
  const rays = (x, y, r, n = 12, c = '#f2cf6b') => `<g transform="translate(${x} ${y})">${line(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return `M${f1(r * 1.65 * Math.cos(a))} ${f1(r * 1.65 * Math.sin(a))}L${f1(r * 2 * Math.cos(a))} ${f1(r * 2 * Math.sin(a))}`; }).join(''), c, 3)}</g>`;
  const moon = (x, y, r) => P('#f7e9b8', `M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * .3}A${r * .85} ${r * .85} 0 0 1 ${x} ${y - r}Z`);
  const clock = (x, y, r, h) => { const a = (h * 30 - 90) * Math.PI / 180; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#c98449"/><circle cx="${x}" cy="${y}" r="${f1(r * .84)}" fill="${WHITE}"/>${line([0, 3, 6, 9].map(k => { const b = k * Math.PI / 6; return `M${f1(x + r * .7 * Math.sin(b))} ${f1(y - r * .7 * Math.cos(b))}h.1`; }).join(''), '#a9a08a', r * .12)}${line(`M${x} ${y}V${f1(y - r * .62)}M${x} ${y}L${f1(x + r * .42 * Math.cos(a))} ${f1(y + r * .42 * Math.sin(a))}`, INK, r * .1)}`; };

  const kiku = `${P('#dcd8cc', pet(20, 9, 8, 50, 9))}${P(WHITE, pet(20, 0, 8, 46, 9))}${P('#efeadd', pet(14, 5, 6, 30, 7))}<circle r="13" fill="#e5b844"/><path d="M9 -9A13 13 0 0 1 -9 9C2 9 9 2 9 -9Z" fill="#c9962f"/>`;
  const kleaf = f => at(0, 0, 1, P('#5f8f6c', 'M0 0C6 -12 12 -8 14 -16C20 -10 26 -14 30 -20C32 -12 40 -12 46 -12C40 -4 44 2 36 4C30 4 28 12 18 8C12 6 6 6 0 0Z') + line('M2 0Q20 -6 38 -9', '#7fae88', 1.600), 0, f);
  add('sfb-family', '320 240', 'ひまわりは キクの なかま', `${bg(240, '#a9d0dc')}${cloud(178, 30, .8)}${hills(150, 240)}
    ${stem('M92 100V214', 10)}${leaf(92, 192, .8)}${leaf(92, 180, .8, -1)}${at(92, 92, .98, SF)}
    ${stem('M238 112V214', 7)}<g transform="translate(238 188)">${kleaf(1)}${kleaf(-1)}</g><g transform="translate(238 166) scale(.7)">${kleaf(1)}${kleaf(-1)}</g>${at(238, 104, 1.100, kiku)}
    ${tag(40, 188, 'ひまわり', null, null, 13)}${tag(288, 212, 'キク', null, null, 13)}${tag(162, 224, 'おなじ キクの なかま', null, null, 14)}`);

  const NAm = [-168, 66, -162, 70, -156, 71, -141, 70, -128, 70, -115, 68, -108, 68, -95, 69, -94, 72, -88, 69, -82, 69, -86, 66, -94, 61, -94, 58, -88, 56.5, -82, 55, -80, 51, -79, 54, -77, 57, -78, 62, -72, 61.5, -69, 59, -64, 60, -61, 56, -56, 52, -60, 50, -66, 50, -64, 46, -60, 46, -66, 43.5, -70, 43, -71, 41, -74, 40, -76, 36, -81, 31.5, -80, 26, -82, 27, -84, 30, -90, 29.5, -97, 28, -97, 22, -94, 18, -91, 19, -90, 21, -87, 21, -88, 16, -83, 15, -83, 10, -80, 9, -83, 8, -88, 13, -94, 16, -100, 17, -105, 20, -106, 23, -112, 29, -114, 31, -110, 24, -112, 26, -115, 30, -117, 33, -121, 35, -124, 40, -124, 47, -130, 54, -137, 58.5, -147, 61, -152, 59, -160, 55.5, -157, 58.5, -162, 59, -165, 62, -161, 64];
  const SAm = [-80, 9, -77, 8, -72, 12, -62, 10.5, -51, 4, -44, -2, -35, -6, -39, -15, -48, -28, -58, -38, -66, -45, -75, -45, -71, -30, -70, -18, -76, -13, -81, -5, -80, 1, -77, 4, -78, 8];
  const GRE = [-73, 78, -60, 82, -30, 83, -20, 76, -22, 70, -40, 65, -44, 60, -52, 65, -54, 70, -60, 76];
  const ARC = [-120, 75, -105, 78, -90, 82, -68, 82, -80, 74, -66, 67, -65, 63, -75, 65, -88, 73, -100, 73, -112, 70];
  const globe = (cx, cy, R, l0 = -92, p0 = 38) => l => { const D = Math.PI / 180; let s = ''; for (let i = 0; i < l.length; i += 2) { const a = (l[i] - l0) * D, p = l[i + 1] * D, q = p0 * D; s += `${i ? 'L' : 'M'}${f1(cx + R * Math.cos(p) * Math.sin(a))} ${f1(cy - R * (Math.cos(q) * Math.sin(p) - Math.sin(q) * Math.cos(p) * Math.cos(a)))}`; } return s; };
  const g = globe(160, 112, 98);
  const par = p => Array.from({ length: 13 }, (_, i) => [-92 - 78 + i * 13, p]).flat(), mer = m => Array.from({ length: 9 }, (_, i) => [m, -20 + i * 13.5]).flat();
  const land = (l, c) => `<path d="${g(l)}Z" fill="${c}" stroke="${c}" stroke-width="2.500" stroke-linejoin="round"/>`;
  add('sfb-home', '320 250', 'ひまわりの ふるさとは きたアメリカ', `${bg(250, '#33465f')}${line('M24 30h.1M60 66h.1M34 120h.1M52 190h.1M292 40h.1M276 90h.1M300 140h.1M270 196h.1M20 226h.1M306 220h.1', '#f7e9b8', 3)}
    <circle cx="160" cy="112" r="104" fill="#6f95b8" opacity=".5"/><circle cx="160" cy="112" r="98" fill="#7fb4d3"/>${line([par(0), par(30), mer(-140), mer(-92), mer(-44)].map(g).join(''), '#a4cde2', 1.200)}
    ${land(SAm, '#b9c9a0')}${land(GRE, '#e8ece6')}${land(ARC, '#c3d3a8')}${land(NAm, '#86b36a')}
    <path d="M222 36A98 98 0 0 1 84 174A98 98 0 0 0 222 36Z" fill="#2a3a52" opacity=".16"/>
    ${stem('M150 108V140', 4)}${leaf(150, 136, .3)}${leaf(150, 136, .3, -1)}${at(150, 100, .3, SF)}
    ${tag(160, 230, 'ふるさとは きたアメリカ', null, null, 14)}${tag(268, 122, 'きたアメリカ', 186, 90, 12.500)}`);

  add('sfb-size', '320 284', 'はなの さしわたしは 10〜40センチ。ひとの かおより おおきい ことも ある', `${bg(284, '#a9d4e2')}${cloud(256, 44, .9)}${hills(190, 284)}
    ${stem('M104 110V284', 13)}${leaf(104, 220, .9)}${leaf(104, 206, .9, -1)}${at(104, 120, 1, SF)}
    ${line('M24 30V44M184 30V44M24 37H184', WHITE, 3.500)}
    ${shadow(246, 246, 34, 6, .2)}${person(244, 244, 4, { top: '#c9634e', long: true, arm: '<path d="M-6 -21.500L-12 -25M6 -21.500L8.600 -13.500" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-13.500" cy="-26" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${tag(104, 18, 'さしわたし 10〜40センチ', null, null, 13)}${tag(160, 266, 'かおより おおきい ことも', null, null, 14)}`);

  const mon = i => { const x = 10 + i * 25, on = i > 5 && i < 9; return `<rect x="${x + 1}" y="190" width="23" height="${on ? 34 : 24}" rx="5" fill="${on ? '#e5b844' : '#f3e9d2'}"/>`; };
  add('sff-season', '320 250', 'ひまわりの はなは 7〜9がつに さく', `${bg(250, '#7fb4d3')}${sun(48, 44, 18)}${rays(48, 44, 18)}${cloud(262, 38, 1)}${hills(140, 250)}
    ${defs('sff-season', SF)}${[[36, 114, .34], [88, 122, .27], [232, 122, .27], [284, 114, .34]].map(([x, y, s]) => stem(`M${x} ${y}V178`, 5) + leaf(x, 160, .4) + leaf(x, 154, .4, -1) + use('sff-season', x, y, s)).join('')}
    ${stem('M160 80V184', 9)}${leaf(160, 164, .75)}${leaf(160, 152, .75, -1)}${use('sff-season', 160, 72, .66)}
    <path d="M0 182H320V250H0Z" fill="#6f9a56"/>${Array.from({ length: 12 }, (_, i) => mon(i)).join('')}<g class="lb">${Array.from({ length: 12 }, (_, i) => T(22.5 + i * 25, i > 5 && i < 9 ? 212 : 207, i + 1, i > 5 && i < 9 ? 17 : 12, i > 5 && i < 9 ? INK : '#8a8272', 'middle', i > 5 && i < 9 ? 700 : 400)).join('')}</g>
    ${T(160, 243, '7〜9がつに さく', 14, '#fff', 'middle', 700)}`);

  // 1メートル＝17
  const tall = (x, h) => { const y = 226 - h * 17; return stem(`M${x} ${f1(y + 14)}V226`, 5) + Array.from({ length: 6 }, (_, i) => leaf(x, f1(212 - i * h * 2.3), .3, i % 2 ? 1 : -1)).join('') + use('sfb-record', x, f1(y + 14), .18) + line(`M${x + 24} ${f1(y)}H${x + 34}M${x + 29} ${f1(y)}V226M${x + 24} 226H${x + 34}`, WHITE, 2.4); };
  add('sfb-record', '320 270', 'せかいいち たかい ひまわりは 2025ねんの 10.90メートル。それまでは 2014ねんの 9.17メートル', `${bg(270, '#8fc0da')}${cloud(40, 96, .9)}${cloud(290, 34, .7)}${defs('sfb-record', SF)}${tree(14, 224, .9, '#6f9f7f')}${tree(302, 224, 1.100, '#6f9f7f')}${hills(224, 270, '#a3c77f', '#86b36a', 16)}
    ${tall(96, 9.17)}${tall(212, 10.9)}${shadow(56, 229, 8, 2, .2)}${person(56, 228, .52, { top: '#c9634e' })}${shadow(174, 229, 8, 2, .2)}${person(174, 228, .52, { top: '#e5b844', long: true })}
    ${tag(56, 24, '2014ねん', null, null, 12)}${tag(58, 48, '9.17メートル', null, null, 12)}<g class="lb"><rect x="248" y="62" width="66" height="62" rx="12" fill="${WHITE}"/>${T(281, 80, '2025ねん', 12)}${T(281, 98, '10.90', 14)}${T(281, 115, 'メートル', 12)}</g>${tag(160, 254, 'せかいいち たかい ひまわり', null, null, 13.500)}`);

  add('sfb-look', '320 250', 'みてみよう。ひまわりの せの たかさを、じぶんの せと くらべる', `${bg(250, '#bfe0e4')}${cloud(34, 40, .8)}<path d="M0 96H320V190H0Z" fill="#e6cfa8"/>${line('M0 112H320M0 168H320', '#cfae7f', 6)}${line(Array.from({ length: 11 }, (_, i) => `M${10 + i * 30} 88V186`).join(''), '#f0dfc0', 13)}<path d="M0 182H320V250H0Z" fill="#b98d5e"/><path d="M0 182Q90 176 180 180T320 178V194H0Z" fill="#86b36a"/>
    ${shadow(118, 212, 26, 5, .2)}${stem('M118 66V210', 10)}${leaf(118, 186, .9)}${leaf(118, 160, .9, -1)}${leaf(118, 136, .7)}${at(118, 62, .64, SF)}
    ${line('M60 11H262', WHITE, 2.600, ' stroke-dasharray="6 6"')}${line('M176 112H262', WHITE, 2.600, ' stroke-dasharray="6 6"')}${line('M252 20V104M246 27L252 19L258 27M246 97L252 105L258 97', '#c9634e', 3)}
    ${shadow(210, 213, 24, 5, .2)}${person(210, 212, 2.450, { top: '#e09d62', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L11 -29L7 -38" stroke="#e09d62" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="5.500" cy="-40" r="2" fill="#f3cfae"/>' })}
    ${tag(160, 232, 'せくらべ しよう', null, null, 14)}`);

  add('sfh-name', '320 260', '「ひまわり」は、おひさまの うごきに あわせて はなが まわると みられた ことから ついた なまえ', `${bg(260, '#9fcfe0')}${line('M44 104C70 14 250 14 276 104', WHITE, 3, ' stroke-dasharray="3 9"')}<g opacity=".55">${sun(44, 100, 13)}${sun(276, 100, 13)}</g>${sun(160, 37, 16)}${hills(206, 260)}
    ${defs('sfh-name', SIDE)}${stem('M160 150V262', 11)}${leaf(160, 234, .85)}${leaf(160, 222, .85, -1)}
    <g opacity=".6">${stem('M160 204C160 180 134 178 116 160', 6)}${stem('M160 204C160 180 186 178 204 160', 6)}${use('sfh-name', 92, 152, 1.200)}${use('sfh-name', 228, 152, 1.200, -1)}</g>${at(160, 134, .62, SF)}
    ${line('M108 100Q160 58 208 94', '#c97f3e', 5)}${P('#c97f3e', 'M219 103L200 100L212 86Z')}
    ${tag(208, 26, 'ひ', 170, 36, 14)}${tag(284, 48, 'まわり', 200, 85, 14)}${tag(160, 242, 'ひ＋まわり', null, null, 16)}`);

  const F1 = (x, w, sky, a, b) => `<path d="M${x} 0H${x + w}V230H${x}Z" fill="${sky}"/><path d="M${x} 156Q${x + w / 2} 146 ${x + w} 156V230H${x}Z" fill="${a}"/><path d="M${x} 176Q${x + w / 2} 168 ${x + w} 176V230H${x}Z" fill="${b}"/>`;
  add('sf-track', '320 230', 'そだって いる ひまわりは、あさは ひがし、ひるに にしへ むきを かえ、よるの うちに ひがしへ もどる', `${defs('sf-track', PLANT)}${F1(0, 105, '#f3d9b0', '#a3c77f', '#86b36a')}${sun(16, 112, 12)}<path d="M0 148Q20 142 40 150V160H0Z" fill="#a3c77f"/>${F1(107, 105, '#9fcfe0', '#a3c77f', '#86b36a')}${sun(188, 58, 13)}${rays(188, 58, 13)}${F1(214, 106, '#33465f', '#4d6b5a', '#3f5a4c')}${moon(296, 44, 11)}${line('M232 34h.1M252 60h.1M276 26h.1M308 80h.1M226 84h.1', '#f7e9b8', 3)}<path d="M105 0h2.500V230h-2.500ZM212 0h2.500V230h-2.500Z" fill="${WHITE}"/>
    ${use('sf-track', 58, 184, 1.100)}${use('sf-track', 144, 184, 1.100, -1)}${use('sf-track', 266, 184, 1.100)}
    ${line('M124 74Q140 56 154 64', '#c97f3e', 4)}${P('#c97f3e', 'M165 73L149 71L158 58Z')}${line('M292 74Q270 56 252 64', '#e5b844', 4)}${P('#e5b844', 'M241 71L250 57L257 71Z')}
    ${tag(30, 42, 'ひがし', null, null, 12)}${tag(190, 136, 'にし', null, null, 12)}${tag(244, 42, 'ひがし', null, null, 12)}${tag(52, 18, 'あさ', null, null, 13)}${tag(160, 18, 'ひる', null, null, 13)}${tag(266, 18, 'よる', null, null, 13)}${tag(160, 212, 'ひるに おって よるに もどる', null, null, 13.500)}`);

  // まがった くき。dir=1 で みぎ（にし）へ まがる。そとがわの すじが ながい
  const bend = (x, y, dir, c, c2) => {
    const R = 150, W = 15, M = .72, q = (t, o) => `${f1(x + dir * (R - (R + o) * Math.cos(t)))} ${f1(y - (R + o) * Math.sin(t))}`, arcT = (o, a, b) => Array.from({ length: 9 }, (_, i) => `${i ? 'L' : 'M'}${q(a + (b - a) * i / 8, o)}`).join('');
    const band = (a, b) => arcT(a, 0, M) + arcT(b, M, 0).replace('M', 'L') + 'Z';
    const [ex, ey] = q(M, 0).split(' ').map(Number), hd = q(.62, W + 13).split(' ').map(Number);
    return P('#5f974f', band(-W, W)) + P(c, band(3, W)) + P('#497d3e', dir > 0 ? band(-W, -9) : band(-W, -11)) + line(Array.from({ length: 8 }, (_, i) => `M${q(M * (i + .5) / 8, -W)}L${q(M * (i + .5) / 8, W)}`).join(''), '#d5e6b8', 1.800)
      + line(arcT(W + 13, .1, .6), c2, 5) + `<path d="M0 -12L9 4H-9Z" fill="${c2}" transform="translate(${hd[0]} ${hd[1]}) rotate(${dir * 36})"/>` + at(f1(ex + dir * 20), f1(ey - 15), 1.150, SIDE, dir * -34, -dir);
  };
  add('sf-stem', '320 260', 'ひるは くきの ひがしがわが よく のびて にしへ まがる。よるは にしがわが のびて ひがしへ もどる', `${F1(0, 159, '#a9d4e2', '#a3c77f', '#86b36a').replace(/230/g, '260')}${F1(161, 159, '#33465f', '#4d6b5a', '#3f5a4c').replace(/230/g, '260')}<path d="M159 0h2.500V260h-2.500Z" fill="${WHITE}"/>
    ${sun(140, 22, 9)}${moon(186, 20, 9)}${line('M286 74h.1M300 100h.1M176 130h.1M262 56h.1', '#f7e9b8', 3)}
    ${bend(50, 194, 1, '#e8b06a', '#c9634e')}${bend(270, 194, -1, '#8fb8d6', '#8fc3e6')}
    ${tag(80, 18, 'ひる', null, null, 13)}${tag(240, 18, 'よる', null, null, 13)}${tag(27, 52, 'ひがし', null, null, 11.500)}${tag(136, 138, 'にし', null, null, 11.500)}${tag(192, 138, 'ひがし', null, null, 11.500)}${tag(297, 52, 'にし', null, null, 11.500)}
    ${tag(80, 212, 'ひがしがわが のびる', null, null, 12)}${tag(240, 212, 'にしがわが のびる', null, null, 12)}${tag(160, 242, 'くきが かわりばんこに のびる', null, null, 13.500)}`);

  add('sf-clock', '320 260', 'ひまわりの からだの なかの とけいが、のびる ための ホルモンに はたらきかける', `${bg(260, '#b5dbe0')}${sun(24, 34, 14)}${hills(196, 260)}
    ${stem('M96 210V262', 12)}${stem('M90 262C86 190 104 150 92 104', 12)}${leaf(92, 214, .95, -1)}${leaf(94, 226, .8)}<g transform="translate(74 88) rotate(12)"><g transform="scale(1.900)">${SIDE}</g></g>
    <path d="M97 142L196 56M97 158L190 178" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="5 5"/><circle cx="97" cy="150" r="10" fill="none" stroke="${WHITE}" stroke-width="3"/>
    <clipPath id="f-sf-clock-c"><circle cx="232" cy="114" r="70"/></clipPath><circle cx="232" cy="114" r="75" fill="${WHITE}"/><g clip-path="url(#f-sf-clock-c)"><path d="M160 40H304V190H160Z" fill="#8fbf74"/>${line('M160 74H304M160 110H304M160 148H304M196 40V74M250 40V74M178 74V110M284 74V110M190 110V148M240 110V148M286 110V148M210 148V190M262 148V190', '#b9d9a0', 3)}<path d="M286 40H304V190H270Q292 120 286 40Z" fill="#5f974f" opacity=".5"/></g>
    ${clock(212, 92, 27, 7)}${arrow(253, 135, 135, 20, '#c97f3e', 9)}
    ${line('M256 152h.1M270 146h.1M264 162h.1M278 134h.1M248 164h.1M282 150h.1', '#c9634e', 8)}${line('M255 150.500h.1M269 144.500h.1M263 160.500h.1M277 132.500h.1M247 162.500h.1M281 148.500h.1', '#e79a86', 2.600)}
    ${tag(232, 24, 'からだの なかの とけい', 212, 68, 12)}${tag(238, 204, 'のびる ための ホルモン', 264, 162, 12)}${tag(160, 242, 'なかの とけいが うごかす', null, null, 14)}`);

  add('sf-humanclock', '320 240', 'からだの なかの とけいが 1にちの リズムを つくる みかたは、ひとの ねむりにも つかえる', `${F1(0, 159, '#f3d9b0', '#a3c77f', '#86b36a').replace(/230/g, '240')}${sun(20, 122, 13)}<path d="M0 150Q24 142 48 152V166H0Z" fill="#a3c77f"/>${at(56, 190, 1.250, PLANT)}
    <path d="M161 0H320V240H161Z" fill="#53698a"/><path d="M161 184H320V240H161Z" fill="#7a6250"/><path d="M161 180H320V185H161Z" fill="#8798b0"/><rect x="172" y="44" width="52" height="54" rx="4" fill="#8798b0"/><path d="M177 49H219V93H177Z" fill="#26354f"/>${moon(200, 70, 10)}
    ${P('#8a6246', 'M172 118h10v82h-10ZM304 146h9v54h-9Z')}${P('#a67a50', 'M178 166H308V188H178Z')}${P('#f3ece0', 'M182 148H306V170H182Z')}${P(WHITE, 'M182 140Q182 132 192 132H218Q226 132 226 140V152H182Z')}
    <g transform="translate(210 138)"><circle r="17" fill="#f3cfae"/><path d="M-17 2C-20 -14 -10 -21 1 -20S19 -12 17 2C13 -8 4 -10 -2 -10S-14 -6 -17 2Z" fill="#5a4334"/>${line('M-10 1q3 3 6 0M4 1q3 3 6 0M-3 8q3 2 6 0', INK, 1.700)}<circle cx="-10" cy="6" r="3" fill="#e3aab2"/><circle cx="10" cy="6" r="3" fill="#e3aab2"/></g>${P('#c9634e', 'M196 152Q250 134 306 150V178H196Z')}${P('#a84d3b', 'M196 170Q250 160 306 168V178H196Z')}${P('#f3e6d6', 'M196 152Q212 146 228 146V157Q210 158 196 164Z')}
    ${clock(122, 58, 24, 7)}${clock(284, 70, 24, 9)}
    ${tag(56, 18, 'ひまわり', null, null, 12.500)}${tag(117, 100, 'あさ ひがし', null, null, 12)}${tag(240, 18, 'ひと', null, null, 12.500)}${tag(272, 112, 'よる ねむく', null, null, 12)}${tag(160, 220, 'からだの なかの とけい', null, null, 14)}`);

  const signE = (x, y) => `${P('#8a6246', `M${x - 3} ${y}h7v52h-7Z`)}<path d="M${x - 44} ${y}L${x - 30} ${y - 14}H${x + 32}V${y + 14}H${x - 30}Z" fill="#c98449"/><path d="M${x - 44} ${y}L${x - 30} ${y + 14}H${x + 32}V${y + 9}H${x - 30}Z" fill="#a8693a"/><g class="lb">${T(x, y + 5, 'ひがし', 14, '#fff', 'middle', 700)}</g>`;
  add('sf-stop', '320 230', 'さききった ひまわりは うごかなく なって、ひがしを むいた まま とまる', `${bg(230, '#a9d4e2')}${cloud(150, 28, .8)}${sun(290, 46, 16)}${rays(290, 46, 16)}${hills(130, 230, '#a3c77f', '#86b36a', 36)}
    ${defs('sf-stop', PLANT)}${[124, 160, 196, 232, 268, 304].map((x, i) => use('sf-stop', x, 142 - i % 2 * 3, .5)).join('')}${signE(54, 58)}<path d="M0 134Q60 126 110 132V150H0Z" fill="#a3c77f"/>
    ${[46, 122, 198, 274].map(x => shadow(x - 14, 197, 20, 4, .18) + use('sf-stop', x, 196, 1.050)).join('')}
    ${tag(160, 214, 'みんな ひがしを むく', null, null, 14)}`);

  // うえから みた はな。みぎ（ひがし）を むく
  const TOP = P('#4f8a45', 'M-4 0C-10 -14 -22 -14 -26 -8C-20 2 -10 4 -4 0ZM-4 0C-8 14 -20 16 -26 10C-20 0 -10 -4 -4 0Z') + at(0, 0, .62, SIDE, 0, -1);
  add('sf-drone', '320 250', 'ドローンで にせんはっぴゃくほんの ひまわりの むきを しらべたら、へいきんは ほぼ まひがし', `${bg(250, '#8a6f4d')}${line('M0 34H320M0 78H320M0 122H320M0 166H320M0 206H320', '#7a9f5a', 26)}${defs('sf-drone', TOP)}
    ${Array.from({ length: 40 }, (_, i) => { const x = 24 + i % 8 * 40, y = [34, 78, 122, 166, 206][i / 8 | 0]; return `<use href="#f-sf-drone-x" transform="translate(${x} ${y}) rotate(${[-9, 6, 0, 12, -5, 8, -12, 3, -2, 10, -7][i % 11]})"/>`; }).join('')}
    <g transform="translate(18 26)" opacity=".22">${line('M116 70L172 122M172 70L116 122', '#2a2924', 8)}<circle cx="116" cy="70" r="17"/><circle cx="172" cy="70" r="17"/><circle cx="116" cy="122" r="17"/><circle cx="172" cy="122" r="17"/></g>
    ${line('M116 70L172 122M172 70L116 122', '#5f6f7c', 7)}<rect x="126" y="80" width="36" height="32" rx="10" fill="#e8ecee"/><path d="M150 80h2q10 0 10 10v12q0 10 -10 10h-16q14 -8 14 -32Z" fill="#b9c3c8"/><circle cx="144" cy="96" r="6" fill="#3a4a56"/><circle cx="142.500" cy="94.500" r="2" fill="#9fcfe0"/>${[[116, 70], [172, 70], [116, 122], [172, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#e8f2f5" opacity=".6"/>${line(`M${x - 14} ${y - 5}L${x + 14} ${y + 5}`, '#5f6f7c', 4)}<circle cx="${x}" cy="${y}" r="4" fill="#c9634e"/>`).join('')}
    ${line('M214 100H280', WHITE, 13)}${P(WHITE, 'M308 100L276 80V120Z')}${line('M214 100H280', '#c9634e', 8)}${P('#c9634e', 'M303 100L279 85V115Z')}
    ${tag(256, 62, 'ひがし', null, null, 14)}${tag(50, 18, '2800ぽん', null, null, 13)}${tag(160, 233, 'へいきんは ほぼ まひがし', null, null, 14)}`);

  // ひだりむきに とぶ ハチ
  const BEE = `${line('M-4 7l-3 6M1 8l-1 6M6 7l2 6', '#4a3a2c', 1.500)}<ellipse cx="4" rx="12" ry="8" fill="#e5b03c"/><path d="M4 -8q5 8 0 16l5 -.6q5 -7 0 -14.800ZM12 -6q4 6 0 12l3 -3q2 -3 0 -6Z" fill="#4a3a2c"/><circle cx="-8" cy="-1" r="6" fill="#5a4636"/><circle cx="-10" cy="-2" r="1.500" fill="${WHITE}"/>${line('M-11 -6l-4 -4M-8 -7l-1 -5', '#4a3a2c', 1.400)}<ellipse cx="8" cy="-11" rx="5" ry="8" fill="#dfeef2" transform="rotate(40 8 -11)"/><ellipse cx="2" cy="-13" rx="5.500" ry="10" fill="#f4fbfc" transform="rotate(12 2 -13)"/>`;
  add('sf-bees', '320 240', 'ひがしむきの はなは あさ はやく あたたまり、はなに くる むしが ごばい', `${bg(240, '#f5dfba')}<path d="M200 0H320V240H200Z" fill="#cfe0e2"/><path d="M150 0C200 40 180 90 214 160H320V0Z" fill="#cfe0e2"/>${sun(20, 122, 18)}${rays(20, 122, 18, 16)}${hills(158, 240)}
    ${defs('sf-bees', PLANT)}<circle cx="136" cy="80" r="42" fill="#f2b04a" opacity=".35"/>${shadow(150, 188, 26, 4, .16)}${use('sf-bees', 140, 188, 1.500)}${shadow(248, 188, 26, 4, .16)}${use('sf-bees', 236, 188, 1.500, -1)}
    ${defs('sf-bees-b', BEE)}${[[94, 48], [52, 54], [96, 82], [56, 88], [88, 118]].map(([x, y], i) => use('sf-bees-b', x, y, .95, -1)).join('')}${use('sf-bees-b', 296, 72, .95)}
    ${tag(110, 18, 'あさ はやく あたたまる', null, null, 12)}${tag(118, 200, 'ひがしむき', null, null, 12.500)}${tag(258, 200, 'にしむき', null, null, 12.500)}${tag(160, 224, 'むしが ごばい', null, null, 14)}`);

  add('sf-morning', '320 240', 'ごごより あさの ほうが はれやすい ところでは、ひがしを むくと ひかりを いちばん おおく うけられる', `${bg(240, '#a6d5e6')}<path d="M176 0C196 50 170 110 190 180H320V0Z" fill="#b4bfc6"/>${P('#f7e3a0', 'M46 62L142 44V128Z')}${sun(40, 62, 20)}${rays(40, 62, 20, 14)}<g opacity=".8">${sun(238, 30, 14)}</g>${cloud(232, 50, 1.500, '#e3e8ea')}${cloud(284, 70, 1.700, '#d3dadd')}${cloud(236, 90, 1.300, '#c6ced2')}${hills(166, 240)}<path d="M190 162Q260 156 320 154V240H200Z" fill="#5f7f5a" opacity=".22"/>
    ${shadow(172, 196, 28, 5, .18)}${at(156, 196, 1.700, PLANT)}
    ${tag(64, 132, 'あさ：はれ', null, null, 13)}${tag(264, 132, 'ごご：くもり', null, null, 13)}${tag(38, 18, 'ひがし', null, null, 12.500)}${tag(286, 18, 'にし', null, null, 12.500)}${tag(160, 218, 'あさの ひかりを たくさん', null, null, 14)}`);

  add('sf-kansas', '320 240', 'カンザスしゅうでも、わかい ひまわりは ひるの あいだ おひさまの ほうへ かおを むける ことが しられて いた', `${bg(240, '#8fc6df')}${sun(276, 44, 20)}${rays(276, 44, 20, 14)}${cloud(120, 58, .8)}${cloud(40, 74, .6)}<path d="M0 128H320V240H0Z" fill="#dcc27a"/><path d="M0 142Q160 136 320 142V240H0Z" fill="#c9ab5c"/>
    ${P('#c9634e', 'M30 108L46 96L62 108V130H30Z')}${P('#a34a3a', 'M46 96H84L98 108V130H62V108Z')}${P('#d9dde0', 'M104 94Q111 86 118 94V130H104Z')}${P('#a9b3b9', 'M112 89Q116 90 118 94V130H112Z')}${tree(16, 132, .8)}
    <path d="M0 176Q90 166 180 172T320 168V240H0Z" fill="#94b06a"/>${defs('sf-kansas', stem('M6 0C2 -34 20 -44 14 -68', 5.5) + at(5, -14, .5, LEAFR) + at(6, -26, .5, LEAFR, 0, -1) + `<g transform="translate(-1 -74) rotate(28) scale(.86)">${SIDE}</g>`)}
    ${[[178, 176, .74], [240, 176, .74], [300, 178, .76]].map(([x, y, s]) => use('sf-kansas', x, y, s, -1)).join('')}${[[142, 200, 1.250], [206, 198, 1.150], [268, 202, 1.200]].map(([x, y, s]) => shadow(x - 8, y, 18, 3.500, .18) + use('sf-kansas', x, y, s, -1)).join('')}
    ${tag(62, 22, 'カンザスしゅう', null, null, 13)}${tag(160, 220, 'わかい うちは おひさまを おう', null, null, 13.500)}`);

  add('sf-look', '320 250', 'ひまわりばたけで、はなが どっちを むいて いるか、あさ おひさまが でる ほうと くらべる。おひさまを ちょくせつ みない', `${bg(250, '#f6dcb4')}<path d="M0 0H320V60Q160 30 0 60Z" fill="#c9dfe0"/>${sun(28, 104, 20)}${hills(126, 250, '#a3c77f', '#86b36a', 40)}
    ${defs('sf-look', PLANT)}${[108, 128, 186, 206, 228, 318].map((x, i) => use('sf-look', x, 140 - i % 2 * 3, .46)).join('')}${[80, 158].map(x => shadow(x + 14, 200, 20, 4, .16) + use('sf-look', x, 198, 1.050)).join('')}
    ${shadow(280, 210, 26, 5, .18)}${person(272, 208, 2.500, { top: '#6a98bd', bottom: '#5b4636', arm: '<path d="M-6 -21.500L-14 -24.500M6 -21.500L8.600 -13.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-15.500" cy="-25" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}${P('#e6cf94', 'M236 118Q272 104 308 118Q272 128 236 118Z')}${P('#d6b96f', 'M252 114Q254 90 272 90T292 114Q272 120 252 114Z')}${P('#c9634e', 'M252 114L253 107Q272 113 291 107L292 114Q272 120 252 114Z')}
    ${tag(62, 70, 'あさ でる ほう', 34, 96, 12)}${tag(160, 18, 'おひさまを ちょくせつ みない', null, null, 12.500)}${tag(160, 230, 'どっちを むいて いるかな', null, null, 14)}`);

  // ---------- はなの つくり ----------
  add('sff-ray', '320 240', 'まわりの きいろい 1まい 1まいが、ぜつじょうかと いう ひとつの はな', `${bg(240, '#d8b98f')}${line('M0 56H320M0 118H320M0 180H320', '#c9a778', 2)}
    <g transform="translate(8 10)" opacity=".14">${at(56, 118, 1.350, `<circle r="78" fill="#2a2924"/>`)}</g>${at(56, 112, 1.350, SF)}
    ${P('#a88a60', 'M182 38L300 30L306 184L188 190Z')}${P('#f8f1e0', 'M178 32L298 26L302 180L182 186Z')}
    ${line('M158 88L196 98', WHITE, 3, ' stroke-dasharray="4 6"')}
    <g transform="translate(6 0)">${P('#2a2924', 'M222 148C196 122 200 74 226 46L234 54L244 42C266 70 270 118 244 148Z').replace('/>', ' opacity=".12" transform="translate(5 5)"/>')}${P('#f2c84b', 'M222 148C196 122 200 74 226 46L234 54L244 42C266 70 270 118 244 148Z')}${P('#dda53a', 'M244 42C266 70 270 118 244 148H234C254 118 256 74 244 42Z')}${line('M226 138C216 112 218 84 226 62M234 140V68M242 138C250 112 249 84 243 62', '#dda53a', 2.400)}${P('#d9cf96', 'M224 144H242L239 158H227Z')}${P('#f1edd2', 'M226 157H240C243 166 240 174 233 175C226 174 223 166 226 157Z')}</g>
    ${tag(242, 18, 'これで ひとつの はな', null, null, 12.500)}${tag(160, 214, 'ぜつじょうか', 224, 126, 14)}`);

  add('sff-disk', '320 240', 'まんなかには、ちいさな とうじょうかが なんびゃくも ある', `${bg(240, '#9cc7a4')}<g transform="translate(128 116)">${P('#d99a32', pet(18, 10, 80, 190, 34))}${P('#f2c84b', pet(18, 0, 80, 182, 34))}<circle r="104" fill="#5b3823"/><path d="M73 -74A104 104 0 0 1 -74 73C20 78 82 14 73 -74Z" fill="#4a2c1b"/>
    <defs><path id="f-sff-disk-o" d="${spots(300, 98, 90)}"/><path id="f-sff-disk-i" d="${spots(300, 98).split('M').slice(1, 91).map(s => 'M' + s).join('')}"/></defs><g stroke-linecap="round" fill="none"><use href="#f-sff-disk-o" stroke="#8a5a38" stroke-width="9.500"/><use href="#f-sff-disk-o" stroke="#e5b03c" stroke-width="6"/><use href="#f-sff-disk-o" stroke="#6d4429" stroke-width="2.600"/><use href="#f-sff-disk-i" stroke="#8a6a3a" stroke-width="8.500"/><use href="#f-sff-disk-i" stroke="#b39a55" stroke-width="4" transform="translate(-.8 -.8)"/></g></g>
    <circle cx="264" cy="76" r="45" fill="${WHITE}"/><circle cx="264" cy="76" r="40" fill="#e3eed8"/>${line('M222 92L200 103', WHITE, 3)}<circle cx="192" cy="107" r="9" fill="none" stroke="${WHITE}" stroke-width="3"/>
    ${P('#8a5a38', 'M253 98V68L247 58L257 62L264 53L271 62L281 58L275 68V98Z')}${P('#6d4429', 'M267 57L271 62L281 58L275 68V98H266Z')}${line('M264 60V48M264 50C260 43 254 44 254 49M264 50C268 43 274 44 274 49', '#f0c65a', 3.600)}${P('#e6e0b8', 'M254 97H274L270 112H258Z')}
    ${tag(262, 138, 'とうじょうか', 264, 90, 13)}${tag(160, 220, 'なんびゃくも ある', null, null, 14)}`);

  // たねの ならび
  const SN = 260, SR = 86, sp = (a, k) => Array.from({ length: Math.floor((SN - 1 - a) / k) + 1 }, (_, i) => pt(a + i * k, SN, SR)).map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
  const fam = (k, l) => l.map(a => sp(a, k)).join('');
  add('sff-spiral', '320 270', 'たねの ならびの らせんの かずは、やく 74パーセントが 34・55・89のような フィボナッチすう', `${bg(270, '#c99a6b')}${line('M0 50H320M0 112H320M0 176H320M0 236H320', '#b98759', 2)}${shadow(112, 132, 100, 98, .16)}<g transform="translate(106 118)">${P('#8fae62', pet(26, 0, 84, 103, 11))}<circle r="93" fill="#d6bd86"/><path d="M66 -66A93 93 0 0 1 -66 66C20 70 74 14 66 -66Z" fill="#bfa36a"/>
    ${line(spots(SN, SR), '#4a4038', 7.600)}${line(fam(21, [40, 45, 50]), '#e79a5c', 3.600)}${line(fam(34, [38, 46, 54]), '#8fc3e6', 3.600)}</g>
    ${P('#a87c50', 'M212 28H314V186H212Z')}${P('#f8f1e0', 'M208 24H310V182H208Z')}
    <g class="lb">${T(259, 48, '1・1・2・3・5', 12.500)}${T(259, 70, '8・13・21', 13)}${T(259, 100, '34・55・89', 14.500, '#c9634e', 'middle', 700)}${T(259, 116, '…', 13)}</g>${line('M222 126H296', '#d9caa6', 2)}<g class="lb">${T(259, 145, 'やく', 12.500)}${T(259, 168, '74パーセント', 14, '#c9634e', 'middle', 700)}</g>
    ${tag(160, 249, 'フィボナッチすうの らせん', null, null, 13.500)}`);

  add('sff-turing', '320 250', 'すうがくしゃの アラン・チューリングも、1950ねんだいに しょくぶつの ならびかたを けんきゅうした', `${room(250, 190, '#dfe3d3', '#a87c50')}<rect x="16" y="22" width="78" height="86" rx="3" fill="#8a6246"/><path d="M22 28H88V102H22Z" fill="#b5d6e0"/><path d="M22 84Q50 74 88 82V102H22Z" fill="#8fae7a"/>${line('M55 28V102M22 64H88', '#8a6246', 4)}
    <rect x="186" y="18" width="122" height="104" rx="3" fill="#8a6246"/><path d="M192 24H302V116H192Z" fill="#4f6b5c"/>${line('M192 24M202 40H226M202 50H220M202 60H228', '#cfe0d2', 2.400)}<g transform="translate(262 70)">${line(spots(90, 34), '#f3ecd8', 3.400)}${line(Array.from({ length: 5 }, (_, i) => pt(6 + i * 21, 90, 34)).filter((_, i) => i < 4).map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join(''), '#e5b03c', 2.600)}</g>
    ${person(134, 226, 3.500, { top: '#6f6250', hair: '#4a3a30', legs: false, arm: '<path d="M-6 -21.500L-10 -13.500L-4 -12M6 -21.500L10.500 -15L15 -13" stroke="#5d5142" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' })}${P(WHITE, 'M126 142L134 156L142 142Z')}${P('#7a3f3a', 'M132 146H136L138 160L134 166L130 160Z')}
    <path d="M0 184H320V200H0Z" fill="#9a6d45"/><path d="M0 200H320V250H0Z" fill="#7a5638"/><path d="M0 184H320V188H0Z" fill="#b98759"/>
    ${P('#f8f1e0', 'M150 178L226 178L236 196H142Z')}<g transform="translate(190 187) scale(1 .3)">${line(spots(40, 24), '#6b4a35', 3.600)}</g><circle cx="190" cy="180" r="0"/>${line('M184 180L196 162', '#c9634e', 3.400)}<circle cx="183" cy="181" r="6" fill="#f3cfae"/>
    ${stem('M56 122V156', 4)}${leaf(56, 150, .3)}${at(56, 118, .34, SF)}${P('#6a98bd', 'M44 152H68L72 176Q72 188 56 188T40 176Z')}${P('#527d9f', 'M61 152H68L72 176Q72 188 56 188Q66 174 61 152Z')}
    ${tag(246, 140, 'アラン・チューリング', 154, 160, 11.500)}${tag(160, 226, '1950ねんだいの けんきゅう', null, null, 13.500)}`);

  const SS = 160, seeds = Array.from({ length: SS }, (_, i) => { const [x, y, a] = pt(i, SS, 74), L = .8 + 3.2 * Math.sqrt(i / SS); return `M${f1(x - L * Math.cos(a))} ${f1(y - L * Math.sin(a))}l${f1(2 * L * Math.cos(a))} ${f1(2 * L * Math.sin(a))}`; }).join('');
  const one = (x, y, s, r) => at(x, y, s, `${P('#4a4440', 'M0 -26C12 -14 14 6 9 18C5 27 -5 27 -9 18C-14 6 -12 -14 0 -26Z')}${line('M-6 -6C-8 4 -7 12 -5 18M0 -16V20M6 -6C8 4 7 12 5 18', '#efe8d8', 2.600)}`, r);
  add('sff-seeds', '320 250', 'はなが おわると、まんなかに たねが ぎっしり。1ぽんで なんびゃくもの たねが できる', `${bg(250, '#e8d3ac')}${cloud(286, 34, .8, '#f6ead0')}<path d="M0 170Q90 156 180 164T320 158V250H0Z" fill="#c4a766"/><path d="M0 200Q90 190 180 196T320 192V250H0Z" fill="#a98a50"/>
    ${stem('M126 180V252', 11).replace('#5f974f', '#8f8a4c').replace('#497d3e', '#75703a')}${P('#9a8f4e', 'M126 226C150 208 172 212 184 230C168 242 144 240 126 226Z')}
    <g transform="translate(126 108)">${P('#8f9a55', pet(22, 0, 70, 102, 12))}${P('#c99a45', pet(7, 12, 72, 98, 7))}<circle r="82" fill="#d6bd86"/><path d="M58 -58A82 82 0 0 1 -58 58C18 62 66 12 58 -58Z" fill="#b99c62"/><defs><path id="f-sff-seeds-x" d="${seeds}"/></defs><g stroke-linecap="round"><use href="#f-sff-seeds-x" stroke="#3f3935" stroke-width="7.500"/><use href="#f-sff-seeds-x" stroke="#efe8d8" stroke-width="1.300"/></g></g>
    ${shadow(268, 188, 34, 5, .18)}${one(268, 166, .85, 80)}${one(250, 180, .8, -70)}${one(284, 181, .8, 62)}
    ${tag(266, 82, 'ぎっしり', 186, 96, 13.500)}${tag(270, 134, 'たね', 268, 164, 13)}${tag(160, 230, '1ぽんで なんびゃくも', null, null, 14)}`);
})();
