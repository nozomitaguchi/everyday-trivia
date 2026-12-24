// 説明図：そらとけしき その42（はなび）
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

  // ---------- どこから みても まる ----------
  add('fwb-meiji', '320 300', 'どこから みても まるく ひらく うちあげはなびは、めいじより あとに でてきた', `${back('x-fwb-meiji-s', 300, [[0, '#18234a'], [0.8, '#4a5a90']])}${stars(320, 150, 34)}
    <path d="M0 170Q40 160 74 178Q100 206 160 212Q220 206 246 178Q280 160 320 170V300H0Z" fill="#33506a"/><path d="M0 236Q160 214 320 236V300H0Z" fill="#294358"/>
    <path d="M56 146L94 118M264 146L226 118M160 186V166" stroke="#ffe9b0" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="0 8.500"/>
    ${burst(160, 88, 66, MIX, 26)}
    ${rear(38, 194, 1.5, { top: '#c9705a', robe: '#f2cf6b', bun: 1 })}${rear(282, 194, 1.5, { top: '#5f9f8f', robe: '#e6dcc4' })}${rear(144, 246, 1.5, { top: '#5a7fb8', robe: '#e8909c' })}${rear(177, 246, 1.2, { top: '#e0a85c', robe: '#c9604e', bun: 1 })}
    ${tag(64, 230, 'めいじより あと', null, null, 13.5)}
    ${cap(256, '#22304f', 'どこから みても まる')}`);

  // ---------- たまの おおきさ ----------
  add('fwb-size', '320 300', 'たまの おおきさは「ごう」で いう。2ごう（やく 6センチ）から 40ごう（やく 120センチ）まで。10ごうが しゃくだま（やく 29センチ）', `${bg(300, '#e6d0ac')}<path d="M0 0H320V26H0Z" fill="#a87c54"/><path d="M44 26H56V190H44ZM150 26H162V190H150ZM306 26H318V190H306Z" fill="#c9a478"/><path d="M0 188H320V300H0Z" fill="#a87c54"/><path d="M0 188H320V195H0Z" fill="#c9a074"/>
    ${shadow(45, 190, 7, 2, 0.25)}${shadow(128, 191, 24, 4, 0.25)}${shadow(238, 192, 72, 8, 0.25)}
    ${ball('x-fwb-size-a', 44, 186.500, 3.6)}${ball('x-fwb-size-b', 146, 172, 17.5)}${ball('x-fwb-size-c', 240, 118, 72)}
    ${tag(108, 116, 'しゃくだま', 142, 164, 13)}
    ${two(48, 220, '2ごう', 'やく 6センチ', '#a8483c', 11.5)}${two(147, 220, '10ごう', 'やく 29センチ', '#a8483c', 11.5)}${two(259, 220, '40ごう', 'やく 120センチ', '#a8483c', 11.5)}
    ${cap(256, '#6f4a34', 'たまの おおきさは「ごう」で いう')}`);

  // ---------- つつから うちあげる ----------
  const tube = (x, y, s) => `<path d="M${x - 27} ${y}H${x + 27}V${y + 118}Q${x + 27} ${y + 124} ${x + 21} ${y + 124}H${x - 21}Q${x - 27} ${y + 124} ${x - 27} ${y + 118}Z" fill="#8a98a4"/><path d="M${x + 20} ${y}H${x + 27}V${y + 118}Q${x + 27} ${y + 124} ${x + 21} ${y + 124}H${x + 20}Z" fill="#5f6f7c"/><path d="M${x - 20} ${y}H${x + 20}V${y + 116}H${x - 20}Z" fill="#39424f"/>${s}`;
  add('fwb-launch', '320 320', 'つつに うちあげの かやくと たまを いれて ひを つける。ガスの ちからで たまが あがり、どうかせんにも ひが つく', `${back('x-fwb-launch-s', 200, [[0, '#18234a'], [1, '#46588c']])}${stars(320, 150, 30)}<path d="M0 194H320V320H0Z" fill="#7a5c48"/><path d="M0 194H320V201H0Z" fill="#6f8f6a"/><path d="M100 262h9M296 218h7M12 214h6M150 214h6" stroke="#94745a" stroke-width="6" stroke-linecap="round"/>
    ${tube(48, 142, `<path d="M28 236H68V258H28Z" fill="#6a5a4e"/>${dots([[34, 242], [42, 248], [51, 241], [60, 247], [36, 253], [55, 254], [64, 240]], 2, '#a8937c')}<path d="M48 160V238" stroke="#e9dcc0" stroke-width="0"/>${ball('x-fwb-launch-a', 48, 215, 18)}`)}
    <path d="M68 250H86" stroke="#e9dcc0" stroke-width="3"/>${spark(88, 250, 10)}
    ${tube(218, 142, `<path d="M198 258V150Q206 136 200 124Q190 118 196 106Q206 100 212 106Q220 94 230 106Q244 104 242 118Q236 126 238 150V258Z" fill="#f3e2b8"/><path d="M203 258V168Q212 150 218 128Q226 150 233 168V258Z" fill="#f7b457"/><path d="M209 258V190Q216 176 218 158Q222 176 227 190V258Z" fill="#fff0b0"/>`)}
    <path d="M208 92V104M228 92V104" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".6"/>${ball('x-fwb-launch-b', 218, 62, 21)}<path d="M218 82V90" stroke="#e9dcc0" stroke-width="3"/>${spark(218, 92, 8)}${arrow(186, 40, 0, 26, '#ffd98a', 10)}
    ${burst(280, 42, 34, YEL, 20)}
    ${tag(114, 178, 'たま', 58, 210, 13)}${tag(133, 224, 'うちあげの かやく', 56, 245, 11.5)}${tag(146, 252, 'ひを つける', null, null, 13)}${tag(110, 104, 'どうかせんにも ひ', 216, 92, 12.5)}${tag(276, 226, 'ガス', 226, 210, 13)}${tag(279, 94, 'そらで わる', null, null, 12.5)}
    ${num(16, 156, 1)}${num(162, 58, 2)}${num(244, 14, 3)}
    ${cap(276, '#4f3a30', 'ガスの ちからで たまが あがる')}`);

  // ---------- どのくらい たかく ----------
  add('fwb-height', '320 340', '5ごうだまは やく190メートルまで あがり、やく180メートルに ひらく。しゃくだまは やく330メートルまで あがる', `${back('x-fwb-height-s', 340, [[0, '#131c40'], [0.85, '#5a6aa0']])}${stars(320, 230, 46)}
    <path d="M0 252H16V240H34V256H50V246H70V256H270V244H288V254H304V238H320V300H0Z" fill="#33456c"/>${dots([[8, 249], [24, 246], [58, 251], [278, 250], [312, 245], [312, 254]], 1.4, '#f2cf6b')}<path d="M0 262H320V340H0Z" fill="#3f5a50"/>
    ${burst(92, 129, 63, RED, 26)}<path d="M92 256V129" stroke="#ffe0a0" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 9"/>
    <path d="M246 256V58" stroke="#ffe0a0" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 9"/><circle cx="246" cy="31" r="26" fill="#ffd98a" opacity=".25"/>${ball('x-fwb-height-b', 246, 33, 13)}${spark(246, 52, 7)}
    <path d="M84 250H100L102 266H82ZM238 250H254L256 266H236Z" fill="#8a98a4"/><path d="M94 250H100L102 266H94ZM248 250H254L256 266H248Z" fill="#5f6f7c"/>
    <path d="M10 129V262M4 129H16M4 262H16M302 31V262M296 31H308M296 262H308" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/><path d="M29 56H155M29 50V62M155 50V62" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>
    ${tag(92, 34, 'やく180メートルに ひらく', null, null, 12)}${tag(65, 216, 'やく190メートル', null, null, 12)}${tag(252, 150, 'やく330メートル', null, null, 12)}
    ${tag(92, 280, '5ごうだま', null, null, 13.5)}${tag(246, 280, 'しゃくだま', null, null, 13.5)}
    ${cap(296, '#263a34', 'どのくらい たかく あがる？')}`);

  // ---------- たまが われる ----------
  add('fwb-open', '320 290', 'そらで わりやくに ひが つくと、たまが われて ほしが とびちり、ひかる', `${back('x-fwb-open-s', 290, [[0, '#1a2550'], [1, '#544f8c']])}${stars(320, 230, 40)}
    <circle cx="66" cy="126" r="50" fill="#a87840"/><circle cx="66" cy="126" r="44" fill="#e4d2ac"/>${dots(Array.from({ length: 14 }, (_, i) => [f1(66 + 35 * Math.cos(i * Math.PI / 7)), f1(126 + 35 * Math.sin(i * Math.PI / 7))]), 6.5, '#7f6fa8')}${dots(Array.from({ length: 14 }, (_, i) => [f1(64.500 + 35 * Math.cos(i * Math.PI / 7)), f1(124 + 35 * Math.sin(i * Math.PI / 7))]), 2.2, '#c4b8e0')}<circle cx="66" cy="126" r="25" fill="#c98a4a"/>${dots([[52, 118], [60, 110], [76, 112], [82, 124], [78, 138], [62, 143], [51, 132]], 2, '#8a5a30')}<path d="M66 176V136" stroke="#e9dcc0" stroke-width="4"/>${spark(66, 126, 13)}
    ${arrow(143, 126, 90, 18, '#ffd98a', 11)}
    ${burst(232, 112, 78, ORG, 28)}${spark(232, 112, 20, '#fff0b0')}
    <path d="M206 128A32 32 0 0 1 208 86L215 93L210 100L217 107L211 115L217 121Z" fill="#b98650"/><path d="M258 128A32 32 0 0 0 256 86L249 93L254 100L247 107L253 115L247 121Z" fill="#a37040"/>
    ${tag(40, 52, 'ほし', 47, 95, 13.5)}${tag(80, 206, 'わりやくに ひが つく', 73, 136, 12.5)}${tag(240, 216, 'ほしが とびちり ひかる', null, null, 12)}
    ${cap(246, '#2f2f5c', 'そらで たまが われる')}`);

  // ---------- みてみよう ----------
  add('fwb-look', '320 290', 'みてみよう。はなびたいかいで、まるく ひらく はなびを さがす', `${back('x-fwb-look-s', 200, [[0, '#1c2a58'], [1, '#7a6a9c']])}${stars(320, 110, 26)}${burst(214, 76, 62, PUR, 26)}${burst(92, 58, 36, GRN, 20)}
    <path d="M0 168Q80 152 160 164T320 158V186H0Z" fill="#2f3f66"/><path d="M0 182H320V214H0Z" fill="#4a5f94"/><path d="M182 190H250M196 198H236M76 190H110" stroke="#c9a8ec" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M0 208Q160 198 320 208V290H0Z" fill="#4f6f5c"/>
    <path d="M0 24Q36 44 70 14M250 0Q290 30 320 14" stroke="#2a2f4c" stroke-width="2" fill="none"/>${[[14, 36], [44, 38], [284, 26], [308, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y + 8}" r="15" fill="#f5a65a" opacity=".25"/><ellipse cx="${x}" cy="${y + 8}" rx="9" ry="10.500" fill="#ef8a4c"/><path d="M${x - 5} ${y - 2}h10M${x - 5} ${y + 18}h10" stroke="#5a4334" stroke-width="2.500"/><path d="M${x - 8} ${y + 5}h16M${x - 8} ${y + 11}h16" stroke="#ffd49a" stroke-width="1.500"/>`).join('')}
    ${rear(52, 250, 2.1, { top: '#5a7fb8', robe: '#f2cf6b' })}${rear(262, 250, 2.1, { top: '#c9705a', robe: '#f3e6c4', bun: 1 })}${rear(150, 250, 1.8, { top: '#e0a85c', robe: '#4f8f7c', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L15 -31', '#e0a85c', [[-8.900, -12.200], [16.500, -32.500]]) })}${rear(200, 250, 1.6, { top: '#e8a0b0', robe: '#8f6fb4', bun: 1 })}
    ${cap(246, '#33475c', 'まるく ひらく はなびを さがそう')}`);

  // ---------- きんぞくの いろ ----------
  add('fw-flame', '320 280', 'きんぞくを つよく ねっすると、しゅるいごとに きまった いろで ひかる', `${bg(280, '#3a4a5c')}<path d="M14 18H306V26H14Z" fill="#566a7e"/><path d="M30 18V4M40 18V-2M52 18V8M270 18V2M284 18V6" stroke="#7f98ac" stroke-width="8" stroke-linecap="round"/><path d="M0 184H320V280H0Z" fill="#a87c58"/><path d="M0 184H320V191H0Z" fill="#c9a07a"/>
    ${[[56, '#e0503f', '#ff9a80', 'ストロンチウム'], [160, '#f0bd2c', '#fff0a0', 'ナトリウム'], [264, '#3fae6c', '#b8f0c0', 'バリウム']].map(([x, c, d, s]) => `<circle cx="${x}" cy="96" r="50" fill="${c}" opacity=".16"/><circle cx="${x}" cy="102" r="33" fill="${c}" opacity=".2"/><path d="M${x} 40C${x + 10} 64 ${x + 26} 84 ${x + 22} 108Q${x + 18} 130 ${x} 130T${x - 22} 108C${x - 25} 90 ${x - 8} 74 ${x} 40Z" fill="${c}"/><path d="M${x + 1} 76C${x + 6} 92 ${x + 14} 100 ${x + 11} 114Q${x + 8} 127 ${x} 127T${x - 11} 114C${x - 13} 104 ${x - 3} 94 ${x + 1} 76Z" fill="${d}"/>${shadow(x, 189, 34, 5, 0.25)}<path d="M${x - 5} 140H${x + 5}V176H${x - 5}Z" fill="#8a98a4"/><path d="M${x - 26} 176H${x + 26}L${x + 31} 188H${x - 31}Z" fill="#76858f"/><path d="M${x + 1} 140H${x + 5}V176H${x + 26}L${x + 31} 188H${x + 6}Z" fill="#5f6f7c"/><path d="M${x - 28} 128H${x + 28}Q${x + 22} 144 ${x} 144T${x - 28} 128Z" fill="#dfe4e6"/><path d="M${x + 4} 128H${x + 28}Q${x + 22} 144 ${x} 144Q${x + 6} 138 ${x + 4} 128Z" fill="#b4bfc6"/><path d="M${x - 13} 128L${x - 8} 119L${x + 2} 121L${x + 9} 117L${x + 14} 128Z" fill="#d3d8dc"/><path d="M${x + 2} 121L${x + 9} 117L${x + 14} 128H${x + 4}Z" fill="#98a4ac"/>${tag(x, 212, s, null, null, 12)}`).join('')}
    ${cap(236, '#6f4a34', 'きんぞくごとに きまった いろ')}`);

  // ---------- でんしが もどる とき ----------
  const atom = (x, y) => `<circle cx="${x}" cy="${y}" r="66" fill="#8fb4dc" opacity=".12"/><circle cx="${x}" cy="${y}" r="66" fill="none" stroke="#a9c4e4" stroke-width="2.500" stroke-dasharray="6 6"/><circle cx="${x}" cy="${y}" r="32" fill="none" stroke="#a9c4e4" stroke-width="2.500"/><circle cx="${x}" cy="${y}" r="13" fill="#d9604e"/><circle cx="${x - 4}" cy="${y - 5}" r="4" fill="${WHITE}" opacity=".45"/>`;
  const elec = (x, y, o = 1) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="8.500" fill="#4f94d4"/><circle cx="${x - 2.500}" cy="${y - 3}" r="2.600" fill="${WHITE}" opacity=".7"/></g>`;
  add('fwc-electron', '320 300', 'あつく なると でんしが たかい ところへ あがり、もどる ときに ひかりを だす', `${bg(300, '#2c3a62')}<path d="M160 0H320V256H160Z" fill="#33305c"/><path d="M160 0V256" stroke="${WHITE}" stroke-width="2" opacity=".3"/>
    ${atom(78, 116)}${elec(78, 84, 0.4)}${elec(78, 50)}${arrow(78, 62, 0, 11, '#ffb45c', 8)}
    ${atom(228, 116)}${elec(228, 50, 0.4)}${elec(228, 84)}${arrow(228, 73, 180, 11, '#ffb45c', 8)}
    <circle cx="292" cy="84" r="25" fill="#ffe08a" opacity=".3"/><path d="M240 84q5 -9 10 0t10 0t10 0" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" fill="none"/>${rays(292, 84, 14, 21, 10, '#ffe08a', 3.500)}<circle cx="292" cy="84" r="10" fill="#fff0b0"/>
    <path d="M46 226C40 214 52 208 50 194C62 200 62 210 66 212C70 204 68 196 76 188C82 198 86 206 88 212C94 208 94 202 96 194C108 206 110 216 104 226Z" fill="#ee7a3c"/><path d="M58 226C56 216 64 214 66 218C70 212 74 206 77 202C80 210 84 214 86 217C92 214 94 220 92 226Z" fill="#ffd35c"/>
    ${tag(128, 34, 'でんし', 84, 46, 12.5)}${tag(272, 34, 'でんし', 234, 80, 12.5)}${tag(290, 126, 'ひかり', null, null, 12.5)}${tag(78, 150, 'げんし', null, null, 12.5)}${tag(228, 150, 'げんし', null, null, 12.5)}${tag(78, 240, 'あつく なると あがる', null, null, 12.5)}${tag(240, 240, 'もどる ときに ひかる', null, null, 12.5)}${num(16, 18, 1)}${num(178, 18, 2)}
    ${cap(256, '#1f2a4a', 'もどる ときに ひかりを だす')}`);

  // ---------- いろと きんぞく ----------
  add('fw-palette', '320 338', 'あかは ストロンチウム、きいろは ナトリウム、みどりは バリウム、だいだいは カルシウム', `${back('x-fw-palette-s', 338, [[0, '#141d42'], [1, '#3f4f84']])}${stars(320, 280, 50)}
    ${[[82, 56, RED, 'あか', 'ストロンチウム', '#b8402f'], [238, 56, YEL, 'きいろ', 'ナトリウム', '#96700c'], [82, 202, GRN, 'みどり', 'バリウム', '#2f7f52'], [238, 202, ORG, 'だいだい', 'カルシウム', '#b8621c']].map(([x, y, c, a, b, k]) => `${burst(x, y, 45, c, 22)}${two(x, y + 71, a, b, k, 13)}`).join('')}
    ${cap(294, '#22304f', 'いろと きんぞく')}`);

  // ---------- きん・ぎん・むらさき ----------
  add('fw-gold', '320 310', 'きんいろは チタン、ぎんはくしょくは アルミニウム、むらさきは ストロンチウムと どうを くみあわせる', `${back('x-fw-gold-s', 240, [[0, '#1f2348'], [1, '#6a5a8c']])}${stars(320, 190, 36)}<path d="M0 206Q50 192 110 202T230 196T320 204V226H0Z" fill="#2c3354"/><path d="M0 220H320V310H0Z" fill="#3f4c7c"/>
    <path d="M36 230H86M48 240H76M44 250H80" stroke="#e6b04a" stroke-width="4" stroke-linecap="round" opacity=".6"/><path d="M236 230H284M246 240H272M240 250H280" stroke="#dfe8f4" stroke-width="4" stroke-linecap="round" opacity=".6"/>
    ${burst(60, 62, 52, GLD, 24)}${burst(260, 62, 52, SLV, 24)}${burst(160, 132, 45, PUR, 24)}
    ${two(54, 144, 'きんいろ', 'チタン', '#8f6414', 13)}${two(264, 144, 'ぎんはくしょく', 'アルミニウム', '#5a6a80', 12.5)}${two(160, 214, 'むらさき', 'ストロンチウム＋どう', '#7a4aac', 13)}
    ${cap(266, '#2c3354', 'きん・ぎん・むらさき')}`);
})();
