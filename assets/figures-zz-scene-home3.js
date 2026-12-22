// 場面の図：おうちのなか その3（けしゴム・クレヨン・メラミン・ビニール・ゴム・ばんそうこう・コンセント・ふうせん）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, plant, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#e0b088';
  const planks = (h, c = '#d9b98f', d = '#cba87a') => `${bg(h, c)}<path d="M0 46H320M0 112H320M0 178H320M0 244H320M90 46v66M230 112v66M60 178v66" stroke="${d}" stroke-width="2"/>`;
  // にぎった手。原点は指のまんなか、うでは左から
  const fist = (x, y, rot, s, c, flip = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * flip} ${s})"><path d="M-90 -15H-34V15H-90Z" fill="${c}"/><path d="M-40 -16h9v32h-9z" fill="${WHITE}" opacity=".45"/><path d="M-32 -11H-10V12H-32Z" fill="${SD}"/><rect x="-22" y="-18" width="32" height="37" rx="13" fill="${SK}"/>${[0, 1, 2, 3].map(i => `<rect x="-7" y="${-17.5 + i * 9}" width="${[20, 22, 21, 17][i]}" height="9" rx="4.500" fill="${SK}" stroke="${SD}" stroke-width="1"/>`).join('')}</g>`;
  // まるい拡大図
  const lens = (id, x, y, r, back, inner) => `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x + 2}" cy="${y + 3}" r="${r + 4}" fill="#2a2924" opacity=".14"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><g clip-path="url(#${id})"><circle cx="${x}" cy="${y}" r="${r}" fill="${back}"/>${inner}</g>`;

  // けしゴム
  const crumb = (x, y, r, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-9 2q4 -8 8 -2t9 -2" stroke="#8d8d8a" stroke-width="5" fill="none" stroke-linecap="round"/><path transform="translate(${x} ${y - 1}) rotate(${r}) scale(${s})" d="M-8 1q4 -8 8 -2" stroke="#b9b8b3" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  add('eraser-basics', '320 236', 'けしゴムで えんぴつの せんを けして いる。けしくずが でて いる', `
    ${planks(236)}
    <path d="M22 34L296 24L306 200L30 212Z" fill="#2a2924" opacity=".13"/><path d="M18 28L292 18L302 194L26 206Z" fill="${WHITE}"/>
    <path d="M21 72L295 62M23 112L297 102M25 152L299 142" stroke="#cfe0e8" stroke-width="1.500"/>
    <path d="M118 126L176 98L262 94L268 122L176 134Z" fill="#eceae4"/>
    <path d="M40 128q8 -34 17 -2t17 -2t17 -2t17 -2t16 -3" stroke="#4a4844" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M127 126q8 -30 17 -2t17 -2t17 -2" stroke="#4a4844" stroke-width="4" fill="none" stroke-linecap="round" opacity=".2"/>
    <g transform="translate(164 122) rotate(-24)"><path d="M4 18H150V30H14Z" fill="#2a2924" opacity=".12"/>
    <path d="M8 -22H60V22H8Q-2 22 -2 12V-10Q-2 -22 8 -22Z" fill="#f7f5ef"/><path d="M-2 6H60V22H8Q-2 22 -2 12Z" fill="#dcd9d0"/><path d="M-2 12Q-2 22 8 22H22Q8 16 4 -4Q-2 0 -2 12Z" fill="#77756f"/>
    <rect x="40" y="-24" width="92" height="48" rx="2" fill="#6a98bd"/><path d="M40 -24H132V-14H40Z" fill="#8fb6d3"/><rect x="40" y="-7" width="92" height="14" fill="${WHITE}"/><path d="M40 13H132V24H40Z" fill="#4f7fa8"/>
    <path d="M150 -34H230V40H150Z" fill="#c9634e"/><path d="M150 -34h9v74h-9z" fill="#d98472"/>
    <path d="M152 -28C136 -36 120 -35 104 -31L72 -25C63 -23 63 -12 72 -12L106 -15C112 -6 112 8 106 15L82 14C72 14 71 26 80 28L112 33C126 36 140 36 152 34Z" fill="${SK}"/><path d="M106 -15C112 -6 112 8 106 15" stroke="${SD}" stroke-width="2" fill="none"/><path d="M76 -25Q68 -22 72 -14L84 -15Q82 -21 86 -27Z" fill="#f9e0c8"/></g>
    ${crumb(112, 156, 10)}${crumb(140, 168, -20, 0.8)}${crumb(164, 158, 30, 0.9)}${crumb(92, 144, -30, 0.7)}${crumb(186, 172, 0, 0.7)}
    ${tag(70, 78, 'えんぴつの せん', 74, 116)}${tag(236, 184, 'けしくず', 164, 159)}${tag(150, 44, 'けしゴム', 196, 92)}
    ${T(160, 226, 'えんぴつの せんを けす どうぐ', 13)}`);

  // クレヨン：いろの こな＋ろう → クレヨン
  const grains = [...Array(34)].map((_, i) => { const a = (i * 37) % 64 - 32, k = 1 - Math.abs(a) / 36; return `<circle cx="${60 + a}" cy="${(98 - ((i * 17) % 11) / 11 * 34 * k).toFixed(1)}" r="1.700" fill="${i % 3 ? '#a84c39' : '#e59a8a'}"/>`; }).join('');
  add('crayon-basics', '320 240', 'クレヨンは、いろのこな（がんりょう）を、ろうでねりかためたぼう', `
    ${planks(240, '#dcc39b', '#cfb187')}
    ${shadow(62, 118, 50, 8)}<path d="M20 100C28 86 40 60 58 60S92 84 100 100Z" fill="#c9634e"/><path d="M28 100C38 86 44 64 58 60C52 76 52 90 56 100Z" fill="#d98472"/>${grains}
    <path d="M12 98H108Q104 118 82 118H38Q16 118 12 98Z" fill="#8fb6d3"/><path d="M12 98H108L107 103H13Z" fill="#cde2e8"/><path d="M84 103H107Q102 118 82 118H70Q82 114 84 103Z" fill="#6a98bd"/>
    <path d="M124 82v20M114 92h20" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>
    ${shadow(184, 117, 40, 7)}<path d="M150 78L166 66H222L212 78Z" fill="#fffaf0"/><path d="M150 78H212V116H150Z" fill="#f3ead2"/><path d="M212 78L222 66V104L212 116Z" fill="#dccfae"/><path d="M156 84h26" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    ${arrow(262, 132, 135, 20, '#c97f3e', 9)}
    <path d="M96 156L312 146L318 240H88Z" fill="#2a2924" opacity=".1"/><path d="M92 152L306 142L312 240H86Z" fill="${WHITE}"/>
    <path d="M110 214q8 -36 18 -8t18 -4t18 -6t14 -4" stroke="#c9634e" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 210q8 -32 18 -6t18 -4t18 -6" stroke="${WHITE}" stroke-width="1.300" stroke-dasharray="2 5" fill="none"/>
    <path d="M186 200L302 174L304 184L194 208Z" fill="#2a2924" opacity=".13"/>
    <g transform="translate(178 192) rotate(-14)"><path d="M0 -4Q3 -6 16 -12H120V12H16Q3 6 0 4Z" fill="#c9634e"/><path d="M0 -4Q3 -6 16 -12H120V-6H16Z" fill="#e08a78"/><path d="M14 11L16 12H120V6H16Z" fill="#a84c39"/><rect x="34" y="-12.500" width="76" height="25" fill="#f0e2b0"/><path d="M34 6H110V12.500H34Z" fill="#d9c78c"/><path d="M42 -12.500v25M102 -12.500v25" stroke="#c9634e" stroke-width="3"/><path d="M56 0q5 -7 10 0t10 0t10 0" stroke="#c9634e" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>
    ${tag(60, 36, 'いろの こな', 60, 70)}${tag(188, 36, 'ろう', 188, 72)}${tag(262, 220, 'クレヨン', 246, 176)}${T(60, 136, '（がんりょう）', 12)}`);

  // メラミンの コップ
  const cup = (x, y, s, c = ['#e3aab2', '#f2ccd1', '#c98a94']) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M32 -58c26 -2 26 40 -4 40" stroke="${c[2]}" stroke-width="8" fill="none"/><path d="M-36 -72H36L28 0Q27 5 20 5H-20Q-27 5 -28 0Z" fill="${c[0]}"/><path d="M14 -72H36L28 0Q27 5 20 5H4Q14 -30 14 -72Z" fill="${c[2]}" opacity=".6"/><ellipse cy="-72" rx="36" ry="8" fill="${c[1]}"/><ellipse cy="-71" rx="31" ry="5.500" fill="${c[2]}"/><path d="M-28 -58L-23 -8" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" opacity=".85"/></g>`;
  const dots = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) dots.push([172 + c * 24 + (r % 2) * 12, 32 + r * 21]);
  const flames = x => [-20, 0, 20].map(d => `<path d="M${x + d} 262q-5 -4 0 -7t0 -8" stroke="#d9704f" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('');
  add('melamine-cup', '320 296', 'メラミンのコップは、かたくてつやつや。ふつうのプラスチックは、ねつでとける。メラミンはねつでかたまり、もうとけない', `
    ${room(296, 128, '#dfe9dc', '#d8bd97')}<path d="M0 168H320V296H0Z" fill="#f3e6d6"/><rect y="164" width="320" height="5" fill="#b99b76"/>
    <path d="M80 100L212 34V134Z" fill="${WHITE}" opacity=".6"/>${shadow(80, 143, 46, 7)}${cup(76, 138, 1.1)}<circle cx="70" cy="100" r="15" fill="#f0cf73"/><circle cx="60" cy="87" r="5.500" fill="#f0cf73"/><circle cx="80" cy="87" r="5.500" fill="#f0cf73"/><circle cx="65" cy="99" r="1.600" fill="${INK}"/><circle cx="75" cy="99" r="1.600" fill="${INK}"/><path d="M66 105q4 4 8 0" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/>
    ${lens('melamine-cup-n', 232, 84, 50, '#fbeef0', `<path d="${dots.map(([x, y]) => `M${x} ${y}h24M${x} ${y}l12 21M${x} ${y}l-12 21`).join('')}" stroke="#c98a94" stroke-width="3"/>${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="#4f9a74"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="2" fill="#a9d3bb"/>`).join('')}`)}
    ${tag(76, 24, 'メラミンの コップ')}${tag(68, 156, 'かたい・つやつや')}${tag(232, 154, 'なかは あみの め')}
    <path d="M160 180V288" stroke="#d9c4a2" stroke-width="2" stroke-dasharray="4 4"/>
    <rect x="40" y="262" width="80" height="6" rx="3" fill="#6f7f88"/><rect x="200" y="262" width="80" height="6" rx="3" fill="#6f7f88"/>${flames(80)}${flames(240)}<path d="M42 243H118M202 243H278" stroke="#8d9ca4" stroke-width="3" stroke-linecap="round"/>
    <path d="M56 206C62 202 90 200 98 207C106 214 94 222 100 230C104 236 118 235 114 241H44C40 235 58 236 60 228C62 220 50 212 56 206Z" fill="#8fb6d3"/><path d="M60 207C68 204 88 203 94 208C88 212 68 213 60 207Z" fill="#4f7fa8"/><path d="M104 241q-1 9 3 9t3 -9z" fill="#8fb6d3"/><path d="M64 217q-1 8 -2 12" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    ${cup(238, 239, 0.52)}
    ${T(80, 190, 'ふつうの プラスチック', 12)}${T(240, 190, 'メラミン', 12)}${T(80, 285, 'ねつで とける', 13)}${T(240, 285, 'ねつで かたまる', 13)}`);

  // ビニール：へやの なかと そとに ある 5つ
  add('vinyl-basics', '320 262', 'うきわ、けしゴム、ビニールテープ、でんきのコード、はいいろのパイプ。みんなえんかビニルでできている', `
    ${bg(262, '#dcebee')}${cloud(276, 28, 0.8)}<path d="M176 196H320V262H176Z" fill="#8fb583"/><path d="M176 208Q240 198 320 206V196H176Z" fill="#a9c79a"/>
    <rect width="168" height="262" fill="#f3e6d6"/><rect y="218" width="168" height="44" fill="#d8bd97"/><rect y="214" width="168" height="5" fill="${WHITE}"/>
    <rect x="164" width="34" height="262" fill="#efe3cc"/><path d="M164 0h6v262h-6z" fill="#d9c4a2"/><path d="M170 34h28M170 74h28M170 114h28M170 154h28M170 194h28M170 234h28" stroke="#dccba9" stroke-width="2"/>
    <path d="M184 0V214" stroke="#77868d" stroke-width="16"/><path d="M182 0V214" stroke="#a3afb4" stroke-width="12"/><path d="M179 0V214" stroke="#c9d1d4" stroke-width="3"/><path d="M174 58h20v12h-20zM174 150h20v12h-20zM174 206h20v12h-20z" fill="#8d9ca4"/>
    <rect x="8" y="128" width="136" height="9" rx="2" fill="#b0835a"/><path d="M18 137v90M134 137v90" stroke="#9a6f49" stroke-width="7"/>
    <path d="M124 124V84" stroke="#5d6c75" stroke-width="4"/><path d="M102 88L114 60H134L146 88Z" fill="#e5b844"/><path d="M102 88L114 60H121L114 88Z" fill="#f0cf73"/><rect x="110" y="122" width="28" height="6" rx="3" fill="#5d6c75"/>
    <path d="M137 126C152 126 150 140 148 156C146 184 96 158 90 184C88 194 78 194 62 194" stroke="#8f6fb0" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="M137 125C152 125 149 140 147 156" stroke="#b79bd0" stroke-width="1.800" fill="none"/>
    <rect x="34" y="180" width="18" height="28" rx="3" fill="${WHITE}"/><rect x="48" y="187" width="16" height="14" rx="3" fill="#8f6fb0"/>
    <g transform="translate(36 116) rotate(-8)"><rect x="-22" y="-9" width="44" height="21" rx="4" fill="#f7f5ef"/><rect x="-6" y="-10" width="30" height="23" rx="2" fill="#6a98bd"/><rect x="-6" y="-3" width="30" height="8" fill="${WHITE}"/></g>
    <ellipse cx="82" cy="112" rx="17" ry="16" fill="#b04a38"/><ellipse cx="79" cy="112" rx="17" ry="16" fill="#d06b57"/><ellipse cx="79" cy="112" rx="9" ry="8.500" fill="#efe3cc"/><ellipse cx="79" cy="112" rx="6.500" ry="6" fill="#f3e6d6"/>
    <ellipse cx="262" cy="232" rx="54" ry="20" fill="#4f7fa8"/><ellipse cx="262" cy="224" rx="54" ry="19" fill="#6a98bd"/><ellipse cx="262" cy="223" rx="46" ry="14" fill="#a9d3e4"/><path d="M226 222q8 -4 16 0M278 231q8 -4 16 0" stroke="${WHITE}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="262" cy="216" rx="30" ry="12" fill="none" stroke="#a84c39" stroke-width="13"/><ellipse cx="262" cy="213" rx="30" ry="12" fill="none" stroke="#d06b57" stroke-width="13"/><ellipse cx="262" cy="213" rx="30" ry="12" fill="none" stroke="${WHITE}" stroke-width="13" stroke-dasharray="17 17.500"/><path d="M238 205q10 -7 22 -7" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".7"/>
    ${tag(40, 78, 'けしゴム', 38, 110)}${tag(66, 40, 'ビニールテープ', 83, 98)}${tag(60, 160, 'コードの そと', 108, 170)}${tag(254, 96, 'はいいろの パイプ', 187, 110)}${tag(270, 172, 'うきわ', 270, 201)}
    ${T(82, 250, 'みんな えんかビニル', 13)}`);

  // ゴム
  const coil = (x, y, k, c) => { let d = ''; for (let i = 0; i <= 44; i++) { const t = i / 44 * Math.PI * 2; const px = x + 15 * Math.sin(2 * t + k) + 7 * Math.sin(5 * t + k), py = y + 14 * Math.cos(3 * t + k * 2) + 6 * Math.sin(4 * t); d += `${i ? 'L' : 'M'}${px.toFixed(0)} ${py.toFixed(0)}`; } return `<path d="${d}" stroke="${c}" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`; };
  const CH = ['#c97f3e', '#5f9f7f', '#6a98bd', '#c9634e'];
  add('rubber-basics', '320 290', 'わゴムはひっぱるとなんばいにものびて、はなすともとにもどる。なかではながいくさりがまるまったり、のびたりしている', `
    ${bg(290, '#dfe9dc')}<path d="M0 214H320V290H0Z" fill="#a9c6cf"/><path d="M0 211H320V216H0Z" fill="#fffaf0"/>
    <path d="M30 84H172V92H30Z" fill="#b0835a"/><path d="M44 92v10M158 92v10" stroke="#9a6f49" stroke-width="7"/>
    <path d="M104 66L240 18V94Z" fill="${WHITE}" opacity=".65"/><path d="M196 242L222 170L296 184Z" fill="${WHITE}" opacity=".65"/>
    ${shadow(82, 84, 36, 4)}<ellipse cx="82" cy="68" rx="32" ry="15" fill="none" stroke="#a8763a" stroke-width="6"/><ellipse cx="82" cy="66.500" rx="32" ry="15" fill="none" stroke="#d3a04e" stroke-width="4"/>
    ${lens('rubber-basics-a', 260, 56, 44, '#fbf1d9', coil(238, 39, 0, CH[0]) + coil(282, 43, 1.3, CH[1]) + coil(244, 79, 2.4, CH[2]) + coil(282, 81, 3.6, CH[3]))}
    ${lens('rubber-basics-b', 260, 156, 44, '#fbf1d9', CH.map((c, i) => `<path d="M210 ${130 + i * 17}q12 ${i % 2 ? 5 : -5} 25 0t25 0t25 0t25 0" stroke="${c}" stroke-width="3" fill="none"/>`).join(''))}
    <path d="M40 243H280M40 257H280" stroke="#a8763a" stroke-width="5"/><path d="M40 242H280M40 256H280" stroke="#e3b566" stroke-width="3"/>
    ${fist(30, 250, 0, 0.95, '#6a98bd')}${fist(290, 250, 0, 0.95, '#6a98bd', -1)}
    ${arrow(24, 186, 180, 42, '#e09d62', 9)}${arrow(120, 134, 0, 42, '#5f9f7f', 9)}
    ${T(39, 154, 'ひっぱると', 12, '', 'start')}${T(39, 172, 'のびる', 12, '', 'start')}${T(134, 154, 'はなすと', 12, '', 'start')}${T(134, 172, 'もどる', 12, '', 'start')}
    ${tag(82, 30, 'わゴム', 82, 52)}${T(160, 281, 'なかは ながい くさり', 13)}`);

  // ばんそうこう
  add('bandage-basics', '320 262', 'ばんそうこうは、ねばねばのテープのまんなかにパッドをのせ、つかうまではくりしでまもった、きずをおおってまもるもの', `
    ${room(262, 122, '#f3e6d6', '#a9c4b4')}
    <path d="M206 0H320V118H206Z" fill="#ead8c2"/>
    <path d="M226 60H298V120H226Z" fill="#fffaf0"/><path d="M226 104H298V120H226Z" fill="#e3ddd0"/><path d="M222 54H302V68H222Z" fill="#efe7d8"/><path d="M250 54V46H274V54" stroke="#b9b1a0" stroke-width="5" fill="none"/><path d="M262 76v22M251 87h22" stroke="#4f9a74" stroke-width="7"/>
    <path d="M0 26H64C84 26 96 40 96 58V122H52V74H0Z" fill="${SK}"/><path d="M52 74H0V66H44Q60 66 60 82V122H52Z" fill="${SD}"/><path d="M0 18H34V82H0Z" fill="#4f6f8c"/><path d="M28 18h6v64h-6z" fill="#6f90ad"/>
    <g transform="translate(80 44) rotate(48)"><rect x="-29" y="-9" width="58" height="19" rx="9.500" fill="#c99b68"/><rect x="-29" y="-10" width="58" height="19" rx="9.500" fill="#dfb685"/><rect x="-10" y="-9" width="20" height="17" rx="2" fill="#ecca9f"/><path d="M-21 -4v.1M-16 2v.1M21 -4v.1M16 2v.1" stroke="#c99b68" stroke-width="2" stroke-linecap="round"/></g>
    <path d="M40 206L250 160Q276 158 280 178Q282 194 264 200L66 244Q42 246 36 228Q34 212 40 206Z" fill="#2a2924" opacity=".12"/>
    <g transform="translate(158 190) rotate(-11)"><rect x="-116" y="-27" width="232" height="56" rx="27" fill="#c99b68"/><rect x="-116" y="-29" width="232" height="55" rx="27" fill="#e8c9a0"/><path d="M-90 -23H90" stroke="#f6e2c6" stroke-width="4" stroke-linecap="round"/>
    <rect x="-34" y="-20" width="68" height="40" rx="4" fill="#cfc8b8"/><rect x="-34" y="-23" width="68" height="40" rx="4" fill="${WHITE}"/><path d="M-26 -15h52M-26 -7h52M-26 1h52M-26 9h52M-20 -19v32M-7 -19v32M6 -19v32M19 -19v32" stroke="#e6e1d5" stroke-width="1.300"/>
    <path d="M34 -31H114Q124 -31 124 -20V20Q124 30 114 30H34Z" fill="#f4f8f8"/><path d="M34 -31C24 -36 18 -48 26 -58C40 -48 60 -46 78 -50C72 -40 70 -34 74 -31Z" fill="#cfdde1"/><path d="M34 -31C28 -36 24 -46 26 -58C36 -46 46 -38 74 -31Z" fill="#e4edef"/></g>
    ${tag(154, 88, 'きずを おおって まもる', 92, 56)}
    ${tag(40, 162, 'テープ', 72, 200)}${tag(132, 148, 'パッド', 146, 184)}${tag(272, 134, 'はくりし', 246, 164)}
    ${T(160, 252, '（きゅうきゅう ばんそうこう）', 12.5)}`);

  // コンセント：かべを ななめから。かべの むき h、てまえへ でる むき n
  const W = (x, y, s) => `<g transform="matrix(.8 -.2 0 1 ${x} ${y})">${s}</g>`, N = (x, y, s) => `<g transform="matrix(.94 .24 0 1 ${x} ${y})">${s}</g>`;
  const blade = (x, y) => N(x, y, `<rect x="-46" y="0" width="48" height="24" rx="2" fill="#c99a4a"/><rect x="-46" y="0" width="48" height="6" rx="2" fill="#ecc985"/><circle cx="-36" cy="12" r="3.500" fill="#8a6a35"/>`);
  add('outlet-basics', '320 262', 'かべのコンセントにはほそいあながふたつ。プラグのいた2まいをさしこむと、かべのなかのでんせんとつながる', `
    ${bg(262, '#f3e6d6')}<path d="M0 236L320 156V262H0Z" fill="#d0ab7c"/><path d="M70 262L320 200M196 262L320 231" stroke="#bf9867" stroke-width="2"/><path d="M0 220L320 140V156L0 236Z" fill="${WHITE}"/><path d="M0 234L320 154V158L0 238Z" fill="#b99b76"/>
    ${W(28, 24, `<path d="M0 6L14 0L30 8L52 1L78 9L98 3L104 20L99 40L105 62L88 72H8L-3 52L4 30Z" fill="#8a7258"/><path d="M8 14L100 12V66H10Z" fill="#6f5b46"/><path d="M4 4H20V70H4Z" fill="#b99b76"/><path d="M4 4H9V70H4Z" fill="#cfb48c"/><path d="M56 2V84" stroke="#4a4f52" stroke-width="15"/><path d="M52 2V84" stroke="#c9634e" stroke-width="5"/><path d="M60 2V84" stroke="#e8e4da" stroke-width="5"/>`)}
    ${W(32, 98, `<rect x="6" y="7" width="86" height="106" rx="11" fill="#2a2924" opacity=".13"/><rect x="3" y="2" width="86" height="106" rx="11" fill="#cfc8b8"/><rect width="86" height="106" rx="11" fill="#fffdf8"/><rect x="13" y="16" width="60" height="74" rx="8" fill="#ece7db"/><rect x="26" y="36" width="8" height="34" rx="1.500" fill="#3f3a36"/><rect x="52" y="39" width="8" height="28" rx="1.500" fill="#3f3a36"/>`)}
    <path d="M262 184C300 196 316 214 296 230S238 236 216 262" stroke="#8d8a80" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M262 182C300 194 314 213 294 228S236 234 213 262" stroke="#f1eee4" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${blade(212, 150)}${blade(191, 156)}
    <path d="M182 144L226 133L274 145L230 156Z" fill="#fffdf8"/><path d="M182 144L230 156V200L182 188Z" fill="#e6e1d5"/><path d="M230 156L274 145V189L230 200Z" fill="#cbc4b4"/><path d="M194 156v28M203 158v28M212 160v28" stroke="#cbc4b4" stroke-width="2.500"/>
    ${arrow(116, 172, -76, 16, '#e09d62', 9)}
    ${tag(216, 34, 'かべの なかの でんせん', 78, 48)}${tag(58, 240, 'コンセント', 48, 186)}${tag(226, 100, 'プラグの いた 2まい', 168, 154)}${tag(176, 72, 'ほそい あな ふたつ', 78, 138, 11.5)}`);

  // ふうせん
  const armUp = (c, d, hx, hy) => `<path d="M6 -21.500L8.600 -13.500" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="${SK}"/><path d="${d}" stroke="${c}" stroke-width="3.600" fill="none" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="2" fill="${SK}"/>`;
  add('balloon-basics', '320 270', 'ふくらませる まえの ちいさな ふうせんと、ふくらませた おおきな ふうせん', `
    ${room(270, 206, '#f8efdc', '#d8bd97')}
    <path d="M0 12Q80 44 160 14T320 12" stroke="#b99b76" stroke-width="2" fill="none"/>${[[24, 21], [62, 28], [104, 27], [146, 18]].map(([x, y], i) => `<path d="M${x - 10} ${y - 1}h20l-10 18z" fill="${['#8fb583', '#e5b844', '#8fb6d3', '#e3aab2'][i]}"/>`).join('')}
    <ellipse cx="160" cy="232" rx="142" ry="17" fill="#8fb6d3"/><ellipse cx="160" cy="230" rx="126" ry="12" fill="#a9cfe0"/>
    ${shadow(72, 234, 24)}${shadow(204, 234, 24)}
    ${person(72, 234, 2.3, { top: '#5f9f7f', bottom: '#5a5f70', arm: armUp('#5f9f7f', 'M-6 -21.500L-13 -17', -14, -17) })}
    <path d="M36 195C32 186 24 176 24 160C24 149 30 145 36 145S48 149 48 160C48 176 43 186 40 195Z" fill="#b04a38"/><path d="M33 180C29 172 28 162 30 155C31 151 35 150 36 153C34 162 35 172 36 180Z" fill="#cf6d59"/><path d="M33 194h10v5h-10z" fill="#8e3b30"/><circle cx="40" cy="196" r="4.500" fill="${SK}"/>
    ${arrow(152, 142, 90, 28, '#e09d62', 10)}
    ${person(204, 234, 2.3, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35', arm: `<path d="M-6 -21.500L-8.600 -13.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SK}"/><path d="M6 -21.500L16 -25.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/>` })}
    <path d="M249 160C240 140 206 122 206 82C206 46 228 24 256 24S306 46 306 82C306 122 266 140 254 160Z" fill="#d98472"/><path d="M254 160C262 140 294 120 294 78C294 54 284 38 272 27C292 32 306 52 306 82C306 122 266 140 254 160Z" fill="#c9634e"/><ellipse cx="232" cy="62" rx="9" ry="17" transform="rotate(18 232 62)" fill="${WHITE}" opacity=".6"/>
    <path d="M247 159h9l3 13q-8 4 -14 0z" fill="#b04a38"/><circle cx="250" cy="170" r="5" fill="${SK}"/>
    ${T(160, 263, 'ぷうっと ふくらむ', 13)}`);
})();
