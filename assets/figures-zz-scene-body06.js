// 場面の図：からだ その6（せの たかさ・からだの あぶら）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1), SK = '#f3cfae', SD = '#e6b58e', WOOD = '#a8764c', WD = '#8a5b38', G = '#2e8a63', GL = '#8cc4a5';
  // 何行かの名札
  const tags = (cx, cy, ls, tx, ty, size = 12) => {
    const w = Math.max(...ls.map(s => [...s].reduce((n, c) => n + (c === ' ' ? .35 : 1), 0))) * size + 16, h = ls.length * (size + 4) + 6;
    return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${f1(cx - w / 2)}" y="${f1(cy - h / 2)}" width="${f1(w)}" height="${h}" rx="10" fill="${WHITE}"/>${ls.map((s, i) => T(cx, f1(cy - h / 2 + 3 + (size + 4) * (i + 1) - 4 + .5), s, size)).join('')}</g>`;
  };
  const cap = (x, y, s, size = 13, c = '') => `<g class="lb">${T(x, y, s, size, c)}</g>`;
  const moon = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -18A19 19 0 1 0 18 9A16 16 0 0 1 4 -18Z" fill="#f3dc84"/>`;
  const stars = d => `<path d="${d.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#f3e7b8" stroke-width="3" stroke-linecap="round"/>`;
  // 右むきの横顔。半径20。rot=-90 で あおむけ
  const prof = (x, y, s, o = {}) => {
    const { rot = 0, hair = '#5a4334', shut = false, baby = false } = o;
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -20C12 -20 19 -12 19 -4C19 -1 21 1 23 4C23.500 6 21 7 19 7C19 14 13 20 2 20C-12 20 -20 11 -20 0C-20 -12 -12 -20 0 -20Z" fill="${SK}"/>${baby ? `<path d="M-6 -20C-16 -18 -22 -8 -20 2C-15 -4 -9 -10 8 -19Q2 -22 -6 -20Z" fill="${hair}"/>` : shut ? `<path d="M12 -18C4 -26 -12 -25 -19 -15C-23 -9 -23 -4 -20 0C-14 -2 -14 -8 -7 -12C-1 -15 8 -13 12 -18Z" fill="${hair}"/>` : `<path d="M18 -9C10 -10 5 -12 2 -15C-1 -8 -4 -4 -5 1C-8 0 -10 2 -10 6C-12 9 -17 10 -20 8C-22 4 -23 0 -23 -3C-22 -17 -10 -24 2 -23C12 -22 18 -17 18 -9Z" fill="${hair}"/>`}<ellipse cx="-5" cy="5" rx="3.600" ry="4.600" fill="${SD}"/>${shut ? `<path d="M8 -1Q11 2.500 14 -1" stroke="${INK}" stroke-width="1.700" fill="none" stroke-linecap="round"/>` : `<circle cx="12" cy="-1" r="1.900" fill="${INK}"/>`}<circle cx="8" cy="8" r="3.400" fill="#e3aab2" opacity=".8"/><path d="M18.500 12Q15 15 12.500 12.500" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>`;
  };
  // ベッドで あおむけに ねる人。(x, y) は左の足もと。長さ 160、高さ 62
  const bed = (x, y, s = 1, o = {}) => {
    const { c = ['#6a98bd', '#a9c9df', '#4f7b9e'], futon = false, hair } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${futon ? '<g transform="translate(0 20)">' : `<path d="M0 -58Q0 -61 3.500 -61T7 -58V0H0ZM153 -42Q153 -45 156.500 -45T160 -42V0H153Z" fill="${WD}"/><path d="M7 -21H153V-9H7Z" fill="${WOOD}"/>`}<path d="M7 -33H153V-20H7Z" fill="#e9e2d2"/><path d="M9 -33C7 -43 14 -45 24 -42S46 -44 47 -33Z" fill="${WHITE}"/>${prof(30, -50.5, .74, { rot: -90, shut: true, hair })}<path d="M9 -33C8 -39 12 -40 20 -37Q34 -32 47 -36V-33Z" fill="#efe9dd"/><path d="M47 -30C46 -49 58 -55 76 -54C100 -53 118 -48 131 -48C137 -57 148 -56 151 -46L153 -25H47Z" fill="${c[0]}"/><path d="M47 -30C46 -49 56 -55 68 -54C60 -48 58 -40 59 -25H47Z" fill="${c[1]}"/><path d="M74 -42Q100 -44 126 -38M84 -33Q112 -35 142 -32" stroke="${c[2]}" stroke-width="2.200" fill="none" stroke-linecap="round"/>${futon ? '</g>' : ''}</g>`;
  };
  // ホルモンの やま
  const mount = (x, y, w, h, end, c = [GL, G]) => { const p = `M${x} ${y}C${f1(x + w * .16)} ${y} ${f1(x + w * .2)} ${y - h} ${f1(x + w * .42)} ${y - h}S${f1(x + w * .72)} ${y - 3} ${x + w} ${y - 3}H${end}`; return `<path d="${p}V${y}Z" fill="${c[0]}"/><path d="${p}" stroke="${c[1]}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`; };
  const dots = (d, r = 4, c = G) => d.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${f1(x - r * .3)}" cy="${f1(y - r * .3)}" r="${f1(r * .35)}" fill="#c9e6d5"/>`).join('');
  const win = (x, y, w, h, c) => `<path d="M${x - 4} ${y - 4}h${w + 8}v${h + 8}h${-w - 8}z" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${WHITE}" stroke-width="3"/>`;
  const clock = (x, y, r, hh, mm = 0) => { const a = ((hh % 12) + mm / 60) * Math.PI / 6, b = mm * Math.PI / 30; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${WOOD}"/><circle cx="${x}" cy="${y}" r="${f1(r * .84)}" fill="${WHITE}"/><path d="${[...Array(12)].map((_, i) => { const t = i * Math.PI / 6; return `M${f1(x + Math.sin(t) * r * .7)} ${f1(y - Math.cos(t) * r * .7)}h.1`; }).join('')}" stroke="#8a7f74" stroke-width="${f1(r * .1)}" stroke-linecap="round"/><path d="M${x} ${y}L${f1(x + Math.sin(a) * r * .42)} ${f1(y - Math.cos(a) * r * .42)}" stroke="${INK}" stroke-width="${f1(r * .13)}" stroke-linecap="round"/><path d="M${x} ${y}L${f1(x + Math.sin(b) * r * .64)} ${f1(y - Math.cos(b) * r * .64)}" stroke="#c9634e" stroke-width="${f1(r * .09)}" stroke-linecap="round"/>`; };
  const bottle = (x, y, s, c = '#e09d62', d = '#c07c42') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -62Q-22 -70 -14 -70H14Q22 -70 22 -62V-5Q22 0 17 0H-17Q-22 0 -22 -5Z" fill="${c}"/><path d="M12 -70H14Q22 -70 22 -62V-5Q22 0 17 0H10Q14 -30 12 -70Z" fill="${d}"/><rect x="-17" y="-84" width="34" height="15" rx="3" fill="#f3ead8"/><path d="M9 -84H14Q17 -84 17 -81V-72Q17 -69 14 -69H9Z" fill="#d9ccb4"/><path d="M-22 -50H22V-16H-22Z" fill="${WHITE}"/><path d="M12 -50H22V-16H11Z" fill="#e9e0d0"/></g>`;
  const armUp = (c, l = 'M-6 -21.500L-8.600 -13.500', lh = [-8.9, -12.2], r = 'M6 -21.500L12 -26', rh = [13, -27]) => `<path d="${l}${r}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${lh[0]}" cy="${lh[1]}" r="1.800" fill="${SK}"/><circle cx="${rh[0]}" cy="${rh[1]}" r="1.800" fill="${SK}"/>`;

  // ---------- ねて はかる・たって はかる ----------
  add('htm-lying', '320 230', '2さいまでのあかちゃんは、あおむけにねかせてはかり、2さいからはたってはかる。ねてはかるほうがながくでて、にほんのちょうさでは0.8センチとした', `${room(230, 168, '#dfe9dc', '#d8bd97')}${win(108, 44, 44, 38, '#cfe6ee')}
    <path d="M20 136H176V145H20Z" fill="${WOOD}"/><path d="M28 145H36V196H28ZM160 145H168V196H160Z" fill="${WD}"/>
    <path d="M22 126H174V136H22Z" fill="#a9c9df"/><path d="M22 132H174V136H22Z" fill="#6a98bd"/><path d="${[...Array(14)].map((_, i) => `M${32 + i * 10} 132v${i % 5 ? -3 : -5}`).join('')}" stroke="${WHITE}" stroke-width="1.400"/>
    <path d="M22 84H31V126H22Z" fill="#e0a75c"/><path d="M144 92H152V126H144Z" fill="#e0a75c"/><path d="M152 118L162 126H152Z" fill="#b87f49"/>
    ${prof(49, 107, .84, { rot: -90, baby: true })}<path d="M66 124C64 104 74 98 90 99C106 100 116 106 118 124Z" fill="#e5b844"/><path d="M66 124C66 119 80 118 118 120V124Z" fill="#c99a35"/><path d="M116 116H138" stroke="${SK}" stroke-width="10" stroke-linecap="round"/><path d="M139 121V106" stroke="${SK}" stroke-width="7.500" stroke-linecap="round"/><path d="M82 106Q92 116 104 113" stroke="#f3cf72" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="106" cy="113" r="4.500" fill="${SK}"/>
    ${shadow(252, 200, 44, 5)}<path d="M268 48H286V198H268Z" fill="#d9a066"/><path d="M281 48H286V198H281Z" fill="#b87f49"/><path d="${[...Array(13)].map((_, i) => `M268 ${60 + i * 10}h${i % 5 ? 5 : 9}`).join('')}" stroke="#7a4e2e" stroke-width="1.600"/><path d="M218 194H292V201H218Z" fill="${WD}"/>
    ${person(244, 194, 2.7, { top: '#6a98bd', bottom: '#8a6a4e' }).replace(new RegExp(`stroke="${INK}" stroke-width="2.800"`), `stroke="${SK}" stroke-width="2.800"`)}<path d="M226 76H290V83H226Z" fill="#c9634e"/>
    ${cap(160, 30, 'ねて はかると 0.8cm ながい', 15)}${tag(94, 184, '2さいまで：ねて', null, null, 12.5)}${tag(246, 214, '2さいから：たって', null, null, 12)}`);

  // ---------- はしらの シールで くらべる ----------
  add('htm-look', '320 240', 'あさおきてすぐと、よるねるまえに、おなじはしらのまえにたってせのたかさをくらべる。あたまにほんをまっすぐのせて、すぐしたにシールをはる', `${room(240, 204, '#cfc8dc', '#a9805c')}${win(14, 62, 48, 54, '#454f78')}${moon(38, 86, .6)}<path d="M36 62h4v54h-4z" fill="${WHITE}"/>
    <path d="M160 0H200V208H160Z" fill="#d9a066"/><path d="M188 0H200V208H188Z" fill="#b87f49"/><path d="M168 20V48M172 90V150M180 120V190M168 160V200" stroke="#c78d53" stroke-width="2" stroke-linecap="round"/><path d="M154 204H206V214H154Z" fill="${WD}"/>
    ${shadow(120, 223, 42, 5)}${person(120, 222, 4, { top: '#8f83bf', bottom: '#6f629f' })}
    <path d="M82 47H159V59H82Z" fill="#c9634e"/><path d="M82 50H156V56H82Z" fill="#f6eedd"/><path d="M82 53H156" stroke="#d9ccb4" stroke-width="1"/><path d="M155 47H160V59H155Z" fill="#a8463a"/>
    <circle cx="174" cy="42" r="7.500" fill="#fff4d0"/>${sun(174, 42, 4)}<circle cx="174" cy="65" r="7.500" fill="#454f78"/>${moon(173, 65, .24)}
    <path d="M160 59H184" stroke="#c9634e" stroke-width="1.500" stroke-dasharray="3 3"/>
    ${tag(256, 42, 'あさの シール', 181, 42)}${tag(256, 78, 'よるの シール', 181, 66)}${tag(100, 24, 'ほん', 112, 48, 13)}${tags(256, 148, ['おなじ はしらで', 'くらべる'])}`);

  // ---------- のうかすいたい ----------
  const brain = (x, y, s, c = ['#e8a9ac', '#cf8388']) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 12C-42 4 -40 -16 -26 -20C-20 -32 0 -34 8 -27C22 -32 38 -20 36 -6C42 4 34 14 24 12C16 18 4 14 -2 14C-10 20 -24 20 -30 12Z" fill="${c[0]}"/><path d="M-26 12C-34 22 -20 28 -10 24Q-4 20 -6 13Z" fill="${c[1]}"/><path d="M-28 -6C-20 -14 -14 -4 -20 2M-10 -26C-12 -16 -2 -16 -4 -6M8 -26C4 -18 16 -16 12 -8M28 -16C20 -14 22 -4 30 -2M-10 6C-2 0 6 8 14 2" stroke="${c[1]}" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>`;
  add('hts-pituitary', '320 230', 'せいちょうホルモンは、のうのしたにぶらさがるちいさなきかん、のうかすいたいからでて、ちにのってからだのほかのばしょへあいずをつたえる', `${bg(230, '#dcebee')}<circle cx="96" cy="92" r="120" fill="#e9f3f3"/>
    <path d="M22 230C22 196 50 184 88 184S150 196 158 230Z" fill="#6a98bd"/><path d="M122 191C142 198 154 210 158 230H126Q130 206 122 191Z" fill="#4f7b9e"/><path d="M62 150H112V186Q88 204 62 188Z" fill="${SD}"/>
    ${prof(92, 92, 3.7)}<path d="M22 84C20 40 52 18 92 20C128 22 150 44 152 72C148 80 134 78 120 84C114 106 100 112 86 104C72 98 60 110 40 104C28 100 22 94 22 84Z" fill="#f8e6d6"/>${brain(88, 58, 1.42)}
    <path d="M93 78Q97 84 96 92" stroke="#cf8388" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="96" cy="98" r="8.500" fill="#e0893c"/><circle cx="93.500" cy="95.500" r="3" fill="#f6c58e"/>
    <path d="M97 108C97 140 90 160 98 182C108 208 158 212 196 170" stroke="#d98a80" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M97 108C97 140 90 160 98 182C108 208 158 212 196 170" stroke="#c9584c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="246" cy="144" r="52" fill="${WHITE}"/><circle cx="246" cy="144" r="47" fill="#f8e6d6"/><path d="M196 170C210 156 214 142 228 142" stroke="#c9584c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g transform="translate(250 144) rotate(18)"><path d="M-6 -22V22H7V-22Z" fill="#fbf4df"/><path d="M2 -24V24H8V-24Z" fill="#dccfa6"/><path d="M-15 -26C-17 -36 -4 -40 0 -34C5 -40 17 -36 15 -26C13 -19 -13 -19 -15 -26ZM-15 26C-17 36 -4 40 0 34C5 40 17 36 15 26C13 19 -13 19 -15 26Z" fill="#fbf4df"/><path d="M4 -37C14 -39 17 -32 15 -26C13 -21 6 -20 2 -20Q10 -28 4 -37ZM4 37C14 39 17 32 15 26C13 21 6 20 2 20Q10 28 4 37Z" fill="#dccfa6"/></g>
    ${dots([[97, 120], [94, 146], [95, 172], [112, 196], [142, 201], [172, 191], [196, 170], [216, 149], [233, 141]], 4.4)}
    ${tag(232, 26, 'のうかすいたい', 98, 98, 13)}${tag(236, 215, 'ちに のって あいず', 157, 197, 13)}${tag(276, 84, 'ほねへ', 256, 114, 13)}`);

  // ---------- ねて いる ひとの ちを しらべる ----------
  add('hts-method', '320 236', '1968ねん、わかいおとな8にんを38ばん、のうはをはかりながら、30ぷんごとにちをとってせいちょうホルモンをしらべた', `${room(236, 196, '#59648f', '#5a4f5e')}<path d="M0 192H320V197H0Z" fill="#7d86ad"/>${win(18, 22, 44, 46, '#333c62')}${moon(29, 42, .5)}
    <path d="M196 196V120M252 196V120" stroke="#6d7a86" stroke-width="5"/>
    <path d="M82 78H150Q156 78 156 84V122H76V84Q76 78 82 78Z" fill="#9fb0b8"/><path d="M146 78H150Q156 78 156 84V122H146Z" fill="#76888f"/><rect x="84" y="86" width="56" height="26" fill="#fbf6e6"/><path d="M86 95l5 -5 5 9 5 -8 5 7 6 -5 5 5 6 -7 5 6 8 -4M86 106q7 -7 13 0t13 0t13 0t12 0" stroke="#4f7fa8" stroke-width="1.700" fill="none" stroke-linejoin="round"/><path d="M80 122H152V128H80ZM88 128h6v68h-6zM140 128h6v68h-6z" fill="#6d7a86"/>
    ${bed(20, 212, 1.12, { hair: '#4a3b33' })}
    <path d="M38 156C28 126 52 110 78 106M44 146C40 126 58 118 78 114" stroke="#e5b844" stroke-width="1.800" fill="none"/><path d="M38 156h.1M44 145h.1" stroke="#e5b844" stroke-width="6" stroke-linecap="round"/>
    <path d="M112 156Q124 144 140 152" stroke="${SK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M130 148C150 132 168 170 206 146" stroke="#c9584c" stroke-width="2.400" fill="none"/>
    <path d="M190 118H262V124H190Z" fill="#8a97a1"/><path d="M196 140H252V146H196Z" fill="#8a97a1"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${200 + i * 12} 92H${207 + i * 12}V115a3.500 3.500 0 0 1 -7 0Z" fill="#dcebee"/><path d="M${200 + i * 12} 104H${207 + i * 12}V115a3.500 3.500 0 0 1 -7 0Z" fill="#c9584c"/>`).join('')}<path d="M196 106H258V110H196Z" fill="#b99b76"/>
    ${shadow(284, 224, 24, 4, .25)}${person(284, 224, 2.5, { top: '#f6f2ea', bottom: '#5a5f70', hair: '#4a3b33', arm: armUp('#e6e0d4', 'M-6 -21.500L-13 -27', [-14, -28.500], 'M6 -21.500L8.600 -13.500', [8.9, -12.2]) })}<path d="M245 141h7v18a3.500 3.500 0 0 1 -7 0Z" fill="#dcebee"/><path d="M245 150h7v9a3.500 3.500 0 0 1 -7 0Z" fill="#c9584c"/>
    ${clock(209, 50, 22, 11, 30)}
    ${tag(42, 92, 'のうは', 90, 98, 12.5)}${tag(270, 20, '30ぷんごと', null, null, 12)}<g class="lb"><rect x="86" y="10" width="92" height="38" rx="10" fill="${WHITE}"/>${T(132, 26, '1968ねん', 12.5)}${T(132, 42, '8にん・38ばん', 12)}</g>`);

  // ---------- ねいりと いっしょの やま ----------
  add('hts-peak', '320 252', '7にんで、ふかいねむりがはじまるのとどうじにせいちょうホルモンのおおきなやまがあらわれ、1.5から3.5じかんつづいた', `${bg(252, '#454f78')}${moon(38, 36)}${stars([[72, 60], [20, 84], [84, 22], [262, 86], [300, 20], [296, 112], [234, 24]])}
    <path d="M0 131H100V136H0Z" fill="${G}"/>${mount(96, 134, 128, 96, 320)}<path d="M133 48C126 60 122 82 118 104" stroke="#c9e6d5" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M0 134H320V252H0Z" fill="#8a7298"/><path d="M0 230H320V252H0Z" fill="#6b5560"/><path d="M0 227H320V231H0Z" fill="#b9a3c4"/>
    <path d="M96 26V234" stroke="#f3dc84" stroke-width="2" stroke-dasharray="5 5"/>
    ${person(44, 238, 1.5, { top: '#e5b844', bottom: '#b98f2c', mouth: 'M-1.800 -27.600Q0 -23.500 1.800 -27.600Z' })}${bed(112, 243, .97, { c: ['#e5b844', '#f3dc84', '#c99a35'] })}
    <path d="M98 146H222M98 141V151M222 141V151" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>
    ${tag(238, 60, 'ホルモンの やま', 158, 64, 13)}${tag(160, 160, '1.5〜3.5じかん', null, null, 12)}${tag(56, 116, 'ねむる', 96, 116, 13)}`);

  // ---------- おそく ねると、やまも おくれる ----------
  {
    const row = (y, x, up) => `<path d="M0 ${y}H320V${y + 112}H0Z" fill="${up ? '#4d588a' : '#363f68'}"/><path d="M0 ${y + 84}H320V${y + 112}H0Z" fill="${up ? '#8a7298' : '#6c5a80'}"/><path d="M0 ${y + 82}H${x + 4}V${y + 85}H0Z" fill="${G}"/>${mount(x, y + 84, 76, 58, 320)}<path d="M${x} ${y + 18}V${y + 104}" stroke="#f3dc84" stroke-width="1.800" stroke-dasharray="4 4"/>${bed(x + 6, y + 108, .62, { c: ['#e5b844', '#f3dc84', '#c99a35'] })}`;
    add('hts-delay', '320 224', 'ねるのをおくらせると、やまもおくれた。よるのなんじかではなく、ねむりにはいったことにあわせてでる', `${row(0, 92, true)}${row(112, 196, false)}${stars([[216, 24], [262, 44], [300, 18], [120, 136], [20, 150], [300, 150]])}${moon(28, 58, .7)}${moon(28, 170, .7)}<path d="M0 111H320V114H0Z" fill="#cfc8dc"/>
      ${person(64, 108, 1.05, { top: '#e5b844', bottom: '#b98f2c' })}${person(156, 220, 1.05, { top: '#e5b844', bottom: '#b98f2c' })}<path d="M143 204l13 3l13 -3v-9l-13 3l-13 -3z" fill="#c9634e"/><path d="M145 195.500l11 2.500l11 -2.500" stroke="${WHITE}" stroke-width="2" fill="none"/>
      <path d="M100 162H170" stroke="#e09d62" stroke-width="5" stroke-dasharray="9 6"/>${arrow(186, 162, 90, 9, '#e09d62', 9)}
      ${tag(32, 18, 'いつも', null, null, 13)}${tag(32, 131, 'おそく', null, null, 13)}${tag(92, 18, 'ねる', null, null, 12.5)}${tag(196, 131, 'ねる', null, null, 12.5)}${tag(230, 60, 'やま', 134, 46, 12.5)}${tag(286, 176, 'やま', 238, 160, 12.5)}`);
  }

  // ---------- 1969ねん にほんの けんきゅう ----------
  add('hts-1969', '320 216', '1969ねん、にほんのほんだたちも、けんこうなひとのよるのねむりで、ねいるのとどうじにせいちょうホルモンがおおきくあがるのを、いつもみた', `${bg(216, '#3d4670')}${stars([[20, 20], [300, 16], [262, 10]])}<path d="M0 44L18 30H302L320 44Z" fill="#6d7487"/><path d="M0 44H320V50H0Z" fill="#535a70"/>
    ${[0, 1, 2].map(i => { const x = 6 + i * 104, c = [['#6a98bd', '#a9c9df', '#4f7b9e'], ['#c9634e', '#e3a192', '#a8463a'], ['#8f83bf', '#c4bbe0', '#6f629f']][i]; return `<rect x="${x}" y="50" width="100" height="128" fill="#e6dcc6"/><path d="M${x} 160H${x + 100}V178H${x}Z" fill="#a9b27c"/><path d="M${x} 158H${x + 100}V161H${x}Z" fill="#8a7a52"/><rect x="${x + 7}" y="57" width="86" height="58" rx="5" fill="#525d8c"/>${moon(x + 79, 70, .42)}<path d="M${x + 13} 107H${x + 22}V109H${x + 13}Z" fill="${G}"/>${mount(x + 20, 108, 46, 42, x + 88)}<path d="M${x + 20} 64V148" stroke="#c9634e" stroke-width="1.600" stroke-dasharray="4 3"/>${bed(x + 6, 172, .56, { futon: true, c, hair: ['#4a3b33', '#5a4334', '#3f3834'][i] })}`; }).join('')}
    <path d="M0 50H6V178H0ZM106 50H110V178H106ZM210 50H214V178H210ZM314 50H320V178H314Z" fill="${WD}"/><path d="M0 178H320V216H0Z" fill="#d8bd97"/><path d="M0 178H320V182H0Z" fill="${WD}"/>
    ${cap(160, 204, 'いつも ねいりと いっしょ', 15)}${tag(160, 22, '1969ねん にほんの けんきゅう', null, null, 12.5)}`);

  // ---------- べつの はなし ----------
  add('hts-notsure', '320 230', 'せいちょうホルモンがねむりででることと、せのたかさがねむるじかんできまることは、べつのはなし。いでんもおおきい', `${bg(230, '#dcebee')}<path d="M0 0H148V230H0Z" fill="#454f78"/><path d="M0 176H148V230H0Z" fill="#6b5560"/><path d="M148 176H320V230H148Z" fill="#d8bd97"/>${stars([[18, 74], [128, 84], [66, 84], [100, 66]])}${moon(122, 104, .55)}
    ${bed(12, 192, .78)}${dots([[30, 122], [44, 108], [58, 124], [74, 112], [90, 126]], 4.6)}
    <path d="M292 82H308V194H292Z" fill="#d9a066"/><path d="M303 82H308V194H303Z" fill="#b87f49"/><path d="${[...Array(10)].map((_, i) => `M292 ${92 + i * 10}h${i % 5 ? 5 : 8}`).join('')}" stroke="#7a4e2e" stroke-width="1.500"/>
    ${shadow(236, 197, 58, 5)}${person(204, 196, 2.7, { top: '#5f9f7f', bottom: '#4f6f8c' })}${person(262, 196, 2.05, { top: '#e5b844', bottom: '#8a6a4e' })}<path d="M262 111H292" stroke="#c9634e" stroke-width="2.600" stroke-linecap="round"/>
    <circle cx="148" cy="42" r="19" fill="${WHITE}"/><path d="M137 37H159M137 47H159M154 30L142 54" stroke="#c9434e" stroke-width="4" stroke-linecap="round"/>
    ${tags(66, 42, ['ねむりで', 'ホルモンが でる'], null, null, 12.5)}${tags(243, 40, ['ながく ねる', '＝ せが たかい？', 'たしかめられて いない'])}${tag(212, 208, 'いでんも おおきい', null, null, 12)}`);

  // ---------- しょうめい された せいぶんは ない ----------
  add('hts-supplement', '320 236', 'にほんしょうにないぶんぴつがっかいは、けんこうなこのせをたかくするこうかがかがくてきにしょうめいされたせいぶんはそんざいしない、としている', `${room(236, 172, '#dfe9dc', '#c9a27c')}<path d="M10 154H108V164H10Z" fill="${WOOD}"/><path d="M18 164H26V206H18ZM92 164H100V206H92Z" fill="${WD}"/>${bottle(58, 154, 1.3)}
    <circle cx="28" cy="149" r="5" fill="#e5b844"/><circle cx="18" cy="149.500" r="4.500" fill="#c99a35"/><circle cx="98" cy="149" r="5" fill="#e5b844"/>
    <path d="M182 16H308Q312 16 312 20V120Q312 124 308 124H182Q178 124 178 120V20Q178 16 182 16Z" fill="#8a97a1"/><rect x="183" y="21" width="124" height="98" fill="${WHITE}"/><path d="M299 21H307V119H183V113H299Z" fill="#e8e6de"/><path d="M196 124L190 200M294 124L300 200" stroke="#8a97a1" stroke-width="4" stroke-linecap="round"/>
    ${shadow(150, 206, 30, 4)}${person(150, 205, 2.9, { top: '#f6f2ea', bottom: '#4f6f8c', hair: '#4a3b33', arm: armUp('#e2dccf', 'M-6 -21.500L-8.600 -13.500', [-8.9, -12.2], 'M6 -21.500L12 -24', [13, -24.500]) })}<path d="M145 137L150 147L155 137Z" fill="#8cc4dd"/><path d="M188 134L200 108" stroke="${WD}" stroke-width="3" stroke-linecap="round"/>
    <g class="lb">${T(58, 109, 'せが', 13)}${T(58, 126, 'のびる？', 13)}${T(241, 44, 'しょうめい された', 12.5)}${T(241, 62, 'せいぶん', 13)}${T(241, 100, 'ない', 28, '#b8503c', 'middle', 700)}</g>${tag(178, 222, 'にほん しょうに ないぶんぴつ がっかい', null, null, 11.5)}`);

  // ---------- たりない・たりている ----------
  {
    const jar = (x, c, d, s) => `<path d="M${x - 20} 38Q${x - 20} 32 ${x - 14} 32H${x + 14}Q${x + 20} 32 ${x + 20} 38V80Q${x + 20} 84 ${x + 16} 84H${x - 16}Q${x - 20} 84 ${x - 20} 80Z" fill="#f4faf8"/><path d="M${x - 17} 50H${x + 17}V78Q${x + 17} 81 ${x + 14} 81H${x - 14}Q${x - 17} 81 ${x - 17} 78Z" fill="${c}"/><path d="M${x + 8} 50H${x + 17}V78Q${x + 17} 81 ${x + 14} 81H${x + 6}Z" fill="${d}"/><rect x="${x - 17}" y="22" width="34" height="11" rx="3" fill="${WD}"/><path d="M${x - 14} 40V74" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".8"/>${tag(x, 103, s, null, null, 11.5)}`;
    const cup = (x, lv, over) => `<path d="M${x - 24} 134H${x + 24}L${x + 19} 188Q${x + 19} 192 ${x + 14} 192H${x - 14}Q${x - 19} 192 ${x - 19} 188Z" fill="#f4faf8" opacity=".9"/><path d="M${x - 24 + (lv - 134) * .09} ${lv}H${x + 24 - (lv - 134) * .09}L${x + 17} 187Q${x + 17} 190 ${x + 13} 190H${x - 13}Q${x - 17} 190 ${x - 17} 187Z" fill="${GL}"/><path d="M${x + 8} ${lv}H${x + 24 - (lv - 134) * .09}L${x + 17} 187Q${x + 17} 190 ${x + 13} 190H${x + 5}Z" fill="#6fae8c"/>${over ? `<ellipse cx="${x}" cy="135" rx="27" ry="4" fill="${GL}"/><path d="M${x - 25} 135Q${x - 29} 138 ${x - 28} 146M${x + 25} 135Q${x + 29} 138 ${x + 28} 143" stroke="${GL}" stroke-width="4.500" fill="none" stroke-linecap="round"/>${drop(x - 29, 160, 4, 0, "#6fae8c")}${drop(x + 29, 157, 4, 0, "#6fae8c")}${drop(x + 30, 176, 4, 0, "#6fae8c")}<ellipse cx="${x}" cy="192" rx="40" ry="4.500" fill="${GL}"/>` : shadow(x, 193, 24, 3)}${drop(x, 124, 5, 0, G)}`;
    add('hts-nutrients', '320 240', 'カルシウム、てつ、ビタミンD、あえんは、ふそくしていればせいちょうにひつよう。ふそくしていなければ、サプリでせいちょうがうながされるデータはない', `${bg(240, '#f3e6d6')}<path d="M0 84H320V92H0Z" fill="${WOOD}"/><path d="M0 92H320V96H0Z" fill="#d9c3a8"/><path d="M0 176H320V240H0Z" fill="#c9a27c"/><path d="M0 176H320V180H0Z" fill="#dcb891"/>
      ${jar(44, '#fbf7ec', '#dcd3c0', 'カルシウム')}${jar(121, '#b5564a', '#8f3f36', 'てつ')}${jar(198, '#ecc257', '#cf9f38', 'ビタミンD')}${jar(275, '#a9b3ba', '#7f8b94', 'あえん')}
      ${cup(82, 170, false)}${cup(236, 135, true)}
      ${tags(82, 217, ['たりない', '→ ひつよう'])}${tags(236, 217, ['たりている →', 'たしても かわらない'])}`);
  }

  // ---------- てんてきと サプリの りょう ----------
  {
    const heap = (x, h, w = 36) => `<path d="M${x - w / 2} ${f1(178 - h)}H${x + w / 2}V178H${x - w / 2}Z" fill="#e09d62"/><path d="M${x + w / 6} ${f1(178 - h)}H${x + w / 2}V178H${x + w / 6}Z" fill="#c07c42"/>`;
    const tube = x => `<path d="M${x - 21} 62V178H${x + 21}V62" fill="#fff" opacity=".45"/>`, rim = x => `<path d="M${x - 20} 62V179H${x + 20}V62" fill="none" stroke="#a9c4cc" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    add('hts-arginine', '320 236', 'びょういんのけんさでは、たいじゅう1キロあたり0.5グラムのアルギニンを30ぷんかけててんてきする。サプリのりょうはその5ぶんの1から50ぶんの1ほど', `${bg(236, '#d3e6e3')}<path d="M0 180H320V236H0Z" fill="#b99b76"/><path d="M96 178H320V188H96Z" fill="#8a6449"/>
      <path d="M44 28V216M26 28H62M26 218L44 206L62 218" stroke="#8a97a1" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 34H60V80Q60 90 50 92H38Q28 90 28 80Z" fill="#f4faf8"/><path d="M28 48H60V80Q60 90 50 92H38Q28 90 28 80Z" fill="#f0c79c"/><path d="M50 48H60V80Q60 90 50 92H48Z" fill="#e0a76e"/><path d="M41 92H47V104H41Z" fill="#dcebee"/><path d="M44 104C44 150 74 116 76 150" stroke="#f0c79c" stroke-width="3" fill="none"/>
      <path d="M0 172C20 154 40 150 62 152L84 154Q92 156 88 162L62 168Q40 174 0 196Z" fill="${SK}"/><path d="M0 184Q40 166 88 160Q90 163 86 164L62 168Q40 174 0 196Z" fill="${SD}"/><path d="M0 164L24 148L32 178L0 200Z" fill="#6a98bd"/><path d="M68 148l14 2v10l-14 -1z" fill="${WHITE}"/>
      ${tube(134)}${tube(198)}${tube(272)}${heap(134, 100)}${heap(198, 20)}${heap(272, 2)}${rim(134)}${rim(198)}${rim(272)}
      <path d="M154 78H294" stroke="${INK}" stroke-width="1.300" stroke-dasharray="4 4" opacity=".55"/>
      ${tags(132, 30, ['けんさ', '1キロに 0.5g', '30ぷん かけて'])}${tag(235, 30, 'サプリ', null, null, 13)}<path d="M196 48H292" stroke="${INK}" stroke-width="1.300"/>
      ${tag(190, 205, '5ぶんの1', null, null, 11.5)}${tag(272, 205, '50ぶんの1', null, null, 11.5)}`);
  }

  // ---------- はなスプレーの しけん ----------
  {
    const spray = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0V-18Q-9 -22 -4 -23H4Q9 -22 9 -18V0Z" fill="#8cc3dd"/><path d="M3 -23H4Q9 -22 9 -18V0H3Z" fill="#5f9dbb"/><path d="M-7 -28H7V-23H-7ZM-3 -28L-2 -40H2L3 -28Z" fill="${WHITE}"/></g>`;
    const col = (x, cm, lab, c, sp) => { const h = cm * 20, y = 180 - h; return `<rect x="${x}" y="${y}" width="30" height="${h}" fill="#e5b844"/><rect x="${x + 21}" y="${y}" width="9" height="${h}" fill="#c99a35"/><path d="${[1, 2, 3, 4, 5].map(i => `M${x} ${180 - i * 20}h12`).join('')}" stroke="#7a5a1e" stroke-width="1.700"/>${shadow(x - 24, 181, 18, 3)}${person(x - 24, 180, 1.55, c)}${sp}${tag(x + 15, y - 14, `${cm}cm`, null, null, 12)}${tag(x - 2, 200, lab, null, null, 12)}`; };
    add('hts-spray', '320 244', 'ホルモンをださせるはなスプレーを、やく120にんで1ねんためした。1ねんののびは、なしの5.5センチ、すくないりょう5.2センチ、おおいりょう5.1センチで、さはなかった', `${room(244, 180, '#dcebee', '#d8bd97')}
      ${col(54, 5.5, 'なし', { top: '#6a98bd', bottom: '#5a5f70' }, '')}${col(158, 5.2, 'すくない', { top: '#c9634e', bottom: '#4f6f8c', long: true, hair: '#6b4a35' }, spray(134, 104, .7))}${col(260, 5.1, 'おおい', { top: '#5f9f7f', bottom: '#8a6a4e', hair: '#3f3834' }, spray(226, 104, .7) + spray(246, 104, .7))}
      ${tag(160, 24, '1ねんの のび', null, null, 13)}${cap(160, 232, 'やく120にん・1ねん：さは なし', 13)}`);
  }

  // ---------- うごく・たべる・ねむる ----------
  add('hts-basics', '320 210', 'たいせつなのは、てきどなうんどう、バランスのとれたしょくじ、しっかりしたすいみん', `<path d="M0 0H107V170H0Z" fill="#cfe6ee"/><path d="M0 116Q50 100 107 114V170H0Z" fill="#a9cfa0"/><path d="M0 136H107V170H0Z" fill="#8fbf86"/><path d="M107 0H213V170H107Z" fill="#f8ead2"/><path d="M107 140H213V170H107Z" fill="#d8bd97"/><path d="M213 0H320V170H213Z" fill="#454f78"/><path d="M213 140H320V170H213Z" fill="#6b5560"/>
    ${sun(20, 52, 9)}${cloud(80, 56, .6)}${tree(94, 128, 1)}
    ${shadow(46, 158, 24, 3)}<g transform="rotate(-6 44 156)">${person(44, 156, 2, { top: '#e5b844', legs: false, arm: '<path d="M-6 -21.500L-13 -24M6 -21.500L12 -17" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-24.500" r="1.800" fill="#f3cfae"/><circle cx="13" cy="-16" r="1.800" fill="#f3cfae"/>' })}</g><path d="M39 130L36 155M47 130L62 146" stroke="#4f6f8c" stroke-width="8" stroke-linecap="round"/><path d="M33 156h6M62 147l5 -3" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="82" cy="146" r="9" fill="${WHITE}"/><path d="M82 141l4.500 3.500l-1.700 5h-5.600l-1.700 -5z" fill="#5a5f70"/><path d="M88 139A9 9 0 0 1 78 154Q88 150 88 139Z" fill="#d5dadb"/>
    ${person(160, 156, 2, { top: '#c9634e', legs: false, long: true, hair: '#6b4a35', mouth: 'M-1.800 -27.800Q0 -24 1.800 -27.800Z', arm: armUp('#c9634e', 'M-6 -21.500L-9 -15', [-9, -14], 'M6 -21.500L10 -19', [11, -20]) })}<path d="M182 118L190 104" stroke="${WD}" stroke-width="2" stroke-linecap="round"/>
    <path d="M114 130H206V139H114Z" fill="${WOOD}"/><path d="M120 139H127V168H120ZM193 139H200V168H193Z" fill="${WD}"/><path d="M118 121H138Q136 130 128 130T118 121Z" fill="#6a98bd"/><path d="M118 121Q128 112 138 121Z" fill="${WHITE}"/><path d="M146 126H176L172 130H150Z" fill="${WHITE}"/><path d="M150 126C152 119 164 119 168 125L173 121V127L168 126Z" fill="#d9825f"/><path d="M182 121H200Q199 130 191 130T182 121Z" fill="#f3ead8"/><circle cx="187" cy="119" r="4" fill="#5f9f7f"/><circle cx="194" cy="119" r="4" fill="#c9584c"/>
    ${moon(296, 62, .7)}${stars([[228, 58], [262, 48], [250, 86], [306, 98]])}${bed(219, 160, .6)}${cap(254, 112, 'z', 13, '#f3e7b8')}${cap(263, 100, 'z', 16, '#f3e7b8')}
    <path d="M105 0h4V170h-4zM211 0h4V170h-4z" fill="${WHITE}"/><path d="M0 170H320V210H0Z" fill="#e6cfa6"/>
    ${tag(53, 20, 'うごく', null, null, 14)}${tag(160, 20, 'たべる', null, null, 14)}${tag(267, 20, 'ねむる', null, null, 14)}${cap(160, 195, 'まえから かわらない だいじな こと', 14)}`);

  // ---------- こうこくの せいぶんを みる ----------
  add('hts-look', '320 236', 'せがのびるとうたうのみものやサプリのこうこくをみかけたら、どんなせいぶんをうりにしているかみる', `${bg(236, '#d9c4a2')}<path d="M0 34H320M0 68H320M0 102H320M0 136H320M0 170H320M40 0V34M120 0V34M200 0V34M280 0V34M0 34V68M80 34V68M240 34V68M300 68V102M200 68V102M20 102V136M240 102V136M280 136V170M200 136V170" stroke="#c9b18b" stroke-width="2"/><path d="M0 198H320V236H0Z" fill="#a9a29a"/><path d="M0 194H320V200H0Z" fill="#c4beb4"/>
    <path d="M12 14H192V162H12Z" fill="${WOOD}"/><path d="M18 20H186V156H18Z" fill="#fbe9b8"/><path d="M18 108Q100 84 186 108V156H18Z" fill="#f5d98c"/>${bottle(56, 148, 1.02)}<path d="M100 148Q98 142 104 142H176Q182 142 180 148Z" fill="none"/>
    <circle cx="138" cy="104" r="42" fill="#5a6a72"/><circle cx="138" cy="104" r="37" fill="${WHITE}"/><path d="M168 134L200 166" stroke="#5a6a72" stroke-width="9" stroke-linecap="round"/><path d="M182 148L200 166" stroke="${WD}" stroke-width="10" stroke-linecap="round"/><path d="M110 88A32 32 0 0 1 128 74" stroke="#cfe6ee" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${shadow(230, 224, 30, 4)}${person(230, 223, 2.35, { top: '#6a98bd', bottom: '#8a6a4e', arm: armUp('#6a98bd', 'M-6 -21.500L-11 -23', [-12.2, -24], 'M6 -21.500L10 -16', [11, -15]) })}
    <g transform="rotate(5 280 110)"><path d="M244 74H310V138H244Z" fill="${WHITE}"/><path d="M303 74H310V138H244V133H303Z" fill="#e2dccf"/></g><path d="M176 62Q208 40 238 68" stroke="#c9634e" stroke-width="4" fill="none" stroke-dasharray="7 5"/>${arrow(247, 79, 138, 4, '#c9634e', 7)}
    <g class="lb">${T(102, 46, 'せが のびる！', 18, '#b8503c', 'middle', 700)}${T(138, 101, 'カルシウム', 12)}${T(138, 120, 'アルギニン', 12)}${T(277, 104, 'がっかいと', 11.5)}${T(275, 122, 'くらべる', 11.5)}</g>${tag(76, 182, 'せいぶんを みる', null, null, 13)}`);

  // ---------- ねる じかん・おきる じかん ----------
  add('hts-look-kid', '320 230', 'ねるじかんとおきるじかんに、とけいをみる', `${bg(230, '#5a6596')}<path d="M160 0H320V230H160Z" fill="#f8ead2"/><path d="M0 172H160V230H0Z" fill="#6b5560"/><path d="M160 172H320V230H160Z" fill="#d8bd97"/>
    ${win(14, 22, 36, 44, '#333c62')}${moon(22, 42, .45)}${win(270, 22, 36, 44, '#cfe6ee')}${sun(279, 34, 5)}
    ${clock(104, 58, 34, 8)}${clock(216, 58, 34, 7)}
    ${shadow(108, 199, 26, 4, .25)}${person(108, 198, 2, { top: '#8f83bf', bottom: '#6f629f', arm: armUp('#8f83bf', 'M-6 -21.500L-9 -14', [-9, -13], 'M6 -21.500L9.500 -28', [10, -30]) })}
    <g transform="translate(8 198)"><path d="M0 -50H6V0H0ZM62 -38H68V0H62Z" fill="${WD}"/><path d="M6 -16H62V-8H6Z" fill="${WOOD}"/><path d="M6 -26H62V-16H6Z" fill="#e9e2d2"/><path d="M8 -26Q8 -34 16 -33T28 -26Z" fill="${WHITE}"/><path d="M28 -34Q46 -38 62 -32V-16H28Z" fill="#6a98bd"/><path d="M28 -34Q34 -36 38 -35V-16H28Z" fill="#a9c9df"/></g>
    <g transform="translate(246 198)"><path d="M0 -50H6V0H0ZM62 -38H68V0H62Z" fill="${WD}"/><path d="M6 -16H62V-8H6Z" fill="${WOOD}"/><path d="M6 -26H62V-16H6Z" fill="#e9e2d2"/><path d="M8 -26Q8 -34 16 -33T28 -26Z" fill="${WHITE}"/><path d="M38 -30Q50 -42 62 -32V-16H34Z" fill="#6a98bd"/></g>
    ${shadow(212, 199, 26, 4)}${person(212, 198, 2, { top: '#e5b844', bottom: '#4f6f8c', mouth: 'M-1.800 -27.800Q0 -24 1.800 -27.800Z', arm: armUp('#e5b844', 'M-6 -21.500L-11.500 -28', [-12.3, -29.5], 'M6 -21.500L11.500 -28', [12.3, -29.5]) })}
    ${tag(80, 214, 'ねる じかん', null, null, 13)}${tag(240, 214, 'おきる じかん', null, null, 13)}`);

  // ---------- しぼうさいぼう ----------
  // 白い脂肪細胞。a は かくの むき（度）、k は 油のつぶの 大きさ
  const Y = ['#ecc257', '#cf9f38', '#fbe7a6'];
  const cell = (x, y, r, a = 0, k = .9, c = ['#f6e2cf', '#e2bfa2']) => { const R = r * k, t = a * Math.PI / 180, ox = -(r - R) * .7 * Math.cos(t), oy = -(r - R) * .7 * Math.sin(t), X = f1(x + ox), YY = f1(y + oy); return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c[1]}"/><circle cx="${x}" cy="${y}" r="${f1(r * .965)}" fill="${c[0]}"/><circle cx="${X}" cy="${YY}" r="${f1(R)}" fill="${Y[1]}"/><circle cx="${f1(X - R * .07)}" cy="${f1(YY - R * .07)}" r="${f1(R * .9)}" fill="${Y[0]}"/><ellipse cx="${f1(X - R * .42)}" cy="${f1(YY - R * .46)}" rx="${f1(R * .2)}" ry="${f1(R * .13)}" transform="rotate(-42 ${f1(X - R * .42)} ${f1(YY - R * .46)})" fill="${Y[2]}"/><ellipse cx="${f1(x + r * .93 * Math.cos(t))}" cy="${f1(y + r * .93 * Math.sin(t))}" rx="${f1(r * .085)}" ry="${f1(r * .25)}" transform="rotate(${a} ${f1(x + r * .93 * Math.cos(t))} ${f1(y + r * .93 * Math.sin(t))})" fill="#8f83bf"/>`; };
  add('bfb-cell', '320 236', 'しろいしぼうさいぼうは、なかのやく9わりをひとつのおおきなあぶらのつぶがしめ、かくははしっこにおしやられる', `${bg(236, '#e9b9a4')}<g opacity=".5">${cell(20, 22, 44, 120)}${cell(214, -8, 46, 100)}${cell(296, 34, 42, 200)}${cell(302, 128, 48, 180)}${cell(6, 128, 34, 30)}${cell(26, 220, 46, -60)}${cell(248, 218, 46, -100)}</g>
    <path d="M52 238C40 200 34 176 38 150C42 120 40 84 66 58M196 30C230 60 244 90 240 130C238 160 216 190 200 240" stroke="#cf6a5c" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
    ${cell(136, 108, 86, 0, .945)}
    <g class="lb">${T(128, 112, 'あぶらの つぶ', 16, '#5a4213', 'middle', 700)}</g>${tags(268, 70, ['かく', '（はしっこ）'], 216, 104, 12)}${tag(262, 176, 'まくの ふくろ', 199, 166, 12)}${tag(136, 218, 'なかの やく 9わりが あぶら', null, null, 13)}`);

  // ---------- あぶらと みずの わりあい ----------
  add('bfb-lipid-share', '320 240', 'しぼうそしきのおもさの8〜9わりがあぶらで、のこりのおおくはみず', `${room(240, 190, '#dfe9dc', '#c9a27c')}${shadow(110, 218, 74, 6)}<path d="M46 196H174L182 216H38Z" fill="#7f919b"/><path d="M150 196H174L182 216H156Z" fill="#647680"/><path d="M58 188H162V196H58Z" fill="#b7c3c9"/><rect x="92" y="200" width="36" height="12" rx="3" fill="#dcebee"/>
    <path d="M66 30H154V182Q154 188 148 188H72Q66 188 66 182Z" fill="#f4faf8"/><path d="M70 38H150V160.500H70Z" fill="${Y[0]}"/><path d="M130 38H150V160.500H130Z" fill="${Y[1]}"/><path d="M70 160.500H150V180Q150 184 146 184H74Q70 184 70 180Z" fill="#8cc3dd"/><path d="M130 160.500H150V180Q150 184 146 184H130Z" fill="#5f9dbb"/><ellipse cx="110" cy="38" rx="40" ry="5" fill="${Y[2]}"/><path d="M78 52V148" stroke="${Y[2]}" stroke-width="6" stroke-linecap="round"/>
    <path d="${[...Array(9)].map((_, i) => `M150 ${f1(184 - (i + 1) * 14.6)}h-12`).join('')}" stroke="${WHITE}" stroke-width="2"/><path d="M62 28H158" stroke="#cfdcdc" stroke-width="5" stroke-linecap="round"/><path d="M86 176h5M98 170h5M112 178h5M124 171h5" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/>
    ${tag(240, 74, 'あぶら 8〜9わり', 140, 84, 13)}${tag(228, 142, 'みず', 144, 168, 13)}${tags(238, 192, ['のこりに すこし', 'たんぱくしつ'], 129, 171, 12)}${tag(238, 26, 'しぼうそしきの おもさ', null, null, 13)}`);

  // ---------- ふくらむ・しぼむ ----------
  add('bfb-size', '320 230', 'しぼうさいぼうはあぶらをためるとふくらみ、つかうとしぼむ。ひとではふとさが20マイクロメートルからすうひゃくマイクロメートル', `${bg(230, '#e9b9a4')}<path d="M0 60Q80 30 160 52T320 40V0H0Z" fill="#f0cbb8"/><path d="M0 176Q80 160 160 178T320 168V230H0Z" fill="#dba48d"/><path d="M0 34C60 50 90 14 150 26S250 8 320 22" stroke="#cf6a5c" stroke-width="6" fill="none" opacity=".6"/>
    ${cell(50, 108, 22, 20, .74)}${cell(236, 106, 66, 0, .93)}
    ${arrow(154, 84, 90, 46, '#e5b844', 12)}${arrow(90, 130, 270, 46, '#6a98bd', 12)}${drop(122, 66, 4.5, 0, Y[1])}${drop(108, 66, 4.5, 0, Y[1])}
    ${tag(122, 44, 'ためる', null, null, 13)}${tag(122, 156, 'つかう', null, null, 13)}${tag(50, 156, 'しぼむ', null, null, 13)}${tag(236, 188, 'ふくらむ', null, null, 13)}${cap(160, 217, 'ふとさ 20〜すうひゃく マイクロメートル', 13)}`);

  // ---------- さいぼうの かず ----------
  {
    const cv = [[26, 128], [44, 122], [61, 112], [77, 99], [93, 86], [110, 75], [128, 68], [146, 64], [164, 62], [182, 61], [200, 61], [218, 61], [236, 61], [254, 61], [272, 61], [290, 61]];
    add('bfb-number', '320 260', 'しぼうさいぼうのかずは、こどもからししゅんきにきまり、おとなではほとんどかわらない。それでもまいとしやく1わりがあたらしいさいぼうにいれかわる', `${room(260, 196, '#dcebee', '#d8bd97')}<path d="M${cv.map(p => p.join(' ')).join('L')}V196H26Z" fill="#f3e2ae" opacity=".75"/>
      <path d="M14 30V196" stroke="#8a7f74" stroke-width="3" stroke-linecap="round"/>${cv.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.500" fill="${Y[1]}"/><circle cx="${x - .8}" cy="${y - .8}" r="7" fill="${Y[0]}"/><circle cx="${x - 3}" cy="${y - 3}" r="1.800" fill="${Y[2]}"/>`).join('')}
      ${shadow(160, 207, 140, 4, .08)}${person(46, 206, 1.25, { top: '#e5b844', bottom: '#4f6f8c' })}${person(116, 206, 1.95, { top: '#6a98bd', bottom: '#5a5f70' })}${person(178, 206, 2.35, { top: '#5f9f7f', bottom: '#4f6f8c' })}
      <rect x="208" y="118" width="106" height="66" rx="10" fill="${WHITE}"/>${[...Array(10)].map((_, i) => `<circle cx="${219 + i * 9.4}" cy="132" r="4.300" fill="${i ? Y[0] : '#3f9f74'}"/>`).join('')}<g class="lb">${T(261, 156, 'まいとし 10こに', 11.5)}${T(261, 174, '1こ あたらしい', 11.5)}</g>
      ${tag(70, 24, 'さいぼうの かず', null, null, 12.5)}${tag(246, 38, 'ほぼ かわらない', null, null, 12.5)}
      ${tag(46, 219, 'こども', null, null, 12)}${tag(116, 219, 'ししゅんき', null, null, 12)}${tag(186, 219, 'おとな', null, null, 12)}${cap(160, 250, '2008ねん スポルディングたち', 12.5)}`);
  }

  // ---------- ひかしぼうと ないぞうしぼう ----------
  add('bfb-where', '320 240', 'ひふのすぐしたにあるのがひかしぼう、おなかのなかのないぞうのまわりにあるのがないぞうしぼう', `${bg(240, '#a8cdb4')}<path d="M0 206H320V240H0Z" fill="#86b196"/>${shadow(48, 206, 30, 4)}${person(48, 205, 2.6, { top: '#e5b844', bottom: '#4f6f8c' })}<path d="M22 158H74" stroke="#c9434e" stroke-width="2.600" stroke-dasharray="5 4"/><path d="M76 158C88 158 88 142 96 138" stroke="#c9434e" stroke-width="2.600" fill="none" stroke-dasharray="5 4"/>
    <ellipse cx="200" cy="128" rx="106" ry="72" fill="#cf9f78"/><ellipse cx="200" cy="122" rx="106" ry="72" fill="${SK}"/><ellipse cx="200" cy="122" rx="101" ry="67" fill="${Y[1]}"/><ellipse cx="199" cy="121" rx="100" ry="66" fill="${Y[0]}"/><ellipse cx="200" cy="122" rx="80" ry="48" fill="#b86f62"/><ellipse cx="200" cy="121" rx="73" ry="41.500" fill="${Y[0]}"/>
    <path d="M186 158Q200 146 214 158L218 172H182Z" fill="#b86f62"/><circle cx="200" cy="158" r="10" fill="#fbf4df"/><circle cx="200" cy="158" r="4" fill="#dccfa6"/>
    <path d="M144 118C150 98 166 96 170 108S160 128 172 134S186 116 184 104S200 88 208 100S198 124 206 134S226 124 222 108S244 92 254 108S246 134 236 138" stroke="#c97f7c" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M144 118C150 98 166 96 170 108S160 128 172 134S186 116 184 104S200 88 208 100S198 124 206 134S226 124 222 108S244 92 254 108S246 134 236 138" stroke="#eaa9a4" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tags(104, 28, ['ひかしぼう', '（ひふの した）'], 146, 72, 12)}${tags(246, 28, ['ないぞうしぼう', '（ないぞうの まわり）'], 239, 118, 12)}${tag(196, 220, 'おなかを よこに きった ところ', null, null, 12.5)}`);

  // ---------- たくわえ ----------
  add('bfb-store', '320 230', 'たいじゅう70キロのおとなのおとこのひとで、ちゅうせいしぼうはやく10まんキロカロリー。とうのたくわえグリコーゲンはやく600キロカロリー', `${room(230, 178, '#dcebee', '#d8bd97')}${shadow(90, 190, 72, 5)}
    <rect x="24" y="54" width="132" height="132" fill="${Y[0]}"/><path d="M130 54H156V186H24V172H130Z" fill="${Y[1]}"/><path d="M34 66V150" stroke="${Y[2]}" stroke-width="6" stroke-linecap="round"/>
    ${shadow(192, 190, 30, 4)}${person(192, 189, 2.8, { top: '#6a98bd', bottom: '#5a5f70', hair: '#4a3b33', mouth: 'M-1.800 -27.600Q0 -26 1.800 -27.600' })}
    ${shadow(268, 187, 12, 2.500)}<rect x="263" y="175.700" width="10.300" height="10.300" fill="#6a98bd"/><path d="M270.500 175.700h2.800v10.300h-2.800z" fill="#4f7b9e"/>
    <g class="lb">${T(82, 106, 'しぼう', 16, '#5a4213', 'middle', 700)}${T(82, 128, 'やく10まん', 14, '#5a4213')}${T(82, 146, 'キロカロリー', 13, '#5a4213')}</g>${tags(270, 118, ['グリコーゲン', 'やく600', 'キロカロリー'], 268, 179, 12)}${tag(160, 24, 'たいじゅう 70キロの おとなの たくわえ', null, null, 12.5)}${cap(160, 217, 'たくわえは しぼうが ずっと おおい', 13)}`);

  // ---------- ねつの もうふ ----------
  {
    const back = x => `<path d="M${x} 158V130C${x} 112 ${x + 18} 112 ${x + 18} 130V142" stroke="#c9584c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x + 10} 139L${x + 18} 151L${x + 26} 139Z" fill="#c9584c"/>`;
    add('bfb-warm', '320 236', 'しぼうはねつをつたえにくく、からだのねつをにがさないもうふになる', `${bg(236, '#b9d3e2')}<path d="M0 150Q60 132 130 150T320 146V236H0Z" fill="#dfeaf0"/><path d="M0 176Q80 164 160 178T320 172V236H0Z" fill="#cbdde7"/>${tree(20, 150, 1.3, '#7fa899')}<path d="M4 108Q20 90 36 108Q20 102 4 108Z" fill="${WHITE}"/>
      <path d="M22 26h.1M56 48h.1M88 18h.1M92 84h.1M12 70h.1M118 30h.1M306 24h.1M312 190h.1M8 190h.1M104 196h.1M310 120h.1" stroke="${WHITE}" stroke-width="6" stroke-linecap="round"/>
      ${shadow(62, 197, 28, 4)}${person(62, 196, 2.4, { top: '#c9634e', bottom: '#4f6f8c' })}<path d="M46 134Q62 144 78 134V143Q62 152 46 143Z" fill="#e5b844"/><path d="M70 143l8 2l-2 16l-8 -1z" fill="#c99a35"/>
      <path d="M78 164L134 80M78 168L150 176" stroke="${WHITE}" stroke-width="2"/><circle cx="76" cy="166" r="4" fill="${WHITE}"/>
      <clipPath id="f-bfb-warm-c"><circle cx="212" cy="108" r="86"/></clipPath><circle cx="212" cy="108" r="91" fill="${WHITE}"/><g clip-path="url(#f-bfb-warm-c)"><path d="M120 10H304V60H120Z" fill="#9fc3d8"/><path d="M120 58H304V72H120Z" fill="${SK}"/><path d="M120 68H304V73H120Z" fill="${SD}"/><path d="M120 73H304V122H120Z" fill="${Y[1]}"/>${[0, 1].map(j => [...Array(8)].map((_, i) => `<circle cx="${126 + i * 25 + j * 12}" cy="${86 + j * 23}" r="12" fill="${Y[0]}"/><circle cx="${122 + i * 25 + j * 12}" cy="${82 + j * 23}" r="3" fill="${Y[2]}"/>`).join('')).join('')}<path d="M120 121H304V200H120Z" fill="#eb9d8c"/><path d="M120 164Q212 146 304 164V200H120Z" fill="#e07f6c"/>${back(158)}${back(203)}${back(248)}</g>
      <g class="lb">${T(212, 46, 'そと', 13)}${T(212, 177, 'からだの なか', 13, '#fff', 'middle', 700)}</g>${tag(212, 92, 'しぼう', null, null, 13)}${cap(160, 222, 'ねつが そとへ にげにくい', 15)}`);
  }

  // ---------- かかとの クッション ----------
  add('bfb-cushion', '320 230', 'かかとのしぼうは、ちいさなへやにわかれたつくりで、あるくたびにかかるちからをやわらげる', `${bg(230, '#cfe6ee')}${cloud(270, 34, .9)}<path d="M0 128Q160 112 320 130V170H0Z" fill="#a9cfa0"/><path d="M0 158H320V230H0Z" fill="#c4b594"/><path d="M0 158H320V163H0Z" fill="#ddd0b2"/>
    ${shadow(170, 163, 110, 5)}
    <path d="M76 0H150C148 34 152 58 172 74C200 92 246 104 268 124C284 138 282 156 266 158H92C66 158 56 138 62 116C70 88 78 44 76 0Z" fill="${SK}"/><path d="M62 116C56 138 66 158 92 158H266C276 157 281 150 280 142C250 152 210 140 180 144C140 150 80 152 62 116Z" fill="${SD}"/><path d="M262 140q8 -4 14 0" stroke="#fbe6d6" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M74 0H152L150 22H76Z" fill="#4f6f8c"/><path d="M136 0H152L150 22H134Z" fill="#3f5a74"/>
    <path d="M70 126C66 146 78 153 96 153H140C148 146 148 130 142 122C116 134 92 132 70 126Z" fill="${Y[1]}"/>${[[80, 132, 7], [94, 137, 7.5], [109, 138, 7.5], [124, 136, 7.5], [137, 132, 6.5], [84, 145, 6], [98, 148, 5.5], [112, 148.5, 5.5], [126, 147.5, 5.5], [138, 144, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${Y[0]}"/><circle cx="${x - 2}" cy="${y - 2}" r="1.700" fill="${Y[2]}"/>`).join('')}
    <path d="M74 118C70 100 82 86 98 88C112 78 134 82 146 92C158 100 152 116 140 119C118 128 92 128 74 118Z" fill="#fbf4df"/><path d="M74 118C92 128 118 128 140 119C152 115 156 104 148 95C146 112 110 118 74 118Z" fill="#dccfa6"/><path d="M106 22H128V68Q134 78 124 80H108Q100 76 106 66Z" fill="#fbf4df"/><path d="M120 22H128V68Q134 78 124 80H118Z" fill="#dccfa6"/>
    ${arrow(92, 164, 0, 26, '#c9634e', 9)}${arrow(116, 164, 0, 26, '#c9634e', 9)}
    ${tag(30, 74, 'かかと', 66, 118, 12)}${tag(212, 58, 'ほね', 136, 102, 13)}${tag(218, 184, 'しぼうの へや', 126, 137, 12.5)}${tag(106, 212, 'じめんから かかる ちから', null, null, 12.5)}`);

  // ---------- レプチン ----------
  add('bfb-signal', '320 236', 'しぼうそしきは、たくわえがたりているとのうにしらせるホルモン、レプチンをだす', `${room(236, 206, '#dfe9dc', '#d8bd97')}${plant(292, 214)}${shadow(104, 226, 46, 5)}${person(104, 225, 5.1, { top: '#6a98bd', bottom: '#4f6f8c' })}
    <circle cx="104" cy="38" r="28" fill="${WHITE}"/><circle cx="104" cy="38" r="25" fill="#f8e6d6"/>${brain(104, 40, .58)}
    <circle cx="104" cy="144" r="26" fill="${WHITE}"/><circle cx="104" cy="144" r="23" fill="#f3d3bd"/>${cell(95, 138, 10, 200)}${cell(114, 140, 9, -30)}${cell(103, 156, 9, 90)}
    <path d="M128 132C176 122 178 62 146 48" stroke="#f4faf8" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M128 132C176 122 178 62 146 48" stroke="${GL}" stroke-width="3" fill="none"/>${dots([[140, 127], [155, 114], [164, 96], [163, 76]], 5)}${arrow(133, 41, -64, 13, G, 9)}
    ${tag(38, 36, 'のう', 92, 38, 13)}${tag(34, 144, 'しぼう', 93, 138, 13)}${tag(222, 128, 'レプチン', 165, 92, 13)}
    <g class="lb"><path d="M182 40Q182 28 194 28H304Q314 28 314 40V72Q314 82 304 82H196L178 92L184 76Q182 74 182 70Z" fill="${WHITE}"/>${T(248, 51, '「たくわえは', 13.5)}${T(248, 71, 'たりてるよ」', 13.5)}</g>`);
})();
