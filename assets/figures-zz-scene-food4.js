// 場面の図：たべものの「きほん」（なっとう・さとう・いちご・たまご・パン）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, add } = window.AHA_SCENE;

  // なっとう：上から だいず＋なっとうきん、下へ はっこうして なっとう
  const bean = (x, y, r = 0, c = '#e3c07e', d = '#c59b55') => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="12" ry="9.500" fill="${d}"/><ellipse cx="-1" cy="-1.200" rx="10.600" ry="7.900" fill="${c}"/><path d="M-6 -4Q-3 -6.500 1 -6" stroke="${WHITE}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
  const nb = (x, y, r) => bean(x, y, r, '#c08a4a', '#96652f');
  const germ = (x, y, r, c = '#6fae7c') => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-13" y="-5" width="26" height="10" rx="5" fill="#4f8f63"/><rect x="-13" y="-5" width="25" height="7.500" rx="3.700" fill="${c}"/></g>`;
  add('natto-basics', '320 286', 'なっとうは、だいずを なっとうきんで はっこうさせた たべもの', `
    ${bg(286, '#d8bd97')}<path d="M0 96H320M0 192H320" stroke="#c9ab82" stroke-width="2"/><rect y="150" width="320" height="136" fill="#7fa08c"/><path d="M0 150H320V156H0Z" fill="#94b3a0"/>
    ${shadow(82, 102, 56, 9)}<path d="M22 58H142Q140 104 104 104H60Q24 104 22 58Z" fill="#4f7fa8"/><path d="M142 58Q140 104 104 104H84Q122 98 124 58Z" fill="#3f6b91"/><ellipse cx="82" cy="58" rx="60" ry="17" fill="#8fb6d3"/><ellipse cx="82" cy="59" rx="53" ry="13" fill="#3f6b91"/>
    ${[[46, 56, 10], [64, 50, -20], [84, 48, 15], [104, 50, -10], [120, 57, 20], [56, 64, -8], [76, 62, 12], [97, 63, -18], [112, 66, 6], [86, 70, 0], [66, 71, 10]].map(a => bean(...a)).join('')}
    <path d="M160 58v20M150 68h20" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="238" cy="68" r="50" fill="#5d6c75"/><circle cx="238" cy="68" r="44" fill="#eef5ea"/><path d="M275 100L298 130" stroke="#8a6449" stroke-width="12" stroke-linecap="round"/>
    ${germ(222, 44, -18)}${germ(254, 54, 28)}${germ(216, 72, 40)}${germ(242, 78, -12)}${germ(264, 82, -50)}${germ(226, 96, 8)}
    ${arrow(160, 172, 180, 34, '#e09d62', 11)}
    ${shadow(160, 258, 92, 9)}<path d="M76 216H244L236 252Q235 258 228 258H92Q85 258 84 252Z" fill="#f4f0e4"/><path d="M220 216H244L236 252Q235 258 228 258H206Q220 250 220 216Z" fill="#d9d2c0"/>
    ${[[98, 212, 10], [118, 208, -15], [138, 206, 12], [160, 205, -8], [182, 206, 18], [203, 208, -12], [222, 212, 6]].map(a => nb(...a)).join('')}<path d="M128 206Q152 190 262 178M146 206Q168 192 262 178M172 206Q196 196 262 178M196 208Q220 200 262 180M214 210Q236 202 262 180" stroke="#f6edcf" stroke-width="1.700" fill="none" stroke-linecap="round"/>
    ${[[106, 219, -8], [128, 218, 14], [150, 217, -12], [172, 218, 10], [194, 218, -16], [214, 219, 8]].map(a => nb(...a)).join('')}
    <path d="M72 220H248V227Q248 229 246 229H74Q72 229 72 227Z" fill="${WHITE}"/>${[104, 128, 152, 176, 200].map(x => `<path d="M${x} 236V250" stroke="#dcd5c3" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <path d="M252 184L320 142" stroke="#a84c39" stroke-width="6" stroke-linecap="round"/>${nb(262, 176, -20)}${nb(254, 184, 14)}<path d="M250 176L320 128" stroke="#c9634e" stroke-width="6" stroke-linecap="round"/>
    ${tag(82, 124, 'だいず', null, null, 13)}${tag(222, 130, 'なっとうきん', null, null, 13)}${tag(98, 172, 'はっこうさせる', null, null, 13)}${tag(160, 272, 'なっとう', null, null, 13)}`);

  // さとう：左は南の島のさとうきび、右は北海道のてんさい。まんなかに砂糖
  const cane = (x, h, k = 1) => { let s = ''; for (let i = 0; i < 5; i++) { const y = 154 - (i + 1) * h; s += `<rect x="${x - 6}" y="${y}" width="12" height="${h - 1.5}" rx="2.500" fill="${i % 2 ? '#a5b765' : '#b4c474'}"/><path d="M${x + 2} ${y}H${x + 3.500}Q${x + 6} ${y} ${x + 6} ${y + 2.500}V${y + h - 4}Q${x + 6} ${y + h - 1.500} ${x + 3.500} ${y + h - 1.500}H${x + 2}Z" fill="#8a9e4e"/>`; } const t = 156 - 5 * h; return s + `<path d="M${x} ${t}Q${x - 14 * k} ${t - 30} ${x - 36 * k} ${t - 8}Q${x - 16 * k} ${t - 18} ${x} ${t}ZM${x} ${t}Q${x + 12 * k} ${t - 32} ${x + 36 * k} ${t - 14}Q${x + 14 * k} ${t - 20} ${x} ${t}Z" fill="#4f9a74"/><path d="M${x} ${t}Q${x - 10} ${t - 34} ${x - 18} ${t - 38}Q${x} ${t - 30} ${x + 3} ${t}ZM${x} ${t}Q${x + 2} ${t - 36} ${x + 14} ${t - 42}Q${x + 10} ${t - 24} ${x + 3} ${t}Z" fill="#6fb082"/>`; };
  const beet = (x, y) => `<g transform="translate(${x} ${y})">${[[-46, 0.9], [44, 0.9], [-20, 1.100], [22, 1.100], [0, 1.200]].map(([r, s], i) => `<g transform="rotate(${r}) scale(${s})"><path d="M0 -2C-13 -16 -11 -34 0 -42C11 -34 13 -16 0 -2Z" fill="${i > 1 ? '#5f9f6a' : '#4a8758'}"/><path d="M0 0V-34" stroke="#cfe0a8" stroke-width="2" stroke-linecap="round"/></g>`).join('')}<path d="M-19 4Q-16 -6 0 -6T19 4C21 24 8 34 2 58Q0 62 -2 58C-8 34 -21 24 -19 4Z" fill="#f1e8d4"/><path d="M10 -4Q18 -2 19 4C21 24 8 34 2 58Q0 62 -1 60C0 34 14 24 10 -4Z" fill="#d3c4a2"/><path d="M-13 12q5 3 10 2M-8 24q5 3 9 2" stroke="#c9b993" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>`;
  add('sugar-basics', '320 296', 'さとうの もとは、さとうきびと てんさい。さとうきびは かごしまや おきなわ、てんさいは ほっかいどうで そだつ', `
    ${bg(296, '#cfe8ee')}<rect x="160" width="160" height="200" fill="#dfe8ee"/>${sun(24, 56, 11)}${cloud(196, 66, 0.7)}
    <rect y="104" width="160" height="50" fill="#6fb3c4"/><path d="M8 118h20M50 112h16M112 116h22M134 128h16M86 126h14" stroke="#d7eef2" stroke-width="2.400" stroke-linecap="round"/><path d="M0 140Q80 130 160 142V160H0Z" fill="#a9c79a"/>
    <path d="M160 116L196 82L216 100L248 70L290 104L320 90V154H160Z" fill="#9db3bf"/><path d="M196 82L186 91.500L195 96L204 89ZM248 70L234 83L246 90L262 81.500Z" fill="${WHITE}"/><path d="M160 130Q240 116 320 130V160H160Z" fill="#8fb583"/>
    <path d="M0 154H160V214H0Z" fill="#b5795a"/><path d="M0 154H160V161H0Z" fill="#8f5c43"/><path d="M160 154H320V214H160Z" fill="#8a6a50"/><path d="M160 154H320V161H160Z" fill="#6d523d"/><rect x="158" width="4" height="214" fill="${WHITE}"/>
    ${cane(28, 13)}${cane(122, 13.5)}${cane(52, 15)}${cane(98, 15.5)}${cane(75, 17)}
    <path d="M28 158l-6 10M28 158l5 11M52 158l-5 11M52 158l6 10M75 158v12M75 158l-7 9M98 158l-5 11M98 158l7 10M120 158l-6 10M120 158l5 11" stroke="#e3c9a4" stroke-width="1.600" stroke-linecap="round"/>
    ${beet(212, 145)}${beet(268, 145)}
    <rect y="208" width="320" height="88" fill="#d8bd97"/><rect y="208" width="320" height="6" fill="#ecd9b8"/>
    ${arrow(112, 240, 118, 40, '#e09d62', 9)}${arrow(208, 240, 242, 40, '#e09d62', 9)}
    ${shadow(160, 274, 46, 6)}<path d="M120 246Q138 216 160 215T200 246Z" fill="${WHITE}"/><path d="M166 215Q184 220 200 246H172Q184 230 166 215Z" fill="#dfe3e0"/><path d="M114 245H206Q202 274 178 274H142Q118 274 114 245Z" fill="#c9634e"/><path d="M206 245Q202 274 178 274H164Q190 268 192 245Z" fill="#a84c39"/><path d="M114 245H206L205 250H115Z" fill="#d98472"/>
    ${tag(68, 20, 'かごしま・おきなわ', null, null, 12)}${tag(240, 20, 'ほっかいどう', null, null, 12)}
    ${tag(48, 190, 'さとうきび', 74, 136, 12)}${tag(280, 226, 'てんさい', 268, 176, 12)}${T(160, 290, 'さとう', 13)}`);

  // いちご：畑の低い株。三枚で1組の葉、白い花、赤い実
  const lf = r => `<g transform="rotate(${r})"><path d="M0 0C-7 -2 -14 -8 -15 -14L-18 -17L-16 -21L-17 -26L-13 -28L-11 -33L-6 -33L0 -37L6 -33L11 -33L13 -28L17 -26L16 -21L18 -17L15 -14C14 -8 7 -2 0 0Z" fill="#5f9f6a"/><path d="M0 0C7 -2 14 -8 15 -14L18 -17L16 -21L17 -26L13 -28L11 -33L6 -33L0 -37Z" fill="#4a8758"/><path d="M0 -2V-31M0 -10l-9 -7M0 -10l9 -7M0 -19l-8 -6M0 -19l8 -6" stroke="#86b98a" stroke-width="1.200" fill="none"/></g>`;
  const tri = (x, y, r, s) => `<use href="#strawberry-basics-l" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
  const flo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-9" rx="6.600" ry="7.500" transform="rotate(${r})" fill="${r > 100 && r < 200 ? '#e9e8dd' : WHITE}"/>`).join('')}<circle r="5" fill="#e5b844"/><circle cx="-1.300" cy="-1.300" r="2" fill="#f2d376"/></g>`;
  const berry = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C12 -5 22 1 21 13C19 28 8 38 0 41C-8 38 -19 28 -21 13C-22 1 -12 -5 0 0Z" fill="#d2503f"/><path d="M15 -1Q22 3 21 13C19 28 8 38 0 41Q-5 39 -9 35C10 32 18 18 15 -1Z" fill="#b03c30"/><path d="M-15 8Q-16 14 -13 20" stroke="#eb9a8b" stroke-width="3.500" fill="none" stroke-linecap="round"/>${[[-8, 9], [1, 11], [10, 9], [-5, 18], [5, 19], [13, 17], [-9, 26], [0, 27], [8, 26], [1, 35]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="1.200" ry="1.800" fill="#f0cf73"/>`).join('')}<path d="M0 -6C-3 -3 -12 -6 -17 0C-10 0 -9 4 -7 7Q-3 3 0 8Q3 3 7 7C9 4 10 0 17 0C12 -6 3 -3 0 -6Z" fill="#4a8758"/></g>`;
  add('strawberry-basics', '320 250', 'いちごの かぶ。じめんに はっぱを ひろげる くさで、しろい はなと あかい みが ひくい ところに つく', `<defs><g id="strawberry-basics-l">${lf(-68)}${lf(68)}${lf(0)}</g></defs>
    ${bg(250, '#dcebee')}${sun(286, 36)}${cloud(60, 34, 1)}${cloud(196, 26, 0.7)}
    <path d="M0 96Q90 72 180 90T320 82V160H0Z" fill="#a9c79a"/><path d="M0 116Q160 104 320 116V200H0Z" fill="#b08a62"/>${[[20, 116], [66, 113], [254, 113], [300, 116]].map(([x, y]) => `${tri(x, y, -40, 0.42)}${tri(x, y, 40, 0.42)}${tri(x, y - 2, 0, 0.45)}<circle cx="${x + 9}" cy="${y + 1}" r="3" fill="#d2503f"/><circle cx="${x - 10}" cy="${y}" r="3" fill="${WHITE}"/>`).join('')}
    <path d="M0 172Q160 128 320 172V250H0Z" fill="#a87d55"/><path d="M0 172Q160 128 320 172V182Q160 138 0 182Z" fill="#c69c70"/><path d="M0 218Q160 206 320 218V250H0Z" fill="#8f6946"/>
    ${[[30, 200], [286, 204], [232, 210], [84, 212]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.600" fill="#c3a07a"/>`).join('')}
    <path d="M154 154Q142 176 130 188M158 154Q156 180 150 200M162 154Q164 180 170 198M166 154Q178 172 194 184" stroke="#dcc49c" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M160 152Q124 132 84 138M160 150Q138 118 112 104M160 150Q160 110 158 88M160 150Q184 116 208 104M160 152Q200 130 236 138" stroke="#7fae72" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M160 150Q122 122 100 152M160 150Q196 122 222 154M160 150Q144 116 134 116M160 150Q176 112 186 116" stroke="#9fc48a" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    ${tri(112, 106, -38, 1)}${tri(208, 106, 38, 1)}${tri(158, 92, 0, 1.050)}${tri(84, 140, -78, 0.9)}${tri(236, 140, 78, 0.9)}
    <path d="M150 157Q149 146 154 140H166Q171 146 170 157Q160 162 150 157Z" fill="#7fae72"/><path d="M160 140H166Q171 146 170 157Q165 160 160 159Z" fill="#5f8f58"/>
    ${flo(134, 120, 1)}${flo(186, 122, 1)}
    ${shadow(98, 188, 22, 4)}${berry(100, 154, 0.85, 8)}${shadow(224, 192, 24, 4)}${berry(222, 156, 0.92, -8)}
    ${tag(276, 74, 'はっぱ', 226, 88, 13)}${tag(64, 74, 'はな', 130, 114, 13)}${tag(282, 192, 'み', 230, 176, 13)}
    ${tag(160, 233, 'じめんの ちかくに ひろがる くさ', null, null, 13)}`);

  // たまご：だんめん。左が丸い方。外から、から・外のまく・内のまく・さらさらの白身・ねばる白身・黄身。気室は2枚のまくのあいだ
  const E = 'M-98 0C-98 -46 -62 -77 -14 -77C40 -77 98 -45 98 0C98 45 40 77 -14 77C-62 77 -98 46 -98 0Z';
  const e = (sx, c, a = '') => `<path transform="scale(${sx} ${(1 - (1 - sx) * 1.25).toFixed(4)})" d="${E}" fill="${c}"${a}/>`;
  const cha = 'q4 -7 8 0t8 0t8 0';
  add('egg-basics', '320 276', 'たまごの だんめん。そとから から、2まいの うすい まく、まるい ほうの くうきの へや「きしつ」、2しゅるいの しろみ、カラザ、きみ', `<defs><clipPath id="egg-basics-c"><path transform="scale(.914 .893)" d="${E}"/></clipPath><clipPath id="egg-basics-d"><path transform="scale(.89 .863)" d="${E}"/></clipPath></defs>
    ${room(276, 96, '#dfe9dc', '#c9a27c')}<path d="M0 178H320M0 236H320" stroke="#b58c66" stroke-width="1.800"/>
    <path d="M18 122L292 112L306 240L30 248Z" fill="#6a98bd"/><path d="M27 130L285 121L297 232L38 240Z" fill="none" stroke="#a9cfe0" stroke-width="3"/>
    ${shadow(162, 216, 92, 10, 0.2)}
    <g transform="translate(160 138)">${e(1, '#e2b98d')}<path d="M98 0C98 45 40 77 -14 77C-62 77 -98 46 -98 0C-90 40 -56 66 -14 66C36 66 86 38 98 0Z" fill="#c4936a"/>${e(0.952, '#f0a99b')}${e(0.934, '#fbe6df')}
    <g clip-path="url(#egg-basics-c)"><rect x="-100" y="-90" width="60" height="180" fill="#bfe0ee"/><path d="M110 -90H-58Q-82 0 -58 90H110Z" fill="#d98a86"/></g><g clip-path="url(#egg-basics-d)"><path d="M110 -90H-55.500Q-79 0 -55.500 90H110Z" fill="#f4f6ec"/></g>
    <ellipse cx="8" cy="0" rx="65" ry="51" fill="#dde3c6"/><ellipse cx="5" cy="-4" rx="58" ry="44" fill="#e8ecd6"/>
    <path d="M-49 0${cha}M41 0${cha}" stroke="#b9bd98" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-49 0${cha}M41 0${cha}" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="8" r="34" fill="#e59b2c"/><circle cx="5" cy="-3" r="30.500" fill="#f2b53c"/><path d="M-14 -12Q-8 -22 4 -24" stroke="#fbdf95" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    ${tag(258, 34, 'から', 212, 80.500, 13)}
    <g class="lb"><path d="M92 28L67.500 134M92 28L89.500 134" stroke="${INK}" stroke-width="1.300"/><circle cx="67.500" cy="134" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="89.500" cy="134" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag(92, 28, '2まいの うすい まく')}
    ${tag(34, 200, 'きしつ', 79, 150, 13)}${tag(88, 242, 'カラザ', 122, 137, 13)}${tag(162, 256, 'きみ', 166, 150, 13)}
    <g class="lb"><path d="M246 232L208 166M246 232L230 160" stroke="${INK}" stroke-width="1.300"/><circle cx="208" cy="166" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="230" cy="160" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag(246, 236, '2しゅるいの しろみ')}`);

  // パン：上のたなに材料4つ。下で こねる→ふくらむ→やく→できあがり
  const loaf = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0V-28C-36 -34 -30 -52 -14 -50H22C38 -52 44 -34 32 -28V0Z" fill="#a8703a"/><path d="M-28 0V-28C-40 -34 -34 -52 -18 -50H14C30 -52 36 -34 24 -28V0Z" fill="#c98a4b"/><path d="M-23.500 -4.500V-31C-32 -36 -28 -46.500 -17 -45.500H13C24 -46.500 28 -36 19.500 -31V-4.500Z" fill="#f9ecc9"/>${[[-15, -36, 2.4], [-4, -39, 1.6], [8, -35, 2.2], [-9, -25, 1.8], [3, -26, 2.6], [13, -22, 1.6], [-15, -14, 2.2], [-3, -14, 1.6], [8, -11, 2.2]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * 0.75}" fill="#e6cd96"/>`).join('')}</g>`;
  add('bread-basics', '320 290', 'パンは こむぎこ・みず・イースト・しおを こねて、ふくらませて、やいた たべもの', `
    ${room(290, 222, '#f3e0c6', '#c9a27c')}
    <rect x="14" y="88" width="292" height="8" rx="2" fill="#b0835a"/><rect x="14" y="88" width="292" height="3" fill="#c99f77"/><path d="M30 96h8v10zM290 96h-8v10z" fill="#8a6449"/>
    <path d="M28 28H80L85 84Q85 88 81 88H27Q23 88 23 84Z" fill="#f4ead2"/><path d="M66 28H80L85 84Q85 88 81 88H66Q72 60 66 28Z" fill="#dccba5"/><path d="M26 22H82V32H26Z" fill="#d6c08f"/><path d="M54 78V48M54 56q-8 -1 -8 -8q8 0 8 8q0 -8 8 -8q0 7 -8 8M54 66q-8 -1 -8 -8q8 0 8 8q0 -8 8 -8q0 7 -8 8M54 48q-4 -5 0 -9q4 4 0 9" fill="#d9a441" stroke="#c08a30" stroke-width="1.200"/>
    <path d="M110 38H146L141 84Q141 88 137 88H119Q115 88 115 84Z" fill="#e8f3f5"/><path d="M111.700 53H144.300L141 84Q141 88 137 88H119Q115 88 115 84Z" fill="#8dbbd3"/><ellipse cx="128" cy="53" rx="16.300" ry="3" fill="#b5d6e4"/><path d="M118 44L121 80" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M176 66H220Q218 88 206 88H190Q178 88 176 66Z" fill="#5f9f7f"/><path d="M220 66Q218 88 206 88H200Q210 84 211 66Z" fill="#4a8769"/><path d="M180 66Q188 52 198 52T216 66Z" fill="#cfa869"/>${[[190, 61], [197, 57], [204, 61], [199, 63], [186, 64], [210, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700" fill="#a87f45"/>`).join('')}
    <path d="M250 48H282L285 84Q285 88 281 88H251Q247 88 247 84Z" fill="${WHITE}"/><path d="M274 48H282L285 84Q285 88 281 88H272Q277 68 274 48Z" fill="#d5dfe3"/><path d="M248 49Q248 32 266 32T284 49Z" fill="#c9634e"/>${[[259, 39], [266, 37], [273, 39]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="${WHITE}"/>`).join('')}
    ${arrow(160, 160, 180, 26, '#e09d62', 9)}
    ${shadow(46, 230, 34, 5)}<path d="M14 226C12 210 26 204 40 208C56 200 80 208 78 226Q46 234 14 226Z" fill="#f6e4be"/><path d="M78 226Q46 234 14 226Q50 226 66 208Q79 214 78 226Z" fill="#dcc391"/>
    <path d="M8 168L32 204" stroke="#6a98bd" stroke-width="15" stroke-linecap="round"/><path d="M84 168L60 204" stroke="#6a98bd" stroke-width="15" stroke-linecap="round"/><path d="M25 193L33 206" stroke="#f3cfae" stroke-width="11" stroke-linecap="round"/><path d="M67 193L59 206" stroke="#f3cfae" stroke-width="11" stroke-linecap="round"/><ellipse cx="36" cy="211" rx="9" ry="7" fill="#f3cfae"/><ellipse cx="56" cy="211" rx="9" ry="7" fill="#f3cfae"/><path d="M33 212v5M38 212v5M54 212v5M59 212v5" stroke="#dba981" stroke-width="1.400" stroke-linecap="round"/>
    ${shadow(128, 233, 34, 5)}<path d="M98 206C94 176 114 170 128 170S162 176 158 206Z" fill="#f6e4be"/><path d="M144 173Q162 180 158 206H138Q154 194 144 173Z" fill="#dcc391"/><path d="M108 190Q110 180 119 177" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M92 202H164Q162 234 142 234H114Q94 234 92 202Z" fill="#8fa3ad"/><path d="M164 202Q162 234 142 234H132Q152 228 152 202Z" fill="#6f858f"/><path d="M92 202H164V207H92Z" fill="#c3cfd4"/>
    <rect x="178" y="168" width="62" height="66" rx="5" fill="#5d6c75"/><path d="M232 168H235Q240 168 240 173V229Q240 234 235 234H232Z" fill="#46535a"/><circle cx="188" cy="176" r="2.600" fill="#e5b844"/><circle cx="197" cy="176" r="2.600" fill="${WHITE}"/><rect x="184" y="184" width="46" height="42" rx="3" fill="#f0a65a"/><rect x="184" y="184" width="46" height="8" rx="3" fill="#f8cf7e"/><path d="M190 218V206C184 202 188 194 196 195H217C226 194 230 202 224 206V218Z" fill="#b5763a"/><path d="M184 219H230" stroke="#46535a" stroke-width="2"/>
    ${shadow(282, 232, 32, 5)}${loaf(279, 232, 0.86)}
    ${next(81, 252)}${next(171, 252)}${next(241, 252)}
    ${tag(54, 112, 'こむぎこ')}${tag(128, 112, 'みず')}${tag(198, 112, 'イースト')}${tag(266, 112, 'しお')}
    ${tag(46, 252, 'こねる')}${tag(128, 252, 'ふくらむ')}${tag(208, 252, 'やく')}${tag(280, 252, 'パン')}${T(160, 281, 'パンの できあがり', 13)}`);
})();
