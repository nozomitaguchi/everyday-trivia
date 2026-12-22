// ものの顔 その2：おうちの なか（ばね〜はみがきこ）。描き方は figures-zz-face01.js と同じ
(() => {
  const { INK, WHITE, bg, shadow, add } = window.AHA_SCENE;
  const face = (id, alt, svg) => add(`cover-${id}`, '320 240', alt, svg);

  // ばね：階段をおりる、わの列
  const coil = Array.from({ length: 21 }, (_, i) => { const t = i / 20, a = Math.PI * (1 - t), x = 160 + 72 * Math.cos(a) , y = 134 - 72 * Math.sin(a) + t * 34; return `<ellipse transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t * 180).toFixed(0)})" rx="31" ry="9"/>`; }).join('');
  face('slinky', 'かいだんを おりる ばねの おもちゃ', `${bg(240, '#f0cf9a')}<path d="M0 158H164V192H320V240H0Z" fill="#c98f5c"/><path d="M0 150H164V160H0ZM164 184H320V194H164Z" fill="#e0ad7a"/><path d="M156 160H164V194H156Z" fill="#a8733f"/>
    ${shadow(90, 152, 40, 5)}${shadow(234, 187, 40, 5)}
    <g fill="none" stroke="#3f698d" stroke-width="5">${coil}</g><g fill="none" stroke="#7fb0d0" stroke-width="2.200">${coil}</g>`);

  const loon = (x, y, r, s, a, b, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 58C-34 40 -48 14 -48 -10C-48 -40 -26 -58 0 -58S48 -40 48 -10C48 14 34 40 0 58Z" fill="${a}"/><path d="M22 -52C40 -42 48 -28 48 -10C48 14 34 40 0 58C-6 55 -12 51 -17 48C22 30 38 -10 22 -52Z" fill="${b}"/><path d="M-32 -12C-32 -28 -24 -38 -12 -42" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-6 66L0 56L6 66Z" fill="${b}"/></g>`;
  face('balloon', 'あかと きいろの ふうせん', `${bg(240, '#a9d0dd')}<path d="M30 60q6 -14 20 -8q8 -14 22 -4q14 0 12 14H32zM232 200q6 -12 18 -7q8 -12 20 -3q14 0 12 12H234z" fill="#fffdf8" opacity=".75"/>
    <path d="M116 156C122 184 150 190 152 224M206 172C200 192 168 198 164 224" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${loon(212, 112, 12, 0.94, '#ecbf4b', '#cf9c2e', '#f8e0a0')}${loon(122, 94, -10, 1.060, '#cf5a4a', '#b04235', '#eb9a8c')}`);

  face('bottle', 'ガラスの びんと ふたの ついた ガラスの いれもの', `${bg(240, '#cbb9d6')}<rect y="186" width="320" height="54" fill="#a48fb5"/>${shadow(116, 206, 44, 7)}${shadow(212, 206, 50, 7)}
    <path d="M100 36H130V74C130 88 150 92 150 114V196Q150 206 140 206H90Q80 206 80 196V114C80 92 100 88 100 74Z" fill="#8cc3b4"/><path d="M130 74C130 88 150 92 150 114V196Q150 206 140 206H124Q136 200 136 188V116C136 96 120 92 120 74V36H130Z" fill="#69a694"/><path d="M80 132H150V206H90Q80 206 80 196Z" fill="#5f9f8c" opacity=".55"/><path d="M90 116C91 106 98 102 104 96" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M90 128V184" stroke="${WHITE}" stroke-width="6" stroke-linecap="round" opacity=".8"/><rect x="96" y="30" width="38" height="12" rx="4" fill="#b7ded2"/>
    <path d="M166 120Q166 108 178 108H246Q258 108 258 120V194Q258 206 246 206H178Q166 206 166 194Z" fill="#dcedf0"/><path d="M172 146H252V192Q252 200 244 200H180Q172 200 172 192Z" fill="#cf5a4a"/><path d="M236 146H252V192Q252 200 244 200H236Z" fill="#b04235"/><path d="M172 146q20 -6 40 0t40 0v8H172z" fill="#dd7a69"/><path d="M178 120V188" stroke="${WHITE}" stroke-width="6" stroke-linecap="round" opacity=".85"/>
    <rect x="162" y="86" width="100" height="24" rx="5" fill="#e5b844"/><path d="M162 98H262V105Q262 110 257 110H167Q162 110 162 105Z" fill="#c99a35"/><path d="M176 88v20M192 88v20M208 88v20M224 88v20M240 88v20" stroke="#b5862a" stroke-width="2"/>`);

  face('piano', 'グランドピアノと いす', `${bg(240, '#d98f78')}<rect y="178" width="320" height="62" fill="#b56a55"/>${shadow(166, 208, 112, 10)}
    <path d="M104 96L232 30Q262 40 268 96Z" fill="#2f3336"/><path d="M116 96L230 38Q252 48 257 96Z" fill="#4a5054"/><path d="M214 96L226 44" stroke="#c9cdd0" stroke-width="3"/>
    <path d="M92 150H108L104 206H96ZM246 150H262L258 206H250ZM176 150H188L186 198H178Z" fill="#23272a"/>
    <path d="M70 100H270Q282 104 282 122V146Q282 156 272 156H82Q70 156 70 146Z" fill="#2f3336"/><path d="M96 96H272Q278 98 279 106H92Z" fill="#e8c25c"/><path d="M70 108H282V114H70Z" fill="#454b4f"/>
    <path d="M56 122H164V140H56Z" fill="${WHITE}"/><path d="M56 136H164V146Q164 150 160 150H60Q56 150 56 146Z" fill="#23272a"/>${[...Array(11)].map((_, i) => `<path d="M${65.800 + i * 9.820} 122V136" stroke="#b9b6aa" stroke-width="1.200"/>`).join('')}${[0, 1, 3, 4, 5, 7, 8, 10].map(i => `<rect x="${62.800 + i * 9.820}" y="122" width="6" height="8.500" fill="#23272a"/>`).join('')}
    <rect x="56" y="112" width="10" height="26" rx="2" fill="#2f3336"/>
    <path d="M174 154V178M168 180h12M178 180h12" stroke="#e8c25c" stroke-width="4" stroke-linecap="round"/>
    <path d="M64 188V212M120 188V212" stroke="#23272a" stroke-width="7" stroke-linecap="round"/><rect x="54" y="174" width="76" height="17" rx="7" fill="#7c2f2a"/><path d="M61 174H123Q130 174 130 181H54Q54 174 61 174Z" fill="#99423b"/>`);

  face('tissue', 'ティッシュの はこ', `${bg(240, '#bcd6b8')}<rect y="176" width="320" height="64" fill="#8fb58c"/>${shadow(162, 204, 116, 11)}
    <path d="M58 116L98 88H262L236 116Z" fill="#8fb6d3"/><path d="M236 116L262 88V172L236 204Z" fill="#3f698d"/><rect x="58" y="116" width="178" height="88" fill="#6a98bd"/>
    <ellipse cx="160" cy="102" rx="54" ry="8.500" fill="#33566f"/>
    <path d="M112 102C104 80 118 74 114 50C132 54 136 40 152 32C160 44 178 36 194 48C192 66 212 76 206 102Q160 114 112 102Z" fill="${WHITE}"/><path d="M152 32C150 56 162 74 154 108Q180 109 206 102C212 76 192 66 194 48C186 60 188 78 180 92C180 70 166 52 152 32Z" fill="#e4e2da"/><path d="M114 50C126 62 124 82 132 100" stroke="#e4e2da" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${[[88, 146], [128, 172], [168, 144], [206, 174]].map(([x, y]) => `<g fill="${WHITE}">${[0, 72, 144, 216, 288].map(r => `<ellipse transform="translate(${x} ${y}) rotate(${r})" cy="-8.500" rx="5.500" ry="7"/>`).join('')}<circle cx="${x}" cy="${y}" r="4.500" fill="#f0cf73"/></g>`).join('')}`);

  face('eraser', 'つかいかけの けしゴムと けしくず', `${bg(240, '#f3dfa6')}<path d="M40 56L284 40L296 202L52 220Z" fill="${WHITE}"/><path d="M70 92C86 70 96 74 96 92S110 112 122 90S146 78 146 98" stroke="#5b5a52" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M150 104C160 112 170 100 180 96" stroke="#c9c6ba" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="1 10"/>
    <path d="M118 172L222 122L268 148L168 204Z" fill="#2a2924" opacity=".13"/>
    <g transform="translate(182 134) rotate(-24)"><path d="M-66 -24Q-66 -32 -58 -32H-8V28H-52Q-66 28 -66 10Z" fill="#f2c3b6"/><path d="M-66 8H-8V28H-52Q-66 28 -66 10Z" fill="#dca394"/><path d="M-26 -34H64Q72 -34 72 -26V22Q72 30 64 30H-26Z" fill="#4f7fa8"/><path d="M-26 8H72V22Q72 30 64 30H-26Z" fill="#3f698d"/><path d="M-26 -34H72V-20H-26Z" fill="#cf5a4a"/><path d="M-26 -20H72V-14H-26Z" fill="${WHITE}"/></g>
    ${[[84, 172, 10], [104, 186, -30], [122, 170, 40], [92, 198, -10], [138, 196, 20], [112, 204, 60]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-8 0q5 -6 9 -1t8 -2" stroke="#8b887e" stroke-width="4.500" fill="none" stroke-linecap="round"/>`).join('')}`);

  const cray = (x, c, d, h, tip = 1) => `<g transform="translate(${x} ${134 - h})">${tip ? `<path d="M5 20L10 2Q14 -2 18 2L23 20Z" fill="${c}"/><path d="M17 1L23 20H17Z" fill="${d}"/>` : `<path d="M3 20V8Q14 3 25 8V20Z" fill="${c}"/>`}<rect y="18" width="28" height="110" rx="2" fill="${c}"/><path d="M20 18H28V128H20Z" fill="${d}"/><path d="M0 30H28M0 36H28" stroke="${WHITE}" stroke-width="2.500" opacity=".75"/></g>`;
  face('crayon', 'はこに ならんだ いろとりどりの クレヨン', `${bg(240, '#9fc7bd')}${shadow(160, 208, 112, 9)}<path d="M54 118H266V150H54Z" fill="#a98638"/>
    ${cray(64, '#cf5a4a', '#b04235', 74)}${cray(97, '#e39a55', '#c47c38', 82)}${cray(130, '#ecbf4b', '#cf9c2e', 64, 0)}${cray(163, '#4f9a74', '#3a7d5b', 84)}${cray(196, '#6a98bd', '#4a7598', 72)}${cray(229, '#8f83bf', '#7065a1', 80)}
    <path d="M50 134H270V196Q270 208 258 208H62Q50 208 50 196Z" fill="#f0cf73"/><path d="M50 184H270V196Q270 208 258 208H62Q50 208 50 196Z" fill="#d9ae45"/><path d="M50 134H270V142H50Z" fill="#f8e2a0"/><path d="M86 176C98 152 112 156 110 170S128 184 138 164S160 156 158 172S178 184 190 164S212 158 226 168" stroke="#cf5a4a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

  const tube = (x, y, r, c, d) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-22 -62H22L17 26H-17Z" fill="#f4f1e6"/><path d="M8 -62H22L17 26H6Z" fill="#d9d5c7"/><path d="M-20.500 -36H20.500L18.500 0H-18.500Z" fill="${c}"/><path d="M8 -36H20.500L18.500 0H7Z" fill="${d}"/><rect x="-24" y="-70" width="48" height="10" rx="2" fill="#c9c5b7"/><path d="M-17 26H17L9 36H-9Z" fill="#c9c5b7"/><rect x="-7" y="35" width="14" height="9" fill="#9da5a8"/></g>`;
  face('paint', 'えのぐの チューブと ふで', `${bg(240, '#efe6d3')}<path d="M36 178C30 146 82 140 104 160S150 138 176 158S240 140 264 160S286 210 236 212S174 200 148 212S48 220 36 178Z" fill="${WHITE}"/>
    <path d="M62 180C58 166 78 158 92 166S116 176 104 188S68 196 62 180Z" fill="#cf5a4a"/><path d="M134 184C132 170 150 164 162 170S184 180 172 192S138 198 134 184Z" fill="#ecbf4b"/><path d="M206 178C204 166 222 160 236 166S254 178 244 190S210 194 206 178Z" fill="#6a98bd"/><path d="M72 176q6 -6 14 -4M144 180q5 -6 12 -4M216 175q6 -5 13 -3" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>
    ${tube(98, 104, 16, '#cf5a4a', '#b04235')}${tube(160, 112, 2, '#ecbf4b', '#cf9c2e')}${tube(222, 104, -14, '#6a98bd', '#4a7598')}`);

  face('paper', 'かさなった かみと かみひこうき', `${bg(240, '#7fa8c4')}<path d="M56 176L186 212L276 170L146 138Z" fill="#2a2924" opacity=".14"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M50 ${170 - i * 6}L180 ${204 - i * 6}L272 ${162 - i * 6}V${157 - i * 6}L142 ${126 - i * 6}L50 ${165 - i * 6}Z" fill="${i % 2 ? '#e4e0d3' : '#f6f2e6'}"/>`).join('')}<path d="M50 141L180 175L272 133L142 102Z" fill="${WHITE}"/>
    <path d="M84 142L172 165M104 134L192 157M124 126L200 146" stroke="#d5d9da" stroke-width="3" stroke-linecap="round"/>
    <path d="M58 86q26 26 56 8" stroke="${WHITE}" stroke-width="3" stroke-dasharray="7 8" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M262 36L122 74L164 90Z" fill="${WHITE}"/><path d="M262 36L164 90L172 122L190 100Z" fill="#cfd9dd"/><path d="M262 36L190 100L226 114Z" fill="#f2efe4"/><path d="M172 122L190 100L200 104Z" fill="#a9b9c0"/>`);

  face('plate', 'あおい もようの おさら', `${bg(240, '#d9a066')}<path d="M0 78H320M0 162H320" stroke="#c68c52" stroke-width="3"/>${`<circle cx="166" cy="130" r="92" fill="#2a2924" opacity=".14"/>`}
    <circle cx="160" cy="120" r="92" fill="${WHITE}"/><path d="M225 55A92 92 0 0 1 95 185A98 98 0 0 0 225 55Z" fill="#e2dfd4"/><circle cx="160" cy="120" r="80" fill="none" stroke="#4f7fa8" stroke-width="5"/>
    ${[...Array(16)].map((_, i) => `<ellipse transform="rotate(${i * 22.500} 160 120)" cx="160" cy="49" rx="4" ry="7" fill="#6a98bd"/>`).join('')}
    <circle cx="160" cy="120" r="59" fill="#f1efe6"/><circle cx="160" cy="122" r="56" fill="${WHITE}"/>
    ${[0, 72, 144, 216, 288].map(r => `<path transform="rotate(${r} 160 120)" d="M160 114C142 104 146 80 160 78S178 104 160 114Z" fill="#4f7fa8"/><path transform="rotate(${r} 160 120)" d="M160 108V90" stroke="#cfe3ea" stroke-width="3" stroke-linecap="round"/>`).join('')}<circle cx="160" cy="120" r="8" fill="#ecbf4b"/>`);

  const cup = (x, y, s, c, d, e) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M36 -34Q66 -38 64 -10T30 18" fill="none" stroke="${d}" stroke-width="10"/><path d="M-44 -50H44L34 44Q33 52 24 52H-24Q-33 52 -34 44Z" fill="${c}"/><path d="M18 -50H44L34 44Q33 52 24 52H6Q16 0 18 -50Z" fill="${d}"/><ellipse cy="-50" rx="44" ry="10" fill="${e}"/><ellipse cy="-49" rx="37" ry="7" fill="${d}"/><path d="M-32 -30L-26 28" stroke="${WHITE}" stroke-width="6" stroke-linecap="round" opacity=".65"/></g>`;
  face('melamine-cup', 'いろちがいの メラミンの コップ', `${bg(240, '#f0c4b4')}<rect y="172" width="320" height="68" fill="#d99c88"/>${shadow(116, 204, 56, 8)}${shadow(214, 206, 50, 8)}
    ${cup(108, 142, 1.150, '#6db39a', '#4a917a', '#a9d6c6')}${cup(210, 156, 0.950, '#ecbf4b', '#cf9c2e', '#f8e0a0')}<path d="M104 134l5 10 11 1 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -1z" fill="${WHITE}" opacity=".9"/>`);

  face('toothpaste', 'はみがきこと はブラシ', `${bg(240, '#a7d3cf')}<path d="M52 118L232 66L252 104L70 158Z" fill="#2a2924" opacity=".1"/>
    <g transform="translate(150 92) rotate(-15)"><path d="M-102 -30H-92V30H-102Z" fill="#c9d3d5"/><path d="M-92 -30L62 -20Q70 -18 70 0T62 20L-92 30Z" fill="${WHITE}"/><path d="M-92 10L68 8Q67 18 62 20L-92 30Z" fill="#dcdfda"/><path d="M-78 -29L10 -23.500L-14 25L-78 29Z" fill="#4f7fa8"/><path d="M10 -23.500L28 -22.300L4 23.800L-14 25Z" fill="#cf5a4a"/><path d="M-64 -8H-20M-64 6H-34" stroke="${WHITE}" stroke-width="6" stroke-linecap="round"/><rect x="69" y="-13" width="26" height="26" rx="3" fill="#cf5a4a"/><path d="M75 -13V13M82 -13V13M89 -13V13" stroke="#a83d31" stroke-width="2.500"/></g>
    <g transform="translate(160 178) rotate(5)"><path d="M-104 8H56Q104 8 108 16T56 24H-104Q-112 24 -112 16T-104 8Z" fill="#2a2924" opacity=".1"/><path d="M-104 0H40Q70 -2 88 -2Q106 -2 106 6T88 14Q70 14 40 14H-104Q-112 14 -112 7T-104 0Z" fill="#ecbf4b"/><path d="M-104 9H100Q96 14 88 14H-104Q-110 14 -111 9Z" fill="#cf9c2e"/><path d="M58 -20H100V-1H58Z" fill="${WHITE}"/><path d="M65 -20V-1M72 -20V-1M79 -20V-1M86 -20V-1M93 -20V-1" stroke="#c3d5d8" stroke-width="2.500"/><path d="M58 -20C54 -30 66 -34 72 -30C76 -38 90 -36 90 -29C100 -32 104 -24 99 -20Z" fill="#6db7c4"/><path d="M66 -26q6 -4 10 -1" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`);
})();
