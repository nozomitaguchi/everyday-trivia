// 場面の図：ミミズの れきし・ことば、クラゲの きほん
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const cap = (y, s, size = 13, x = 160) => tag(x, y, s, null, null, size);
  // 数字の はいった 名札（数字は せまい）
  const dt = (cx, cy, s, size = 12) => {
    const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /[0-9a-z]/.test(c) ? 0.62 : 1), 0) * size + 15;
    return `<g class="lb"><rect x="${(cx - w / 2).toFixed(1)}" y="${cy - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${WHITE}"/>${T(cx, cy + size * 0.36, s, size)}</g>`;
  };
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // ---------- ミミズ ----------
  // d の はじまりが あたま。cl は 帯（あたまからの きょり, ながさ）
  const P = '#d98b8b', PD = '#b9646c', PL = '#f0bab4', BELT = '#e2bba6';
  const worm = (d, w, cl, o = {}) => {
    const st = (c, k, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${(w * k).toFixed(1)}" stroke-linejoin="round" ${x}/>`;
    const round = 'stroke-linecap="round"';
    return `${o.hole ? st(o.hole, 1.6, round) : ''}${st(PD, 1, round)}${st(P, 0.84, `${round} transform="translate(${(-w * 0.05).toFixed(1)} ${(-w * 0.07).toFixed(1)})"`)}${st(PD, 0.86, `opacity=".6" stroke-dasharray="${(w * 0.08).toFixed(1)} ${(w * 0.42).toFixed(1)}"`)}${cl ? st(BELT, 1.04, `stroke-dasharray="0 ${cl[0]} ${cl[1]} 9999"`) : ''}${st(PL, 0.13, `${round} opacity=".75" transform="translate(${(-w * 0.1).toFixed(1)} ${(-w * 0.23).toFixed(1)})"`)}`;
  };
  const smile = (x, y, s = 1, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-4 0Q0 3.500 4 0" stroke="#8e3b45" stroke-width="1.600" fill="none" stroke-linecap="round"/>`;
  const cast = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-9, -3], [-3, -3], [3, -3], [9, -3], [-6, -8], [0, -8], [6, -8], [-2, -13], [3, -12]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="4" fill="${i % 2 ? '#8a6245' : '#6f4c35'}"/><circle cx="${a - 1}" cy="${b - 1.2}" r="1.300" fill="#a98060"/>`).join('')}</g>`;
  const soil = (y, h, c = '#8a6245', d = '#6f4c35') => `<path d="M0 ${y}Q80 ${y - 5} 160 ${y}T320 ${y - 2}V${h}H0Z" fill="${c}"/><path d="M0 ${y + (h - y) * 0.6}Q90 ${y + (h - y) * 0.5} 180 ${y + (h - y) * 0.62}T320 ${y + (h - y) * 0.55}V${h}H0Z" fill="${d}"/>`;
  const turf = (y, c = '#7fae66') => `<path d="M0 ${y - 8}Q80 ${y - 13} 160 ${y - 8}T320 ${y - 10}V${y + 3}Q240 ${y + 7} 160 ${y + 3}T0 ${y + 4}Z" fill="${c}"/>`;
  const peb = a => a.map(([x, y, r = 4]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.75}" fill="#a98463"/>`).join('');
  const grass = (x, y, c = '#5a9150') => `<path d="M${x} ${y}q-1 -8 -5 -12M${x + 3} ${y}q0 -9 2 -14M${x + 6} ${y}q2 -6 6 -9" stroke="${c}" stroke-width="2.400" fill="none" stroke-linecap="round"/>`;
  const cabbage = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-22 2 -26 -12 -19 -19C-14 -18 -8 -10 0 0C8 -10 14 -18 19 -19C26 -12 22 2 0 0Z" fill="#5f9f7f"/><circle cy="-12" r="12.500" fill="#8fbf8a"/><circle cx="-3" cy="-15" r="8" fill="#a9cf9e"/><path d="M0 -1V-20M0 -8Q-6 -10 -8 -16M0 -8Q6 -10 8 -16" stroke="#dbeccb" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>`;
  const book = (x, y, w, h, c = '#4f8f70', d = '#38694f') => `<path d="M${x + w} ${y}l6 4v${h - 4}h-6z" fill="#efe3c6"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x}" y="${y}" width="${(w * 0.14).toFixed(1)}" height="${h}" rx="2" fill="${d}"/>`;
  const note = (x, y, s = 1, c = '#c97f3e') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="0" rx="4.200" ry="3.200" transform="rotate(-20)"/><path d="M2.600 -1V-17L10 -13V-9L4.400 -12V0Z"/></g>`;
  // ダーウィンの ひげ（person の かおの 上に）
  const beard = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-8.300 -30C-8.600 -20 -4 -14 0 -13C4 -14 8.600 -20 8.300 -30C6 -27.500 4 -28.500 0 -28.500S-6 -27.500 -8.300 -30Z" fill="#efece4"/><path transform="translate(${x} ${y}) scale(${s})" d="M-1.800 -25.500Q0 -24.300 1.800 -25.500" stroke="#b8503c" stroke-width=".9" fill="none" stroke-linecap="round"/>`;
  const spade = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -34V0" stroke="#a9794f" stroke-width="3"/><path d="M-5 -35H5" stroke="#8a6449" stroke-width="3.400" stroke-linecap="round"/><path d="M-6 -2H6V8Q5 14 0 17Q-5 14 -6 8Z" fill="#8d9ca4"/><path d="M0 -2H6V8Q5 14 0 17Z" fill="#6f7f88"/></g>`;

  add('ewh-pest', '320 230', '18せいきの おわりごろ、ミミズは さくもつを あらす がいちゅうと おもわれて いた', `
    ${bg(230, '#d5e6e4')}${cloud(44, 30, 0.8)}
    <path d="M0 96Q70 70 150 92T320 84V150H0Z" fill="#b4cf9c"/>
    <path d="M22 92V72L40 58L58 72V92Z" fill="#e9d9bb"/><path d="M16 74L40 54L64 74L58 77L40 62L22 77Z" fill="#a9794f"/><rect x="35" y="78" width="10" height="14" fill="#8a6449"/>
    ${soil(140, 230)}${turf(140, '#94744f')}
    ${peb([[24, 168], [120, 214, 5], [296, 176, 5], [230, 212], [66, 206]])}
    ${cabbage(32, 137)}${cabbage(86, 135)}${cabbage(140, 136)}${cabbage(292, 134)}
    ${shadow(222, 134, 20)}${person(222, 134, 1.75, { top: '#b99b76', bottom: '#6b5a4c', hair: '#8a6449', mouth: 'M-2 -25.800Q0 -27.600 2 -25.800' })}
    <ellipse cx="222" cy="71" rx="26" ry="5.500" fill="#d9b96a"/><path d="M208 70Q208 54 222 54T236 70Z" fill="#e8cd86"/><path d="M208 70Q222 74 236 70V66Q222 70 208 66Z" fill="#a9794f"/>
    <path d="M214 76.500l5 1.500M230 76.500l-5 1.500" stroke="#6b4a35" stroke-width="1.800" stroke-linecap="round"/>
    <circle cx="190" cy="66" r="3" fill="${WHITE}"/><circle cx="181" cy="59" r="4.500" fill="${WHITE}"/><rect x="82" y="12" width="96" height="54" rx="24" fill="${WHITE}"/>
    <g transform="translate(110 47) scale(.72)">${cabbage(0, 6, 1.1)}</g>${worm('M124 36Q132 28 140 38T160 42', 8, [10, 6])}
    <path d="M118 31q-6 1 -5 8q8 1 9 -4z" fill="${WHITE}"/>
    ${worm('M116 176Q136 158 158 176T200 178T238 170', 14, [30, 15], { hole: '#5a3d2b' })}${smile(116, 177, 0.9)}
    ${cap(212, 'むかしは こまりもの')}`);

  add('ewh-white', '320 230', '1789ねん、ホワイトは『セルボーンの はくぶつし』で ミミズの だいじさを かいた', `
    ${bg(230, '#b98a5e')}<path d="M0 58H320M0 128H320M0 196H320" stroke="#a5774c" stroke-width="2"/><path d="M0 0H320V8H0Z" fill="#cda277" opacity=".6"/>
    <path d="M22 54L130 46L138 196L30 204Z" fill="#7d5738" opacity=".5"/>
    <path d="M18 48L128 40L136 188L26 196Z" fill="#efe3c6"/><path d="M14 44L124 36L132 184L22 192Z" fill="#8a5a3c"/><path d="M14 44L26 43L34 191L22 192Z" fill="#6b4229"/>
    <path d="M36 52L116 46L122 176L43 182Z" fill="none" stroke="#d9b96a" stroke-width="2"/>
    <g transform="rotate(-3.500 78 90)">${T(79, 84, 'セルボーンの', 11.5, '#f7e6bd')}${T(79, 102, 'はくぶつし', 11.5, '#f7e6bd')}</g>
    <path d="M82 164V144M82 150Q72 148 70 138Q81 138 82 150Q84 136 95 135Q95 147 82 150" stroke="#d9b96a" stroke-width="2" fill="#d9b96a"/>
    <path d="M166 40L300 50L290 214L156 204Z" fill="#7d5738" opacity=".45"/><path d="M162 34L298 44L288 208L152 198Z" fill="#fbf1d9"/>
    <path d="M176 62L282 70M175 74L260 80.500" stroke="#b9a98c" stroke-width="2.400" stroke-linecap="round"/>
    <path d="M172 112Q220 106 277 118L274 164L169 158Z" fill="#c9a27c"/><path d="M172 112Q220 106 277 118L276.500 124Q220 112 171.500 118Z" fill="#8fb583"/>
    ${worm('M190 140Q202 126 216 138T246 142', 9, [16, 8])}${smile(190, 140.500, 0.6)}
    <path d="M206 109V96M206 102Q198 100 197 93Q205 94 206 102Q208 92 216 92Q215 101 206 102" fill="#5f9f7f" stroke="#5f9f7f" stroke-width="1.600"/>
    <path d="M176 178L214 181" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/>
    <path d="M320 178L286 172Q270 172 262 178L268 200Q284 204 320 212Z" fill="#f3cfae"/><path d="M262 178Q246 170 236 178Q240 186 252 184L250 194Q258 202 268 200Z" fill="#f3cfae"/><path d="M252 184Q258 186 262 184M254 192Q260 193 264 191" stroke="#dba983" stroke-width="1.600" fill="none" stroke-linecap="round"/>
    <path d="M290 170L304 168V214L288 208Z" fill="${WHITE}"/><path d="M302 164L320 162V222L300 216Z" fill="#3f4247"/>
    <path d="M216 182L250 170" stroke="#d9c4a2" stroke-width="2.600" stroke-linecap="round"/><path d="M246 172C256 148 282 128 306 124C304 146 280 168 252 171Z" fill="${WHITE}"/><path d="M248 171C264 156 284 140 306 124C304 146 280 168 252 171Z" fill="#d6dcdd"/>
    ${dt(56, 18, '1789ねん', 13)}${tag(262, 20, 'ミミズは だいじ', null, null, 12)}${tag(200, 216, 'ホワイト', 298, 192)}`);

  add('ewh-1837', '320 250', '1837ねん、おじの はたけの つちの かんさつから、がっかいで ミミズと つちの ろんぶんを はっぴょう', `
    ${bg(250, '#d3e6ea')}${cloud(48, 66, 0.8)}
    <path d="M0 112Q90 88 180 106T320 98V150H0Z" fill="#bcd3a0"/>${tree(24, 112, 1.1)}${tree(300, 106, 1, '#6fa877')}
    ${soil(142, 250)}${turf(142, '#8fb56e')}
    ${peb([[22, 232], [290, 228, 5], [130, 222], [206, 234]])}
    ${[18, 40, 60, 84, 106, 128, 214, 236, 258, 280, 302].map((x, i) => `<path transform="translate(${x} ${186 + (i % 3) * 3}) rotate(${i * 37})" d="M-6 -3L1 -6L7 -1L4 5L-4 5Z" fill="#33363a"/><path transform="translate(${x} ${186 + (i % 3) * 3}) rotate(${i * 37})" d="M-6 -3L1 -6L0 0Z" fill="#6a6f75"/>`).join('')}
    ${worm('M172 160Q162 172 171 186T168 204', 10, [18, 10], { hole: '#5a3d2b' })}${smile(172, 159, 0.7)}
    ${arrow(46, 178, 180, 18, '#f0c98a', 6)}${arrow(250, 178, 180, 18, '#f0c98a', 6)}
    ${shadow(112, 137, 22)}${shadow(200, 137, 22)}
    ${person(112, 137, 1.7, { top: '#6b5a4c', bottom: '#8a7a69', hair: '#b9b3a8', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15 -15" stroke="#6b5a4c" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="16.500" cy="-14" r="1.800" fill="#f3cfae"/>' })}
    ${person(200, 137, 1.75, { top: '#3f4a57', bottom: '#a9977d', hair: '#7a5236' })}<path d="M186 84q-2 6 1 10M214 84q2 6 -1 10" stroke="#7a5236" stroke-width="4" stroke-linecap="round"/><path d="M196 96h8l-4 8z" fill="${WHITE}"/>
    ${dt(160, 20, '1837ねん がっかいで はっぴょう', 13)}
    ${tag(56, 98, 'おじ', 98, 99)}${tag(256, 60, 'ダーウィン', 214, 78)}
    ${cap(230, 'まいた せきたんがらが つちの したへ', 12.5)}`);

  add('ewh-piano', '320 236', 'ピアノや ファゴットを きかせても、ミミズは はんのう しなかった', `
    ${room(236, 178, '#dfd9c4', '#b58a62')}<path d="M0 0H320V20H0Z" fill="#cbc4aa"/>
    <rect x="142" y="36" width="42" height="48" rx="2" fill="#8a6449"/><rect x="147" y="41" width="32" height="38" fill="#bcdbe6"/><path d="M147 70Q160 60 179 68V79H147Z" fill="#8fb583"/>
    <ellipse cx="150" cy="208" rx="146" ry="18" fill="#a85a48"/><ellipse cx="150" cy="206" rx="134" ry="14" fill="#bb6d58"/>
    <rect x="16" y="66" width="108" height="124" rx="4" fill="#5b3d2e"/><rect x="12" y="60" width="116" height="9" rx="3" fill="#7a5540"/><rect x="24" y="76" width="92" height="40" rx="3" fill="#6d4a38"/>
    <rect x="52" y="82" width="36" height="26" rx="1" fill="#fbf1d9"/><path d="M56 88h12M56 93h12M56 98h12M73 88h11M73 93h11M73 98h11" stroke="#a99c86" stroke-width="1.500"/><path d="M70.500 82v26" stroke="#d9c9a8" stroke-width="1.500"/>
    <rect x="12" y="122" width="116" height="7" fill="#fffdf8"/><path d="${rep(13, i => `M${20 + i * 8.4} 122v7`)}" stroke="#8f8a80" stroke-width="1"/><path d="${rep(12, i => i % 7 === 2 || i % 7 === 6 ? '' : `M${20 + i * 8.4} 122v4`)}" stroke="${INK}" stroke-width="3.400"/><rect x="10" y="129" width="120" height="7" rx="2" fill="#7a5540"/>
    <path d="M14 136h7v58h-7zM119 136h7v58h-7z" fill="#4a3125"/>
    <path d="M52 170h36v6h-36z" fill="#8a6449"/><path d="M56 176v28M84 176v28" stroke="#6b4a35" stroke-width="4"/>
    <path d="M52 200Q50 160 60 142H80Q90 160 88 200Q70 206 52 200Z" fill="#6a7fa3"/><path d="M72 142H80Q90 160 88 200Q80 203 74 203Q80 170 72 142Z" fill="#54698c"/>
    <path d="M60 144Q48 140 40 128M80 144Q92 140 100 128" stroke="#6a7fa3" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="39" cy="126" r="3.500" fill="#f3cfae"/><circle cx="101" cy="126" r="3.500" fill="#f3cfae"/>
    <rect x="66" y="132" width="8" height="10" fill="#e8b993"/><circle cx="70" cy="122" r="14" fill="#6b4a35"/><circle cx="70" cy="110" r="6.500" fill="#7d5941"/><path d="M60 116Q66 109 76 111" stroke="#8a6449" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${shadow(172, 208, 20)}${person(172, 208, 2.05, { top: '#5f7f6d', bottom: '#5a5f70', hair: '#8a5f42', mouth: 'M-1 -27L1 -27', arm: '<path d="M-6 -21L-8 -13L1 -10M6 -21L7 -20" stroke="#5f7f6d" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
    <path d="M172 204L203 112" stroke="#6b2f22" stroke-width="8" stroke-linecap="round"/><path d="M170.500 203L201.500 111" stroke="#9a4a35" stroke-width="3.500" stroke-linecap="round"/><path d="M175 195L178 186M184 168L187 159M196.500 131L198.500 125" stroke="#d9b96a" stroke-width="9"/><path d="M193 142Q186 146 182 153L174 153" stroke="#b7bdbf" stroke-width="1.800" fill="none"/>
    <circle cx="177" cy="188" r="4" fill="#f3cfae"/><circle cx="185" cy="168" r="4" fill="#f3cfae"/>
    <rect x="226" y="152" width="84" height="7" rx="2" fill="#8a6449"/><path d="M234 159v48M302 159v48" stroke="#6b4a35" stroke-width="5"/>
    <path d="M238 112H298L292 152H244Z" fill="#b8653f"/><path d="M280 112H298L292 152H276Z" fill="#9a5032"/><rect x="234" y="106" width="68" height="9" rx="3" fill="#cb7a52"/><ellipse cx="268" cy="107" rx="30" ry="4" fill="#5a3d2b"/>
    ${worm('M258 90Q250 98 260 106', 10)}${smile(256.500, 91, 0.7)}${worm('M286 104Q278 92 272 106', 8)}
    ${note(134, 48, 1)}${note(222, 84, 1.1)}${note(210, 62, 0.8)}${note(136, 98, 0.8)}
    ${tag(56, 40, 'ピアノ', 56, 64)}${tag(224, 28, 'ファゴット', 200, 118)}${tag(274, 70, 'しらんぷり', 262, 88)}${cap(222, 'おとは きこえない？')}`);

  const stone = (x, y, w, h) => `<path d="M${x + 1} ${y + h}L${x} ${y + 3}Q${x + w / 2} ${y - 3} ${x + w} ${y + 2}L${x + w + 1} ${y + h}Z" fill="#bdb8ab"/><path d="M${x + w * 0.62} ${y}L${x + w} ${y + 2}L${x + w + 1} ${y + h}H${x + w * 0.66}Z" fill="#979284"/><path d="M${x + 3} ${y + h * 0.3}v${h * 0.25}" stroke="#d6d2c6" stroke-width="2" stroke-linecap="round"/>`;
  add('ewh-family', '320 244', 'むすこたちは ストーンヘンジや ローマの いせきで あなを ほって しらべた', `
    ${bg(244, '#d3e6ea')}<rect x="160" width="160" height="244" fill="#f3e2c4"/>${cloud(122, 48, 0.7)}${sun(292, 54, 9)}
    <path d="M0 132Q80 118 160 130V160H0Z" fill="#b4cf9c"/><path d="M160 128Q240 114 320 126V160H160Z" fill="#cfc892"/>
    ${stone(12, 74, 15, 76)}${stone(44, 74, 15, 76)}<path d="M7 62L64 60L65 74L8 76Z" fill="#cfcabd"/><path d="M8 72L65 70V74L8 76Z" fill="#979284"/>
    ${stone(74, 88, 12, 60)}${stone(98, 88, 12, 60)}<path d="M70 79L114 78V88L70 90Z" fill="#c4bfb1"/><path d="M70 87L114 85V88L70 90Z" fill="#8f8a7c"/>
    <path d="M100 146H160V186H100ZM240 146H296V186H240Z" fill="#5a3d2b"/><path d="M0 148H104V184H152V148H168V148H244V184H292V148H320V244H0Z" fill="#8a6245"/><path d="M0 206Q90 196 160 208T320 202V244H0Z" fill="#6f4c35"/>
    <path d="M0 142H104V150H0ZM152 142H160V150H152Z" fill="#8fb56e"/><path d="M160 142H164V150H160ZM292 142H320V150H292Z" fill="#a8ab66"/>
    ${stone(22, 152, 46, 17)}
    ${rep(8, i => `<rect x="${164 + i * 10}" y="144" width="9.400" height="9" fill="${['#e9ddc4', '#c9634e', '#6a98bd'][i % 3]}"/>`)}<rect x="164" y="153" width="80" height="4" fill="#b8a78b"/>
    <path d="M172 144V84h14v60z" fill="#efe6d3"/><path d="M181 84h5v60h-5z" fill="#cdbfa3"/><path d="M176 86v56M180 86v56" stroke="#d6c9ae" stroke-width="1.400"/><rect x="168" y="78" width="22" height="7" rx="1.500" fill="#f7efdf"/><rect x="168" y="138" width="22" height="6" fill="#dccfb4"/>
    <path d="M204 144V112L210 106L214 111L218 107V144Z" fill="#efe6d3"/><path d="M212 109L214 111L218 107V144H212Z" fill="#cdbfa3"/><rect x="200" y="138" width="22" height="6" fill="#dccfb4"/>
    ${person(120, 184, 1.75, { top: '#5f9f7f', bottom: '#6b5a4c' })}${spade(142, 164, 8, 1.05)}
    ${person(262, 184, 1.75, { top: '#c98a3e', bottom: '#5a5f70', hair: '#8a5f42' })}${spade(284, 164, 8, 1.05)}
    ${worm('M66 186Q78 178 88 188', 7)}${worm('M196 176Q208 168 220 176T234 174', 7)}
    <rect x="159" width="2.500" height="244" fill="${WHITE}"/>
    ${tag(66, 18, 'ストーンヘンジ')}${tag(240, 18, 'ローマの いせき')}${cap(226, 'むすこたちが あなを ほって しらべた', 12.5)}`);

  add('ewh-1881', '320 246', '1881ねん 10がつ 10か に しゅっぱん。はじめは『しゅの きげん』より はやく うれた', `
    ${bg(246, '#c98f6b')}<path d="${rep(9, r => rep(9, i => `M${i * 40 + (r % 2) * 20 - 20} ${r * 22}v22`) + `M0 ${r * 22}H320`)}" stroke="#b97d59" stroke-width="1.500"/>
    <rect y="194" width="320" height="52" fill="#b9ae9c"/><rect y="190" width="320" height="6" fill="#d3cabb"/>
    <rect x="28" y="14" width="264" height="30" rx="3" fill="#38594b"/><rect x="28" y="38" width="264" height="6" fill="#2a463a"/>${T(160, 34, 'ベストセラーに', 15, '#f7e6bd')}
    <rect x="34" y="50" width="252" height="142" fill="#4c6f5f"/><rect x="42" y="56" width="236" height="104" fill="#f7e3b2"/><path d="M42 56H278V70H42Z" fill="#e8cc8c"/><path d="M110 56L70 160H42V120L70 56Z" fill="#fff6da" opacity=".6"/>
    <rect x="42" y="150" width="236" height="10" fill="#8a6449"/>
    ${[[54, 5], [118, 7], [226, 4]].map(([x, n]) => rep(n, i => `<rect x="${x + (i % 2) * 3}" y="${141 - i * 9}" width="46" height="9" rx="1.500" fill="${i % 2 ? '#4f8f70' : '#5b9c7c'}"/><rect x="${x + (i % 2) * 3 + 40}" y="${142.5 - i * 9}" width="6" height="6" fill="#efe3c6"/>`)).join('')}
    ${book(169, 98, 45, 50)}${T(194.500, 114, 'ミミズ', 11.5, '#f7e6bd', 'middle')}${worm('M182 134Q188 124 194 132T206 130', 4)}
    ${shadow(76, 212, 20)}${shadow(136, 218, 20)}${shadow(196, 213, 17)}${shadow(252, 217, 21)}
    ${person(76, 212, 1.75, { top: '#6a7fa3', bottom: '#4a4f5a' })}<ellipse cx="76" cy="146" rx="17" ry="3" fill="#33363a"/><path d="M66 146V130H86V146Z" fill="#3f4247"/><rect x="66" y="140" width="20" height="4" fill="#8a4a3c"/>
    ${person(136, 218, 1.7, { top: '#a85a68', legs: false, long: true, hair: '#7a5236' })}<path d="M124.500 194H147.500L154 218H118Z" fill="#a85a68"/><path d="M140 196L154 218H140Z" fill="#8c4654"/>
    ${person(196, 213, 1.35, { top: '#d9a441', bottom: '#6b5a4c', hair: '#8a5f42' })}
    ${person(252, 217, 1.8, { top: '#6b5a4c', bottom: '#4a4f5a', hair: '#b9b3a8' })}
    ${[[76, 178], [136, 185], [196, 186], [252, 182]].map(([x, y]) => `${book(x - 9, y, 16, 20)}`).join('')}
    ${dt(94, 70, '1881ねん 10がつ 10か')}
    ${cap(233, 'はじめは「しゅの きげん」より はやく うれた', 12)}`);

  // 小さな 牧師（ホワイト）
  const vicar = (x, y, s) => `${person(x, y, s, { top: '#3f4247', bottom: '#3f4247', hair: '#d9d5cb', long: true })}<path transform="translate(${x} ${y}) scale(${s})" d="M-2.800 -23.500H2.800L2 -17H.4L0 -20L-.4 -17H-2Z" fill="${WHITE}"/>`;
  add('ewh-table', '320 266', 'ミミズの みかたの れきし。18せいき こまりもの、1789ねん ホワイト、1837ねん ダーウィンの はっぴょう、1881ねん ほん', `
    ${bg(266, '#d9c39c')}
    <rect x="6" y="6" width="150" height="108" rx="8" fill="#d5e0dc"/><path d="M6 78Q80 70 156 78V106Q156 114 148 114H14Q6 114 6 106Z" fill="#8a6245"/>
    ${cabbage(28, 78, 0.8)}${cabbage(132, 77, 0.8)}${person(82, 80, 1.05, { top: '#b99b76', bottom: '#6b5a4c', mouth: 'M-2 -25.800Q0 -27.600 2 -25.800' })}<ellipse cx="82" cy="42" rx="15" ry="3" fill="#d9b96a"/><path d="M74 42Q74 33 82 33T90 42Z" fill="#e8cd86"/>${worm('M54 87Q64 80 74 87T98 86T112 84', 6, [12, 6])}
    <rect x="164" y="6" width="150" height="108" rx="8" fill="#cfe0c2"/><path d="M164 84Q240 74 314 82V106Q314 114 306 114H172Q164 114 164 106Z" fill="#8fb56e"/>${tree(290, 82, 0.9)}
    ${vicar(212, 90, 1.25)}<path d="M236 88V72M268 88V72" stroke="#6b4a35" stroke-width="3"/><rect x="230" y="68" width="44" height="5" rx="2" fill="#8a6449"/><path d="M238 67l12 -3l12 3l-12 2z" fill="#fbf1d9"/><path d="M252 65L262 48Q265 56 256 63Z" fill="${WHITE}"/>
    <rect x="6" y="122" width="150" height="108" rx="8" fill="#e6d3bd"/><path d="M6 196H156V222Q156 230 148 230H14Q6 230 6 222Z" fill="#b58a62"/><rect x="86" y="138" width="58" height="40" rx="2" fill="#fbf1d9"/><path d="M92 158H138V172H92Z" fill="#a98055"/><path d="M92 158H138V161H92Z" fill="#8fb56e"/>${worm('M100 167Q108 163 114 167T128 166', 3.6)}
    ${person(52, 200, 1.35, { top: '#3f4a57', bottom: '#a9977d', hair: '#7a5236', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -25" stroke="#3f4a57" stroke-width="3.600" stroke-linecap="round"/><circle cx="16" cy="-26" r="1.800" fill="#f3cfae"/>' })}<path d="M34 176H70L66 200H38Z" fill="#8a6449"/><path d="M58 176H70L66 200H58Z" fill="#6b4a35"/>
    <rect x="164" y="122" width="150" height="108" rx="8" fill="#cfd9d2"/><path d="M164 196H314V222Q314 230 306 230H172Q164 230 164 222Z" fill="#a9784f"/>
    ${person(206, 200, 1.45, { top: '#3f4247', bottom: '#3f4247', hair: '#d9d5cb' })}${beard(206, 200, 1.45)}${book(236, 144, 48, 52)}${worm('M250 180Q256 168 263 177T276 173', 4.5)}${T(263, 161, 'ミミズ', 11.5, '#f7e6bd')}
    ${next(157, 60)}${next(157, 176)}
    ${dt(48, 18, '18せいき')}${tag(81, 103, 'こまりもの')}${dt(200, 18, '1789ねん')}${tag(239, 103, 'ホワイト')}
    ${dt(42, 134, '1837ねん')}${tag(81, 217, 'はっぴょう')}${dt(200, 134, '1881ねん')}${tag(239, 217, 'ほん')}
    ${T(160, 253, 'みかたが かわった', 14)}`);

  add('ewh-look', '320 240', 'なんねんも そのままの いしや レンガの まわりで、じめんに しずんで いる ものを さがす', `
    ${bg(240, '#cfe3d6')}<path d="M0 74Q60 52 130 70T320 60V170H0Z" fill="#a9cb92"/>${tree(34, 78, 1.4)}${tree(290, 70, 1.2, '#6fa877')}
    <path d="M0 104Q160 92 320 104V170H0Z" fill="#8fb56e"/>
    ${soil(166, 240)}${turf(166)}
    ${peb([[26, 204, 5], [292, 210, 5], [60, 186]])}
    <path d="M118 150L136 138H214L204 150Z" fill="#d98b6c"/><path d="M118 150H204V186H118Z" fill="#c06a4c"/><path d="M204 150L214 138V176L204 186Z" fill="#98492f"/>
    <path d="M100 160Q112 153 118 160V166H100ZM204 160Q212 152 224 160V166H204Z" fill="#8a6245"/>
    <path d="M118 158Q160 152 204 158L204 166H118Z" fill="#7fae66"/><path d="M204 158L216 154V166H204Z" fill="#6c9a56"/>
    <ellipse cx="136" cy="141" rx="7" ry="2.500" fill="#8fb583"/>
    ${cast(94, 160, 0.95)}${cast(238, 160, 1)}${cast(226, 146, 0.6)}
    ${worm('M104 206Q120 194 138 204T176 206T206 200', 11, [22, 11], { hole: '#5a3d2b' })}${smile(104, 207, 0.7)}
    ${grass(20, 158)}${grass(296, 156)}${grass(64, 150)}
    ${shadow(270, 142, 20)}${person(270, 140, 1.7, { top: '#e5b844', bottom: '#4f6f8c', arm: '<path d="M-6 -21L-12 -15M6 -21.500L8.600 -13.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-13.500" cy="-13.500" r="1.800" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    <path d="M247 117L238 121" stroke="#6b4a35" stroke-width="3.500" stroke-linecap="round"/><circle cx="229" cy="125" r="10" fill="#e4f1f3" opacity=".7"/><circle cx="229" cy="125" r="10" fill="none" stroke="#5d6c75" stroke-width="2.500"/>
    ${tag(156, 100, 'ふるい レンガ', 164, 144)}${tag(62, 124, 'つぶつぶの ふん', 90, 151)}${cap(226, 'しずんで いない？')}`);

  // ---------- ミミズの ことば ----------
  add('eww-memiezu', '320 230', 'めが ないので「メミエズ」から「ミミズ」に なったと いわれる', `
    ${bg(230, '#d7e6cf')}<path d="M0 104Q80 84 170 100T320 90V150H0Z" fill="#b4cf9c"/>${tree(160, 100, 1.1)}
    ${soil(150, 230)}${turf(150, '#8fb56e')}${peb([[22, 190], [300, 186, 5], [250, 216]])}
    ${shadow(52, 146, 22)}<path d="M36 146L40 106H64L68 146Z" fill="#6a7fa3"/><path d="M56 106H64L68 146H58Z" fill="#54698c"/>${person(52, 146, 1.8, { top: '#6a7fa3', legs: false, hair: '#4a3b32', mouth: 'M-1.500 -27.500a1.500 1.300 0 0 0 3 0z' })}<path d="M47 104L52 112L58 104" stroke="${WHITE}" stroke-width="2.600" fill="none"/><rect x="39" y="120" width="26" height="6" fill="#d9b96a"/><path d="M48 72Q46 60 52 60T56 72Z" fill="#4a3b32"/><path d="M42 148h8M54 148h8" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>
    ${shadow(268, 146, 22)}${person(268, 146, 1.7, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35', mouth: 'M-1.500 -27.500a1.500 1.300 0 0 0 3 0z' })}
    <path d="M58 50L62 66L74 50Z" fill="${WHITE}"/><rect x="16" y="14" width="116" height="38" rx="17" fill="${WHITE}"/>${T(74, 41, 'メミエズ', 22, '#7a5236', 'middle', 700)}
    <path d="M246 50L258 66L262 50Z" fill="${WHITE}"/><rect x="190" y="14" width="114" height="38" rx="17" fill="${WHITE}"/>${T(247, 41, 'ミミズ', 24, '#b0505a', 'middle', 700)}
    ${arrow(178, 33, 90, 30, '#e09d62', 9)}
    ${worm('M212 172Q190 160 168 176T120 178T84 176', 19, [40, 20], { hole: '#5a3d2b' })}<path d="M205 164a5 5 0 1 1 -.1 0z" fill="none" stroke="${WHITE}" stroke-width="1.800" stroke-dasharray="3 2.400"/>${smile(214, 178, 0.8, -20)}
    ${cap(213, 'めが みえない から？')}`);

  add('eww-kanji', '320 230', 'かんじでは「蚯蚓」。どちらの じにも むしへん', `
    ${bg(230, '#c79a6b')}<path d="M0 60H320M0 128H320M0 192H320" stroke="#b5885a" stroke-width="2"/>
    <rect x="22" y="14" width="214" height="172" rx="4" fill="#3f4a57"/><path d="M36 22L224 22V178H36Z" fill="${WHITE}"/><path d="M204 22H224V178H212Z" fill="#ece6d8"/>
    <rect x="34" y="16" width="192" height="10" rx="3" fill="#7d8d96"/><rect x="34" y="16" width="192" height="4" rx="2" fill="#aab6bc"/>
    <rect x="45" y="58" width="34" height="86" rx="6" fill="#f6d3a8"/><rect x="127" y="58" width="34" height="86" rx="6" fill="#f6d3a8"/>
    ${T(127, 130, '蚯蚓', 82, '#2f2d2a')}
    <rect x="250" y="112" width="54" height="80" rx="6" fill="#4a4f52"/><rect x="256" y="118" width="42" height="68" rx="4" fill="#33363a"/><path d="M256 122Q256 118 260 118H294Q298 118 298 122V146Q277 156 256 146Z" fill="#17181a"/><path d="M262 124h16" stroke="#6b7276" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M262 96L288 16" stroke="#7d5738" stroke-width="9" stroke-linecap="round"/><path d="M260.500 95L286 16" stroke="#a9794f" stroke-width="4" stroke-linecap="round"/><path d="M266.500 97L258 94Q250 104 250 118Q262 110 266.500 97Z" fill="#33363a"/><path d="M268 92L259 89L257.500 94L266.500 97Z" fill="#d9b96a"/>
    <path d="M62 146V160M148 146V160" stroke="#c97f3e" stroke-width="2.500"/><path d="M62 160H148" stroke="#c97f3e" stroke-width="2.500"/>
    ${tag(105, 164, 'むしへん', null, null, 13)}${cap(208, 'むしへんが ふたつ')}`);

  add('eww-earth', '320 256', 'えいごの earthworm は、earth（つち）と worm（はう むし）。worm は もとは ヘビや りゅう', `
    ${bg(256, '#d3e6ea')}<path d="M0 128Q80 108 170 124T320 112V170H0Z" fill="#b4cf9c"/>
    ${soil(172, 256)}${turf(172, '#8fb56e')}${peb([[20, 200], [150, 240], [298, 236, 5], [170, 198, 5]])}
    <g class="lb"><rect x="14" y="12" width="126" height="46" rx="12" fill="#8a6245"/><rect x="180" y="12" width="126" height="46" rx="12" fill="#b3606a"/>${T(77, 34, 'earth', 21, '#fff', 'middle', 700)}${T(77, 51, 'つち', 13, '#fff')}${T(243, 34, 'worm', 21, '#fff', 'middle', 700)}${T(243, 51, 'はう いきもの', 13, '#fff')}${T(160, 44, '＋', 22, '#6b5a4c', 'middle', 700)}</g>
    <path d="M24 160Q40 138 58 154T92 156T124 150Q136 146 134 136" stroke="#5c8f63" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M24 158Q40 136 58 152T92 154T124 148Q133 144 132 136" stroke="#7fb58f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M42 146l4 6M66 154l3 4M84 154l5 3M106 151l5 3" stroke="#3f7a52" stroke-width="3" stroke-linecap="round"/><path d="M128 138Q124 124 136 122Q150 122 152 131Q148 140 138 141Z" fill="#7fb58f"/><circle cx="140" cy="129" r="1.900" fill="${INK}"/><path d="M151 133l8 2M156 134.500l4 -2M156 134.500l3 4" stroke="#c9634e" stroke-width="1.400" stroke-linecap="round"/>
    <path d="M298 160Q316 142 292 134Q262 130 262 148Q264 162 240 160Q218 156 222 132Q224 116 216 108" stroke="#54698c" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M296 158Q312 142 290 133Q260 128 260 146Q260 159 240 157Q221 154 224 132Q226 116 218 108" stroke="#7f98bd" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M232 128L262 92L264 106L278 104L272 118L284 124Q256 124 234 140Z" fill="#a9b9d6"/><path d="M236 130L262 92M240 131L278 104M242 133L284 124" stroke="#54698c" stroke-width="1.600"/>
    <path d="M226 116Q232 98 218 92Q206 88 192 100Q188 108 196 112Q208 112 214 118Z" fill="#7f98bd"/><path d="M216 93L226 80L225 97ZM208 92L213 80L216 93Z" fill="#e8cd86"/><circle cx="209" cy="100" r="2.200" fill="${INK}"/><circle cx="195.500" cy="103" r="1.100" fill="#3f5273"/><path d="M196 108Q203 109 208 106" stroke="#3f5273" stroke-width="1.500" fill="none" stroke-linecap="round"/>
    ${worm('M118 216Q96 202 76 214T36 214', 14, [26, 14], { hole: '#5a3d2b' })}${smile(119, 217, 0.8, -10)}
    ${tag(76, 112, 'ヘビ', 104, 149)}${tag(286, 82, 'りゅう', 262, 100)}${dt(238, 198, 'もとは どれも worm')}${dt(150, 240, 'earthworm は つちの むし', 13)}`);

  add('eww-bend', '320 210', 'worm の もとは「まがる、ねじれる」という いみの ふるい ことば', `
    ${bg(210, '#a9c98f')}<path d="M0 34Q80 18 160 30T320 22V176Q240 188 160 178T0 184Z" fill="#c9ab84"/><path d="M0 44Q80 28 160 40T320 32V166Q240 178 160 168T0 174Z" fill="#d6bb95"/>
    ${[[28, 62], [300, 60], [40, 158], [286, 152], [160, 154], [206, 52]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.500" fill="#b59770"/>`).join('')}
    ${grass(12, 22)}${grass(290, 18)}${grass(40, 204)}${grass(276, 202)}
    <g opacity=".22" transform="translate(4 6)"><path d="M34 122Q56 58 84 96T130 118M192 96C206 64 240 66 238 96C236 126 204 122 210 98C216 74 264 76 288 104" stroke="#4a3526" stroke-width="17" fill="none" stroke-linecap="round"/></g>
    ${worm('M34 122Q50 62 82 96T136 112', 17, [32, 17])}${smile(33, 123, 0.9, 10)}
    ${worm('M288 104C264 76 214 72 208 98C204 122 236 126 238 98', 16, [32, 16])}${worm('M238 100C240 66 204 64 190 96', 16)}${smile(290, 105, 0.9, -20)}
    ${tag(82, 146, 'まがる', 90, 105)}${tag(238, 146, 'ねじれる', 224, 114)}
    ${dt(160, 24, 'worm の もとの いみ', 13)}${cap(192, 'くねくね')}`);

  add('eww-idiom', '320 216', 'ひっかいた ところが ほそながく あかく はれる ことを「ミミズばれ」と いう', `
    ${bg(216, '#cfe0dc')}<rect y="118" width="320" height="98" fill="#c79a6b"/><path d="M0 118H320V124H0Z" fill="#dbb68a"/><path d="M0 166H320" stroke="#b5885a" stroke-width="2"/>
    <path d="M10 146Q150 178 280 140Q300 148 270 158Q160 186 10 176Z" fill="#8a6449" opacity=".35"/>
    <path d="M70 88Q140 92 206 100Q222 94 240 94L276 98Q286 101 280 107L288 111Q296 115 289 120L290 124Q296 130 287 133L284 135Q286 142 276 142L238 146Q220 148 206 142Q140 158 70 162Z" fill="#f3cfae"/>
    <path d="M70 140Q140 142 206 132Q240 140 284 135Q286 142 276 142L238 146Q220 148 206 142Q140 158 70 162Z" fill="#e8b993"/>
    <path d="M250 108L280 107M252 120L289 120M250 131L287 133" stroke="#dba983" stroke-width="1.800" stroke-linecap="round"/><path d="M222 97Q236 80 252 82Q258 87 250 91Q242 95 238 104Z" fill="#f3cfae"/>
    <path d="M0 76Q44 76 82 82Q88 124 82 170Q44 176 0 174Z" fill="#6a98bd"/><path d="M0 146Q44 150 85 146Q84 160 82 170Q44 176 0 174Z" fill="#4f7fa8"/><path d="M72 81Q78 124 72 171" stroke="#4f7fa8" stroke-width="2" fill="none"/>
    <path d="M108 126Q134 112 154 122T196 114" stroke="#eba79b" stroke-width="13" fill="none" stroke-linecap="round" opacity=".75"/><path d="M108 126Q134 112 154 122T196 114" stroke="#cf6a63" stroke-width="6.500" fill="none" stroke-linecap="round"/><path d="M109 124Q134 110 154 120T195 112.500" stroke="#f0b0a6" stroke-width="1.800" fill="none" stroke-linecap="round"/>
    <circle cx="264" cy="46" r="36" fill="${WHITE}"/><circle cx="264" cy="46" r="31" fill="#a07a58"/>${worm('M244 50Q254 38 264 46T285 41', 7.500, [10, 5])}
    ${tag(108, 56, 'ほそながく あかく はれる', 136, 116)}${tag(190, 26, 'ミミズ', 243, 48)}${cap(196, 'ミミズばれ', 14)}`);

  add('eww-look', '320 236', 'じしょで「みみず」を ひいて、ミミズの つく ことばを かぞえる', `
    ${bg(236, '#e6dcc4')}<rect x="14" y="16" width="84" height="66" fill="#a9794f"/><path d="M14 78H98V84H14Z" fill="#8a6449"/>${[['#c9634e', 20, 10, 50], ['#5f9f7f', 32, 12, 44], ['#6a98bd', 46, 9, 52], ['#e5b844', 57, 13, 46], ['#8f7aa8', 72, 10, 50]].map(([c, x, w, h]) => `<rect x="${x}" y="${78 - h}" width="${w}" height="${h}" rx="1" fill="${c}"/>`).join('')}
    <rect x="236" y="14" width="64" height="58" rx="2" fill="${WHITE}"/><rect x="241" y="19" width="54" height="48" fill="#bcdbe6"/><path d="M268 19v48" stroke="${WHITE}" stroke-width="3"/>
    <rect y="106" width="320" height="130" fill="#c99b6d"/><path d="M0 106H320V112H0Z" fill="#dcb68c"/>
    ${person(168, 156, 2.4, { top: '#5f9f7f', legs: false, long: true, hair: '#5a4334' })}
    ${shadow(160, 206, 128, 9)}
    <path d="M36 116L156 122V206L28 198Z" fill="#4f6f8c"/><path d="M284 116L164 122V206L292 198Z" fill="#3f5d78"/>
    <path d="M42 112Q110 104 160 118V200Q104 186 34 192Z" fill="${WHITE}"/><path d="M278 112Q210 104 160 118V200Q216 186 286 192Z" fill="#f6eedc"/><path d="M160 118V200" stroke="#cfc3a8" stroke-width="2.500"/>
    <path d="M50 164Q98 158 146 168M48 176Q98 170 146 180" stroke="#cdc6b6" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M174 166Q222 156 272 162M174 178Q222 168 274 174" stroke="#c4baa2" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <rect x="50" y="122" width="62" height="22" rx="5" fill="#f6d3a8"/>${T(81, 138, 'みみず', 15, '', 'middle', 700)}<path d="M50 152Q98 148 144 156" stroke="#cdc6b6" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <rect x="178" y="126" width="84" height="21" rx="5" fill="#f6d3a8"/>${T(220, 141, 'みみずばれ', 13.500, '', 'middle', 700)}
    <path d="M150 119Q134 116 124 130" stroke="#5f9f7f" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="121" cy="133" r="5.500" fill="#f3cfae"/><path d="M119 135L111 138" stroke="#f3cfae" stroke-width="4" stroke-linecap="round"/>
    <g class="lb"><circle cx="44" cy="120" r="8" fill="#c97f3e"/>${T(44, 124.500, '1', 12, '#fff', 'middle', 700)}<circle cx="268" cy="122" r="8" fill="#c97f3e"/>${T(268, 126.500, '2', 12, '#fff', 'middle', 700)}</g>
    ${tag(258, 88, 'いくつ ある？')}${cap(220, 'じしょで さがそう')}`);

  // ---------- クラゲ ----------
  const B = '#d6e9ee', BS = '#a9c9da', TN = '#c3dde8', PU = '#c5b4d8';
  const sea = (h, c = '#4b7ca6', d = '#3f6b93', l = '#6a98bd') => `${bg(h, c)}<path d="M0 ${h * 0.24}Q80 ${h * 0.34} 170 ${h * 0.26}T320 ${h * 0.28}V${h}H0Z" fill="${d}"/><path d="M56 0H104L70 ${h}H14ZM196 0H232L268 ${h}H222Z" fill="${l}" opacity=".28"/>`;
  const bub = a => a.map(([x, y, r = 3.5]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#bcdbe6" stroke-width="1.600"/>`).join('');
  const bed = (y, h, c = '#c9b48c', d = '#b09a72') => `<path d="M0 ${y}Q90 ${y - 10} 170 ${y}T320 ${y - 4}V${h}H0Z" fill="${c}"/><path d="M0 ${y + 14}Q90 ${y + 6} 180 ${y + 16}T320 ${y + 10}V${h}H0Z" fill="${d}"/>`;
  // よこむきの ミズクラゲ。原点は かさの ふちの まんなか、かさの はばは 80*s*k
  const DOME = 'M-40 0C-42 -28 -24 -46 0 -46S42 -28 40 0q-5 6 -10 0q-5 6 -10 0q-5 6 -10 0q-5 6 -10 0q-5 6 -10 0q-5 6 -10 0q-5 6 -10 0q-5 6 -10 0Z';
  const jelly = (x, y, s, o = {}) => {
    const { k = 1, h = 1, rot = 0, rings = true, ten = 30, arms = 34, body = B, shade = BS, thread = TN, arm = '#e6f1f4' } = o;
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><g transform="scale(${k} ${h})">${ten ? `<path d="${rep(9, i => `M${-36 + i * 9} 1q${i % 2 ? 3 : -3} ${ten * 0.3} 0 ${ten * 0.55}t${i < 4 ? -2 : 2} ${ten * 0.45}`)}" stroke="${thread}" stroke-width="1.300" fill="none" stroke-linecap="round"/>` : ''}${arms ? `<path d="${[-14, -4, 6].map((a, i) => `M${a} 0q${i - 5} ${arms * 0.4} 1 ${arms * 0.7}q2 ${arms * 0.2} 1 ${arms * 0.32}q7 -${arms * 0.2} 5 -${arms * 0.45}t1 -${arms * 0.57}Z`).join('')}" fill="${arm}"/>` : ''}<path d="${DOME}" fill="${body}"/><path d="M18 -42C34 -34 42 -20 40 0q-5 6 -10 0q-4 5 -9 1C30 -14 28 -30 18 -42Z" fill="${shade}"/>${rings ? [[-10, -28], [10, -28], [-13, -16], [13, -16]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="7" ry="4" fill="${PU}" stroke="${WHITE}" stroke-width="2.400"/>`).join('') : ''}<path d="M-32 -18Q-27 -34 -14 -40" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>`;
  };
  const plank = (x, y, i = 0) => i % 3 === 0 ? `<circle cx="${x}" cy="${y}" r="2.800" fill="#8fd0a0"/>` : i % 3 === 1 ? `<path d="M${x - 4} ${y}q4 -5 8 0q-4 5 -8 0zM${x + 4} ${y}l4 -3v6z" fill="#efc06f"/>` : `<rect x="${x - 4}" y="${y - 1.5}" width="8" height="3" rx="1.500" fill="#a9d98f"/>`;

  add('jfb-family', '320 256', 'クラゲ、イソギンチャク、サンゴは みんな しほうどうぶつの なかま。7600しゅ あまり', `
    ${sea(256)}${bub([[14, 60], [136, 60, 3], [300, 40], [206, 74, 2.5]])}${bed(186, 256)}
    ${jelly(66, 92, 1.15, { ten: 34 })}
    <path d="M118 194Q124 170 160 172T206 194Z" fill="#7d8d96"/><path d="M168 172Q200 176 206 194H176Z" fill="#647580"/>
    ${rep(9, i => `<path d="M${142 + i * 4.6} 138Q${128 + i * 8} 122 ${122 + i * 9.6 + (i % 2) * 3} ${108 + Math.abs(i - 4) * 4}" stroke="${i % 2 ? '#e9a06f' : '#f0b98e'}" stroke-width="6" fill="none" stroke-linecap="round"/>`)}
    <path d="M140 134H182L186 176Q161 184 136 176Z" fill="#d9825a"/><path d="M168 134H182L186 176Q178 179 170 180Z" fill="#b9653f"/><ellipse cx="161" cy="135" rx="22" ry="6" fill="#e9a06f"/><ellipse cx="161" cy="135" rx="9" ry="2.600" fill="#a95a3a"/>
    ${[['#c97983', 0], ['#e8a5ab', -1.5]].map(([c, o]) => `<path transform="translate(${o} ${o})" d="M262 192V140M262 168L240 146V126M240 146L226 136M262 156L284 134V112M284 134L300 124M262 142L254 118M262 142L268 112" stroke="${c}" stroke-width="${o ? 7 : 11}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    ${[[240, 134], [230, 138], [262, 152], [262, 172], [284, 122], [292, 128], [256, 126], [267, 122], [250, 156], [274, 144]].map(([x, y]) => `<circle cx="${x - 1}" cy="${y - 1}" r="1.500" fill="${WHITE}"/>`).join('')}
    ${tag(66, 156, 'クラゲ')}${tag(161, 194, 'イソギンチャク')}${tag(264, 194, 'サンゴ')}
    ${cap(18, 'みんな「しほう」を もつ なかま')}<g class="lb">${T(160, 236, 'しほうどうぶつ 7600しゅ あまり', 14)}</g>`);

  add('jfb-two', '320 244', 'くちを うえに むけて くっつく ポリプと、くちを したに むけて ただよう クラゲ', `
    ${sea(244)}${bub([[158, 84], [150, 112, 2.5], [306, 150], [18, 60]])}
    <path d="M0 194Q20 176 76 174T166 200Q230 214 320 206V244H0Z" fill="#7d8d96"/><path d="M0 214Q80 196 170 214T320 218V244H0Z" fill="#647580"/><path d="M28 188Q50 179 74 179" stroke="#a9b6bc" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${rep(8, i => `<path d="M${62 + i * 8} 108Q${44 + i * 13} 92 ${30 + i * 17} ${74 + Math.abs(i - 3.5) * 5}" stroke="${i % 2 ? '#e9b9a2' : '#f0cbb8'}" stroke-width="3.600" fill="none" stroke-linecap="round"/>`)}
    <path d="M60 108Q66 140 80 178Q90 184 100 178Q114 140 120 108Z" fill="#e8b39b"/><path d="M104 108H120Q114 140 100 178Q96 181 91 181Q104 144 104 108Z" fill="#cf917a"/><path d="M72 122Q76 142 84 162" stroke="#f7d9c9" stroke-width="4" stroke-linecap="round" fill="none"/>
    <ellipse cx="90" cy="108" rx="30" ry="8" fill="#f3cdb9"/><ellipse cx="90" cy="107" rx="11" ry="3.600" fill="#a95f4e"/>
    ${jelly(236, 104, 1.5, { arms: 0, ten: 30 })}
    <path d="M222 106Q224 122 214 140Q226 138 230 128H242Q246 138 258 140Q248 122 250 106Z" fill="#e6f1f4"/><path d="M240 106H250Q248 122 258 140Q246 138 242 128Z" fill="#bdd6e2"/><ellipse cx="236" cy="128" rx="6.500" ry="3" fill="#a95f4e"/>
    ${arrow(90, 34, 0, 44, '#f0c98a', 9)}${arrow(236, 182, 180, 36, '#f0c98a', 9)}
    ${tag(136, 56, 'くちは うえ', 93, 106)}${tag(277, 170, 'くちは した', 238, 129, 11.5)}
    ${tag(90, 210, 'ポリプ', null, null, 14)}${tag(236, 210, 'クラゲ', null, null, 14)}`);

  add('jfb-jelly', '320 236', 'かさは かんてんの ような しつで ほねが ない。なかに たべものを まわす くだと、たまごや せいしを つくる ところが ある', `
    ${sea(236, '#467aa0', '#3a678c')}${bub([[20, 120], [304, 130], [296, 152, 2.5]])}
    ${jelly(160, 150, 2.5, { rings: false, ten: 14, arms: 20 })}
    <path d="M70 140C72 84 112 46 160 46S248 84 250 140Q160 160 70 140Z" fill="#eef7f8" opacity=".55"/>
    <path d="M160 100V146M150 98Q128 104 120 145M170 98Q192 104 200 145M142 92Q104 98 88 142M178 92Q216 98 232 142M132 108Q112 122 104 144M188 108Q208 122 216 144" stroke="#e09d62" stroke-width="3.200" fill="none" stroke-linecap="round"/><path d="M84 142Q160 156 236 142" stroke="#e09d62" stroke-width="3.200" fill="none" stroke-linecap="round"/>
    <ellipse cx="160" cy="90" rx="26" ry="12" fill="#f2d2ae" stroke="#e09d62" stroke-width="2.500"/>
    ${[[122, 84, -24], [198, 84, 24]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-14 6Q-14 -8 0 -8T14 6" stroke="#b592c4" stroke-width="10" fill="none" stroke-linecap="round"/>${[[-13, 4], [-10, -4], [0, -8], [10, -4], [13, 4]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2" fill="#f1e4f4"/>`).join('')}</g>`).join('')}
    ${tag(86, 18, 'たまごや せいしを つくる', 116, 78)}${tag(276, 60, 'くだ', 224, 124)}${tag(272, 206, 'ほねは ない')}${cap(216, 'かんてんの ような かさ', 13, 120)}`);

  add('jfb-mouth', '320 256', 'くちは かさの したの まんなか。プランクトンを たべ、こうもんが ないので たべのこしも くちから だす', `
    ${sea(256)}${bub([[24, 60], [300, 70], [290, 92, 2.5]])}
    ${jelly(160, 104, 1.95, { arms: 0, rings: false, ten: 22 })}
    <path d="M120 72Q160 44 200 72Q204 88 172 92V134H148V92Q116 88 120 72Z" fill="#f2d2ae"/><path d="M186 62Q200 68 201 78Q200 90 172 92V134H164V88Q190 84 186 62Z" fill="#dfb288"/>
    <path d="M142 104Q140 124 130 146Q144 146 150 137H170Q176 146 190 146Q180 124 178 104Z" fill="#e6f1f4"/><path d="M168 104H178Q180 124 190 146Q176 146 170 137Z" fill="#bdd6e2"/><path d="M150 100h20v34h-20z" fill="#f2d2ae"/><ellipse cx="160" cy="136" rx="11" ry="4.500" fill="#a95f4e"/>
    ${[[144, 72], [160, 66], [176, 74], [160, 82]].map(([x, y], i) => plank(x, y, i)).join('')}
    <path d="M84 186Q128 184 148 152" stroke="#8fd0a0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M155 141L140 150L153 158Z" fill="#8fd0a0"/>
    <path d="M172 150Q190 182 226 184" stroke="#e0b08a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M237 185L224 176V192Z" fill="#e0b08a"/>
    ${[[30, 172], [46, 156], [66, 166], [40, 190], [62, 184], [82, 152], [96, 172], [20, 148]].map(([x, y], i) => plank(x, y, i)).join('')}
    ${[[246, 178], [256, 190], [268, 176], [284, 188], [278, 166]].map(([x, y]) => `<path d="M${x - 3} ${y}l2 -3l4 1l1 3l-4 3z" fill="#b89a7a"/>`).join('')}
    ${tag(222, 130, 'くち', 164, 137)}${tag(262, 38, 'い の へや', 190, 72)}${tag(56, 208, 'プランクトン')}${tag(248, 208, 'のこりも くちから')}
    ${dt(160, 236, 'くちは 1つで、でぐちも かねる', 13)}`);

  add('jfb-four', '320 240', 'ミズクラゲを うえから みると、よっつの はなびらの ような もようが ある。これは い', `
    ${bg(240, '#5a93b5')}<path d="M0 40q40 -14 80 0t80 0t80 0t80 0M0 206q40 -14 80 0t80 0t80 0t80 0M0 122q40 -14 80 0t80 0t80 0t80 0" stroke="#8dbbd3" stroke-width="3" fill="none" opacity=".6"/>
    <ellipse cx="164" cy="122" rx="86" ry="84" fill="#3f7394" opacity=".5"/>
    <path d="${rep(48, i => { const a = i * Math.PI / 24, f = v => v.toFixed(1); return `M${f(152 + 78 * Math.cos(a))} ${f(110 + 78 * Math.sin(a))}L${f(152 + 88 * Math.cos(a + 0.05))} ${f(110 + 88 * Math.sin(a + 0.05))}`; })}" stroke="${TN}" stroke-width="1.700" stroke-linecap="round"/>
    <circle cx="152" cy="110" r="80" fill="${BS}"/><circle cx="150" cy="108" r="76" fill="${B}"/><circle cx="152" cy="110" r="50" fill="#e6f2f5"/>
    <path d="${rep(16, i => { const a = (i + 0.5) * Math.PI / 8, f = v => v.toFixed(1); return `M${f(152 + 46 * Math.cos(a))} ${f(110 + 46 * Math.sin(a))}L${f(152 + 72 * Math.cos(a))} ${f(110 + 72 * Math.sin(a))}`; })}" stroke="${BS}" stroke-width="2" stroke-linecap="round"/>
    ${[45, 135, 225, 315].map(r => `<g transform="translate(152 110) rotate(${r}) translate(25 0)"><ellipse rx="17" ry="15" fill="${PU}"/><path d="M-10 -10A16 14 0 1 1 -10 10" fill="none" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/><path d="M-6 -7A10 9 0 1 1 -6 7" fill="none" stroke="#a88fc0" stroke-width="2.400" stroke-linecap="round"/></g>`).join('')}
    <path d="M92 76Q102 54 124 44" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${tag(272, 40, 'よっつの い', 180, 84)}${tag(46, 24, 'うえから')}${cap(222, 'よっつの わっかは「い」')}`);

  {
    // しんけいの あみ：かさの 上に ならべた 点を むすぶ
    const rows = [[60, 5, 38], [82, 6, 62], [106, 7, 78], [130, 8, 86]], pt = rows.map(([y, n, w], r) => rep(n, i => `${(160 - w + (2 * w * i) / (n - 1) + ((i * 7 + r * 5) % 5 - 2) * 1.6).toFixed(1)},${y + ((i * 5 + r * 3) % 7 - 3) * 1.4 + Math.abs(i - (n - 1) / 2) * 2.2 * (3 - r) / 2} `).trim().split(' ').map(q => q.split(',').map(Number)));
    let e = '', dots = '';
    pt.forEach((row, r) => row.forEach((p, i) => {
      if (row[i + 1]) e += `M${p[0]} ${p[1].toFixed(1)}L${row[i + 1][0]} ${row[i + 1][1].toFixed(1)}`;
      if (pt[r + 1]) for (const j of [i, i + 1]) e += `M${p[0]} ${p[1].toFixed(1)}L${pt[r + 1][j][0]} ${pt[r + 1][j][1].toFixed(1)}`;
      dots += `<circle cx="${p[0]}" cy="${p[1].toFixed(1)}" r="3.200"/>`;
    }));
    const legs = [95.2, 116.8, 203.2, 224.8].map((x, i) => `M${x} 134V142q${i % 3 ? -7 : 7} 17 0 32t${i < 2 ? -5 : 5} 24`).join('');
    add('jfb-nerve', '320 240', 'クラゲには のうが なく、しんけいの さいぼうが あみの めの ように からだじゅうに ひろがって いる', `
      ${sea(240, '#41719a', '#365f85')}${bub([[24, 168], [300, 150], [34, 146, 2.5]])}
      ${jelly(160, 140, 2.4, { rings: false, ten: 24, arms: 22 })}
      <path d="${e}" stroke="#e09d62" stroke-width="1.900" fill="none" stroke-linecap="round"/><path d="${legs}" stroke="#e09d62" stroke-width="1.900" fill="none" stroke-linecap="round"/><g fill="#d07f3c">${dots}</g>
      <g transform="translate(0 -12)"><circle cx="42" cy="46" r="26" fill="${WHITE}"/><path d="M26 50C20 44 26 34 34 36C36 28 48 28 50 34C60 34 62 46 56 50C56 58 44 58 42 55C36 60 26 58 26 50Z" fill="#e3aab2"/><path d="M34 42q5 -2 7 3M46 38q-2 6 4 8M33 51q5 0 7 -3" stroke="#c47f8a" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M26 30L58 62M58 30L26 62" stroke="#c9634e" stroke-width="4.500" stroke-linecap="round"/></g>
      ${tag(42, 74, 'のうは ない')}${tag(272, 40, 'しんけい', 221.5, 82)}${cap(220, 'しんけいの あみが ひろがる')}`);
  }

  add('jfb-eye', '320 250', 'しょくしゅの つけねに、ひかりを かんじる がんてんと、かたむきを かんじる へいこうきが ある', `
    ${sea(250, '#5a93b5', '#41719a', '#bcdbe6')}${bub([[18, 150], [30, 170, 2.5]])}
    ${jelly(66, 82, 1.15, { rot: -10, ten: 30 })}
    <circle cx="93" cy="79" r="11" fill="none" stroke="#f2cf6b" stroke-width="2.600"/><path d="M102 72L166 40M101 87L152 188" stroke="#f2cf6b" stroke-width="1.800"/>
    <clipPath id="f-jfb-eye-x"><circle cx="214" cy="120" r="88"/></clipPath><circle cx="214" cy="120" r="92" fill="#f2cf6b"/><circle cx="214" cy="120" r="88" fill="#3f6b93"/>
    <g clip-path="url(#f-jfb-eye-x)"><path d="M150 130Q154 170 146 214M182 138Q188 176 180 214M250 138Q246 176 254 214M282 130Q276 170 286 214" stroke="${TN}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M120 20H310V120Q296 146 276 132Q262 150 240 136Q228 118 216 118T192 136Q170 150 156 132Q136 146 120 120Z" fill="${B}"/><path d="M120 104Q136 130 156 116Q170 134 192 120Q204 102 216 102T240 120Q262 134 276 116Q296 130 310 104V120Q296 146 276 132Q262 150 240 136Q228 118 216 118T192 136Q170 150 156 132Q136 146 120 120Z" fill="${BS}"/>
    <path d="M140 60Q210 36 290 62" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M206 114H226V134Q228 154 216 156T204 134Z" fill="#f2d2ae"/><path d="M218 114H226V134Q228 154 216 156Q221 140 218 114Z" fill="#dfb288"/><circle cx="215" cy="124" r="6" fill="#b8503c"/><circle cx="213" cy="122" r="2" fill="#f0b0a6"/><circle cx="216" cy="145" r="7" fill="#fbf1d9"/>${[[214, 147], [218, 148], [216, 144]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#8f7aa8"/>`).join('')}</g>
    ${tag(238, 76, 'がんてん（ひかり）', 215, 124)}${tag(228, 186, 'へいこうき（かたむき）', 216, 147)}${tag(52, 142, 'しょくしゅ', 60, 108)}
    ${cap(234, 'かさの ふちに めの ような ところ', 12.5)}`);

  const flow = (y, x0 = 176, x1 = 292) => `<path d="M${x0} ${y}q${(x1 - x0) / 8} -9 ${(x1 - x0) / 4} 0t${(x1 - x0) / 4} 0t${(x1 - x0) / 4} 0t${(x1 - x0) / 4} 0" stroke="#a9d3e2" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${x1 + 13} ${y + 1}L${x1 - 2} ${y - 9}V${y + 10}Z" fill="#a9d3e2"/>`;
  add('jfb-swim', '320 236', 'かさを ひらいたり とじたり して すこし およぐが、ほとんどは しおの ながれに はこばれる', `
    ${sea(236)}${bub([[20, 40], [150, 176, 3]])}
    ${jelly(58, 150, 1, { ten: 26 })}${jelly(130, 110, 1, { k: 0.68, h: 1.18, ten: 30 })}
    ${arrow(130, 28, 0, 14, '#f0c98a', 7)}<path d="M84 98L96 88" stroke="#f0c98a" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>
    ${flow(62)}${flow(106)}${flow(150)}
    ${jelly(204, 100, 0.4, { ten: 26, rot: 14 })}${jelly(252, 146, 0.48, { ten: 26, rot: 12 })}${jelly(266, 96, 0.32, { ten: 26, rot: 14 })}
    ${tag(58, 196, 'ひらく')}${tag(130, 172, 'とじる')}${tag(240, 32, 'しおの ながれ')}${cap(218, 'およげるのは すこし', 13, 190)}`);

  add('jfb-big', '320 262', 'エチゼンクラゲは かさの ちょっけいが 1メートル、おもさが 150キロを こえる ものも いる。おとなと くらべる', `
    ${sea(262, '#3f7f94', '#336b80', '#7fb3c0')}${bub([[262, 32, 4], [272, 18, 3], [22, 96], [300, 150, 3]])}
    <path d="M0 238Q90 226 180 238T320 232V262H0Z" fill="#8a8f7a"/>
    <path d="${rep(11, i => `M${74 + i * 10} 112q${i % 2 ? 7 : -7} 30 0 58t${i < 5 ? -5 : 5} 46`)}" stroke="#dcb8ac" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${[[88, -4], [104, -1], [120, 2], [134, 5]].map(([x, b]) => `<path d="M${x} 110Q${x - 6 + b} 132 ${x + b} 150Q${x - 6 + b} 164 ${x + 4 + b} 178Q${x + 16 + b} 164 ${x + 12 + b} 148Q${x + 18} 130 ${x + 14} 110Z" fill="#c98f80"/><path d="M${x + 4} 112Q${x + b} 132 ${x + 5 + b} 150" stroke="#e3b7a6" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M68 112C64 70 90 46 120 46S176 70 172 112q-6.500 8 -13 0q-6.500 8 -13 0q-6.500 8 -13 0q-6.500 8 -13 0q-6.500 8 -13 0q-6.500 8 -13 0q-6.500 8 -13 0q-6.500 8 -13 0Z" fill="#e6cdb9"/><path d="M144 52C166 62 175 84 172 112q-6.500 8 -13 0q-6 7 -12 1C158 92 156 68 144 52Z" fill="#cda892"/><path d="M80 88Q86 68 102 60" stroke="#fbf1e6" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[[112, 66], [130, 72], [96, 84], [118, 90], [140, 94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#f3e2d3"/>`).join('')}
    <path d="M68 34H172M68 28V40M172 28V40" stroke="${WHITE}" stroke-width="2.400" stroke-linecap="round"/><path d="M68 42V108M172 42V108" stroke="${WHITE}" stroke-width="1.200" stroke-dasharray="3 4"/>
    <rect x="231" y="88" width="42" height="44" rx="7" fill="#d9a441"/>${person(252, 226, 4.15, { top: '#3f4a57', bottom: '#33404d', hair: '#33404d' })}
    <rect x="224" y="89" width="56" height="18" rx="8" fill="#e4f3f5" opacity=".6"/><rect x="224" y="89" width="56" height="18" rx="8" fill="none" stroke="#e5b844" stroke-width="4"/><path d="M280 98Q292 92 290 60" stroke="#e5b844" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M228 222H250L246 236H218ZM254 222H276L286 236H258Z" fill="#e5b844"/>
    <g class="lb"><rect x="75" y="8" width="90" height="20" rx="10" fill="${WHITE}"/>${T(120, 22.5, '1メートル', 13)}</g>${tag(252, 184, 'おとな')}
    ${dt(120, 200, '150キロを こえる ものも')}${cap(246, '1メートルの エチゼンクラゲ')}`);

  // うしろむきの 人
  const back = (x, y, s, top, hair, long) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 0Q-12 -20 -5 -23H5Q12 -20 11 0Z" fill="${top}"/><path d="M4 -23H5Q12 -20 11 0H6Q8 -14 4 -23Z" fill="#2a2924" opacity=".15"/><rect x="-2.500" y="-26" width="5" height="5" fill="#e8b993"/><circle cx="-8.400" cy="-31" r="2" fill="#f3cfae"/><circle cx="8.400" cy="-31" r="2" fill="#f3cfae"/><path d="M-9 -31C-9 -45 9 -45 9 -31C9 ${long ? '-18 8 -16 0 -16S-9 -18' : '-25 6 -23 0 -23S-9 -25'} -9 -31Z" fill="${hair}"/><path d="M-5.500 -36Q-3 -39 1 -39" stroke="${WHITE}" stroke-width="1.600" opacity=".3" fill="none" stroke-linecap="round"/></g>`;
  add('jfb-look', '320 250', 'すいぞくかんの すいそうで、ミズクラゲの よっつの わっかと しょくしゅを みる', `
    ${bg(250, '#2f4256')}<rect y="200" width="320" height="50" fill="#25364a"/><rect x="12" y="10" width="296" height="184" rx="16" fill="#1f2d3d"/><rect x="20" y="18" width="280" height="168" rx="10" fill="#3f7fae"/><path d="M20 84Q90 100 160 86T300 90V176Q300 186 290 186H30Q20 186 20 176Z" fill="#356d99"/>
    <path d="M64 18H110L84 186H30ZM206 18H244L280 186H226Z" fill="#8dc3dc" opacity=".22"/>
    ${jelly(138, 100, 1.4, { ten: 24, arms: 30 })}${jelly(258, 122, 0.6, { rot: 14 })}${jelly(48, 148, 0.5, { rot: -10 })}${bub([[210, 40], [218, 58, 2.5], [36, 60]])}
    <path d="M288 26Q292 26 292 32V120" stroke="${WHITE}" stroke-width="3" opacity=".35" fill="none" stroke-linecap="round"/>
    ${back(114, 250, 1.75, '#e5b844', '#5a4334', true)}${back(206, 250, 1.6, '#c9634e', '#6b4a35')}
    <path d="M221 220L234 190" stroke="#c9634e" stroke-width="7" stroke-linecap="round"/><circle cx="235" cy="187" r="4" fill="#f3cfae"/>
    ${tag(240, 34, 'よっつの わっか', 157, 61)}${tag(62, 34, 'かさ', 92, 72)}${tag(212, 152, 'しょくしゅ', 188, 118)}`);

})();
