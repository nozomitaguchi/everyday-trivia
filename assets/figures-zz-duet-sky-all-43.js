// 説明図：そらとけしき その43（はなび）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1), f2 = n => +n.toFixed(2);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  // したの おび
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  // 2ぎょうの なふだ
  const two = (x, y, a, b, c = INK, z = 12.5) => { const w = Math.max(...[a, b].map(s => [...s].reduce((n, k) => n + (k === ' ' ? 0.35 : 1), 0))) * z + 18; return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 20}" width="${f1(w)}" height="40" rx="12" fill="${WHITE}"/>${T(x, y - 4, a, z, c, 'middle', 700)}${T(x, y + 13, b, z)}</g>`; };
  const stars = (w, h, n, c = '#fbf3d0') => { const a = [[], []]; for (let i = 0; i < n; i++) a[i % 3 ? 0 : 1].push([f1(4 + ((i + 1) * 0.75488 % 1) * (w - 8)), f1(4 + ((i + 1) * 0.56984 % 1) * (h - 8))]); return dots(a[0], 0.9, c) + dots(a[1], 1.5, c); };
  const rays = (x, y, a, b, n, c = '#fbe39a', w = 5) => `<path d="${Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n; return `M${f1(x + a * Math.cos(t))} ${f1(y + a * Math.sin(t))}L${f1(x + b * Math.cos(t))} ${f1(y + b * Math.sin(t))}`; }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const pan = (x, y, w, h, s) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
  const arms = (d, c, h) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f3cfae"/>`).join('')}`;
  // はなび：まんなかから のびる すじと、わに ならぶ ひかりの つぶ（cs は そとから うちへ）
  const burst = (x, y, r, cs, n = 24, o = 0.2) => {
    const ring = (q, k, w, c, t = 0, a = 1) => { const L = 2 * Math.PI * q * r / k; return `<circle r="${f2(q * r)}" stroke="${c}" stroke-width="${f1(w)}" stroke-dasharray="${f2(t)} ${f2(L - t)}"${t ? ` opacity="${a}"` : ` stroke-linecap="round"`}/>`; };
    return `<g transform="translate(${x} ${y})"><circle r="${f1(r * 1.12)}" fill="${cs[0]}" opacity="${o}"/><circle r="${f1(r * 0.6)}" fill="${cs[0]}" opacity="${o}"/><g fill="none">${ring(0.6, n, r * 0.72, cs[0], Math.max(1, r * 0.024), 0.75)}${ring(0.36, n / 2, r * 0.3, WHITE, Math.max(1, r * 0.03), 0.6)}${ring(1, n, r * 0.1, cs[0])}<g transform="rotate(${f1(180 / n)})">${ring(0.76, n, r * 0.075, cs[1] || cs[0])}</g>${ring(0.5, n / 2, r * 0.075, cs[2] || cs[1] || cs[0])}</g><circle r="${f1(r * 0.12)}" fill="${WHITE}" opacity=".9"/></g>`;
  };
  // うしろむきの ひと（ゆかた robe）
  const rear = (x, y, s, o = {}) => { const h = o.hair || '#4a372c', c = o.top || '#4f6f9c'; return `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})">${o.robe ? `<path d="M-7 -15H7L8 -3H-8Z" fill="${c}"/><path d="M-7.300 -17.500H7.300V-13.300H-7.300Z" fill="${o.robe}"/><path d="M-3.500 -18H3.500V-12.800H-3.500Z" fill="${WHITE}" opacity=".45"/>` : ''}<path d="M-3 -25H3V-22H-3Z" fill="#e4bb98"/><circle cx="-8.400" cy="-30" r="1.800" fill="#e4bb98"/><circle cx="8.400" cy="-30" r="1.800" fill="#e4bb98"/><path d="M-8.800 -31C-9.600 -38 -5.500 -41.200 0 -41.200S9.600 -38 8.800 -31C8.600 -26 5 -22.800 0 -22.800S-8.600 -26 -8.800 -31Z" fill="${h}"/>${o.bun ? `<circle cy="-41" r="4.200" fill="${h}"/><circle cx="3.500" cy="-39" r="1.800" fill="#e8909c"/>` : ''}</g>`; };
  // はなびの たま
  const ball = (id, x, y, r) => `<defs><radialGradient id="${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ecc994"/><stop offset=".6" stop-color="#c1915a"/><stop offset="1" stop-color="#8a5f38"/></radialGradient></defs><g transform="translate(${x} ${y}) scale(${f2(r / 50)})"><path d="M-10 -48V-60Q0 -72 10 -60V-48" stroke="#e9dcc0" stroke-width="6" fill="none"/><circle r="50" fill="url(#${id})"/><path d="M-48 -12Q0 10 48 -12M-46 18Q0 36 46 18M-28 -41Q-40 0 -24 43M28 -41Q40 0 24 43M0 -50V50" stroke="#a87840" stroke-width="3" fill="none" opacity=".6"/><path d="M-8 -50H8V-43H-8Z" fill="#7a5230"/></g>`;
  const RED = ['#f0705c', '#ffb09a', '#ffe0c4'], YEL = ['#f7d451', '#ffeb9c', '#fff6d0'], GRN = ['#63c98a', '#b4ecbe', '#eefbd8'], ORG = ['#f59a3c', '#ffc67c', '#ffe9b8'], GLD = ['#e6b04a', '#f6d68a', '#fff0c4'], SLV = ['#dfe8f4', '#ffffff', '#ffffff'], PUR = ['#b07be0', '#dcb8f6', '#f6e6ff'], MIX = ['#f58a6a', '#f7d451', '#8fd0f0'];
  const hills = (y, a, b, h) => `<path d="M0 ${y}Q60 ${y - 26} 130 ${y - 6}T250 ${y - 14}T320 ${y - 8}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 14}Q110 ${y - 2} 200 ${y + 12}T320 ${y + 8}V${h}H0Z" fill="${b}"/>`;
  const spark = (x, y, r, c = '#ffd860') => `<circle cx="${x}" cy="${y}" r="${f1(r * 1.3)}" fill="${c}" opacity=".3"/><path transform="translate(${x} ${y}) scale(${f2(r / 10)})" d="M0 -11L2.500 -3.500L9 -7L4.500 -.5L11 3L3.500 3.500L3 11L-1.500 4.500L-8 8L-5 1L-11 -3L-3.500 -3.500Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.35)}" fill="${WHITE}"/>`;
  const TEAL = ['#3fbfae', '#9ae6d4', '#d8f8ea'], BLU = ['#2f62e8', '#7aa8ff', '#d4e6ff'];
  const ng = (x, y, r, w = 5) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="${WHITE}" stroke-width="${w + 4}" stroke-linecap="round"/><path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="#cf4f42" stroke-width="${w}" stroke-linecap="round"/>`;
  // おとの なみ（みぎむき）
  const wave = (x, y, rs, c, w = 4) => `<path d="${rs.map(r => `M${f1(x + r * 0.77)} ${f1(y - r * 0.64)}A${r} ${r} 0 0 1 ${f1(x + r * 0.77)} ${f1(y + r * 0.64)}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const watch = (x, y, r, a = 90) => `<path d="M${x - r * 0.18} ${y - r * 1.36}h${r * 0.36}v${r * 0.4}h${-r * 0.36}Z" fill="#7a6a5c"/><path d="M${f1(x + r * 0.72)} ${f1(y - r * 0.72)}l${f1(r * 0.26)} ${f1(-r * 0.26)}" stroke="#7a6a5c" stroke-width="${f1(r * 0.26)}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r}" fill="#d9904a"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.8)}" fill="${WHITE}"/>${rays(x, y, r * 0.62, r * 0.7, 12, '#9a9484', f1(r * 0.07))}<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y}V${f1(y - r * 0.56)}" stroke="#c9503a" stroke-width="${f1(r * 0.13)}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.1)}" fill="${INK}"/>`;

  // ---------- あおは むずかしい ----------
  add('fw-blue', '320 300', 'あざやかな あおは むずかしい。どうを つかっても あおみどりに なる ことが おおい', `${back('x-fw-blue-s', 212, [[0, '#1b2140'], [1, '#3c4470']])}${stars(320, 180, 34)}<path d="M0 208H320V300H0Z" fill="#8a6449"/><path d="M0 208H320V215H0Z" fill="#b0835a"/>
    <g opacity=".72">${burst(82, 74, 56, BLU, 24, 0.24)}</g>${ng(134, 30, 9)}${burst(238, 74, 56, TEAL, 24)}
    ${tag(82, 148, 'あざやかな あお', null, null, 13.5)}${tag(238, 148, 'あおみどりに なる', null, null, 13)}${arrow(238, 164, 0, 14, '#ffd98a', 10)}
    ${shadow(238, 222, 44, 6, 0.3)}<path d="M196 208L208 192H268L282 208V216H196Z" fill="#dfd3bc"/><path d="M206 211L212 197L228 191L246 188L262 196L270 211Z" fill="#c9764a"/><path d="M212 197L228 191L246 188L240 199L222 202Z" fill="#eea878"/><path d="M246 188L262 196L270 211H250L240 199Z" fill="#9a5434"/><path d="M222 202L240 199L250 211H226Z" fill="#b8663c"/>
    ${tag(166, 200, 'どう', 218, 206, 14)}
    ${cap(256, '#5a3f30', 'あざやかな あおは むずかしい')}`);

  // ---------- めざす あお ----------
  add('fwc-blue', '320 300', 'いまの あおは あおみどりに なりやすい。もっと こく あかるい あおを めざして けんきゅうして いる', `${bg(300, '#dfe6e4')}<path d="M0 206H320V300H0Z" fill="#a9b8b8"/><path d="M0 202H320V209H0Z" fill="${WHITE}"/>
    ${[[18, 'a'], [186, 'b']].map(([x, k]) => `<rect x="${x + 3}" y="23" width="116" height="116" rx="10" fill="${INK}" opacity=".15"/><rect x="${x}" y="18" width="116" height="116" rx="10" fill="#5a6a78"/><rect x="${x + 6}" y="24" width="104" height="104" rx="6" fill="#161d3c"/>`).join('')}${burst(76, 76, 43, TEAL, 22)}${burst(244, 76, 45, BLU, 22, 0.34)}
    ${arrow(178, 76, 90, 20, '#e0803c', 13)}${tag(76, 152, 'いま', null, null, 14)}${tag(244, 152, 'めざす あお', null, null, 14)}
    <path d="M206 214H318V222H206Z" fill="#7a8a90"/><path d="M212 222H220V256H212ZM304 222H312V256H304Z" fill="#65757c"/><path d="M226 192H234V200L242 213H218L226 200Z" fill="#cfe4ea"/><path d="M223 205H237L242 213H218Z" fill="#3fbfae"/><path d="M256 186V210Q261 216 266 210V186Z" fill="#cfe4ea"/><path d="M256 197H266V210Q261 216 256 210Z" fill="#3f74e8"/><path d="M280 214V196H304V214Z" fill="#e6c080"/><path d="M284 201H300M284 207H296" stroke="#a87c48" stroke-width="2"/>
    ${shadow(160, 252, 24)}<g transform="translate(160 252) scale(2)"><path d="M-7 -16H7L8.500 -4.500H-8.500Z" fill="#e9ecea"/></g>${person(160, 252, 2, { top: '#f4f5f1', bottom: '#5a6a78', hair: '#4a372c', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L15 -26', '#f4f5f1', [[-8.900, -12.200], [16.500, -27]]) })}<path d="M153 207L160 218L167 207M160 218V226" stroke="#8fa4ac" stroke-width="2" fill="none"/>
    <path d="M34 256V224H96V256Z" fill="#c9a478"/><path d="M42 224V206H72V224Z" fill="${WHITE}"/><path d="M46 211H68M46 217H62" stroke="#8fa4ac" stroke-width="2"/><path d="M80 224V208H90V224Z" fill="#5f86b8"/>
    ${cap(256, '#4a5a68', 'もっと こく あかるい あおへ')}`);

  // ---------- しおの なかにも ----------
  add('fw-salt', '320 290', 'きいろを だす ナトリウムは、りょうりに つかう しょくえんの なかにも ある', `${bg(290, '#efdcc0')}<path d="M0 60H320M0 120H320M40 0V60M120 0V60M200 0V60M280 0V60M0 60M80 60V120M160 60V120M240 60V120M40 120V190M120 120V190M200 120V190" stroke="#e2cba8" stroke-width="2.500"/>
    <rect x="172" y="18" width="130" height="126" rx="6" fill="${WHITE}"/><rect x="180" y="26" width="114" height="110" fill="#1f2a54"/>${burst(237, 81, 47, YEL, 24)}<path d="M164 144H310V153H164Z" fill="#d8bd97"/>
    <path d="M0 190H320V290H0Z" fill="#c09468"/><path d="M0 190H320V198H0Z" fill="#dcb88c"/>
    ${shadow(74, 226, 46, 7, 0.22)}<path d="M36 92Q36 82 46 82H102Q112 82 112 92V212Q112 226 98 226H50Q36 226 36 212Z" fill="#e4eef0"/><path d="M42 122H106V208Q106 220 96 220H52Q42 220 42 208Z" fill="#ffffff"/><path d="M42 122Q58 114 74 121T106 119V130H42Z" fill="#ffffff"/><path d="M94 122H106V208Q106 220 96 220H90Q96 176 94 122Z" fill="#d3dee2"/><path d="M34 58H114Q118 58 118 62V84H30V62Q30 58 34 58Z" fill="#c9604e"/><path d="M98 58H114Q118 58 118 62V84H98Z" fill="#a34838"/><path d="M42 66V78M54 66V78M66 66V78M78 66V78M90 66V78" stroke="#e08c7a" stroke-width="3" stroke-linecap="round"/><rect x="44" y="140" width="60" height="42" rx="6" fill="#5f86b8"/><g class="lb">${T(74, 168.500, 'しお', 20, '#fff', 'middle', 700)}</g>
    ${shadow(222, 230, 62, 6, 0.2)}<path d="M214 224L296 212Q304 211 304 216T298 221L216 232Z" fill="#a8b4ba"/><ellipse cx="196" cy="226" rx="30" ry="11" fill="#c3cdd2"/><path d="M172 224Q182 202 197 204T220 224Q196 232 172 224Z" fill="#ffffff"/><path d="M200 204Q214 208 220 224Q210 229 198 228Q208 216 200 204Z" fill="#dce4e6"/>
    ${tag(237, 172, 'ナトリウム', 237, 84, 14)}
    ${cap(246, '#7a5238', 'しおの なかにも ナトリウム')}`);

  // ---------- てもちはなび ----------
  add('fw-look', '320 300', 'てもち はなびは おとなと いっしょに、みずを いれた バケツを よういして、ひとや いえに むけない', `${back('x-fw-look-s', 200, [[0, '#26345f'], [1, '#6a6a94']])}${stars(320, 90, 24)}<path d="M150 196Q190 160 230 176T320 164V210H150Z" fill="#35506a"/><path d="M0 194H320V300H0Z" fill="#7f8f78"/><path d="M0 194H320V201H0Z" fill="#95a58a"/>
    <path d="M0 78H78V194H0Z" fill="#c4ab8c"/><path d="M0 50H66L92 82H0Z" fill="#5a5a6c"/><path d="M0 74H86L92 82H0Z" fill="#46465a"/><path d="M12 90H56V112H12Z" fill="#f7d98c"/><path d="M34 90V112" stroke="#8a6a4c" stroke-width="3"/><path d="M0 172H84V180H0Z" fill="#a8865f"/>
    ${shadow(92, 250, 26)}${shadow(146, 250, 20)}
    ${person(92, 250, 2.7, { top: '#5f8f7c', bottom: '#4a5a70' })}${person(146, 250, 1.9, { top: '#e0a24c', bottom: '#5a7fa8', long: true, mouth: 'M-2 -28Q0 -24.500 2 -28', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L15 -17', '#e0a24c', [[-8.900, -12.200], [16.500, -16.500]]) })}
    <path d="M174 217L212 206" stroke="#d9709c" stroke-width="4" stroke-linecap="round"/><circle cx="236" cy="203" r="34" fill="#ffe08a" opacity=".2"/><path d="M212 206L264 176M212 206L272 194M212 206L270 214M212 206L256 232M212 206L238 172M212 206L236 238" stroke="#ffe59a" stroke-width="3" stroke-linecap="round"/><path d="M212 206L252 186M212 206L258 204M212 206L250 222" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>${dots([[272, 170], [282, 192], [278, 218], [262, 240], [244, 164], [286, 206], [258, 166]], 2.2, '#ff9f7a')}${spark(213, 206, 9)}
    ${shadow(32, 246, 30, 6)}<path d="M6 206H60L54 246H12Z" fill="#4f94c4"/><path d="M46 206H60L54 246H42Z" fill="#3a749e"/><ellipse cx="33" cy="206" rx="27" ry="7" fill="#cfe8f2"/><ellipse cx="33" cy="207" rx="22" ry="4.800" fill="#7fc0dc"/><path d="M6 206Q33 170 60 206" stroke="#dfe6e8" stroke-width="2.500" fill="none"/>
    ${tag(54, 130, 'みずの バケツ', 34, 207, 13)}${tag(210, 34, 'ひとや いえに むけない', null, null, 13)}
    ${cap(256, '#4a5a4c', 'おとなと いっしょに')}`);

  // ---------- ひかりと おと ----------
  add('fws-speed', '320 290', 'ひかりは 1びょうに やく 30まんキロ。おとは 1びょうに やく 340メートルしか すすまない', `${bg(290, '#1c2850')}<path d="M0 122H320V246H0Z" fill="#33507a"/>${stars(320, 118, 28)}
    <defs><linearGradient id="x-fws-speed-g"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#ffd860"/></linearGradient></defs>
    <path d="M44 38H320V88H44Z" fill="#ffe08a" opacity=".22"/><path d="M44 50H290V38L320 63L290 88V76H44Z" fill="url(#x-fws-speed-g)"/>${burst(44, 63, 36, YEL, 20, 0.3)}
    ${burst(44, 184, 36, ORG, 20)}<path d="M44 176H84V166L98 184L84 202V192H44Z" fill="#8fd0f0"/>${wave(66, 184, [44, 54], '#bfe6f8', 4)}
    ${tag(110, 26, 'ひかり', null, null, 14)}${tag(182, 63, 'やく 30まんキロ', null, null, 15)}${tag(152, 146, 'おと', null, null, 14)}${tag(208, 184, 'やく 340メートル', null, null, 15)}
    ${cap(246, '#4a3f6c', '1びょうに すすむ みちのり')}`);

  // ---------- みっつの おと ----------
  const cry = (x, y, s, z, c) => `<g class="lb"><text class="tx" x="${x}" y="${y}" text-anchor="middle" style="font-size:${z}px;letter-spacing:0;font-weight:700;fill:none;stroke:#1c2648;stroke-width:6px;stroke-linejoin:round">${s}</text>${T(x, y, s, z, c, 'middle', 700)}</g>`;
  add('fws-three', '320 310', 'はなびの おとは みっつ。うちあげの ズドーン、のぼる ヒュー、ひらく バン', `${back('x-fws-three-s', 230, [[0, '#1a2148'], [1, '#6f5a88']])}${stars(320, 160, 34)}<path d="M0 206Q70 176 140 200T320 190V240H0Z" fill="#3a3f66"/><path d="M0 224H320V310H0Z" fill="#4f6a70"/><path d="M0 224H320V230H0Z" fill="#6f8a84"/>
    <circle cx="36" cy="180" r="17" fill="#cfc8d4"/><circle cx="62" cy="172" r="19" fill="#e2dce4"/><circle cx="50" cy="156" r="14" fill="#f0ecee"/><circle cx="76" cy="188" r="13" fill="#cfc8d4"/><path d="M40 184L46 172L52 182L60 168L62 184Z" fill="#ffc25c"/><path d="M36 186H68V244H36Z" fill="#8a98a4"/><path d="M58 186H68V244H58Z" fill="#5f6f7c"/><path d="M32 182H72V191H32Z" fill="#a9b6c0"/><path d="M28 238H76V246H28Z" fill="#6f4f3a"/>
    <path d="M60 148Q92 122 124 112T188 86" stroke="#ffe0a0" stroke-width="7" stroke-linecap="round" fill="none" opacity=".35"/><path d="M60 148Q92 122 124 112T188 86" stroke="#fff0c0" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="14 8" fill="none"/>
    ${burst(244, 76, 58, MIX, 24)}
    ${cry(138, 238, 'ズドーン', 25, '#ffd35c')}${cry(100, 98, 'ヒュー', 21, '#cfeaff')}${cry(244, 168, 'バン', 32, '#ffb09a')}
    ${num(20, 172, 1)}${num(56, 90, 2)}${num(196, 158, 3)}
    ${cap(266, '#36495a', 'はなびの おとは みっつ')}`);

  // ---------- きおんと おと ----------
  const thermo = (x, y, h, c) => `<rect x="${x - 9}" y="${y - 40}" width="18" height="62" rx="9" fill="${WHITE}"/><circle cx="${x}" cy="${y + 24}" r="14" fill="${WHITE}"/><path d="M${x} ${y + 22}V${y + 10 - h}" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${y + 24}" r="9.500" fill="${c}"/><path d="M${x + 12} ${y - 30}h7M${x + 12} ${y - 18}h5M${x + 12} ${y - 6}h7M${x + 12} ${y + 6}h5" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>`;
  add('fws-temp', '320 290', 'おとの はやさは きおんで かわる。0どで 1びょうに やく331メートル、20どで やく344メートル', `${bg(290, '#7fa8c8')}<path d="M0 0H320V26Q200 40 120 24T0 32Z" fill="#a4c4da"/><path d="M0 122H320V246H0Z" fill="#e8a878"/><path d="M0 122H320V150Q230 164 140 146T0 156Z" fill="#f2bf92"/>
    ${[[62, '#3f74b4', 185, '#2f5f94', 'れいど', 'やく331メートル', 8], [185, '#d9503c', 193, '#b8472f', '20ど', 'やく344メートル', 26]].map(([y, c, w, d, a, b, h]) => `${thermo(34, y - 2, h, c)}<path d="M94 ${y + 10}H${94 + w - 14}V${y}L${94 + w} ${y + 20}L${94 + w - 14} ${y + 40}V${y + 30}H94Z" fill="${d}"/>${wave(92, y + 20, [16, 26, 36], WHITE, 3.5)}${tag(88, y - 24, a, null, null, 14.5)}${tag(206, y - 10, b, null, null, 14.5)}`).join('')}
    <path d="M94 92V246" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="5 5" /><path d="M279 46V240" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="5 6"/>
    ${cap(246, '#7a4a3f', 'あたたかいと すこし はやい')}`);

  // ---------- びょうすうを かぞえる ----------
  add('fws-count', '320 300', 'ひかってから おとが きこえるまでの びょうすうを かぞえると、どのくらい とおいか わかる', `${back('x-fws-count-s', 200, [[0, '#1d2a56'], [1, '#54709a']])}${stars(320, 90, 26)}<path d="M0 170Q60 142 130 166T320 150V214H0Z" fill="#2f4a62"/><path d="M0 196Q160 184 320 196V300H0Z" fill="#56785f"/>
    ${burst(58, 70, 46, RED, 22)}<path d="M104 112Q160 150 220 168" stroke="#bfe6f8" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 9" fill="none"/><path d="M106 96Q118 108 112 122M122 104Q136 118 128 136" stroke="#bfe6f8" stroke-width="4" stroke-linecap="round" fill="none"/>
    <rect x="118" y="18" width="190" height="66" rx="16" fill="${WHITE}"/>${watch(152, 53, 21, 100)}<g class="lb">${T(190, 60, '×', 24, '#a8483c', 'middle', 700)}${T(252, 58, '340メートル', 16.500, INK, 'middle', 700)}</g>
    ${shadow(252, 250, 26)}${person(252, 250, 2.5, { top: '#e0a24c', bottom: '#4f6f8c', arm: arms('M-6 -21.500L-13 -17M6 -21.500L8.600 -13.500', '#e0a24c', [[-14, -16.500], [8.900, -12.200]]) })}${watch(214, 206, 11, 100)}
    ${tag(86, 226, 'どのくらい とおいか わかる', null, null, 11.5)}
    ${cap(256, '#3f5a46', 'びょうすう × 340メートル')}`);

  // ---------- 3びょう おくれ ----------
  add('fws-3sec', '320 280', '3びょう おくれたら、やく 1キロ はなれて いる', `${back('x-fws-3sec-s', 190, [[0, '#2b2a58'], [1, '#c98a8c']])}${stars(320, 70, 20)}<path d="M0 158Q50 140 110 154T230 146T320 152V200H0Z" fill="#6a5a84"/><path d="M0 184H320V280H0Z" fill="#8a9a6a"/><path d="M0 184H320V190H0Z" fill="#a3b27e"/>
    ${burst(50, 66, 44, YEL, 22)}<path d="M50 184V112" stroke="#ffe0a0" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="0 8"/><path d="M42 168H58L60 188H40Z" fill="#8a98a4"/><path d="M52 168H58L60 188H52Z" fill="#5f6f7c"/>
    ${[74, 148, 222].map((q, i) => { const c = Math.cos(0.27) * q, d = Math.sin(0.27) * q; return `<path d="M${f1(50 + c)} ${f1(122 - d)}A${q} ${q} 0 0 1 ${f1(50 + c)} ${f1(122 + d)}" stroke="#ffe9c4" stroke-width="4.500" stroke-linecap="round" fill="none"/>${num(f1(50 + c), f1(108 - d), i + 1)}`; }).join('')}
    ${shadow(290, 190, 17)}${person(290, 190, 1.8, { top: '#5a9fb8', bottom: '#5a5648', mouth: 'M-1.600 -27.500a1.600 1.600 0 1 0 3.200 0a1.600 1.600 0 1 0 -3.200 0' })}
    <path d="M52 208H288" stroke="${WHITE}" stroke-width="4"/><path d="M50 208L62 201V215ZM290 208L278 201V215Z" fill="${WHITE}"/>${tag(165, 208, 'やく 1キロ', null, null, 15)}
    
    ${cap(236, '#5a6a42', '3びょう おくれ')}`);

  // ---------- かぞえて みよう ----------
  add('fws-look', '320 290', 'みてみよう。はなびが ひかってから おとが するまで、いち、に、さん…と かぞえる', `${bg(290, '#d9b48c')}<path d="M0 0H320V14H0Z" fill="#a87c54"/><rect x="26" y="20" width="268" height="158" fill="#a87c54"/>${pan(34, 28, 252, 142, `${back('x-fws-look-s', 142, [[0, '#1a2550'], [1, '#54609a']])}${stars(252, 100, 24)}${burst(58, 60, 46, GRN, 24)}<path d="M0 126H20V112H44V122H70V106H96V126H136V116H160V104H186V124H216V112H252V142H0Z" fill="#26305a"/>${dots([[28, 120], [36, 128], [80, 114], [88, 122], [168, 112], [176, 122], [230, 122], [244, 130]], 1.6, '#f2cf6b')}`)}<path d="M160 28V170" stroke="#a87c54" stroke-width="7"/><path d="M20 176H300V187H20Z" fill="#c9a078"/><path d="M0 214H320V290H0Z" fill="#b8a468"/><path d="M0 230H320M110 214L100 246M220 214L230 246" stroke="#9c8a50" stroke-width="3"/>
    <path d="M188 112L180 132L204 112Z" fill="${WHITE}"/><rect x="152" y="62" width="142" height="54" rx="20" fill="${WHITE}"/><g class="lb">${T(223, 95.500, 'いち、に、さん…', 16, INK, 'middle', 700)}</g>
    ${shadow(150, 244, 26)}${shadow(222, 244, 22)}${rear(150, 246, 2.6, { top: '#e07a5a', bottom: '#4f6f8c' })}${rear(222, 246, 2.1, { top: '#5f9fa8', bottom: '#6a5a78', bun: 1 })}
    
    ${cap(246, '#6f5238', 'ひかってから おとまで かぞえよう', 14)}`);
})();
