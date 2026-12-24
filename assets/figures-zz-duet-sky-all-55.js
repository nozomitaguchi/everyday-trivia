// 説明図：そらとけしき その55（かみなりと ひらいしん）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  const arms = (d, c, h) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f3cfae"/>`).join('')}`;
  const plate = (x, y, w, ls, z = 12, c = INK) => `<g class="lb"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${ls.length * (z + 3) + 7}" rx="9" fill="${WHITE}"/>${ls.map((s, i) => T(x, y + (i + 1) * (z + 3), s, z, i ? '' : c, 'middle', i ? '' : 700)).join('')}</g>`;
  const side = (x, y, s, o = {}) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-31" r="8.600" fill="${o.skin || '#f3cfae'}"/><path d="M8 -31L10.200 -29.500L8 -28Z" fill="#f3cfae"/><path d="M7.600 -34.500C6 -40 2 -41.500 -2 -41.200C-8 -41 -11 -36 -9.600 -28C-9 -24 -6 -22 -3 -22.600L-2.500 -31C0 -34 4 -35.500 7.600 -34.500Z" fill="${o.hair || '#5a4334'}"/><circle cx="-1.500" cy="-30" r="1.700" fill="#e8bd98"/><circle cx="5" cy="-31" r="1" fill="${INK}"/><circle cx="4" cy="-28" r="1.500" fill="#e3aab2"/>${o.mouth2 || `<path d="M5.500 -26Q6.800 -25.500 7.500 -26.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/>`}</g>`;
  const pane = (id, x, y, w, h, r, g) => `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${g}</g>`;
  const storm = (x, y, s, a = '#97a1b7', b = '#6d7891', c = '#566079') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-92 0C-114 -2 -114 -32 -92 -36C-94 -62 -62 -74 -46 -60C-36 -90 14 -92 28 -66C46 -82 78 -70 76 -44C104 -46 114 -4 90 0Z" fill="${b}"/><path d="M-94 -12C-106 -18 -102 -32 -86 -33C-88 -57 -62 -66 -46 -53C-34 -82 10 -84 24 -60C42 -74 70 -64 69 -40C58 -46 42 -42 38 -30C22 -40 2 -36 -4 -24C-20 -34 -42 -30 -48 -18C-64 -26 -84 -22 -94 -12Z" fill="${a}"/><path d="M-103 -8Q-70 -14 -40 -7T24 -8T101 -10Q98 -1 90 0H-92Q-100 0 -103 -8Z" fill="${c}"/></g>`;
  const bolt = (d, w = 4, g = 1) => `${g ? `<path d="${d}" stroke="#f7e08a" stroke-width="${w * 3.6}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".22"/>` : ''}<path d="${d}" stroke="#f3c94e" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d}" stroke="#fff8d8" stroke-width="${f1(w * 0.4)}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const bld = (x, y, w, h, a = '#c9b79c', b = '#a4927a', on = '#f6d87a') => { const n = Math.floor(h / 18), m = Math.floor((w * 0.72 - 4) / 11); return `<path d="M${x} ${y - h}H${x + w}V${y}H${x}Z" fill="${a}"/><path d="M${f1(x + w * 0.74)} ${y - h}H${x + w}V${y}H${f1(x + w * 0.74)}Z" fill="${b}"/><path d="M${x - 2} ${y - h - 4}H${x + w + 2}V${y - h}H${x - 2}Z" fill="${b}"/><path d="${Array.from({ length: n * m }, (_, i) => `M${x + 5 + i % m * 11} ${y - h + 7 + (i / m | 0) * 18}h7v9h-7z`).join('')}" fill="${on}"/>`; };
  const rod = (x, y, h, w = 5) => `<path d="M${x - w} ${y}h${w * 2}v-${w}h-${w * 2}z" fill="#8c93a0"/><path d="M${f1(x - w * 0.5)} ${y - w}V${f1(y - h + w * 2.4)}L${x} ${y - h}L${f1(x + w * 0.5)} ${f1(y - h + w * 2.4)}V${y - w}Z" fill="#e6eaee"/><path d="M${x} ${y - h}L${f1(x + w * 0.5)} ${f1(y - h + w * 2.4)}V${y - w}H${f1(x + w * 0.1)}Z" fill="#a2abb8"/>`;
  const wire = (d, w = 4, c = '#c9803c', l = '#f0bd7c') => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${l}" stroke-width="${f1(w * 0.35)}" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`;
  const soil = (y, h, a = '#a87f58', b = '#8a6444', g = '#7fb068') => `<rect y="${y}" width="320" height="${h - y}" fill="${a}"/><path d="M0 ${y + (h - y) * 0.55}Q80 ${y + (h - y) * 0.45} 160 ${y + (h - y) * 0.56}T320 ${y + (h - y) * 0.5}V${h}H0Z" fill="${b}"/><rect y="${y - 4}" width="320" height="10" fill="${g}"/>`;
  const spread = (x, y, r, c = '#f3c94e') => `<path d="${[-68, -34, 0, 34, 68].map(a => { const t = a * Math.PI / 180, p = f1(x + Math.sin(t) * r * 0.5), q = f1(y + Math.cos(t) * r * 0.5), u = f1(x + Math.sin(t) * r), v = f1(y + Math.cos(t) * r); return `M${p} ${q}L${u} ${v}`; }).join('')}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>${[-68, -34, 0, 34, 68].map(a => { const t = a * Math.PI / 180; return `<path transform="translate(${f1(x + Math.sin(t) * (r + 7))} ${f1(y + Math.cos(t) * (r + 7))}) rotate(${-a})" d="M0 3L-6 -5H6Z" fill="${c}"/>`; }).join('')}`;

  // ---------- たかい きは あぶない ----------
  add('thunder-tree-danger', '320 316', 'たかいきのちかくはきけん。みき、えだ、はっぱから2メートルいじょうはなれる。ひらけたばしょやたかいところもおちやすい', `${pane('x-thunder-tree-danger-a', 0, 0, 320, 196, 0, `${back('x-thunder-tree-danger-s', 196, [[0, '#5a6684'], [1, '#b2b0bc']])}${storm(92, 38, 0.92)}<path d="M0 156Q160 144 320 152V196H0Z" fill="#7aa86c"/><path d="M84 168L89 100H101L106 168Q95 174 84 168Z" fill="#8a6449"/><path d="M97 100H101L106 168Q101 171 97 171Z" fill="#6f4e38"/><path d="M94 112L66 92M96 116L126 94" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><path d="M52 122C28 120 26 94 46 88C42 66 66 54 82 62C94 46 124 52 126 70C148 72 156 98 138 108C134 124 110 122 100 114C88 126 64 128 52 122Z" fill="#4f8a68"/><path d="M50 114C34 108 36 94 52 92C50 72 68 64 82 72C92 58 114 62 116 76C102 72 92 80 90 90C76 86 64 92 62 102C56 102 50 108 50 114Z" fill="#6fa884"/>${bolt('M120 38L108 52L118 55L106 70', 5)}
      <path d="M78 140l34 34M112 140l-34 34" stroke="${WHITE}" stroke-width="13" stroke-linecap="round"/><path d="M78 140l34 34M112 140l-34 34" stroke="#c9483c" stroke-width="7.500" stroke-linecap="round"/>${shadow(248, 184, 18)}${person(248, 185, 1.7, { top: '#6a98bd' })}
      <path d="M146 96V170M222 126V170" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 4"/><path d="M154 160H214" stroke="#c9483c" stroke-width="4"/><path d="M147 160l10 -6v12zM221 160l-10 -6v12z" fill="#c9483c"/>`)}
    ${tag(226, 22, 'きの したは だめ', null, null, 14.5, '#a0432c')}${tag(183, 140, '2m いじょう', null, null, 12.8)}
    ${pane('x-thunder-tree-danger-b', 0, 200, 158, 74, 0, `<rect y="200" width="158" height="74" fill="#7a86a4"/><path d="M0 238H158V274H0Z" fill="#8fb878"/><path d="M0 254H158V274H0Z" fill="#7aa566"/>${storm(66, 216, 0.4)}${bolt('M70 216l-8 14l9 2l-9 20', 3.6)}<path d="M100 246h40M20 262h36" stroke="#a9cc92" stroke-width="2.500" stroke-linecap="round"/>`)}
    ${pane('x-thunder-tree-danger-c', 162, 200, 158, 74, 0, `<rect x="162" y="200" width="158" height="74" fill="#6d7898"/><path d="M162 274L222 236Q240 226 258 236L320 270V274Z" fill="#7f9f84"/><path d="M240 230Q250 230 258 236L320 270V274H250Z" fill="#5f8068"/>${storm(238, 208, 0.36)}${bolt('M242 208l-7 9l8 2l-5 11', 3.4)}`)}
    <path d="M0 198H320M160 198V274" stroke="${WHITE}" stroke-width="4"/>${cap(274, '#54506c', 'ひらけた ばしょや たかい ところも おちやすい', 12.8).replace('height="44"', 'height="42"')}`);

  // ---------- いえで かぞえる ----------
  add('thunder-look-count', '320 290', 'いえのなかで、まどやかべからはなれて、ひかってからおとまでのびょうすうをかぞえる。びょうすうがみじかくなったら、ちかづいている', `${room(246, 196, '#dfe3d6', '#c79a6c')}<path d="M0 214H320M0 232H320" stroke="#b3865a" stroke-width="1.500"/>
    <rect x="196" y="42" width="110" height="116" rx="5" fill="${WHITE}"/>${pane('x-thunder-look-count-w', 203, 49, 96, 102, 2, `<rect x="203" y="49" width="96" height="102" fill="#4a5678"/>${storm(252, 84, 0.56)}<path d="M203 136Q250 128 299 134V151H203Z" fill="#48664f"/>${bolt('M256 84L244 102L256 105L242 134', 4.4)}`)}<path d="M251 49V151" stroke="${WHITE}" stroke-width="4" opacity=".85"/><path d="M190 158H312V166H190Z" fill="#c4a478"/>
    <path d="M14 196V150Q14 138 28 138H40V196Z" fill="#8f6fa0"/><path d="M14 172H126V204H14Z" fill="#a585b4"/><path d="M14 190H126V206H14Z" fill="#8f6fa0"/><path d="M20 206v8M120 206v8" stroke="#6a4a38" stroke-width="5" stroke-linecap="round"/>
    ${side(84, 208, 2.2, { legs: false, top: '#e8b04c', arm: arms('M-3 -20L3 -15L10 -21', '#d99f3c', [[11, -22.5]]) })}<path d="M80 180H112L116 206" stroke="#4f6f8c" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M114 214H124" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    <path d="M118 126L106 134L128 132Z" fill="${WHITE}"/><g class="lb"><rect x="92" y="90" width="92" height="38" rx="16" fill="${WHITE}"/>${T(138, 115, '1、2、3…', 17, '#a0432c', 'middle', 700)}</g>
    <path d="M150 184H228" stroke="#c9583c" stroke-width="3.500"/><path d="M142 184l11 -6v12zM236 184l-11 -6v12z" fill="#c9583c"/>
    ${tag(189, 208, 'はなれる', null, null, 14)}${tag(160, 20, 'いえの なかで かぞえる', null, null, 15.5)}
    ${cap(246, '#5a5470', 'みじかく なったら ちかづいて いる', 14.5)}`);

  // ---------- ひらいしんの やくめ ----------
  add('kr-not-prevent', '320 290', 'かみなりを ふせぐ せつびは、たてものに かみなりが おちるのを ふせがない。やくめは でんきの とおる みちを つくり、じめんへ あんぜんに ちらす こと', `${bg(290, '#5d6888')}<rect x="160" width="160" height="290" fill="#4d587c"/>${storm(80, 40, 0.8)}${storm(242, 40, 0.8)}${soil(212, 290)}
    ${bld(50, 212, 62, 88)}${rod(80, 122, 34)}<path d="M20 160Q18 72 80 68T140 160" stroke="#a9d0e4" stroke-width="5" stroke-dasharray="9 8" fill="none" opacity=".85"/>${bolt('M88 40L78 54L88 57L80 68', 5)}
    <path d="M50 116l60 60M110 116l-60 60" stroke="${WHITE}" stroke-width="15" stroke-linecap="round"/><path d="M50 116l60 60M110 116l-60 60" stroke="#c9483c" stroke-width="8.500" stroke-linecap="round"/>
    ${bld(206, 212, 62, 88)}${wire('M236 120H291V240', 5)}${rod(236, 122, 34)}${bolt('M248 40L234 58L246 61L236 88', 6)}${spread(291, 236, 18)}${arrow(306, 186, 180, 44, '#f3c94e', 9)}
    <path d="M160 0V290" stroke="${WHITE}" stroke-width="4"/>
    ${plate(80, 240, 146, ['おちるのを', 'とめる？'], 15)}${plate(214, 242, 104, ['みちを つくって', 'にがす'], 12.5, '#a0432c')}`);

  add('kr-yuuraishin', '320 310', 'たかい いちの きんぞくの ぼうが、かみなりの「さいごの ひととび」を よびよせ、でんりゅうを すみやかに ちちゅうに ながす。しくみから いえば「ゆうらいしん」', `${back('x-kr-yuuraishin-s', 310, [[0, '#333f60'], [1, '#8a86a8']])}<circle cx="98" cy="96" r="52" fill="#f7e08a" opacity=".2"/>${storm(116, 40, 1.1)}${soil(248, 310)}
    ${bld(46, 248, 104, 104, '#cfc5b4', '#a2978a', '#f6dc90')}${wire('M98 142H162V282', 6)}${rod(98, 142, 40, 6)}
    ${bolt('M112 40L92 58L108 63L96 84', 6)}<path d="M96 86L101 92L97 101" stroke="#fff3b8" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 5" fill="none"/>
    ${arrow(178, 230, 180, 60, '#f3c94e', 10)}${spread(162, 266, 22)}
    ${plate(236, 58, 144, ['さいごの ひととびを', 'よびよせる'], 14)}<path d="M164 78L106 91" stroke="${INK}" stroke-width="1.300"/><circle cx="104" cy="91.500" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>
    <g class="lb"><rect x="190" y="138" width="124" height="60" rx="12" fill="${WHITE}"/>${T(252, 158, 'しくみから いえば', 12.5)}${T(252, 184, 'ゆうらいしん', 18, '#a0432c', 'middle', 700)}</g>
    ${tag(256, 284, 'ちちゅうに ながす', null, null, 12.5)}`);

  // ---------- 3つの ぶぶん ----------
  add('kr-part-top', '320 270', '1. じゅらいぶ。かみなりを うける ところ。とがった ぼう（とっしん）の ほか、おくじょうの ふちの きんぞくの せんや あみも ある', `${back('x-kr-part-top-s', 270, [[0, '#7fb0cc'], [1, '#d9e4dc']])}${cloud(262, 66, 1.1)}${cloud(40, 74, 0.8)}<path d="M0 216h30v-26h34v26h196v-34h30v20h30v68H0Z" fill="#a9bcc4"/>
    <path d="M24 158L204 206V270H24Z" fill="#d8cdb8"/><path d="M204 206L304 142V270H204Z" fill="#aa9e8a"/><path d="M24 158L124 100L304 142L204 206Z" fill="#c4bcae"/><path d="M36 159L124 108L290 144L204 197Z" fill="#8f979c"/>
    <path d="M78 134L244 171M58 146L225 184M100 122L267 157M80 171L168 118M122 180L208 127M162 189L250 136" stroke="#f0bd7c" stroke-width="2.600"/>
    ${wire('M24 154L124 96L304 138L204 202Z', 5)}${[[74, 125], [124, 96], [184, 110], [244, 124], [304, 138], [254, 170], [204, 202], [144, 186], [84, 170], [24, 154]].map(([x, y]) => `<path d="M${x} ${y}v6" stroke="#6d7480" stroke-width="4"/>`).join('')}
    ${rod(164, 153, 104, 9)}<path d="M50 200l22 6v24l-22 -6zM96 212l22 6v24l-22 -6zM142 224l22 6v24l-22 -6zM224 216l18 -11v24l-18 11zM262 192l18 -11v24l-18 11z" fill="#8fb4c4"/>
    ${num(22, 22, 1)}${tag(92, 22, 'じゅらいぶ', null, null, 15.5, '#a0432c')}${tag(238, 40, 'とがった ぼう', 167, 72, 14)}${tag(66, 92, 'あみ', 111, 141.500, 14)}
    ${tag(210, 250, 'ふちの きんぞくの せん', 230, 185, 14)}`);

  add('kr-part-down', '320 300', '2. ひきさげどうせん。うけた かみなりの でんりゅうを、じゅらいぶから じめんの ぶぶんへ ながす せん', `${back('x-kr-part-down-s', 300, [[0, '#46547a'], [1, '#a6a2b8']])}${storm(70, 38, 0.8)}${soil(258, 300)}
    <path d="M20 96H150V258H20Z" fill="#cbb79a"/><path d="M150 96L196 112V258H150Z" fill="#9c886c"/><path d="M14 88H152L200 106V114L150 98H14Z" fill="#84725a"/><path d="${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `M${32 + c * 38} ${110 + r * 36}h26v22h-26z`).join('')).join('')}" fill="#f6dc90"/>
    ${wire('M86 88H140L176 102V272', 7)}${[132, 168, 204, 240].map(y => `<path d="M170 ${y}h12" stroke="#5d5448" stroke-width="4" stroke-linecap="round"/>`).join('')}${rod(86, 90, 38, 6)}${bolt('M88 38L80 45L90 47L86 55', 5)}
    ${[128, 164, 200, 236].map(y => `<path d="M190 ${y}l9 14l9 -14z" fill="#f3c94e"/>`).join('')}<path d="M199 120V240" stroke="#f3c94e" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9"/>
    ${num(22, 280, 2)}${tag(256, 86, 'ひきさげ どうせん', 176, 118, 13)}${plate(262, 150, 104, ['でんりゅうを', 'じめんへ'], 14)}`);

  add('kr-part-ground', '320 280', '3. せっちきょく。じめんに ちょくせつ ふれて いて、かみなりの でんりゅうを だいちへ ながす ぶぶん', `${bg(280, '#b9d3d8')}<path d="M0 0H150V84H0Z" fill="#cfc5b4"/><path d="M150 0L176 0V84H150Z" fill="#a2978a"/><path d="M22 12h36v44h-36zM84 12h36v44h-36z" fill="#8fb4c4"/><path d="M0 70H178V88H0Z" fill="#8c8478"/>
    ${soil(88, 280, '#b08860', '#8f6a48')}<path d="M0 82H320V92H0Z" fill="#7fb068"/>${dots([[24, 128], [80, 150], [290, 210], [40, 236], [300, 124], [262, 250], [70, 200], [130, 262]], 6, '#c9a47c')}${dots([[52, 172], [108, 122], [276, 168], [96, 246], [306, 250]], 4, '#7a583c')}
    <ellipse cx="188" cy="182" rx="76" ry="70" fill="#f3c94e" opacity=".2"/>${wire('M188 0V120', 7)}<path d="M183 112H193V206L188 216L183 206Z" fill="#d99a58"/><path d="M188 112H193V206L188 216Z" fill="#a8683a"/><path d="M178 108H198V120H178Z" fill="#7c8490"/>
    ${[-1, 1].map(k => [140, 176].map(y => `${arrow(188 + k * 62, y + 10, k * 104, 36, '#f3c94e', 8)}`).join('')).join('')}${arrow(188, 258, 180, 26, '#f3c94e', 8)}
    ${tag(262, 62, 'じめん', 280, 88, 14.5)}${num(20, 264, 3)}${tag(74, 184, 'せっちきょく', 184, 194, 14.5, '#a0432c')}`);

  // ---------- どう と アルミ ----------
  const cable = (id, x, y, a, b, c) => { const p = [[0, 0], [0, -20], [17, -10], [17, 10], [0, 20], [-17, 10], [-17, -10]]; return `<g transform="translate(${x} ${y}) rotate(24)">${[-24, -8, 8, 24].map((k, i) => `<path d="M${k} 0V-170" stroke="${[a, b, b, c][i]}" stroke-width="17"/>`).join('')}<path d="${Array.from({ length: 9 }, (_, i) => `M-32 ${-14 - i * 19}Q0 ${-22 - i * 19} 32 ${-34 - i * 19}`).join('')}" stroke="${c}" stroke-width="2.600" fill="none"/><path d="M-22 0V-170" stroke="#ffffff" stroke-width="4" opacity=".4"/><circle r="33" fill="${c}"/>${p.map(([u, v]) => `<circle cx="${u}" cy="${v}" r="10.500" fill="${b}"/><circle cx="${u - 2}" cy="${v - 2}" r="7" fill="${a}"/>`).join('')}</g>`; };
  add('kr-material', '320 260', 'せんの ざいりょうは、きめられた どうか アルミの ケーブル', `${bg(260, '#7d9096')}<path d="M0 60H320M0 120H320M0 180H320M60 0V60M190 0V60M120 60V120M260 60V120M50 120V180M190 120V180" stroke="#8ea1a6" stroke-width="3"/><path d="M160 0H320V210H160Z" fill="#5a6c78" opacity=".45"/>
    ${pane('x-kr-material-a', 0, 0, 160, 208, 0, cable('a', 66, 142, '#eeaa78', '#cf7c48', '#9c5530'))}${pane('x-kr-material-b', 160, 0, 160, 208, 0, cable('b', 226, 142, '#eef2f4', '#c2cad0', '#87929c'))}
    ${tag(42, 26, 'どう', null, null, 17, '#a0432c')}${tag(208, 26, 'アルミ', null, null, 17)}
    <path d="M0 208H320V260H0Z" fill="#4c5a62"/>${plate(160, 213, 236, ['きめられた どうか', 'アルミの ふとい せん'], 14)}`);

  // ---------- 1753ねんの ほうほう ----------
  add('kr-franklin', '320 310', '1753ねんに フランクリンが のせた ほうほうと おなじ。てつの ぼうの かたほうを しめった じめんに さし、もう かたほうを やねより たかく だす', `${back('x-kr-franklin-s', 310, [[0, '#a9bcc0'], [1, '#e8dfc4']])}${cloud(60, 84, 1, '#f6f1e2')}${cloud(276, 122, 0.9, '#f6f1e2')}<path d="M0 226Q60 200 130 214T320 206V240H0Z" fill="#a4b88c"/>${tree(20, 236, 1.2, '#7a9f70')}
    ${soil(236, 310, '#8a6a4c', '#6d5139', '#7fa468')}${[[60, 262], [96, 284], [140, 268], [30, 290], [196, 292], [186, 262]].map(([x, y]) => drop(x, y, 4, 0, '#8fbcd4')).join('')}
    <path d="M44 130H150V236H44Z" fill="#c98a6a"/><path d="M118 130H150V236H118Z" fill="#a86c50"/><path d="M50 148h20M80 148h20M60 162h20M50 204h16M96 218h16M50 222h20M124 176h16M126 200h18" stroke="#b5765a" stroke-width="3"/><path d="M34 132L62 92H132L160 132Z" fill="#6f6a74"/><path d="M106 92H132L160 132H120Z" fill="#575260"/><path d="M62 82h18v22h-18z" fill="#a86c50"/><path d="M58 78h26v6h-26z" fill="#8a5844"/>
    ${[[56, 150], [96, 150], [56, 192]].map(([x, y]) => `<rect x="${x}" y="${y}" width="24" height="28" fill="${WHITE}"/><path d="M${x + 3} ${y + 3}h8v10h-8zM${x + 13} ${y + 3}h8v10h-8zM${x + 3} ${y + 15}h8v10h-8zM${x + 13} ${y + 15}h8v10h-8z" fill="#8fb0bc"/>`).join('')}<path d="M94 192H120V236H94Z" fill="#5f4a3c"/><circle cx="115" cy="216" r="1.800" fill="#e0b04c"/>
    <path d="M164.500 44L168 34L171.500 44V262H164.500Z" fill="#6a7078"/><path d="M168 34L171.500 44V262H168Z" fill="#484e58"/><path d="M150 150h20M150 206h20" stroke="#484e58" stroke-width="4"/>
    <path d="M132 92H196" stroke="${INK}" stroke-width="1.300" stroke-dasharray="4 4"/><path d="M184 36V90M178 36H190M178 91H190M184 238V262M178 238H190M178 262H190" stroke="#c9583c" stroke-width="3" stroke-linecap="round"/>
    ${plate(256, 44, 112, ['やねより うえに', '6〜8フィート'], 14)}${plate(256, 250, 120, ['しめった じめんに', '3〜4フィート'], 13.5)}${tag(56, 24, '1753ねん', null, null, 15, '#a0432c')}${tag(256, 164, 'てつの ぼう', 170, 164, 14)}`);

  // ---------- 20メートル ----------
  add('kr-20m', '320 290', 'けんちく きじゅんほう だい33じょう。たかさ 20メートルを こえる たてものには ひらいせつびを つけなければ ならない', `${back('x-kr-20m-s', 290, [[0, '#8fbcd4'], [1, '#e2ead8']])}${cloud(96, 78, 1)}${cloud(290, 70, 0.8)}<path d="M0 206h24v-28h30v28h70v-20h26v20h170v40H0Z" fill="#b4cad0"/><path d="M0 230H320V290H0Z" fill="#9aa39c"/><path d="M0 230H320V236H0Z" fill="#c4c4b4"/>
    ${bld(62, 230, 74, 62, '#e0cdae', '#b8a284', '#8fb4c4')}${tree(154, 232, 0.9)}${bld(196, 230, 84, 168, '#d2cdc4', '#a49f98', '#8fb4c4')}${wire('M238 60H285V232', 4)}${rod(238, 59, 30)}
    <path d="M10 112H316" stroke="#c9483c" stroke-width="3.500" stroke-dasharray="10 6"/><path d="M24 116V228" stroke="#c9483c" stroke-width="3"/><path d="M24 113l-6 11h12zM24 230l-6 -11h12z" fill="#c9483c"/>
    ${tag(58, 134, '20メートル', null, null, 14, '#a0432c')}${tag(122, 18, 'けんちく きじゅんほう だい33じょう', null, null, 11.6)}
    ${tag(92, 262, 'ひくい', null, null, 15)}${plate(234, 242, 158, ['20メートルを こえる', '→ つける'], 14, '#a0432c')}`);
})();
