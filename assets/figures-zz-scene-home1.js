// 場面の図 おうちの なか（きほん）その1
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, tree, person, add } = window.AHA_SCENE;

  // ---------- ポリぶくろ ----------
  {
    const ball = (x, y, r = 6.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e09d62"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.36}" fill="#f7d9b8"/>`;
    const P = Array.from({ length: 16 }, (_, i) => [122 + i * 12, i % 2 ? 72 : 58]);
    const hill = (x, y, c, d) => `<circle cx="${x}" cy="${y}" r="12" fill="${c}"/><path d="M${x + 5} ${y - 11}A12 12 0 0 1 ${x + 1} ${y + 12}Q${x + 9} ${y + 1} ${x + 5} ${y - 11}Z" fill="${d}"/>`;
    add('plastic-bag-basics', '320 270', 'エチレンという ちいさな つぶが、たくさん てを つなぐと ポリエチレン。それを うすく のばして ふくろに する', `
      ${bg(270, '#f3e6d6')}${bg(120, '#3f6f7d')}<path d="M0 118Q80 128 160 119T320 120V0H0Z" fill="#3f6f7d"/>
      <circle cx="50" cy="52" r="34" fill="#548694"/><path d="M106 40Q214 26 314 40V90Q214 102 106 90Z" fill="#548694"/>
      <path d="M43 48.500H57M43 55.500H57" stroke="#fbead3" stroke-width="2.400"/>${ball(41, 52, 8)}${ball(59, 52, 8)}
      ${arrow(103, 64, 90, 14)}
      <path d="M${P.map(p => p.join(' ')).join('L')}" stroke="#fbead3" stroke-width="3" fill="none" stroke-linejoin="round"/>${P.map(p => ball(p[0], p[1])).join('')}
      <rect y="222" width="320" height="48" fill="#c9a27c"/><rect y="220" width="320" height="5" fill="#dcb98f"/>
      ${arrow(80, 148, 180, 18)}
      <path d="M40 176L118 170L136 228L20 234Z" fill="#fffdf8" opacity=".72"/><path d="M50 177L42 232M74 175L72 231M98 173L106 229" stroke="#cdd9dc" stroke-width="2"/><path d="M20 234L136 228V231L20 237Z" fill="#aebfc4"/>
      <rect x="28" y="165" width="100" height="14" rx="7" transform="rotate(-3.500 78 172)" fill="#8fa3ad"/><rect x="34" y="167" width="88" height="4" rx="2" transform="rotate(-3.500 78 172)" fill="#c6d2d6"/>
      ${arrow(172, 202, 90, 18)}
      ${shadow(244, 250, 58)}
      ${hill(222, 226, '#c9634e', '#a84c39')}${hill(246, 230, '#e5b844', '#c4972c')}${hill(268, 224, '#5f9f7f', '#46806a')}
      <path d="M200 152Q200 146 206 146H214Q220 146 220 152V164Q221 180 244 180T268 164V152Q268 146 274 146H282Q288 146 288 152C288 180 294 200 296 242Q296 250 288 250H200Q192 250 192 242C194 200 200 180 200 152Z" fill="#fffdf8" opacity=".74"/>
      <path d="M282 146Q288 146 288 152C288 180 294 200 296 242Q296 250 288 250H276C286 220 278 190 276 146Z" fill="#c3d2d6" opacity=".7"/><path d="M207 156C207 184 200 206 200 238" stroke="#fffdf8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M196 243.500H292" stroke="#b4c4c9" stroke-width="2"/>
      ${T(50, 102, 'エチレン', 13, WHITE)}${T(50, 116, '（ちいさな つぶ）', 11.5, WHITE)}
      ${T(212, 26, '「ポリ」＝たくさん', 13, WHITE)}${T(212, 110, 'ポリエチレン（ながーい くさり）', 13, WHITE)}
      ${tag(78, 253, 'うすく のばして')}${tag(166, 160, 'ふくろに')}`);
  }

  // ---------- はみがきこ ----------
  {
    const tooth = x => `<path d="M${x} 226V170C${x} 150 ${x + 20} 148 ${x + 43} 154C${x + 66} 148 ${x + 86} 150 ${x + 86} 170V226Z" fill="#fffdf8"/><path d="M${x + 70} 151Q${x + 86} 153 ${x + 86} 170V226H${x + 72}C${x + 78} 200 ${x + 78} 172 ${x + 70} 151Z" fill="#dfe3dd"/>`;
    const bub = l => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8f5f8"/><path d="M${x - r * 0.55} ${y}A${r * 0.55} ${r * 0.55} 0 0 1 ${x} ${y - r * 0.55}" stroke="#fff" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M${x + r * 0.8} ${y - r * 0.2}A${r * 0.85} ${r * 0.85} 0 0 1 ${x - r * 0.1} ${y + r * 0.85}" stroke="#a9cfe0" stroke-width="1.400" fill="none"/>`).join('');
    add('toothpaste-basics', '320 262', 'はみがきこは、はぶらしで こするのを てつだう。こまかい こなで よごれを おとし、あわで ひろがり、フッそが はに のこる', `
      ${bg(262, '#cfe5e6')}<path d="M0 40H320M0 100H320M60 0V40M180 0V40M300 0V40M120 40V100M240 40V100M60 100V200M180 100V200M300 100V200" stroke="#e3f0f0" stroke-width="2.500"/>
      ${tooth(18)}${tooth(117)}${tooth(216)}
      <path d="M0 214Q10 206 18 214Q61 238 110 214Q114 206 117 214Q160 238 209 214Q213 206 216 214Q259 238 308 214Q314 206 320 212V262H0Z" fill="#dd8f88"/><path d="M0 232Q160 246 320 232V262H0Z" fill="#c97770"/>
      ${[[30, 184, 5], [44, 196, 6], [27, 202, 4], [62, 200, 5]].map(([x, y, r]) => `<path d="M${x - r} ${y}q0 ${-r} ${r} ${-r}t${r * 1.2} ${r * 0.8}t${-r} ${r}t${-r * 1.2} ${-r * 0.8}z" fill="#a98a55"/>`).join('')}
      <path d="M0 116H92Q104 116 104 124T92 133H0Z" fill="#e5b844"/><path d="M0 127H102Q100 133 92 133H0Z" fill="#c4972c"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${36 + i * 9.500} 133L${33 + i * 9.500} 158" stroke="${i % 2 ? '#6a98bd' : '#fffdf8'}" stroke-width="7"/>`).join('')}
      ${[[30, 163], [38, 167], [47, 162], [55, 168], [64, 163], [72, 169], [80, 163], [88, 168], [42, 175], [60, 177], [76, 178], [52, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.900" fill="#5f9fb0"/>`).join('')}
      <path d="M14 109H54M60 109l-9 -5v10zM8 109l9 -5v10z" stroke="#e09d62" stroke-width="3" fill="#e09d62" stroke-linejoin="round"/>
      ${bub([[100, 156, 8], [112, 164, 9], [104, 146, 6], [126, 153, 9], [141, 160, 11], [158, 154, 10], [174, 163, 10], [187, 155, 7], [130, 172, 7], [152, 174, 8], [168, 180, 6], [196, 170, 6], [116, 180, 5], [142, 188, 4]])}
      ${[[232, 170], [250, 164], [270, 168], [288, 172], [240, 186], [260, 182], [280, 188], [232, 202], [252, 202], [272, 206]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#5f9f7f"/><circle cx="${x - 1.200}" cy="${y - 1.200}" r="1.300" fill="#cde8d6"/>`).join('')}
      <path d="M298 136l2.500 7l7 2.500l-7 2.500l-2.500 7l-2.500 -7l-7 -2.500l7 -2.500z" fill="#fffdf8"/>
      <path d="M176 44L282 34Q290 34 291 42V74Q290 82 282 82L176 72Z" fill="#fffdf8"/><path d="M176 62L290 72Q290 82 282 82L176 72Z" fill="#dfe3dd"/><path d="M206 41L266 35.500V80.500L206 75Z" fill="#6a98bd"/><path d="M206 65L266 70V80.500L206 75Z" fill="#4f7fa8"/><path d="M216 53H250M216 60H238" stroke="#fffdf8" stroke-width="4" stroke-linecap="round"/><rect x="288" y="33" width="10" height="50" rx="2" fill="#b7c4c9"/>
      <rect x="164" y="48" width="13" height="20" rx="2" fill="#c9634e"/><rect x="164" y="60" width="13" height="8" rx="2" fill="#a84c39"/>
      <path d="M164 52C150 50 146 58 138 57C130 56 128 66 138 67C148 68 154 66 164 64Z" fill="#8fcfd0"/><path d="M158 54C150 54 148 60 139 60" stroke="#dff3f3" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${arrow(94, 108, 226, 32)}
      ${tag(232, 100, 'はみがきこ', 232, 70, 13)}
      ${tag(70, 246, 'よごれを こすりとる', 46, 197, 11.5)}
      ${tag(160, 224, 'あわで ひろがる', 153, 176, 11.5)}${tag(246, 246, 'フッそが はに のこる', 272, 207, 11.5)}`);
  }

  // ---------- かがみ ----------
  {
    const M = 238, ys = [104, 118, 132];
    const ray = y => `<path d="M112 ${y - 55}L${M} ${y}L104 ${y + 58.5}" stroke="#e8a92e" stroke-width="3.400" fill="none" stroke-linejoin="round"/><path transform="translate(${M - 56} ${y - 24.5}) rotate(113.600)" d="M0 -7L6 4H-6Z" fill="#e8a92e"/><path transform="translate(${M - 66} ${y + 28.8}) rotate(246.400)" d="M0 -7L6 4H-6Z" fill="#e8a92e"/>`;
    add('mirror-basics', '320 256', 'かがみは、あたった ひかりを きまった むきに そろえて はねかえす、とても たいらな めん', `
      ${room(256, 214, '#5d6f86', '#8a6a55')}<rect x="258" width="62" height="214" fill="#4c5c72"/><rect x="258" y="210" width="62" height="5" fill="#d9d6cf"/>
      <path d="M112 42L${M} 97V139L112 84Z" fill="#f7e08a" opacity=".3"/><path d="M${M} 97V139L92 203V161Z" fill="#f7e08a" opacity=".3"/>
      <ellipse cx="74" cy="184" rx="42" ry="38" fill="#f7e08a" opacity=".28"/>
      <rect x="250" y="28" width="14" height="182" rx="3" fill="#b0835a"/><rect x="258" y="28" width="6" height="182" rx="3" fill="#8a6449"/>
      <rect x="${M}" y="34" width="9" height="170" fill="#c3e3ec"/><rect x="${M}" y="34" width="2.500" height="170" fill="#f1fbfd"/><rect x="${M + 9}" y="34" width="4" height="170" fill="#c9ced6"/><path d="M234 28H262V36H234ZM234 202H262V210H234Z" fill="#c99a6c"/>
      <g transform="translate(112 63) rotate(23.600)"><path d="M-78 -12H-26L0 -23V23L-26 12H-78Q-84 12 -84 6V-6Q-84 -12 -78 -12Z" fill="#c9634e"/><path d="M-84 3H-22L0 9V23L-26 12H-78Q-84 12 -84 6Z" fill="#a84c39"/><rect x="-4" y="-24" width="9" height="48" rx="3" fill="#dfe3e3"/><ellipse cx="5" cy="0" rx="4" ry="20" fill="#fff3bf"/><rect x="-58" y="-15" width="16" height="5" rx="2.500" fill="#f2cf6b"/></g>
      ${ys.map(ray).join('')}
      ${shadow(70, 238, 34)}<path d="M70 206C44 200 40 172 48 160C62 168 70 184 70 206C68 180 74 154 88 150C96 166 90 192 70 206Z" fill="#7fbf95"/><path d="M70 206C70 184 80 166 88 150C96 166 90 192 70 206Z" fill="#5f9f7f"/><path d="M48 200H92L86 238H54Z" fill="#e0a066"/><path d="M76 200H92L86 238H72Z" fill="#b97f4a"/><rect x="45" y="197" width="50" height="8" rx="2" fill="#efb981"/>
      ${tag(166, 200, 'そろえて はねかえす', null, null, 13)}${tag(254, 238, 'たいらな かがみ', 240, 176, 13)}${tag(186, 40, 'ひかり', 163, 78)}`);
  }

  // ---------- ペットボトル ----------
  {
    const bottle = (o = {}) => `<path d="M-9 -104H9V-98C9 -88 24 -86 24 -70V-8Q24 0 16 0H-16Q-24 0 -24 -8V-70C-24 -86 -9 -88 -9 -98Z" fill="#cfe8f0"/><path d="M-24 -66Q-12 -70 0 -66T24 -66V-8Q24 0 16 0H-16Q-24 0 -24 -8Z" fill="#8fc3dc"/><path d="M9 -98C9 -88 24 -86 24 -70V-8Q24 0 16 0H8Q16 -40 12 -80Z" fill="#5f9dbd" opacity=".55"/><rect x="-24.500" y="-54" width="49" height="30" fill="#5f9f7f"/><rect x="12" y="-54" width="12.500" height="30" fill="#46806a"/><path d="M-24.500 -49H24.500M-24.500 -29H24.500" stroke="#fffdf8" stroke-width="1.800"/><path d="M-9 -39Q0 -48 9 -40Q0 -31 -9 -39Z" fill="#cfe3a8"/><path d="M-17 -72V-60M-17 -18V-9" stroke="#fffdf8" stroke-width="4" stroke-linecap="round"/><path d="M-9 -101.500H9M-9 -97.500H9" stroke="#7fa9ba" stroke-width="1.400"/><rect x="-11.500" y="-95" width="23" height="4" rx="1.500" fill="#a9cfdc"/>${o.cap ? '<rect x="-11" y="-111" width="22" height="14" rx="2.500" fill="#fffdf8"/><path d="M3 -111H8.500Q11 -111 11 -108.500V-99.500Q11 -97 8.500 -97H3Z" fill="#d5dadb"/>' : ''}`;
    add('pet-bottle-basics', '320 262', 'ペットボトルは、ボトル・キャップ・ラベルで できて いる。かるくて、おとしても われにくく、キャップで しめなおせる いれもの', `
      ${bg(262, '#dcebee')}${cloud(46, 34, 0.9)}${cloud(286, 26, 0.7)}<path d="M0 118Q90 100 180 114T320 106V262H0Z" fill="#a9c79a"/>${tree(24, 126, 1.1)}<path d="M0 156Q120 142 320 154V262H0Z" fill="#8fb583"/>
      <path d="M112 212H216L240 240H92Z" fill="#c9634e"/><path d="M138 212H152L144 240H124ZM178 212H192L210 240H188Z" fill="#fffdf8" opacity=".75"/>
      ${shadow(168, 228, 38)}<g transform="translate(164 228) scale(1.250)">${bottle()}</g>
      <g transform="translate(164 72)"><rect x="-14" y="-10" width="28" height="19" rx="3" fill="#fffdf8"/><path d="M4 -10H11Q14 -10 14 -7V6Q14 9 11 9H4Z" fill="#d5dadb"/><path d="M-9 -6V6M-4 -6V6M1 -6V6M7 -6V6" stroke="#b7c4c9" stroke-width="1.500"/></g>
      <g transform="translate(328 0) scale(-1 1)"><path d="M142 66C140 84 184 88 188 70" stroke="#e09d62" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M190 59L195 73L181 71Z" fill="#e09d62"/></g>
      ${shadow(48, 234, 24)}${person(48, 234, 1.500, { top: '#e5b844', bottom: '#5a5f70', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -33" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
      <g transform="translate(71 184) scale(.42)">${bottle({ cap: 1 })}</g><circle cx="70" cy="182" r="3.600" fill="#f3cfae"/>
      ${shadow(264, 232, 30)}<g transform="translate(284 200) rotate(-68) scale(.62)">${bottle({ cap: 1 })}</g>
      <path d="M284 122V158M272 130V150M296 130V150" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/><path d="M240 226l-8 5M250 230l-5 8M290 226l8 5M278 230l4 8" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/>
      ${tag(52, 140, 'かるい', null, null, 14)}${tag(264, 98, 'われにくい', null, null, 14)}${tag(250, 56, 'しめなおせる', null, null, 14)}
      ${tag(110, 40, 'キャップ', 152, 70)}${tag(108, 114, 'ボトル', 146, 134, 12)}${tag(108, 168, 'ラベル', 142, 180)}`);
  }

  // ---------- かみ ----------
  {
    const R = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    const edge = [[150, 34], [143, 50], [151, 64], [141, 80], [149, 96], [140, 112], [148, 128], [139, 146], [146, 162], [138, 182]];
    let fuzz = '';
    for (let i = 0; i < 46; i++) { const k = R() * 8.99, j = k | 0, f = k - j, x = edge[j][0] + (edge[j + 1][0] - edge[j][0]) * f, y = edge[j][1] + (edge[j + 1][1] - edge[j][1]) * f, l = 5 + R() * 8; fuzz += `M${(x - 3).toFixed(1)} ${y.toFixed(1)}q${(l / 2).toFixed(1)} ${(R() * 6 - 3).toFixed(1)} ${l.toFixed(1)} ${(R() * 10 - 5).toFixed(1)}`; }
    const fib = (n, x0, x1, c, w) => { let d = ''; for (let i = 0; i < n; i++) { const x = x0 + R() * (x1 - x0), y = 54 + R() * 100, a = R() * 6.28, l = 22 + R() * 26, dx = Math.cos(a) * l, dy = Math.sin(a) * l; d += `M${x.toFixed(0)} ${y.toFixed(0)}q${(dx / 2 + R() * 16 - 8).toFixed(0)} ${(dy / 2 + R() * 16 - 8).toFixed(0)} ${dx.toFixed(0)} ${dy.toFixed(0)}`; } return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
    add('paper-basics', '320 240', 'かみを やぶると、きれめに ほそい せんいが みえる。かみは せんいが かさなった うすい シート', `
      <defs><clipPath id="paper-basics-c"><circle cx="222" cy="104" r="55"/></clipPath></defs>
      ${bg(240, '#b98a63')}<path d="M0 60H320M0 130H320M0 200H320" stroke="#a87a55" stroke-width="2.500"/>
      <path d="M28 40L${edge.map(p => `${p[0] + 5} ${p[1] + 7}`).join('L')}L30 192Z" fill="#2a2924" opacity=".16"/>
      <path d="M22 32L${edge.map(p => p.join(' ')).join('L')}L24 184Z" fill="#fffdf8"/><path d="M${edge.map(p => p.join(' ')).join('L')}L${[...edge].reverse().map(p => `${p[0] - 6} ${p[1] + 2}`).join('L')}Z" fill="#e9e4d6"/>
      <path d="${fuzz}" stroke="#f4efe2" stroke-width="1.100" fill="none" stroke-linecap="round"/>
      <path d="M42 62H118M42 82H112M42 102H116M42 122H92" stroke="#b9d0dc" stroke-width="4" stroke-linecap="round"/>
      <path d="M262 144L300 184" stroke="#2a2924" stroke-width="18" stroke-linecap="round" opacity=".16" transform="translate(4 8)"/><path d="M262 144L302 186" stroke="#6b4a35" stroke-width="16" stroke-linecap="round"/><path d="M264 143L301 182" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/>
      <circle cx="226" cy="112" r="61" fill="#2a2924" opacity=".15"/><circle cx="222" cy="104" r="62" fill="#5d6c75"/><circle cx="221" cy="103" r="60" fill="#8fa3ad"/><circle cx="222" cy="104" r="55" fill="#a97c57"/>
      <g clip-path="url(#paper-basics-c)"><path d="M160 40H222L214 62L226 82L212 104L224 126L210 146L218 170H160Z" fill="#efe9da"/>${fib(26, 160, 206, '#d2c8b0', 3.400)}${fib(26, 158, 212, '#fffdf8', 3.400)}${fib(9, 206, 220, '#f4eede', 3)}${fib(9, 200, 216, '#fffdf8', 3)}</g>
      <path d="M180 84Q188 62 208 57" stroke="#fffdf8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>
      <path d="M150 100L164 102" stroke="#fffdf8" stroke-width="2" stroke-dasharray="3 3"/>
      ${tag(74, 212, 'かみ', 82, 158, 14)}${tag(206, 212, 'ほそい せんい', 204, 130, 14)}`);
  }

  // ---------- おさら ----------
  add('plate-basics', '320 236', 'つちを こねて かたちを つくり、かまで やくと、カチカチの おさらに なる', `
    ${room(236, 168, '#efe0c8', '#a8805a')}
    <rect x="16" y="52" width="82" height="6" rx="2" fill="#a57b52"/><path d="M26 52l3 -16h14l3 16zM56 52q-4 -14 4 -18h8q8 4 4 18z" fill="#c4865c"/><path d="M80 52v-10h12v10z" fill="#8fb0b8"/>
    ${shadow(54, 212, 48)}<path d="M20 176H92V214H82V186H30V214H20Z" fill="#8a6449"/><rect x="8" y="166" width="94" height="12" rx="3" fill="#c9a27c"/><rect x="8" y="174" width="94" height="4" rx="2" fill="#a57b52"/>
    <path d="M12 166C8 150 18 140 30 142C38 134 54 142 52 154Q54 164 48 166Z" fill="#a9704c"/><path d="M38 141C46 140 54 146 52 154Q54 164 48 166H34Q46 156 38 141Z" fill="#8a5638"/><path d="M20 153Q24 147 31 148" stroke="#c99470" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M56 152Q78 158 100 152Q94 164 86 166H70Q62 164 56 152Z" fill="#a9704c"/><path d="M80 155Q92 155 100 152Q94 164 86 166H78Z" fill="#8a5638"/><ellipse cx="78" cy="152" rx="22" ry="4" fill="#c08a66"/>
    ${arrow(126, 160, 90, 13, '#c97f3e')}
    <rect x="178" y="22" width="16" height="46" fill="#a86a52"/><rect x="187" y="22" width="7" height="46" fill="#8c5340"/><rect x="174" y="18" width="24" height="7" rx="2" fill="#c08068"/>
    <g fill="#d9d3c8"><circle cx="190" cy="10" r="6"/><circle cx="199" cy="4" r="7"/></g>
    ${shadow(170, 214, 48)}<path d="M130 212V112Q130 60 170 60T212 112V212Z" fill="#c4806a"/><path d="M192 66Q212 78 212 112V212H198V112Q200 82 192 66Z" fill="#a05f4a"/>
    <path d="M130 96H146M156 74H176M130 128H138M130 160H138M130 192H138M206 128H212M206 160H212M206 192H212" stroke="#dba490" stroke-width="2"/>
    <path d="M140 204V124Q140 90 170 90T200 124V204Z" fill="#7a3a2c"/><path d="M145 204V126Q145 96 170 96T195 126V204Z" fill="#e8843f"/><path d="M150 204V136Q152 108 170 106T190 136V204Z" fill="#f4b04e"/>
    <path d="M142 178H198V183H142Z" fill="#6b4a40"/>
    <path d="M148 134Q170 140 192 134Q186 146 178 148H162Q154 146 148 134Z" fill="#fff0c4"/><path d="M142 148H198V153H142Z" fill="#6b4a40"/><path d="M148 164Q170 170 192 164Q186 176 178 178H162Q154 176 148 164Z" fill="#fff0c4"/>
    ${[150, 164, 178, 191].map((x, i) => `<path transform="translate(${x} 206) scale(${i % 2 ? 0.85 : 0.7})" d="M0 0c-10-8-8-18 0-28 2 8 10 10 8 20 4-2 4-6 4-8 4 6 2 14-6 16Z" fill="#c9482f"/>`).join('')}
    ${arrow(232, 160, 90, 13, '#c97f3e')}
    <path d="M242 186H314V214H304V194H252V214H242Z" fill="#8a6449"/><rect x="236" y="178" width="84" height="10" rx="3" fill="#c9a27c"/>
    <path d="M262 178l6 -12h20l6 12z" fill="#a57b52"/><circle cx="278" cy="138" r="35" fill="#d5dadb"/><circle cx="277" cy="137" r="34" fill="#fffdf8"/><circle cx="277" cy="137" r="24" fill="#e9ecea"/><circle cx="278" cy="138.500" r="22.500" fill="#fffdf8"/><circle cx="277" cy="137" r="30" fill="none" stroke="#6a98bd" stroke-width="3"/><path d="M277 128c5 -6 9 1 4 5c7 0 7 8 0 7c3 6 -5 9 -6 3c-4 5 -10 -1 -5 -5c-7 -1 -5 -9 1 -7c-2 -6 5 -9 6 -3z" fill="#6a98bd"/><path d="M252 122Q259 111 269 108" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M304 96l2.500 7l7 2.500l-7 2.500l-2.500 7l-2.500 -7l-7 -2.500l7 -2.500z" fill="#fffdf8"/>
    ${tag(52, 222, 'ねんど', null, null, 14)}${tag(170, 222, 'かまで やく', null, null, 14)}${tag(278, 222, 'カチカチ', null, null, 14)}`);

  // ---------- ダンボール ----------
  {
    const wave = (x, y, n, p, h) => { let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += `c${p * 0.25} 0 ${p * 0.25} ${-h} ${p * 0.5} ${-h}s${p * 0.25} ${h} ${p * 0.5} ${h}`; return d; };
    add('cardboard-basics', '320 266', 'かみだけで できた ダンボールの はこに、こどもが すわっても つぶれない。きりくちには、なみの かみ', `
      ${room(266, 206, '#dfe9dc', '#d8bd97')}<rect x="14" y="58" width="58" height="66" rx="3" fill="#fffdf8"/><rect x="19" y="63" width="48" height="56" fill="#cde2e8"/><path d="M43 63V119M19 91H67" stroke="#fffdf8" stroke-width="3"/>
      ${shadow(122, 246, 104, 9)}
      <path d="M30 156H172V246H30Z" fill="#d9a56f"/><path d="M172 156L216 130V218L172 246Z" fill="#a9794a"/><path d="M30 156L74 130H216L172 156Z" fill="#e6bd8c"/>
      <path d="M52 143H194" stroke="#8a5f38" stroke-width="2.600"/><path d="M52 144.500H194" stroke="#f3d6ae" stroke-width="1.200"/>
      <path d="M30 156H172V160H30Z" fill="#c08d5a"/>
      <path d="M142 224v-22M135 209l7 -8l7 8M158 224v-22M151 209l7 -8l7 8M134 231H166" stroke="#a9794a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="98" cy="149" rx="26" ry="5" fill="#a9794a" opacity=".5"/>
      <path d="M90 145Q86 152 87 164V180M106 145Q110 152 109 164V180" stroke="#4f6f8c" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M85 187h-4M111 187h4" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      ${person(98, 169, 1.900, { legs: false, top: '#c9634e', mouth: 'M-2.400 -28Q0 -25 2.400 -28' })}
      <path d="M190 143L222 116" stroke="#5d6c75" stroke-width="2.500"/><circle cx="190" cy="143" r="5" fill="none" stroke="#5d6c75" stroke-width="2.500"/>
      <defs><clipPath id="cardboard-basics-c"><circle cx="254" cy="86" r="47"/></clipPath></defs>
      <circle cx="254" cy="86" r="51" fill="#5d6c75"/><circle cx="254" cy="86" r="47" fill="#fbf1d9"/>
      <g clip-path="url(#cardboard-basics-c)"><rect x="200" y="62" width="108" height="44" fill="#a9794a"/><path d="${wave(196, 106, 5, 24, 40)}" stroke="#7b5230" stroke-width="7" fill="none" transform="translate(2 1)"/><path d="${wave(196, 105, 5, 24, 40)}" stroke="#e6bd8c" stroke-width="5.500" fill="none"/><rect x="200" y="55" width="108" height="9" fill="#d9a56f"/><rect x="200" y="55" width="108" height="3" fill="#f0cfa2"/><rect x="200" y="104" width="108" height="9" fill="#d9a56f"/><rect x="200" y="104" width="108" height="3" fill="#f0cfa2"/></g>
      ${T(142, 26, 'ぜんぶ かみ なのに つよい', 15)}${tag(262, 152, 'きりくち', null, null, 13)}${tag(158, 66, 'なみの かみ', 218, 78)}`);
  }

  // ---------- しゃしん ----------
  add('photo-basics', '320 256', 'カメラは、くらい はこと、あなか レンズと、ひかりで かわる いたの 3つで できて いる', `
    ${bg(256, '#cfe6ec')}${cloud(40, 62, 0.8)}<path d="M0 184Q80 172 170 180T320 176V256H0Z" fill="#a9c79a"/><path d="M0 206Q120 192 320 204V256H0Z" fill="#8fb583"/>
    ${shadow(42, 190, 22)}<path d="M37 190L39 150H45L47 190Z" fill="#8a6449"/><circle cx="42" cy="136" r="24" fill="#5f9f7f"/><path d="M52 114A24 24 0 0 1 40 160Q62 144 52 114Z" fill="#46806a"/><circle cx="33" cy="128" r="9" fill="#fffdf8" opacity=".18"/>${[[30, 142], [48, 126], [46, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.500" fill="#c9634e"/>`).join('')}
    <path d="M176 208L158 252M262 208L282 252M219 208V254" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/>
    <path d="M140 80H296V208H140Z" fill="#a9724a"/><path d="M140 80L154 66H308L296 80Z" fill="#c9946a"/><path d="M296 80L308 66V196L296 208Z" fill="#7d5236"/>
    <rect x="148" y="88" width="140" height="112" fill="#33373d"/><path d="M148 88H288L276 98H158Z" fill="#23262b"/><path d="M148 200H288L276 190H158Z" fill="#454a52"/>
    <path d="M128 124H148V170H128Z" fill="#8fa3ad"/><path d="M128 156H148V170H128Z" fill="#6f7f88"/><rect x="138" y="124" width="14" height="46" fill="#33373d"/>
    <path d="M256 100L278 92V196L256 188Z" fill="#fff6dc"/><path d="M278 92L283 93V197L278 196Z" fill="#c9b88c"/>
    <path d="M256 100L278 92V112L256 113Z" fill="#a9c79a"/><path d="M256 113L278 112V196L256 188Z" fill="#cfe6ec"/>
    <path d="M265 104L271 103L269.500 142H266.500Z" fill="#8a6449"/><ellipse cx="268" cy="160" rx="8.500" ry="24" fill="#5f9f7f"/><path d="M271 137.500A8.500 24 0 0 1 270 183Q276 160 271 137.500Z" fill="#46806a"/>
    <path d="M42 112L138 147L268 182M46 190L138 147L268 104" stroke="#f2c23e" stroke-width="2.600" fill="none" stroke-linejoin="round"/>
    <path transform="translate(96 132.500) rotate(110)" d="M0 -6L5 4H-5Z" fill="#f2c23e"/><path transform="translate(96 166) rotate(65)" d="M0 -6L5 4H-5Z" fill="#f2c23e"/><path transform="translate(206 165.500) rotate(105)" d="M0 -6L5 4H-5Z" fill="#f2c23e"/><path transform="translate(206 124.500) rotate(72)" d="M0 -6L5 4H-5Z" fill="#f2c23e"/>
    <path d="M138 121Q150 147 138 173Q126 147 138 121Z" fill="#bfe3f0" opacity=".9"/><path d="M137 130Q132 146 137 160" stroke="#fffdf8" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${T(160, 27, 'カメラは 3つで できている', 15)}${tag(230, 52, 'くらい はこ', 214, 112)}${tag(86, 88, 'あな か レンズ', 138, 128)}${tag(236, 230, 'ひかりで かわる いた', 261, 187)}`);
})();
