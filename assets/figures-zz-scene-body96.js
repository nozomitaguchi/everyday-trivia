// 場面の図：からだ（ほねの れきし・ことば、あかちゃんの しゃしん）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, tree, plant, drop, person, add } = window.AHA_SCENE;
  const BN = ['#fbf5e4', '#e0d2b2', '#cbb98f'], SK = '#f3cfae', SH = '#e8b993';
  const ln = (d, c, w = 2, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const at = (x, y, s, r, b) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${b}</g>`;
  const cap = (y, s, c, size = 14) => `<rect y="${y - 19}" width="320" height="60" fill="${c}"/>${T(160, y, s, size)}`;
  // よこむきの ほね。w は ながさの はんぶん
  const bone = (x, y, s, r = 0, w = 30, c = BN) => at(x, y, s, r, `<path d="M${-w} -6H${w}C${w + 2} -18 ${w + 20} -16 ${w + 16} -4Q${w + 14} 0 ${w + 16} 4C${w + 20} 16 ${w + 2} 18 ${w} 6H${-w}C${-w - 2} 18 ${-w - 20} 16 ${-w - 16} 4Q${-w - 14} 0 ${-w - 16} -4C${-w - 20} -16 ${-w - 2} -18 ${-w} -6Z" fill="${c[0]}"/><path d="M${-w} 6H${w}C${w + 2} 18 ${w + 20} 16 ${w + 16} 4Q${w + 6} 8 ${w} 1H${-w}Q${-w - 6} 8 ${-w - 16} 4C${-w - 20} 16 ${-w - 2} 18 ${-w} 6Z" fill="${c[1]}"/>`);
  // ずがいこつと むねの ほね（はばは やく 44、y -34〜42）
  const chest = (c, e, d) => `${ln('M0 -10V40', c, 5)}${ln('M-19 -5Q0 -10 19 -5', c, 4)}${[0, 1, 2, 3].map(i => ln(`M0 ${2 + i * 8}Q-${20 - i} ${-1 + i * 8} -${17 - i} ${8 + i * 8}M0 ${2 + i * 8}Q${20 - i} ${-1 + i * 8} ${17 - i} ${8 + i * 8}`, c, 3.2)).join('')}<path d="M-13 -26C-13 -42 13 -42 13 -26C13 -20 9 -19 8 -13H-8C-9 -19 -13 -20 -13 -26Z" fill="${c}"/><path d="M5 -37C15 -34 14 -22 11 -20C9 -18 8 -16 8 -13H3Q9 -24 5 -37Z" fill="${d}"/><circle cx="-5" cy="-26" r="3.400" fill="${e}"/><circle cx="5" cy="-26" r="3.400" fill="${e}"/><path d="M0 -22L1.800 -18.500H-1.800Z" fill="${e}"/>`;
  // ぜんしんの ほね（y -38〜98）
  const skel = (c, e, d) => `${chest(c, e, d)}<path d="M-15 37Q0 44 15 37Q17 50 5 51L0 47L-5 51Q-17 50 -15 37Z" fill="${c}"/>${ln('M-19 -5L-25 18L-28 42M19 -5L25 18L28 42', c, 4)}${ln('M-8 49L-10 72L-11 95H-16M8 49L10 72L11 95H16', c, 5)}<g fill="${d}"><circle cx="-25" cy="18" r="2.600"/><circle cx="25" cy="18" r="2.600"/><circle cx="-10" cy="72" r="3.200"/><circle cx="10" cy="72" r="3.200"/></g>`;
  // エックスせんの て。てくびの まんなかが (0,0)、おやゆびは みぎ
  const FG = [[-15, -44, -17, 28], [-5, -49, -6, 37], [6, -49, 4, 41], [16, -45, 14, 35]];
  const xhand = (ring, f = '#6f93b3', b = '#edf3f6') => `<path d="M-13 8C-14 -10 -23 -22 -22 -44Q0 -56 22 -44C22 -22 15 -10 14 8Z" fill="${f}"/><path d="M12 -14L38 -44" stroke="${f}" stroke-width="13" stroke-linecap="round"/>${FG.map(([x, y, r, l]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0V${-l}" stroke="${f}" stroke-width="12" stroke-linecap="round"/><path d="M0 -1V${(-l * .4).toFixed(1)}M0 ${(-l * .4 - 5).toFixed(1)}V${(-l * .74).toFixed(1)}M0 ${(-l * .74 - 5).toFixed(1)}V${-l - 1}" stroke="${b}" stroke-width="4" stroke-linecap="round"/></g>`).join('')}${ln('M-6 -13L-14 -38M-2 -14L-5 -42M3 -14L5 -42M7 -13L14 -38M13 -14L21 -24M25 -29L31 -36M34 -40L38 -44', b, 4)}<g fill="${b}"><circle cx="-6" cy="-6" r="3.600"/><circle cx="1" cy="-7" r="3.600"/><circle cx="8" cy="-6" r="3.600"/></g>${ln('M-5 3V8M6 3V8', b, 5)}${ring ? `<g transform="translate(-5 -49) rotate(-6)"><rect x="-6.500" y="-12.500" width="13" height="5.500" rx="2.500" fill="#e5b844"/><circle cy="-13" r="3.200" fill="#f6dc8a"/></g>` : ''}`;
  const film = (x, y, w, h, b = '', e = '#24384c') => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="5" fill="#2a2924" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${e}"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="#3b5876"/><path d="M${x + 5} ${y + 5}H${x + w * .5}L${x + w * .2} ${y + h - 5}H${x + 5}Z" fill="#fff" opacity=".07"/>${b}`;
  // きものの ひと
  const edo = (x, y, s, c, d, o = {}) => person(x, y, s, { hair: '#3a322d', top: c, legs: false, ...o }) + at(x, y, s, 0, `<path d="M-7 -13.500H7L8.600 -1H-8.600Z" fill="${c}"/><path d="M2 -13.500H7L8.600 -1H4Z" fill="${d}"/><rect x="-7.200" y="-15.500" width="14.400" height="3" fill="${d}"/>${ln('M-3 -23.500L.8 -18.500L3 -23.500', WHITE, 1.4)}<path d="M-2.200 -40C-3 -46 3 -46 2.200 -40Z" fill="#3a322d"/>`);
  // レントゲンさん（ひげと くろい ふく）
  const ron = (x, y, s, o = {}) => person(x, y, s, { top: '#4a5560', bottom: '#3c444c', hair: '#5a4334', ...o }) + at(x, y, s, 0, `<path d="M-7.800 -28.500Q-7 -26.500 -4 -27.800Q0 -30 4 -27.800Q7 -26.500 7.800 -28.500C8.500 -22 4 -18.500 0 -18.500S-8.500 -22 -7.800 -28.500Z" fill="#6f5442"/>${o.mouth ? '<ellipse cy="-25.300" rx="1.500" ry="1.900" fill="#8e3b30"/>' : ln('M-1.800 -25.600Q0 -24.400 1.800 -25.600', '#f0c0a8', 1)}`);
  const hands = (d, a, b, c) => `${ln(d, c, 3.6)}<circle cx="${a[0]}" cy="${a[1]}" r="1.900" fill="${SK}"/><circle cx="${b[0]}" cy="${b[1]}" r="1.900" fill="${SK}"/>`;
  const wow = 'M-1 -27Q0 -28.500 1 -27Q0 -25.300 -1 -27';
  // ガラスの くだ（よこむき）
  const tube = (x, y, s) => at(x, y, s, 0, `<path d="M-34 -5H-20C-14 -15 16 -17 26 -8Q32 0 26 8C16 17 -14 15 -20 5H-34Z" fill="#cfe6e6" opacity=".85"/><path d="M-16 -5C-8 -11 10 -12 20 -7" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M-40 0H-14" stroke="#8a6d3f" stroke-width="2.500"/><rect x="-14" y="-6" width="3" height="12" rx="1.500" fill="#8c979c"/>`);
  // ひらいた ほん（はば 2w、たかさ h）。まんなかの うえが (x,y)
  const book = (x, y, w, h, c, d) => `<path d="M${x - w - 5} ${y + 3}H${x + w + 5}V${y + h + 7}H${x - w - 5}Z" fill="${c}"/><path d="M${x} ${y + 5}Q${x - w * .5} ${y - 5} ${x - w} ${y}V${y + h}Q${x - w * .5} ${y + h - 5} ${x} ${y + h + 4}Z" fill="${WHITE}"/><path d="M${x} ${y + 5}Q${x + w * .5} ${y - 5} ${x + w} ${y}V${y + h}Q${x + w * .5} ${y + h - 5} ${x} ${y + h + 4}Z" fill="${d}"/><path d="M${x} ${y + 5}Q${x - 6} ${y + 2} ${x - 12} ${y}V${y + h - 1}Q${x - 5} ${y + h} ${x} ${y + h + 4}Z" fill="#cbb98f" opacity=".45"/>`;
  const lines = (x, y, w, n, g = 7, c = '#a08e6c') => ln([...Array(n)].map((_, i) => `M${x} ${y + i * g}h${i === n - 1 ? w * .6 : w}`).join(''), c, 1.8);

  // ---------- あかちゃんの しゃしんと くらべる ----------
  add('bb-look', '320 236', 'あかちゃんの ころの しゃしんと いまの じぶんを くらべる。あかちゃんの あたまの やわらかい ところは おさない', `${room(236, 186, '#dfe9dc', '#d8bd97')}
    <rect x="26" y="50" width="140" height="132" rx="4" fill="#2a2924" opacity=".13"/><rect x="22" y="44" width="140" height="132" rx="4" fill="#b0835a"/><path d="M162 48V172Q162 176 158 176H26L34 164H150V56Z" fill="#94693f"/><rect x="33" y="55" width="118" height="110" fill="#f7dcc9"/><path d="M33 140H151V165H33Z" fill="#dfa98f"/>
    <path d="M62 165C60 142 72 134 92 134S124 142 122 165Z" fill="#f3d27a"/><path d="M108 136Q124 142 122 165H108Q114 150 108 136Z" fill="#dcb452"/>${ln('M66 148L54 156M118 148L130 156', '#f3d27a', 10)}<circle cx="51" cy="158" r="5.500" fill="${SK}"/><circle cx="133" cy="158" r="5.500" fill="${SK}"/>
    <circle cx="59" cy="112" r="6" fill="${SH}"/><circle cx="125" cy="112" r="6" fill="${SH}"/><path d="M92 72C114 72 126 88 125 108C124 128 110 138 92 138S60 128 59 108C58 88 70 72 92 72Z" fill="${SK}"/><path d="M108 76Q126 86 125 108C124 128 110 138 92 138Q118 128 118 104Q118 88 108 76Z" fill="${SH}" opacity=".6"/>
    <path d="M92 75L101 83L92 92L83 83Z" fill="#eda9a0"/><path d="M92 75L101 83L92 92L83 83Z" fill="none" stroke="#c9634e" stroke-width="1.500" stroke-dasharray="3 2"/>
    <circle cx="80" cy="110" r="2.800" fill="${INK}"/><circle cx="104" cy="110" r="2.800" fill="${INK}"/><circle cx="71" cy="119" r="5" fill="#eda9a0" opacity=".8"/><circle cx="113" cy="119" r="5" fill="#eda9a0" opacity=".8"/>${ln('M86 120Q92 127 98 120', INK, 2)}
    ${shadow(250, 217, 34, 5)}${person(250, 216, 3.3, { top: '#5f9f7f', bottom: '#4f6f8c' })}
    ${arrow(200, 126, 90, 17)}${arrow(172, 126, 270, 17)}
    ${tag(94, 24, 'やわらかい ところは おさない', 92, 82, 11.5)}${tag(92, 202, 'あかちゃんの ころ', null, null, 12)}${tag(250, 50, 'いまの じぶん', null, null, 12)}${T(192, 102, 'くらべる', 11.5)}`);

  // ---------- 1771ねん ----------
  add('bnx-1771', '320 240', '1771ねん、からだの なかを じっさいに みて、オランダの ほんの えが ただしい ことに おどろいた', `${bg(240, '#cfe0e4')}${cloud(276, 26, .8)}${tree(20, 98, 1.5)}${tree(302, 98, 1.3, '#4f8a6d')}
    <path d="M0 66H320V112H0Z" fill="#c9ad78"/>${ln([...Array(16)].map((_, i) => `M${10 + i * 20} 68V110`).join(''), '#b3955f', 2)}<path d="M0 74H320M0 100H320" stroke="#94774a" stroke-width="3"/><path d="M0 110H320V240H0Z" fill="#d9c49c"/>
    ${edo(96, 134, 1.75, '#4f6f8c', '#3d5970', { mouth: wow })}${edo(160, 134, 1.75, '#7a6a8c', '#5f5170', { mouth: wow, arm: hands('M-6 -21.500L-11 -26M6 -21.500L11 -26', [-11.500, -27.500], [11.500, -27.500], '#7a6a8c') })}${edo(224, 134, 1.75, '#6b8a62', '#526e4b', { mouth: wow })}
    ${shadow(78, 224, 66, 5)}${book(78, 134, 58, 80, '#7d4e36', '#f1e4c6')}${at(48, 172, .82, 0, chest('#a08056', '#f7efdc', '#836641'))}${lines(88, 150, 38, 8)}
    ${shadow(242, 224, 66, 5)}<path d="M184 138H300L308 220H176Z" fill="#8fa9bd"/><path d="M176 220H308V225H176Z" fill="#6f8ca3"/>${at(242, 176, .9, 0, chest(BN[0], '#6b5d4b', BN[1]))}
    ${T(160, 186, '＝', 26, '#b8503c', 'middle', 700)}
    ${T(44, 26, '1771ねん', 17, '#8a4a30', 'middle', 700)}${tag(160, 24, 'ほんと おなじ！', null, null, 14)}${tag(78, 225, 'オランダの ほんの え')}${tag(242, 225, 'ほんもの')}`);

  // ---------- かいたいしんしょ ----------
  add('bnx-1774', '320 226', '1774ねん、すぎたげんぱくたちが オランダの からだの ほんを にほんごに なおした「かいたいしんしょ」が でた。ほねの えも ある', `${bg(226, '#c8c795')}<path d="M0 0H320V6H0ZM0 200H320V206H0ZM156 206h5V226h-5Z" fill="#6f7a55"/>
    <path d="M10 26H310V200H10Z" fill="#2a2924" opacity=".16"/><path d="M8 18H312V188H8Z" fill="#b98a5e"/><path d="M8 188H312V197H8Z" fill="#8f6640"/>${ln('M20 52H120M190 176H300M14 150H70', '#a9794e', 1.5)}
    <g transform="rotate(-7 58 92)"><path d="M26 54H88V132H26Z" fill="#5c3826"/><path d="M29 128H90V134H29Z" fill="#efe3c8"/><path d="M24 50H86V128H24Z" fill="#7d4e36"/><path d="M24 50H32V128H24Z" fill="#643c29"/><rect x="38" y="58" width="42" height="62" rx="2" fill="none" stroke="#d9b566" stroke-width="1.500"/>${at(59, 84, .5, 0, chest('#d9b566', '#7d4e36', '#c29a4c'))}</g>
    ${arrow(128, 92, 90, 20, '#c9634e', 9)}
    <path d="M136 38H302V160H136Z" fill="#2a2924" opacity=".15"/><path d="M132 34H217V154H132Z" fill="#f5ead0"/><path d="M217 34H302V154H217Z" fill="#fbf3df"/><path d="M209 34H225V154H209Z" fill="#d9c49c" opacity=".55"/><path d="M138 40H208V148H138ZM226 40H296V148H226Z" fill="none" stroke="#8a7a63" stroke-width="1.300"/>
    ${at(173, 74, .74, 0, skel('#8a7454', '#f5ead0', '#6b5840'))}<rect x="268" y="46" width="22" height="96" fill="#e7d6ae"/><g class="lb">${[...'かいたいしんしょ'].map((c, i) => T(279, 58.5 + i * 11.3, c, 11.5, '', 'middle', 700)).join('')}</g>${ln('M258 48V138M248 48V120M238 48V134', '#8a7a63', 3, ' stroke-dasharray="5 3"')}
    ${at(116, 164, 1, 0, '<rect x="-18" y="-9" width="36" height="20" rx="3" fill="#4b4f52"/><rect x="-13" y="-5" width="26" height="12" rx="2" fill="#23262a"/>')}${ln('M144 172L196 164', '#c9a45f', 4)}<path d="M146 169L134 174L147 175Z" fill="#2f2b28"/>
    ${tag(56, 34, 'オランダの ほん')}${tag(104, 143, 'にほんごに')}${tag(240, 172, 'ほねの え', 182, 112)}${T(50, 172, '1774ねん', 16, '#5e3a20', 'middle', 700)}`);

  // ---------- みえない ひかり ----------
  add('bnx-glow', '320 226', '1895ねん 11がつ、レントゲンさんが くろい かみで つつんだ かんに でんきを ながすと、はなれた スクリーンが ひかった', `${bg(226, '#3b4560')}<path d="M0 0H320V20H0Z" fill="#323b54"/><path d="M22 34H76V96H22Z" fill="#222a40"/><path d="M49 34V96M22 65H76" stroke="#4c5877" stroke-width="3"/><circle cx="62" cy="50" r="6" fill="#e9dfae"/>
    <circle cx="238" cy="104" r="76" fill="#cfe88a" opacity=".1"/><circle cx="238" cy="104" r="54" fill="#cfe88a" opacity=".16"/>
    ${ron(295, 158, 2.1, { mouth: wow })}
    <path d="M0 156H320V168H0Z" fill="#8a6449"/><path d="M0 168H320V226H0Z" fill="#5f4533"/><path d="M0 156H320V159H0Z" fill="#a67c5a"/>
    <rect x="8" y="128" width="42" height="28" rx="3" fill="#7d4e36"/><rect x="8" y="128" width="42" height="7" rx="3" fill="#a06a4a"/><circle cx="19" cy="125" r="4" fill="#d9b566"/><circle cx="39" cy="125" r="4" fill="#d9b566"/>${ln('M19 122C22 104 40 112 60 116M39 122C44 116 50 124 60 120', '#d98a4a', 2)}
    <path d="M97 128h6V156h-6Z" fill="#94774a"/><path d="M84 152H116V156H84Z" fill="#b3955f"/><rect x="58" y="100" width="84" height="34" rx="15" fill="#15171c"/><path d="M64 108Q70 103 84 103H124" stroke="#4a4f5c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M80 101L86 133M112 101L108 133" stroke="#2d313b" stroke-width="2"/>
    ${ln('M150 108L210 92M150 117H210M150 126L210 142', '#cfe0f2', 2.4, ' stroke-dasharray="2 8"')}
    <g transform="translate(-24 0)"><path d="M258 146h8V156h-8Z" fill="#94774a"/><path d="M244 152H280V156H244Z" fill="#b3955f"/><path d="M240 66H284V148H240Z" fill="#94774a"/><path d="M245 71H279V143H245Z" fill="#dff29c"/><path d="M250 76H274V138H250Z" fill="#f3fbd0"/></g>
    ${tag(100, 78, 'くろい かみ', 100, 106)}${tag(37, 182, 'でんき', 30, 142)}${tag(236, 44, 'ひかった！', null, null, 14)}${tag(238, 182, 'スクリーン', 238, 134)}${T(160, 213, '1895ねん 11がつ', 14, '#f7e8c8')}`);

  // ---------- アンナ・ベルタさんの て ----------
  add('bnx-hand', '320 236', 'さいしょの エックスせん しゃしんは、おくさんの アンナ・ベルタさんの て。ほねと ゆびわが うつった', `${room(236, 196, '#e6d3c4', '#a8764c')}${ln([...Array(10)].map((_, i) => `M${16 + i * 32} 0V190`).join(''), '#dcc5b3', 5)}
    ${film(26, 18, 138, 164, at(90, 164, 1.4, 0, xhand(1)))}<path d="M8 182H186V192H8Z" fill="#7d5538"/><path d="M8 182H186V185H8Z" fill="#a8764c"/><path d="M18 192h8V226h-8ZM168 192h8V226h-8Z" fill="#69452c"/>
    ${shadow(258, 220, 42, 6)}${at(258, 218, 3.1, 0, `<path d="M-6 -14H6Q11 -7 12 0H-12Q-11 -7 -6 -14Z" fill="#5f5170"/><path d="M3 -14H6Q11 -7 12 0H5Q6 -8 3 -14Z" fill="#4d415d"/><circle cy="-42" r="4.500" fill="#6b4a35"/>`)}${person(258, 218, 3.1, { top: '#7a6a8c', hair: '#6b4a35', legs: false, arm: `${ln('M6 -21.500L8.600 -13.500', '#7a6a8c', 3.6)}<circle cx="8.900" cy="-12.200" r="1.800" fill="${SK}"/>${ln('M-6 -21L-12 -20L-13 -25', '#7a6a8c', 3.4)}<path d="M-15.200 -27.500Q-13.200 -25.300 -11.200 -27.500V-31H-15.200Z" fill="${SK}"/>${ln('M-14.800 -30.500L-15.600 -34M-13.600 -31L-13.900 -35.500M-12.500 -31L-12.300 -35.200M-11.500 -30L-10.700 -33.500M-15 -28.500L-17 -30.500', SK, 1.1)}${ln('M-13 -32.500H-11.700', '#d9a52e', .9)}` })}
    ${at(258, 218, 3.1, 0, ln('M-3 -23.600Q0 -21.500 3 -23.600', WHITE, 1.4))}
    ${tag(202, 28, 'ゆびわ', 88, 80)}${tag(196, 166, 'ほね', 111, 116)}${tag(248, 62, 'アンナ・ベルタさん')}${T(97, 211, 'さいしょの しゃしん', 13, WHITE)}`);

  // ---------- なぜ エックス ----------
  add('bnx-x', '320 220', 'なんだか わからない ものを あらわす「エックス」から、エックスせんと よんだ', `${room(220, 184, '#e8dcc0', '#b98a5e')}
    <rect x="16" y="20" width="206" height="136" rx="3" fill="#2a2924" opacity=".13"/><rect x="12" y="14" width="206" height="136" rx="3" fill="#a8764c"/><rect x="19" y="21" width="192" height="122" fill="#3f6656"/><path d="M19 21H110L60 143H19Z" fill="#fff" opacity=".05"/><path d="M19 143H211V150H19Z" fill="#c9965f"/><rect x="40" y="140" width="18" height="4" rx="2" fill="${WHITE}"/><rect x="64" y="140" width="12" height="4" rx="2" fill="#f0c36a"/>
    ${ln('M40 42L94 112M95 40L38 114', '#fbf6e6', 9)}${ln('M44 44L92 106', '#d5dccb', 1.5, ' stroke-dasharray="3 5"')}<g class="lb">${T(120, 88, '＝', 24, '#fbf6e6')}${T(168, 92, '？', 50, '#f6dc8a', 'middle', 700)}${T(163, 122, 'わからない もの', 11.5, '#fbf6e6')}</g>
    ${shadow(264, 204, 34, 5)}${ron(264, 203, 2.9, { arm: hands('M-6 -21L-14 -27M6 -21.500L8.600 -13.500', [-15.500, -28.200], [8.900, -12.200], '#4a5560') })}${ln('M219 121L200 104', '#8a6449', 3)}
    ${tag(258, 54, 'エックスせん！', 264, 80, 13)}${T(118, 208, 'わからないから「エックス」', 13)}`);

  // ---------- みかたの うつりかわり ----------
  add('bnx-steps', '320 216', 'ほねの みかたは、ほんの え から かいぼう、そして エックスせんしゃしんへ かわって きた', `${bg(216, '#ead7b0')}<path d="M107 0H213V216H107Z" fill="#d5dfc6"/><path d="M213 0H320V216H213Z" fill="#c6dce6"/><path d="M0 128H107V216H0Z" fill="#c9a97a"/><path d="M107 128H213V216H107Z" fill="#a9b98f"/><path d="M213 128H320V216H213Z" fill="#8fb1c4"/>
    <path d="M6 120H100V130H6Z" fill="#8f6640"/><path d="M6 120H100V123H6Z" fill="#b98a5e"/><path d="M14 130h7V152h-7ZM85 130h7V152h-7Z" fill="#7a5433"/>${book(53, 56, 38, 56, '#4f7fa8', '#f1e4c6')}${at(33, 82, .54, 0, chest('#a08056', '#f7efdc', '#836641'))}${lines(60, 66, 24, 6)}
    ${edo(160, 112, 1.9, '#4f6f8c', '#3d5970')}<path d="M118 104H202L207 146H113Z" fill="#f4efe2"/><path d="M113 146H207V152H113Z" fill="#d3cbb8"/>${at(152, 127, .5, -90, chest('#d9c698', '#6b5d4b', '#bfa974'))}
    ${shadow(266, 152, 30, 4)}${person(266, 151, 2.5, { top: '#e5b844', bottom: '#4f6f8c' })}<rect x="240" y="88" width="52" height="46" rx="4" fill="#24384c"/><rect x="244" y="92" width="44" height="38" rx="2" fill="#3b5876"/>${ln('M266 93V129', '#edf3f6', 4)}${[0, 1, 2, 3].map(i => ln(`M266 ${99 + i * 8}Q249 ${96 + i * 8} 251 ${104 + i * 8}M266 ${99 + i * 8}Q283 ${96 + i * 8} 281 ${104 + i * 8}`, '#edf3f6', 2.6)).join('')}
    ${arrow(118, 26, 90, 15, '#c97f3e', 8)}${arrow(224, 26, 90, 15, '#c97f3e', 8)}
    ${tag(53, 174, 'ほんの え', null, null, 13)}${tag(160, 174, 'かいぼう', null, null, 13)}${tag(266, 174, 'エックスせん', null, null, 13)}${T(160, 203, '1774ねんごろ', 13)}${T(266, 203, '1895ねん', 13)}`);

  // ---------- せかいの みんなに ----------
  {
    const kid = (x, y, r, o) => `<g transform="translate(${x} ${y}) rotate(${r})">${person(0, 0, 1.15, { ...o, arm: hands('M-6 -21L-9 -15L-4 -13M6 -21L9 -15L4 -13', [-6, -13], [6, -13], o.top) })}<rect x="-7" y="-23" width="14" height="14" rx="1.500" fill="#24384c"/>${ln('M0 -21V-11M-4 -18.500H4M-4 -15H4', '#edf3f6', 1.6)}</g>`;
    add('bnx-gift', '320 230', 'レントゲンさんは とっきょを とらず、せかいの みんなが つかえる ように した。1901ねん、さいしょの ノーベルぶつりがくしょう', `${bg(230, '#f3dfb8')}<path d="M200 0H320V230H200Z" fill="#e6c98f"/><path d="M200 178H320V230H200Z" fill="#b8604c"/><path d="M200 174H320V179H200Z" fill="${WHITE}"/>
      ${kid(43, 103, -42, { top: '#c9634e', long: true })}${kid(74, 81, -14, { top: '#5f9f7f', skin: '#c98f68', hair: '#2f2622' })}${kid(112, 79, 12, { top: '#e09d62', skin: '#f0c79f', hair: '#2f2b28' })}${kid(147, 100, 41, { top: '#6a98bd', hair: '#c99a4a' })}
      <circle cx="95" cy="150" r="72" fill="#6aa3c4"/><path d="M130 87A72 72 0 1 1 48 205A76 76 0 0 0 130 87Z" fill="#4f87aa"/><path d="M58 100C70 88 98 82 120 92C132 98 146 108 150 118C140 126 128 118 122 126C116 132 110 122 102 118C92 114 84 120 72 116C62 114 54 108 58 100Z" fill="#8dbb8a"/><path d="M66 124C80 118 96 122 104 132C110 142 100 150 98 162C96 174 88 184 82 176C78 166 80 156 74 148C64 144 58 132 66 124Z" fill="#8dbb8a"/><path d="M128 160C138 154 150 160 150 168C146 178 132 178 126 172Z" fill="#8dbb8a"/>
      ${shadow(260, 200, 32, 5)}${ron(260, 199, 2.5)}${ln('M254 143L260 158L266 143', '#4f7fa8', 3)}<circle cx="260" cy="163" r="8" fill="#e5b844"/><path d="M265 157A8 8 0 0 1 255 169.500A10 10 0 0 0 265 157Z" fill="#c3922b"/><circle cx="259" cy="162" r="4.500" fill="#f6dc8a"/>
      ${T(260, 34, '1901ねん', 17, '#8a4a30', 'middle', 700)}${tag(260, 56, 'さいしょの', null, null, 11.5)}${tag(260, 78, 'ノーベルしょう', null, null, 12)}${tag(95, 22, 'とっきょを とらない')}${tag(95, 206, 'せかいの みんなに', null, null, 13)}`);
  }

  // ---------- にほん さいしょの しゃしん ----------
  add('bnx-1896', '320 236', '1896ねん 10がつ、きょうとで にほん さいしょの エックスせん しゃしん。きの はこに いれた 1えん ぎんかが うつった', `${room(236, 170, '#d9c4a2', '#8f6640')}<path d="M0 0H320V10H0Z" fill="#7a5433"/>${ln('M4 10V166M178 10V166', '#a98a63', 7)}<path d="M196 24H306V92H196Z" fill="#fbf3df"/>${ln('M196 24H306V92H196ZM233 24V92M269 24V92M196 58H306', '#8f6640', 2.5)}
    ${edo(38, 166, 2.1, '#5a6472', '#454e5b')}${ron(296, 170, 2, { hair: '#2f2b28', top: '#5a4a42' }).split('<g').slice(0, 2).join('<g')}
    <path d="M10 160H310V172H10Z" fill="#b98a5e"/><path d="M10 160H310V164H10Z" fill="#d3a878"/><path d="M22 172h10V226h-10ZM288 172h10V226h-10Z" fill="#7a5433"/>
    <path d="M142 34V160" stroke="#6f7f88" stroke-width="4"/><path d="M130 156H154V160H130Z" fill="#56656e"/><path d="M142 48H124" stroke="#6f7f88" stroke-width="4"/>${tube(110, 48, .85)}
    ${ln('M88 66L82 100M106 66V100M124 66L130 100', '#8f83bf', 2.4, ' stroke-dasharray="2 7"')}
    <path d="M66 112L78 104H146L134 112Z" fill="#dcb684"/><path d="M134 112L146 104V146L134 156Z" fill="#96683f"/><path d="M66 112H134V156H66Z" fill="#c4945f"/>${ln('M72 122H86M114 148H128M72 150H80', '#a9794e', 1.5)}<circle cx="100" cy="135" r="17" fill="#e3bd8b"/><circle cx="100" cy="135" r="13.500" fill="#c4cbce"/><path d="M109 125A13.500 13.500 0 0 1 91 145A16 16 0 0 0 109 125Z" fill="#98a4aa"/><circle cx="100" cy="135" r="9.500" fill="none" stroke="#eef1f2" stroke-width="1.500"/>
    ${arrow(186, 134, 90, 20)}
    ${film(196, 100, 72, 60, '<circle cx="232" cy="130" r="17" fill="#c9d8e2" opacity=".28"/><circle cx="232" cy="130" r="14" fill="#dbe6ec" opacity=".5"/>')}
    ${tag(92, 188, '1えん ぎんか', 100, 137)}${tag(46, 30, 'きの はこ', 78, 116)}${tag(232, 188, 'うっすら うつった', 232, 136)}${T(160, 219, '1896ねん 10がつ きょうと', 14, WHITE)}`);

  // ---------- しゃしんを みせて もらう ----------
  {
    const tooth = (x, y, r, f) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(1 ${f})" d="M-3.800 -5Q0 -7 3.800 -5Q5.600 1 3.800 4Q3.600 12 1.800 12Q.8 12 0 7Q-.8 12 -1.800 12Q-3.600 12 -3.800 4Q-5.600 1 -3.800 -5Z" fill="#f4f8fa"/>`;
    const row = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
    add('bnx-look', '320 236', 'みてみよう。びょういんや はいしゃさんで とった エックスせんの しゃしんが あれば、ほねや はが しろく うつって いるのを みせて もらう', `${room(236, 200, '#d3e5e2', '#b9c9c4')}
      <rect x="22" y="38" width="276" height="112" rx="6" fill="#2a2924" opacity=".12"/><rect x="18" y="32" width="276" height="112" rx="6" fill="#e9eef0"/><path d="M294 36V138Q294 144 288 144H24L30 138H288V38Z" fill="#aebcc2"/><rect x="26" y="40" width="260" height="96" fill="#fbfdf4"/>
      ${film(32, 44, 134, 88, `<path d="M42 78Q99 56 156 78V112Q99 134 42 112Z" fill="#5a7c9c"/><path d="M44 92C46 118 74 127 99 127S152 118 154 92L147 90C144 106 122 114 99 114S54 106 51 90Z" fill="#a9c0d2"/>${row.map(i => tooth(99 + i * 10.5, 91 - i * i * .55, i * -3, -1)).join('')}${row.map(i => tooth(99 + i * 10.5, 101 - i * i * .55, i * -3 , 1)).join('')}`)}
      ${film(178, 44, 100, 88, `<path d="M183 72C205 64 220 70 236 66L273 60V104L236 106C220 104 205 110 183 104Z" fill="#6f93b3"/><path d="M183 80H212C216 70 228 74 226 84Q226 92 224 95C218 102 212 98 210 94H183Z" fill="#f4f8fa"/><path d="M232 73C240 71 244 77 250 77H273V87H250C244 91 240 97 232 95Q228 84 232 73Z" fill="#f4f8fa"/><path d="M240 100Q246 96 250 98H273V102H250Q244 104 240 100Z" fill="#f4f8fa"/><circle cx="229" cy="70" r="5" fill="#dfe9ef"/>`)}
      ${shadow(118, 222, 24, 4)}${person(118, 221, 1.7, { top: '#e5b844', bottom: '#4f6f8c', arm: hands('M-6 -21.500L-8.600 -13.500M6 -21.500L11 -27', [-8.900, -12.200], [11.500, -28.500], '#e5b844') })}${shadow(210, 222, 26, 4)}${person(210, 221, 1.95, { top: '#f7fafa', bottom: '#8aa7b0', long: true, hair: '#4a3b30', arm: hands('M-6 -21.500L-11 -27M6 -21.500L8.600 -13.500', [-11.500, -28.500], [8.900, -12.200], '#f7fafa') })}${at(210, 221, 1.95, 0, ln('M-3 -23.500L0 -19.500L3 -23.500', '#8aa7b0', 1.4))}
      ${tag(52, 164, 'は', 68, 96, 13)}${tag(272, 164, 'ほね', 262, 82, 13)}${T(160, 23, 'ほねや はが しろく うつる', 15)}`);
  }

  // ---------- からだの むかしの かんじ ----------
  {
    const paper = (x, y, r, b) => `<g transform="rotate(${r} ${x + 55} ${y + 60})"><rect x="${x + 4}" y="${y + 5}" width="110" height="124" fill="#2a2924" opacity=".17"/><rect x="${x}" y="${y}" width="110" height="124" fill="${WHITE}"/><path d="M${x} ${y + 116}H${x + 110}V${y + 124}H${x}Z" fill="#efe6d2"/><rect x="${x + 15}" y="${y - 4}" width="80" height="8" rx="2" fill="#5d6c75"/><rect x="${x + 15}" y="${y - 4}" width="80" height="3" rx="1.500" fill="#8d9ca4"/>${b}</g>`;
    const k = (c, s) => `<text class="tx" x="77" y="126" text-anchor="middle" style="font-size:86px;letter-spacing:0;font-weight:700;fill:${c}"${s}>體</text>`;
    add('bnw-tai', '320 230', '「からだ」の むかしの かんじ「體」には「骨」が はいって いる', `<defs><clipPath id="f-bnw-tai-x"><path d="M20 40H71.600V105H67V146H20Z"/></clipPath></defs>${bg(230, '#c9a27c')}${ln('M0 26H320M0 212H320', '#b78e67', 2)}<path d="M8 20H312V206H8Z" fill="#a34a3c"/><path d="M8 200H312V206H8Z" fill="#84382d"/>
      ${paper(22, 36, 0, k('#3a3833', '') + `<g clip-path="url(#f-bnw-tai-x)">${k('#4f7fa8', '')}</g>`)}
      ${paper(188, 36, 0, T(243, 126, '体', 86, '#3a3833', 'middle', 700))}
      ${arrow(178, 98, 90, 30, '#f0c36a', 10)}
      ${at(160, 150, 1, 0, '<path d="M-16 -14H16V18H-16Z" fill="#33383c"/><path d="M-11 -9H11V8H-11Z" fill="#17191c"/>')}${ln('M150 30L166 66', '#c9a45f', 5)}<path d="M163.500 65L169 63L172 77Z" fill="#2f2b28"/>
      ${tag(54, 186, '「骨」＝ ほね', 62.500, 124, 12)}${tag(77, 20, 'むかし', null, null, 13)}${tag(243, 20, 'いま', null, null, 13)}${T(243, 191, 'からだ', 15, WHITE)}`);
  }

  // ---------- ほねが おれる ----------
  {
    const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c[0]}"/><path d="M${x + w - 9} ${y}H${x + w}V${y + h}H${x + w - 9}Z" fill="${c[1]}"/><path d="M${x} ${y}H${x + w}V${y + 4}H${x}Z" fill="${c[2]}"/><path d="M${x + w / 2 - 5} ${y}h10v${h * .45}h-10Z" fill="#efd9ae"/>`;
    const A = ['#c4945f', '#a2743f', '#dcb684'], B = ['#b98352', '#96643a', '#d3a472'];
    add('bnw-oreru', '320 226', '「ほねが おれる」は、たいへんで くろうする ことも いう', `${bg(226, '#cfe3ea')}${cloud(188, 40, .9)}${cloud(292, 30, .7)}<path d="M0 176Q70 128 150 150T320 60V226H0Z" fill="#a9c79b"/>${tree(20, 170, 1.3)}<path d="M0 206L320 122V226H0Z" fill="#c9ad82"/><path d="M0 206L320 122V130L0 214Z" fill="#e0c9a0"/>
      <g transform="translate(126 173) rotate(-14.700)">${shadow(66, 1, 74, 4)}<path d="M14 -14H134V-8H14Z" fill="#5d6c75"/><circle cx="34" cy="-7" r="7" fill="#3f4a51"/><circle cx="34" cy="-7" r="2.800" fill="#b7bdbf"/><circle cx="114" cy="-7" r="7" fill="#3f4a51"/><circle cx="114" cy="-7" r="2.800" fill="#b7bdbf"/>${box(24, -56, 52, 42, A)}${box(78, -52, 50, 38, B)}${box(42, -92, 54, 36, B)}</g>
      ${at(98, 179, 1, 10, person(0, 0, 2.3, { top: '#6a98bd', bottom: '#5a5f70', mouth: 'M-2.200 -26.400L-1 -27.400L.2 -26.400L1.400 -27.400L2.400 -26.400', arm: hands('M-6 -21L1 -17L15 -20M6 -21.500L15 -25', [16, -20.200], [16, -25.200], '#5b87ab') }))}${at(98, 179, 2.3, 10, ln('M-4.800 -32.200L-1.800 -33.400M4.800 -32.200L1.800 -33.400', '#5a4334', 1))}
      ${drop(82, 92, 4.5, -20)}${drop(72, 108, 4, -40)}${drop(98, 82, 4, 0)}
      ${tag(74, 26, 'ほねが おれる', null, null, 15)}${T(74, 58, '＝ たいへん！', 17, '#b8503c', 'middle', 700)}`);
  }

  // ---------- バーンから ボーン ----------
  {
    const say = (x, y, w, tx, ty) => `<path d="M${tx} ${ty}L${x - 7} ${y + 10}H${x + 7}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="15" fill="${WHITE}"/>`;
    const hold = (c) => hands('M-6 -21L-9 -14L-6 -13M6 -21L9 -14L6 -13', [-6, -12.500], [6, -12.500], c);
    add('bnw-bone', '320 226', 'えいごの ボーンは、ふるい えいごの バーンから', `${bg(226, '#ecd9ae')}<path d="M160 0H320V226H160Z" fill="#cfe3ea"/><path d="M0 142Q50 118 160 136V226H0Z" fill="#b9ab74"/><path d="M160 146H320V226H160Z" fill="#a9c79b"/>
      <path d="M8 74h9v7h8v-7h9v7h8v-7h9V142H8Z" fill="#a89c88"/><path d="M42 74h9V142H38V81h4Z" fill="#8c806d"/><path d="M24 142V126Q30 116 36 126V142ZM27 94h6v13h-6Z" fill="#5f5648"/><path d="M29 74V52L46 59L29 65Z" fill="#c9634e"/>
      <path d="M272 78H312V146H272Z" fill="#e8b98f"/><path d="M303 78H312V146H303Z" fill="#cf9a6d"/><path d="M267 78L292 58L317 78Z" fill="#7a5b4a"/><path d="M279 88h9v12h-9ZM292 88h9v12h-9ZM279 108h9v12h-9Z" fill="#f7f1df"/><path d="M291 146V112h11v34Z" fill="#4f7fa8"/>
      ${shadow(92, 183, 28, 4)}${person(92, 182, 2.3, { top: '#7d8a4f', bottom: '#6b4a35', hair: '#a86f3e', arm: hold('#7d8a4f') })}${at(92, 182, 2.3, 0, `<path d="M-7 -13H7L8 -7H-8Z" fill="#7d8a4f"/><path d="M-7.200 -15H7.200V-13H-7.200Z" fill="#5a4334"/>`)}${bone(92, 152, .62, -6, 26)}
      ${shadow(232, 183, 28, 4)}${person(232, 182, 2.3, { top: '#c9634e', bottom: '#4f6f8c', hair: '#c99a4a', long: true, arm: hold('#c9634e') })}${bone(232, 152, .62, -6, 26)}
      ${say(92, 36, 92, 92, 80)}${T(92, 43, 'バーン', 20, '#7a5433', 'middle', 700)}${say(232, 36, 92, 232, 80)}${T(232, 43, 'ボーン', 20, '#b8503c', 'middle', 700)}${arrow(180, 36, 90, 26, '#e09d62', 9)}
      ${tag(92, 206, 'ふるい えいご', null, null, 13)}${tag(232, 206, 'いまの えいご', null, null, 13)}`);
  }

  // ---------- バインは あし ----------
  add('bnw-bein', '320 240', 'ドイツごの「バイン」は、もとは おなじ ことばなのに、いまは「あし」の いみ', `${bg(240, '#dcebee')}${cloud(160, 26, .8)}<path d="M0 196Q160 172 320 196V240H0Z" fill="#a9c79b"/>
    <path d="M146 206C150 176 150 160 128 146L92 130L98 120L134 134Q150 140 160 152Q170 140 186 134L222 120L228 130L192 146C170 160 170 176 174 206Q160 200 146 206Z" fill="#9a7250"/><path d="M160 152Q170 140 186 134L222 120L228 130L192 146C170 160 170 176 174 206Q168 202 162 203Q164 170 160 152Z" fill="#7d5a3d"/>
    <circle cx="80" cy="84" r="62" fill="#7fae86"/><circle cx="74" cy="78" r="53" fill="#eaf2df"/><circle cx="240" cy="84" r="62" fill="#6a9f8a"/><circle cx="234" cy="78" r="53" fill="#f7e6d2"/>
    ${bone(74, 58, .95, -14, 24)}
    <path d="M214 32H252L250 48H216Z" fill="#4f6f8c"/><path d="M240 32H252L250 48H240Z" fill="#3f5a73"/><path d="M219 48H247C246 58 243 62 243 70L241 84H254Q262 86 261 92H227C226 84 228 78 225 70C222 62 220 58 219 48Z" fill="${SK}"/><path d="M239 48H247C246 58 243 62 243 70L241 84H235Q240 64 239 48Z" fill="${SH}"/>${ln('M254 88V91M249.500 87V91', SH, 1.3)}
    <g class="lb">${T(74, 96, 'ボーン', 17, '#3f6f96', 'middle', 700)}${T(74, 115, '＝ ほね', 14)}${T(234, 108, 'バイン', 17, '#b8503c', 'middle', 700)}${T(234, 124, '＝ あし', 14)}</g>
    ${tag(44, 156, 'えいご', null, null, 13)}${tag(274, 156, 'ドイツご', null, null, 13)}${tag(160, 222, 'もとは おなじ ことば', 160, 194, 13)}`);

  // ---------- スープの さかなの ほね ----------
  add('bnw-soup', '320 220', 'えいごには、スープの さかなの ほねから できた と いわれる いいかたも ある', `${bg(220, '#e9d3b4')}<path d="M196 0H290V62H196Z" fill="#cfe3ea"/><path d="M243 0V62M196 30H290" stroke="${WHITE}" stroke-width="4"/><path d="M190 62H296V68H190Z" fill="${WHITE}"/><path d="M0 104H320V220H0Z" fill="#a8764c"/><path d="M0 104H320V108H0Z" fill="#c08d60"/>${ln('M0 142H60M240 180H320', '#95643d', 1.6)}
    ${shadow(142, 180, 104, 10)}<ellipse cx="142" cy="174" rx="104" ry="13" fill="#f4efe2"/><ellipse cx="142" cy="172" rx="86" ry="9" fill="#d9d0bc"/>
    <path d="M58 106C60 148 92 174 142 174S224 148 226 106Z" fill="#5f8fb4"/><path d="M190 106H226C224 148 192 174 142 174Q184 156 190 106Z" fill="#48759a"/><ellipse cx="142" cy="106" rx="84" ry="25" fill="#7fabcb"/><ellipse cx="142" cy="108" rx="76" ry="20" fill="#eacb84"/><path d="M66 108A76 20 0 0 1 218 108A78 16 0 0 0 66 108Z" fill="#cfa95d"/>
    <circle cx="88" cy="112" r="6" fill="#e09d62"/><circle cx="198" cy="106" r="5.500" fill="#e09d62"/><path d="M178 120l7 -4l5 5l-7 3Z" fill="#8dbb8a"/><path d="M96 99l6 -3l5 3l-6 3Z" fill="#8dbb8a"/>
    <g transform="translate(142 107) rotate(-5)">${ln('M-20 0H30', '#fffaf0', 3.6)}${ln('M-12 -8L-7 0L-12 8M-2 -9L3 0L-2 9M8 -8L13 0L8 8M18 -6L22 0L18 6', '#fffaf0', 2.8)}<path d="M30 0L43 -8Q39 0 43 8Z" fill="#fffaf0"/><path d="M-18 -9C-32 -10 -40 -3 -42 1C-38 6 -30 10 -18 9Q-14 0 -18 -9Z" fill="#fffaf0"/><circle cx="-29" cy="-1" r="2.600" fill="#8a6d3f"/></g>
    ${ln('M104 72q-7 -9 0 -17t0 -17M142 68q-7 -9 0 -17t0 -17M176 72q-7 -9 0 -17t0 -17', WHITE, 4, ' opacity=".75"')}
    <path d="M262 124C250 126 246 142 252 154C258 164 272 162 274 150C276 138 272 124 262 124Z" fill="#b7bdbf"/><path d="M262 129C254 131 251 142 255 151C260 158 269 155 270 147C271 138 268 129 262 129Z" fill="#dfe4e5"/><path d="M265 158L282 198" stroke="#a3acb0" stroke-width="5" stroke-linecap="round"/>
    ${tag(64, 24, 'さかなの ほね', 114, 107, 13)}${tag(270, 92, 'スープ', 206, 113, 13)}${cap(207, 'ここから できたと いわれる えいごも ある', '#d9b98c', 13)}`);

  // ---------- ほねの つく ことば ----------
  {
    const card = (x, y, c, s, b) => `<rect x="${x + 3}" y="${y + 4}" width="140" height="92" rx="6" fill="#2a2924" opacity=".18"/><rect x="${x}" y="${y}" width="140" height="92" rx="6" fill="${WHITE}"/><rect x="${x + 5}" y="${y + 5}" width="130" height="58" rx="3" fill="${c}"/>${b}${T(x + 70, y + 82, s, 16, '', 'middle', 700)}`;
    add('bnw-look', '320 250', 'みてみよう。「ほね」や「骨」の つく ことばを あつめる', `${bg(250, '#b98a5e')}${ln('M0 62H320M0 128H320M0 190H320', '#a9794e', 2)}
      ${card(14, 12, '#cfe3ea', 'ほねぐみ', `<path d="M19 66H149V75H19Z" fill="#a9c79b"/>${ln('M52 70V41H116V70M68 70V41M84 70V41M100 70V41M46 44L84 22L122 44M84 22V41M66 33V41M102 33V41M52 56H116', '#b0793f', 3.6)}`)}
      ${card(166, 12, '#f3dfb8', 'ほねおり', `<path d="M171 66H301V75H171Z" fill="#c9ad82"/>${person(222, 73, 1.25, { top: '#6a98bd', arm: hands('M-6 -21L0 -17L14 -19M6 -21.500L14 -24', [15, -19], [15, -24], '#5b87ab'), mouth: 'M-2 -26.400L-.7 -27.400L.7 -26.400L2 -27.400' })}<path d="M242 34H280V73H242Z" fill="#c4945f"/><path d="M272 34H280V73H272Z" fill="#a2743f"/><path d="M256 34h9v16h-9Z" fill="#efd9ae"/>${drop(204, 36, 3, -40)}${drop(210, 27, 3, -20)}`)}
      ${card(14, 114, '#f3d3c6', 'こっせつ', `${at(61, 148, .8, 8, `<path d="M26 -6L18 -2L26 2L20 6H-20C-22 18 -40 16 -36 4Q-34 0 -36 -4C-40 -16 -22 -18 -20 -6Z" fill="${BN[0]}"/><path d="M20 6H-20C-22 18 -40 16 -36 4Q-26 8 -20 2H26Z" fill="${BN[1]}"/>`)}${at(110, 148, .8, -8, `<path d="M-26 -6L-18 -2L-26 2L-20 6H20C22 18 40 16 36 4Q34 0 36 -4C40 -16 22 -18 20 -6Z" fill="${BN[0]}"/><path d="M-20 6H20C22 18 40 16 36 4Q26 8 20 2H-26Z" fill="${BN[1]}"/>`)}${ln('M86 134V126M78 136L73 130M94 136L99 130', '#c9634e', 2.6)}`)}
      ${card(166, 114, '#cddfd6', 'せぼね', `<path d="M205 177Q207 152 226 148V143H246V148Q265 152 267 177Z" fill="#7fa9c2"/><circle cx="236" cy="133" r="13" fill="#7fa9c2"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `${ln(`M${228 - i * .4} ${137 + i * 6}H${244 + i * .4}`, BN[1], 2.4)}<rect x="231" y="${134.500 + i * 6}" width="10" height="5" rx="1.800" fill="${BN[0]}"/>`).join('')}`)}
      ${at(292, 228, 1, -12, '<path d="M-36 -5H8V5H-36Z" fill="#e5b844"/><path d="M-36 1H8V5H-36Z" fill="#c3922b"/><path d="M8 -5L20 0L8 5Z" fill="#f3dfb8"/><path d="M15.500 -2L20 0L15.500 2Z" fill="#3a3833"/><path d="M-42 -5H-36V5H-42Z" fill="#e59f9b"/>')}${tag(130, 229, 'ほかにも あるかな？', null, null, 14)}`);
  }
})();
