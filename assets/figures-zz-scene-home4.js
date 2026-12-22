// 場面の図：おうちのなか その4（えのぐ・めがね・せんぷうき・ふく・タオル・くつ・じしゃく・じゃぐち）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#e0b088';
  const fist = (x, y, rot, s, c, flip = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * flip} ${s})"><path d="M-150 -15H-34V15H-150Z" fill="${c}"/><path d="M-40 -16h9v32h-9z" fill="${WHITE}" opacity=".45"/><path d="M-32 -11H-10V12H-32Z" fill="${SD}"/><rect x="-22" y="-18" width="32" height="37" rx="13" fill="${SK}"/>${[0, 1, 2, 3].map(i => `<rect x="-7" y="${-17.5 + i * 9}" width="${[20, 22, 21, 17][i]}" height="9" rx="4.500" fill="${SK}" stroke="${SD}" stroke-width="1"/>`).join('')}</g>`;
  const lens = (id, x, y, r, back, inner) => `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x + 2}" cy="${y + 3}" r="${r + 4}" fill="#2a2924" opacity=".14"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><g clip-path="url(#${id})"><circle cx="${x}" cy="${y}" r="${r}" fill="${back}"/>${inner}</g>`;

  // えのぐ
  const pow = [[222, 50], [240, 42], [258, 52], [274, 44], [288, 60], [214, 70], [232, 66], [250, 70], [268, 66], [284, 80], [222, 88], [242, 86], [260, 90], [276, 98], [234, 106], [254, 108]];
  add('paint-basics', '320 252', 'えのぐの チューブから、いろの こなと つなぎが まざった えのぐが でる', `
    ${bg(252, '#d9b98f')}<path d="M0 60H320M0 128H320M0 196H320M120 60v68M60 128v68" stroke="#cba87a" stroke-width="2"/>
    <path d="M24 150C22 122 70 112 140 116C220 118 262 140 258 180C254 218 200 226 130 222C60 220 26 196 24 150Z" fill="#2a2924" opacity=".13"/>
    <path d="M20 146C18 118 66 108 136 112C216 114 258 136 254 176C250 214 196 222 126 218C92 217 88 198 70 192C44 188 22 176 20 146Z" fill="${WHITE}"/><path d="M20 146C22 176 44 184 70 188C90 194 94 213 126 214C196 218 248 210 254 176C250 214 196 222 126 218C92 217 88 198 70 192C44 188 20 180 20 146Z" fill="#ddd8cb"/>
    ${[[52, 142, '#e5b844', '#f3d683'], [112, 192, '#4f9a74', '#86bf9f'], [164, 200, '#6a98bd', '#a3c4dc'], [214, 184, '#8f6fb0', '#b79bd0']].map(([x, y, c, l]) => `<path d="M${x - 19} ${y + 3}Q${x - 18} ${y - 11} ${x} ${y - 11}T${x + 20} ${y + 2}Q${x + 14} ${y + 12} ${x - 2} ${y + 11}T${x - 19} ${y + 3}Z" fill="${c}"/><path d="M${x - 11} ${y - 2}q5 -6 14 -5" stroke="${l}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M136 152L214 42L252 128Z" fill="#fffaf0" opacity=".6"/>
    <path d="M104 142C116 132 150 134 158 148C164 162 146 172 126 170C104 168 94 154 104 142Z" fill="#c9634e"/><path d="M106 138C104 128 116 126 126 132C140 138 152 144 146 154C140 162 118 160 112 152Z" fill="#d98472"/><path d="M118 137q14 3 18 11" stroke="#f0b8ab" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <g transform="translate(116 138) rotate(-128)"><rect x="0" y="-7" width="13" height="14" rx="1.500" fill="#b7bdbf"/><path d="M4 -7v14M8 -7v14" stroke="#8d969a" stroke-width="1.500"/><path d="M12 -10Q16 -20 26 -20L112 -23V23L26 20Q16 20 12 10Z" fill="#dfe4e5"/><path d="M12 2H112V23L26 20Q16 20 12 10Z" fill="#b9c2c5"/><path d="M36 -20L96 -22V22L36 20Z" fill="#c9634e"/><path d="M36 6H96V22L36 20Z" fill="#a84c39"/><rect x="52" y="-9" width="28" height="18" rx="3" fill="${WHITE}"/><rect x="110" y="-25" width="9" height="50" rx="2" fill="#9aa5a9"/></g>
    ${lens('paint-basics-l', 250, 74, 46, '#f7e3bf', `<path d="M204 60q24 -12 46 0t50 0M204 84q24 -12 46 0t50 0M204 106q24 -12 46 0t50 0" stroke="#eecf9a" stroke-width="5" fill="none"/>${pow.map(([x, y], i) => `<path transform="translate(${x} ${y}) rotate(${i * 40})" d="M-6 1L-3 -5L4 -5L6 2L1 6Z" fill="${i % 2 ? '#c9634e' : '#b04a38'}"/><circle cx="${x - 1}" cy="${y - 1}" r="1.800" fill="#e59a8a"/>`).join('')}`)}
    ${tag(152, 24, 'いろの こな', 232, 65)}${tag(276, 146, 'つなぎ', 266, 79)}${tag(154, 60, 'チューブ', 96, 74)}${T(160, 242, 'いろの こなと つなぎが まざって いる', 13)}`);

  // めがね：かけた かお
  add('glasses-basics', '320 252', 'めがね。2まいの レンズを わくで ささえて、めの まえに かける', `
    ${bg(252, '#dfe9dc')}<path d="M0 44H320V52H0ZM0 120H320V128H0Z" fill="#b99b76"/>
    ${[[8, 12, 32, '#c9634e'], [22, 11, 28, '#e5b844'], [35, 14, 34, '#6a98bd'], [51, 10, 26, '#5f9f7f'], [270, 13, 32, '#8f6fb0'], [285, 11, 27, '#e09d62'], [298, 14, 34, '#4f7fa8']].map(([x, w, h, c]) => `<rect x="${x}" y="${44 - h}" width="${w}" height="${h}" rx="1.500" fill="${c}"/>`).join('')}${plant(292, 120)}${[[10, 12, 40, '#6a98bd'], [24, 14, 36, '#d98472']].map(([x, w, h, c]) => `<rect x="${x}" y="${120 - h}" width="${w}" height="${h}" rx="1.500" fill="${c}"/>`).join('')}
    <path d="M62 252C64 220 96 208 134 206H186C224 208 256 220 258 252Z" fill="#6a98bd"/><path d="M136 186H184V210Q160 232 136 210Z" fill="${SD}"/><path d="M130 206Q160 240 190 206L198 208Q162 254 122 208Z" fill="#8fb6d3"/>
    <ellipse cx="78" cy="124" rx="13" ry="18" fill="${SD}"/><ellipse cx="242" cy="124" rx="13" ry="18" fill="${SD}"/>
    <path d="M160 32C214 32 240 68 240 116C240 164 204 200 160 200S80 164 80 116C80 68 106 32 160 32Z" fill="${SK}"/>
    <path d="M78 116C66 54 104 16 160 16S254 54 242 116C234 92 226 80 208 72C190 78 140 78 120 62C108 76 88 84 78 116Z" fill="#6b4a35"/><path d="M104 46C118 32 136 26 156 26" stroke="#8a6449" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M108 87Q122 80 136 86M184 86Q198 80 212 87" stroke="#6b4a35" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="104" cy="156" r="12" fill="#eeb3a6" opacity=".75"/><circle cx="216" cy="156" r="12" fill="#eeb3a6" opacity=".75"/>
    <path d="M154 146Q160 151 166 146" stroke="${SD}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M142 168Q160 184 178 168" stroke="#a84c39" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="122" cy="120" r="7" fill="${INK}"/><circle cx="198" cy="120" r="7" fill="${INK}"/><circle cx="124.500" cy="117" r="2.300" fill="${WHITE}"/><circle cx="200.500" cy="117" r="2.300" fill="${WHITE}"/>
    ${[90, 170].map(x => `<rect x="${x}" y="95" width="60" height="50" rx="22" fill="#cfe9f2" opacity=".28"/><path d="M${x + 10} 118L${x + 26} 101M${x + 14} 128L${x + 22} 120" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".9"/><rect x="${x}" y="97" width="60" height="50" rx="22" fill="none" stroke="#6e4a2e" stroke-width="6" opacity=".25"/><rect x="${x}" y="95" width="60" height="50" rx="22" fill="none" stroke="#a5673a" stroke-width="6.500"/><path d="M${x + 6} 106Q${x + 11} 95 ${x + 24} 95" stroke="#cf9562" stroke-width="2.500" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M150 112Q160 104 170 112" stroke="#a5673a" stroke-width="6.500" fill="none"/><path d="M91 110L76 106M229 110L244 106" stroke="#a5673a" stroke-width="7" stroke-linecap="round"/>
    ${tag(42, 154, 'レンズ', 104, 132)}${tag(278, 160, 'わく', 226, 135)}${T(160, 244, '2まいの レンズと、わく', 13, '#fff')}`);

  // せんぷうき
  const fb = r => `<path transform="rotate(${r})" d="M0 0Q-17 -18 -8 -38Q14 -42 16 -20Q12 -6 0 0Z" fill="#6a98bd"/><path transform="rotate(${r})" d="M0 0Q-17 -18 -8 -38Q-2 -40 2 -39Q-6 -18 0 0Z" fill="#8fb6d3"/>`;
  add('fan-basics', '320 252', 'せんぷうきが まわって、まえに いる こどもに かぜが とどく', `
    ${room(252, 202, '#f8efdc', '#d8bd97')}
    <rect x="126" y="18" width="82" height="80" rx="3" fill="${WHITE}"/><rect x="132" y="24" width="70" height="68" fill="#a9d3e4"/>${sun(186, 42, 8)}<path d="M132 78Q160 66 202 76V92H132Z" fill="#8fb583"/><path d="M167 24V92M132 58H202" stroke="${WHITE}" stroke-width="4"/>
    <ellipse cx="160" cy="226" rx="146" ry="19" fill="#5f9f7f" opacity=".45"/>
    ${shadow(66, 228, 44, 7)}<ellipse cx="64" cy="222" rx="36" ry="9" fill="#8d9ca4"/><ellipse cx="64" cy="218" rx="36" ry="9" fill="#dfe6e8"/><circle cx="54" cy="219" r="3" fill="#c9634e"/><circle cx="65" cy="221" r="3" fill="#6a98bd"/><circle cx="76" cy="219" r="3" fill="#6a98bd"/>
    <path d="M58 134H70V216H58Z" fill="#b7c3c8"/><path d="M58 134H62V216H58Z" fill="#dfe6e8"/><path d="M34 102Q34 88 48 88H78V136H48Q34 136 34 122Z" fill="#c9d3d7"/><path d="M34 116H78V136H48Q34 136 34 122Z" fill="#a3b1b8"/>
    <g transform="translate(84 112) skewY(4) scale(.62 1)"><ellipse cx="-14" rx="57" ry="57" fill="#a3b1b8"/><circle r="56" fill="#eef4f5"/><circle r="56" fill="none" stroke="#8d9ca4" stroke-width="5"/>${[0, 72, 144, 216, 288].map(fb).join('')}
    ${[...Array(20)].map((_, i) => `<path transform="rotate(${i * 18})" d="M0 -12V-54" stroke="${WHITE}" stroke-width="1.600"/>`).join('')}<circle r="34" fill="none" stroke="${WHITE}" stroke-width="1.800"/><circle r="13" fill="#c9634e"/><circle cx="-3" cy="-3" r="7" fill="#d98472"/></g>
    <path d="M58 48A34 40 0 0 1 104 46" stroke="#e09d62" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M113 55L108 40L98 50Z" fill="#e09d62"/>
    ${[[118, 128, 82], [132, 146, 66], [124, 164, 72]].map(([x, y, l]) => `<path d="M${x} ${y}q${l / 4} -10 ${l / 2} 0t${l / 2} 0" stroke="#6a98bd" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x + l - 7} ${y - 9}L${x + l + 7} ${y + 2}L${x + l - 9} ${y + 7}Z" fill="#6a98bd"/>`).join('')}
    ${shadow(250, 230, 28)}<path d="M258 132C280 128 296 138 312 130C308 142 300 146 292 146C300 150 304 154 310 154C298 164 276 164 262 160Z" fill="#6b4a35"/>
    ${person(250, 230, 2.4, { top: '#e5b844', bottom: '#4f6f8c', hair: '#6b4a35' })}
    ${tag(164, 188, 'かぜ')}`);

  // ふく：あみものと おりもの
  const loops = (x0, y0) => { let d = ''; for (let c = -1; c < 6; c++) { const x = x0 + c * 18; d += `M${x - 5} 15C${x + 6} 10 ${x - 6} -6 ${x + 5} -7S${x + 5} 10 ${x + 15} 15`; } return `<defs><g id="clothes-basics-r" fill="none"><path d="${d}" stroke="#9f3f2f" stroke-width="6.500"/><path d="${d}" stroke="#d98472" stroke-width="4.500"/></g></defs>${[5, 4, 3, 2, 1, 0].map(r => `<use href="#clothes-basics-r" y="${y0 + r * 15}"/>`).join('')}`; };
  const weave = (x0, y0) => { let v = '', l = '', a = '', b = ''; for (let c = 0; c < 7; c++) { const x = x0 + c * 14; v += `M${x} ${y0}h10.500v96h-10.500z`; l += `M${x} ${y0}h3.500v96h-3.500z`; } for (let c = 0; c < 8; c += 2) { a += `M${x0 + c * 14 - 3} 0h17v10.500h-17z`; b += `M${x0 + c * 14 - 2} 1h15v3.500h-15z`; } return `<path d="${v}" fill="#4f7fa8"/><path d="${l}" fill="#7ba5c6"/><defs><g id="clothes-basics-y"><path d="${a}" fill="#e2d5b4"/><path d="${b}" fill="#fbf3de"/></g></defs>${[0, 1, 2, 3, 4, 5, 6].map(r => `<use href="#clothes-basics-y" x="${r % 2 * 14 - 14}" y="${y0 + r * 14}"/>`).join('')}`; };
  add('clothes-basics', '320 296', 'ふくの ぬのには、いとの わっかを つなげた あみもの（ティーシャツ）と、たて いとと よこ いとを くんだ おりもの（ジーンズ）が ある', `
    ${bg(296, '#cfe3ea')}${sun(160, 40, 13)}${cloud(28, 54, 0.8)}${cloud(292, 96, 0.8)}<path d="M0 196Q80 182 160 192T320 186V296H0Z" fill="#a9c79a"/><path d="M0 226Q100 214 200 222T320 216V296H0Z" fill="#8fb583"/>
    <path d="M0 22Q160 34 320 22" stroke="#8a7a69" stroke-width="3" fill="none"/>
    <path d="M56 28L36 36L14 62L34 80L46 70V146H112V70L124 80L144 62L122 36L102 28Q80 46 56 28Z" fill="#d98472"/><path d="M102 28L122 36L144 62L124 80L112 70V146H92Q102 90 98 32Z" fill="#c9634e"/><path d="M56 28Q80 46 102 28L107 30Q80 56 51 30Z" fill="#a84c39"/>
    <path d="M204 28H274L284 166H250L240 74L230 166H194Z" fill="#4f7fa8"/><path d="M204 28H216L206 166H194Z" fill="#7ba5c6"/><path d="M240 74V166H230ZM274 28L284 166H270L262 28Z" fill="#3f6789"/><path d="M203 38H275M240 30V60M206 50Q218 50 220 39M272 50Q260 50 258 39" stroke="#e5b844" stroke-width="1.800" fill="none"/><path d="M203 28H275V37H203Z" fill="#3f6789"/>
    ${[[58, 22], [100, 23], [208, 23], [268, 21]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="16" rx="2" fill="#f0cf73"/>`).join('')}
    <path d="M76 116L36 178L124 178ZM244 116L200 178L284 178Z" fill="${WHITE}" opacity=".7"/>
    ${lens('clothes-basics-k', 80, 188, 44, '#fbeee8', loops(36, 146))}
    ${lens('clothes-basics-w', 240, 188, 44, '#eef4f8', weave(194, 142))}
    ${tag(80, 90, 'ティーシャツ')}${tag(240, 58, 'ジーンズ')}
    ${T(80, 256, 'あみもの', 14.5, '', 'middle', 700)}${T(80, 276, 'わっかを つなぐ', 12.5)}${T(240, 256, 'おりもの', 14.5, '', 'middle', 700)}${T(240, 276, 'たてと よこを くむ', 12.5)}`);

  // タオル
  const pile = (n, x, y, s, c, d) => { let o = ''; for (let i = 0; i < n; i++) o += `M${x + i * s} ${y}C${x + i * s - s * 0.55} ${y - 44} ${x + i * s + s * 1.35} ${y - 44} ${x + i * s + s * 0.8} ${y}`; return `<path d="${o}" stroke="${d}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${o}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`; };
  const folded = (y, c, l, d) => `<path d="M22 ${y}Q14 ${y} 14 ${y + 15}T22 ${y + 30}H140Q148 ${y + 26} 146 ${y + 16}Q148 ${y + 4} 140 ${y}Z" fill="${c}"/><path d="M14 ${y + 18}Q15 ${y + 30} 22 ${y + 30}H140Q147 ${y + 27} 146 ${y + 18}Z" fill="${d}"/><path d="M20 ${y + 15}H138" stroke="${d}" stroke-width="2.500"/><path d="M22 ${y + 1}${'q4 -7 8 0m1 0'.repeat(13)}M20 ${y + 9}${'q4 -6 8 0m1 0'.repeat(13)}M22 ${y + 24}${'q4 -6 8 0m1 0'.repeat(13)}" stroke="${l}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  add('towel-basics', '320 214', 'たたんだ ふわふわの タオルと、おおきく みた いとの わ', `
    ${bg(214, '#dcebee')}${[...Array(6)].map((_, i) => `<path d="M0 ${i * 40 + 6}H320M${i * 56 + 20} 0V236" stroke="#cbdfe5" stroke-width="2"/>`).join('')}
    <rect y="174" width="320" height="40" fill="#c9a27c"/><rect y="168" width="320" height="10" fill="#e0bf98"/>
    ${shadow(82, 170, 74, 6)}${folded(138, '#e3aab2', '#f8dfe2', '#cf8f99')}${folded(108, '#8fb6d3', '#dcebf3', '#6f9bbc')}${folded(78, '#f0d9a0', '#fdf3d8', '#d9bb77')}
    <path d="M118 84L196 44L236 150Z" fill="${WHITE}" opacity=".6"/>
    <path d="M280 142L304 176" stroke="#8a6449" stroke-width="12" stroke-linecap="round"/><path d="M278 141L302 175" stroke="#b0835a" stroke-width="8" stroke-linecap="round"/>
    ${lens('towel-basics-l', 238, 90, 62, '#fffaf0', `${pile(6, 180, 88, 23, '#e9cd8a', '#c4a254')}${pile(6, 168, 110, 23, '#f3dfae', '#cfae62')}<path d="M170 108H310V160H170Z" fill="#d9bb77"/><path d="${[0, 1, 2, 3].map(r => `M${174 + (r % 2) * 8} ${113 + r * 11}${'h5m11 0'.repeat(9)}`).join('')}" stroke="#f0d9a0" stroke-width="8" stroke-linecap="round"/>`)}
    <circle cx="238" cy="90" r="65" fill="none" stroke="#8d9ca4" stroke-width="6"/><path d="M190 62Q200 44 218 36" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    ${tag(72, 42, 'ふわふわの タオル', 72, 84)}${tag(214, 194, 'いとの わ', 226, 78)}`);

  // くつ
  add('shoes-basics', '320 244', 'スニーカーを よこから みた ところ。あしを つつむ アッパーと、じめんに つく ソールで できて いる', `
    ${bg(244, '#cfe3ea')}${cloud(272, 34, 0.9)}<path d="M0 126Q60 108 130 122T320 112V180H0Z" fill="#a9c79a"/>${tree(292, 130, 0.9)}<rect y="172" width="320" height="72" fill="#cfc4ae"/><path d="M0 172H320V177H0Z" fill="#e6ddca"/><path d="M0 206H320M70 177L52 206M180 177L176 206M286 177L300 206M120 206L108 244M240 206L250 244" stroke="#bbaf97" stroke-width="2"/>
    ${shadow(158, 196, 124, 9, 0.2)}
    <path d="M52 0H112V44H52Z" fill="#4f6f8c"/><path d="M52 0H68V44H52Z" fill="#6f90ad"/><path d="M48 36H116V46H48Z" fill="#3f5a73"/><path d="M58 46H106V100H58Z" fill="#fffdf8"/><path d="M92 46H106V100H92Z" fill="#ddd8cb"/><path d="M58 58H106M58 65H106" stroke="#c9634e" stroke-width="3"/>
    <path d="M96 84Q108 68 124 74Q136 96 148 112L120 118Z" fill="#8fb6d3"/><path d="M116 73Q120 72 124 74Q136 96 148 112L140 114Z" fill="#4f7fa8"/>
    <path d="M42 168C38 140 38 112 44 90Q46 84 54 86Q82 96 104 84C118 104 140 120 170 128C212 134 254 136 266 168Z" fill="#6a98bd"/><path d="M42 168C38 140 38 112 44 90Q46 84 54 86C52 112 56 142 66 168Z" fill="#4f7fa8"/><path d="M104 84C118 104 140 120 170 128L160 140C132 132 108 114 94 88Z" fill="#8fb6d3"/><path d="M66 150Q120 162 214 154L216 168H66Z" fill="#4f7fa8" opacity=".5"/>
    <path d="M212 168C210 146 220 134 232 134.500C252 139 262 150 268 168Z" fill="#fffdf8"/><path d="M238 136C254 141 262 150 268 168H252C252 154 248 144 238 136Z" fill="#ddd8cb"/>
    ${[[108, 96], [121, 109], [136, 120], [152, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#dfe4e5"/><circle cx="${x}" cy="${y}" r="1.800" fill="#5d6c75"/>`).join('')}<path d="M108 96L122 88M121 109L136 101M136 120L151 113M152 128L164 124" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M110 92C92 84 86 98 98 100C106 101 110 96 110 92C120 82 130 84 126 92C122 97 114 96 110 92" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M38 162H268Q280 162 280 178Q280 194 266 194H46Q34 194 34 178Q34 162 38 162Z" fill="#fffaf0"/><path d="M34 180H280Q279 194 266 194H46Q35 194 34 180Z" fill="#d9d2c1"/><path d="M35 172H279" stroke="#c9634e" stroke-width="4"/><path d="M50 194v-6M64 194v-6M78 194v-6M92 194v-6M106 194v-6M120 194v-6M134 194v-6M148 194v-6M162 194v-6M176 194v-6M190 194v-6M204 194v-6M218 194v-6M232 194v-6M246 194v-6" stroke="#b9b09b" stroke-width="3"/>
    ${tag(204, 72, 'アッパー', 178, 144, 13)}${tag(276, 218, 'ソール', 256, 184, 13)}
    ${T(124, 228, 'うえの アッパーと したの ソール', 13)}`);

  // じしゃく
  const clip = (x, y, r, c = '#8d969a') => `<g transform="translate(${x} ${y}) rotate(${r})" fill="none" stroke-linecap="round"><path id="" d="M4 12V-8a4 4 0 0 0 -8 0V12a6.500 6.500 0 0 0 13 0V-10a9 9 0 0 0 -18 0V8" stroke="#6f787c" stroke-width="3.400"/><path d="M4 12V-8a4 4 0 0 0 -8 0V12a6.500 6.500 0 0 0 13 0V-10a9 9 0 0 0 -18 0V8" stroke="#c3cbce" stroke-width="1.600"/></g>`.replace('id="" ', '');
  add('magnet-basics', '320 264', 'ぼうじしゃくの あかい N きょくに、てつの クリップが くっついて いる', `
    ${room(264, 184, '#dfe9dc', '#d8bd97')}<rect x="20" y="34" width="70" height="56" rx="3" fill="#b99b76"/><rect x="25" y="39" width="60" height="46" fill="#f8efdc"/><circle cx="46" cy="56" r="8" fill="#e5b844"/><path d="M25 85L52 62L68 76L76 68L85 78V85Z" fill="#8fb583"/>
    ${shadow(150, 236, 76, 9)}
    <path d="M84 196L216 196L226 210H74Z" fill="#4f7fa8"/>
    ${[[96, 208, 80], [118, 204, 30], [138, 209, 100], [164, 206, -40], [186, 208, 70], [204, 206, 110]].map(a => clip(...a)).join('')}
    <path d="M72 208H228L218 238H82Z" fill="#8fb6d3"/><path d="M72 208H228L226.500 213H73.500Z" fill="#cde2e8"/><path d="M190 213H226.500L218 238H180Z" fill="#6a98bd"/>
    <path d="M126 14H174V80H126Z" fill="#6a98bd"/><path d="M126 14H134V80H126Z" fill="#8fb6d3"/><path d="M164 14H174V80H164Z" fill="#4f7fa8"/><path d="M126 80H174V146H126Z" fill="#c9634e"/><path d="M126 80H134V146H126Z" fill="#d98472"/><path d="M164 80H174V146H164Z" fill="#a84c39"/>
    ${T(149, 42, 'S', 22, '#fff', 'middle', 700)}${T(149, 134, 'N', 22, '#fff', 'middle', 700)}
    ${clip(134, 160, 8)}${clip(152, 163, -4)}${clip(171, 158, -24)}${clip(120, 146, 40)}${clip(150, 188, 10)}
    ${fist(158, 80, 0, 1.25, '#e5b844', -1)}
    ${tag(56, 122, 'エヌきょく', 129, 124)}${tag(258, 156, 'てつの クリップ', 178, 164)}
    ${T(160, 257, 'じしゃくは てつを ひきつける', 13)}`);

  // じゃぐち
  const G = '#b7c3c8', GL = '#e3eaec', GD = '#84949c';
  add('faucet-basics', '320 300', 'じゃぐちは、みちの したの くだから いえまで つづく すいどうの いちばん さき。なかの ぶひんで みずを だしたり とめたり する', `
    ${bg(300, '#cfe3ea')}${cloud(40, 60, 0.8)}
    <path d="M0 216H320V300H0Z" fill="#c4a67c"/><path d="M0 214H78V223H0Z" fill="#7d8d96"/><path d="M8 217h16M40 217h16" stroke="${WHITE}" stroke-width="2.500"/><path d="M78 214H98V222H78Z" fill="#8fb583"/>${[[20, 288], [96, 246], [150, 286], [206, 238], [268, 286], [300, 244]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.500" fill="#b09165"/>`).join('')}
    <path d="M98 34H320V222H98Z" fill="#a98e6c"/><path d="M106 40H320V212H106Z" fill="#f8efdc"/><path d="M84 38L108 8H320V38Z" fill="#c9634e"/><path d="M84 38L88 32H320V38Z" fill="#a84c39"/><path d="M106 208H320V216H106Z" fill="#c9a27c"/>
    <rect x="116" y="164" width="88" height="44" fill="#d9b98f"/><path d="M116 164H128V208H116Z" fill="#e6cda9"/><path d="M160 170V206" stroke="#b99b76" stroke-width="2"/><rect x="110" y="156" width="100" height="9" rx="2" fill="#dfe6e8"/><path d="M134 156H200V160Q198 176 184 176H150Q136 176 134 160Z" fill="#a3b1b8"/><path d="M134 156H200V159H134Z" fill="#84949c"/>
    <path d="M26 256H122V118H136" stroke="${GD}" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M26 256H122V118H136" stroke="#8dc3dc" stroke-width="7" fill="none" stroke-linejoin="round"/>
    <circle cx="26" cy="256" r="21" fill="${GD}"/><circle cx="26" cy="256" r="16" fill="#8dc3dc"/><path d="M14 253q6 -5 12 0t12 0" stroke="${WHITE}" stroke-width="2.500" fill="none"/>
    <path d="M154 114L212 50V130Z" fill="#fffdf8" opacity=".9"/>
    <path d="M132 110H160Q176 110 176 126V134H164V127Q164 125 160 125H132Z" fill="${G}"/><path d="M132 110H160Q176 110 176 126H172Q170 115 158 115H132Z" fill="${GL}"/><path d="M144 100H152V111H144Z" fill="${GD}"/><rect x="134" y="93" width="28" height="8" rx="4" fill="${G}"/><path d="M137 95.500H158" stroke="${GL}" stroke-width="2.500" stroke-linecap="round"/><path d="M128 107h6v21h-6z" fill="${GD}"/>
    <path d="M165.500 134H174.500L176 168Q170 173 164 168Z" fill="#6fb0d2"/><path d="M168 136V166" stroke="#cde9f3" stroke-width="2" stroke-linecap="round"/>
    ${arrow(92, 256, 90, 18, '#fffdf8', 6)}
    ${lens('faucet-basics-l', 252, 88, 42, '#dfe9dc', `<path d="M200 70H310V140H200Z" fill="${G}"/><path d="M200 114H238V104H266V126H200Z" fill="#8dc3dc"/><path d="M230 80H290V140H272V98H230Z" fill="#8dc3dc"/><path d="M238 96H266V106H238Z" fill="#8dc3dc"/><path d="M230 98H240V104H230ZM264 98H272V104H264Z" fill="#5d6c75"/><path d="M240 62H264V80H240Z" fill="${GD}"/><path d="M247 40H257V84H247Z" fill="#c9a24a"/><path d="M247 40H250V84H247Z" fill="#e6c679"/><path d="M238 82H266V89H238Z" fill="#a84c39"/><path d="M238 82H266V85H238Z" fill="#d98472"/>`)}
    ${arrow(252, 95, 0, 14, '#fffdf8', 5)}${arrow(281, 115, 180, 14, '#fffdf8', 5)}
    ${tag(54, 146, 'じゃぐち', 135, 116)}${tag(252, 26, 'なかの ぶひん', 243, 86)}
    <rect x="222" y="196" width="92" height="7" rx="2" fill="#b0835a"/>
    <path d="M226 176H272V186H226Z" fill="${G}"/><path d="M226 176H272V179H226Z" fill="${GL}"/><path d="M244 184H254V196H244Z" fill="${GD}"/><circle cx="231" cy="172" r="7" fill="${GD}"/><circle cx="230" cy="171" r="6" fill="${GL}"/><circle cx="230" cy="171" r="2.800" fill="#c9634e"/><circle cx="267" cy="172" r="7" fill="${GD}"/><circle cx="266" cy="171" r="6" fill="${GL}"/><circle cx="266" cy="171" r="2.800" fill="#6a98bd"/>
    <path d="M282 168H293V196H282Z" fill="${G}"/><path d="M282 168H285V196H282Z" fill="${GL}"/><path d="M291 172H304Q311 172 311 179V184H304V179H291Z" fill="${G}"/><path d="M284 167L304 157" stroke="${GD}" stroke-width="5" stroke-linecap="round"/>
    ${T(262, 150, 'いろいろな かたち', 11.5)}
    ${tag(74, 284, 'みちの したの くだ', 32, 262)}${T(222, 250, 'じゃぐちは', 13)}${T(222, 270, 'すいどうの いちばん さき', 13)}`);
})();
