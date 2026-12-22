// 場面の図：まちの きほん その2（はし・じどうはんばいき・ブランコ・すべりだい・すなば・ポスト・てつぼう）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // 横をむいた子（右むき）。(x, y) は腰、足の先まで約 20*s。手足は折れ線の点で書く
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  // 横から見た車（右むき）。(x, y) はタイヤの下
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  const park = (h, y) => `${bg(h, '#dcebee')}<path d="M0 ${y}Q70 ${y - 18} 150 ${y - 6}T320 ${y - 10}V${h}H0Z" fill="#a9c79a"/><path d="M0 ${y + 18}Q90 ${y + 6} 190 ${y + 14}T320 ${y + 10}V${h}H0Z" fill="#9abd8c"/>`;

  // ---------- はし ----------
  {
    const pier = x => `<path d="M${x - 11} 132H${x + 11}V222H${x - 11}Z" fill="#cbb594"/><path d="M${x + 3} 132H${x + 11}V222H${x + 3}Z" fill="#a98f6b"/><path d="M${x - 26} 120H${x + 26}V126L${x + 13} 138H${x - 13}L${x - 26} 126Z" fill="#d9c5a5"/><path d="M${x - 26} 126H${x + 26}L${x + 13} 138H${x - 13}Z" fill="#b39a76"/>`;
    add('bridge-basics', '320 262', 'かわに かかる はし。くるまの とおる みちを、2ほんの はしらが ささえて いる', `
      ${bg(262, '#dcebee')}${cloud(60, 30, 0.9)}${cloud(196, 26, 0.6)}
      <path d="M0 122Q50 70 110 100T220 92T320 104V172H0Z" fill="#b9d3c0"/><path d="M0 140Q80 108 160 126T320 122V172H0Z" fill="#a3c6ad"/>
      <rect y="164" width="320" height="66" fill="#6a98bd"/><rect y="164" width="320" height="16" fill="#8dbbd3"/>
      <path d="M0 116H42L70 222V262H0Z" fill="#a98f6b"/><path d="M0 116H42L48 138H0Z" fill="#8fb583"/><path d="M320 116H278L250 222V262H320Z" fill="#a98f6b"/><path d="M320 116H278L272 138H320Z" fill="#8fb583"/>
      ${pier(112)}${pier(208)}
      <path d="M58 172H262L250 224H70Z" fill="#6a98bd" opacity=".5"/>
      <path d="M100 172q12 -5 24 0M196 172q12 -5 24 0M134 178q8 -5 16 0t16 0M74 186q7 -4 14 0M232 182q7 -4 14 0M150 196q8 -5 16 0" stroke="#dff0f6" stroke-width="2.400" fill="none" stroke-linecap="round"/>
      <path d="M0 226H68Q160 216 252 226H320V262H0Z" fill="#b99a70"/><path d="M68 226Q160 216 252 226V231Q160 221 68 231Z" fill="#d3b98e"/>
      <path d="M0 72H320M0 79H320" stroke="${WHITE}" stroke-width="2.600"/><path d="${[...Array(11)].map((_, i) => `M${10 + i * 30} 71V88`).join('')}" stroke="${WHITE}" stroke-width="3"/>
      <rect y="86" width="320" height="20" fill="#7f8b92"/><path d="M0 95H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="14 10"/><rect y="105" width="320" height="6" fill="#e3e6e2"/><rect y="110" width="320" height="11" fill="#9aa9b0"/><rect y="118" width="320" height="4" fill="#74848c"/>
      ${car(196, 93, 0.95, '#6a98bd', '#4f7fa8')}${car(104, 104, 1.1, '#c9634e', '#a84c39', -1)}
      ${tag(238, 44, 'くるまの とおる みち', 240, 90)}${tag(160, 150, 'はしら', 113, 157)}${tag(160, 150, 'はしら', 206, 157)}
      ${T(160, 251, 'かわの うえに みちを わたす', 14)}`);
  }

  // ---------- じどうはんばいき ----------
  {
    const can = (x, y, c, d, i) => i % 3 === 1 ? `<path d="M${x - 6} ${y}V${y - 15}L${x - 3} ${y - 21}V${y - 24}H${x + 3}V${y - 21}L${x + 6} ${y - 15}V${y}Z" fill="${c}"/><path d="M${x - 6} ${y - 12}H${x + 6}V${y - 4}H${x - 6}Z" fill="${WHITE}" opacity=".8"/><path d="M${x + 2.500} ${y - 16}L${x + 6} ${y - 15}V${y}H${x + 2.500}Z" fill="${d}" opacity=".5"/>`
      : `<rect x="${x - 7}" y="${y - 21}" width="14" height="21" rx="2.500" fill="${c}"/><path d="M${x + 2.500} ${y - 21}H${x + 5}Q${x + 7} ${y - 21} ${x + 7} ${y - 19}V${y - 2}Q${x + 7} ${y} ${x + 5} ${y}H${x + 2.500}Z" fill="${d}"/><rect x="${x - 6}" y="${y - 23}" width="12" height="3" rx="1.500" fill="#dfe6e8"/><circle cx="${x - 1}" cy="${y - 10}" r="3.500" fill="${WHITE}" opacity=".8"/>`;
    const cs = [['#c9634e', '#a84c39'], ['#e09d62', '#c97f3e'], ['#5f9f7f', '#46806a'], ['#9a86bd', '#7b68a0'], ['#6a98bd', '#4f7fa8'], ['#e5b844', '#c4972c'], ['#a97b55', '#875d3c'], ['#e3aab2', '#c98690']];
    const cx = i => 113 + (i % 4) * 26, cy = i => (i < 4 ? 72 : 112);
    add('vending-machine-basics', '320 266', 'じどうはんばいき。うえに のみものの みほん、した に ボタン、みぎに おかねの いれぐち、したに とりだしぐち', `
      ${bg(266, '#dcebee')}${cloud(40, 30, 0.7)}
      <rect y="40" width="320" height="186" fill="#efe0c8"/><path d="M0 74H320M0 108H320M0 142H320M0 176H320M0 210H320M40 40v34M260 40v34M20 74v34M240 74v34M40 108v34M280 108v34M20 142v34M236 142v34M60 176v34M260 176v34" stroke="#e2cfb1" stroke-width="2.500"/><rect y="36" width="320" height="7" fill="#c9a27c"/>
      <rect y="222" width="320" height="44" fill="#c9bca2"/><rect y="222" width="320" height="4" fill="#ab9d82"/>
      ${shadow(162, 240, 78, 7)}
      <path d="M212 22L226 30V232L212 238Z" fill="#b9c2c2"/><rect x="92" y="18" width="122" height="220" rx="5" fill="#f3f1ea"/><path d="M97 18H209Q214 18 214 23V34H92V23Q92 18 97 18Z" fill="#2e8a63"/><path d="M97 18H209Q214 18 214 23V25H92V23Q92 18 97 18Z" fill="#5fae8c"/>
      <rect x="97" y="39" width="112" height="90" rx="3" fill="#5d6c75"/><rect x="100" y="42" width="106" height="84" rx="2" fill="#e9f5f7"/><rect x="100" y="42" width="106" height="6" fill="${WHITE}"/>
      <path d="M100 72H206V85H100ZM100 112H206V126H100Z" fill="#c3d2d8"/>
      ${cs.map(([c, d], i) => can(cx(i), cy(i), c, d, i)).join('')}
      ${cs.map((_, i) => `<rect x="${cx(i) - 9}" y="${cy(i) + 3}" width="18" height="7" rx="3.500" fill="${i > 5 ? '#c9634e' : '#4f7fa8'}"/><rect x="${cx(i) - 7}" y="${cy(i) + 4}" width="14" height="2" rx="1" fill="${WHITE}" opacity=".45"/>`).join('')}
      <rect x="99" y="137" width="58" height="38" rx="3" fill="#8fc0dc"/><path d="M99 166Q114 154 128 164T157 160V172Q157 175 154 175H102Q99 175 99 172Z" fill="#6a98bd"/><circle cx="140" cy="149" r="5" fill="${WHITE}" opacity=".7"/>
      <rect x="166" y="136" width="42" height="52" rx="4" fill="#c3cbcd"/><rect x="169" y="139" width="36" height="46" rx="3" fill="#dfe4e4"/><circle cx="178" cy="152" r="7" fill="#a3aeb1"/><path d="M178 147.500V156.500" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/><rect x="189" y="146" width="13" height="4" rx="1" fill="${INK}"/><rect x="174" y="169" width="27" height="5" rx="1.500" fill="${INK}"/><path d="M178 171V165H197V171Z" fill="#cfe0c4"/>
      <rect x="99" y="194" width="74" height="32" rx="4" fill="#4a565d"/><rect x="103" y="198" width="66" height="24" rx="2" fill="#2f3a40"/><g transform="translate(120 212) rotate(90)"><rect x="-6" y="-26" width="12" height="24" rx="2.500" fill="#c9634e"/><path d="M-6 -8H6V-4.500Q6 -2 3.500 -2H-3.500Q-6 -2 -6 -4.500Z" fill="#dfe6e8"/></g><path d="M103 198H169V206H103Z" fill="#8fa3ad" opacity=".75"/>
      <rect x="181" y="198" width="26" height="24" rx="4" fill="#4a565d"/><path d="M184 203H204V213Q204 219 194 219T184 213Z" fill="#2f3a40"/><circle cx="190" cy="213" r="4" fill="#d9dcdc"/><circle cx="198" cy="214" r="4" fill="#d9a066"/>
      <path d="M92 230H214V233Q214 238 209 238H97Q92 238 92 233Z" fill="#c3cbcd"/>
      ${shadow(286, 249, 18, 4)}${person(286, 249, 1.45, { top: '#e5b844', bottom: '#4f6f8c', long: true, arm: '<path d="M6 -21.500L8.600 -13.500M-6 -21L-10 -16L-9.500 -21" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="-12.500" y="-30" width="5.600" height="9" rx="1.200" fill="#5f9f7f"/><circle cx="-9.700" cy="-22.500" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
      ${tag(44, 58, 'みほん', 107, 62)}${tag(44, 98, 'ボタン', 106, 78.500)}${tag(50, 192, 'とりだしぐち', 108, 202)}
      ${tag(258, 118, 'おかねの いれぐち', 178, 150, 11.500)}${tag(256, 172, 'おつり', 204, 208)}`);
  }

  // ---------- ブランコ ----------
  {
    const leg = (a, b, x, y, c, d) => `<path d="M${a} ${b}L${x} ${y}" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M${a + 2} ${b}L${x + 2} ${y}" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
    add('swing-basics', '320 266', 'ブランコは、よこぎから くさりで いすを つるした あそびどうぐ。まえと うしろに ゆれる', `
      ${park(266, 158)}${cloud(40, 34, 0.8)}${cloud(268, 26, 0.7)}${tree(30, 172, 1.2)}${tree(296, 166, 1.1)}
      <path d="M36 224Q60 188 170 186T304 214Q280 244 160 244T36 224Z" fill="#d9c08f"/><path d="M36 224Q60 244 160 244T304 214Q300 236 160 250T36 224Z" fill="#bfa470"/>
      ${shadow(228, 206, 28, 5)}${shadow(102, 212, 18, 4, 0.08)}
      ${leg(222, 38, 200, 200, '#6f98b8', '#557f9f')}${leg(222, 38, 256, 200, '#6f98b8', '#557f9f')}
      <path d="M108 52L222 38" stroke="#4f7fa8" stroke-width="10" stroke-linecap="round"/><path d="M108 50L222 36" stroke="#7fa9c9" stroke-width="3.500" stroke-linecap="round"/>
      <g opacity=".4"><path d="M160 48L94 148M173 46L107 146" stroke="#6f7f88" stroke-width="2.600" stroke-dasharray="4 2"/><path d="M88 145L112 159" stroke="#c97f3e" stroke-width="7" stroke-linecap="round"/></g>
      <path d="M173 46L242 142" stroke="#5d6c75" stroke-width="3" stroke-dasharray="4.500 1.800"/>
      <path d="M160 48L229 146" stroke="#4a565d" stroke-width="3.200" stroke-dasharray="4.500 1.800"/>
      <path d="M222 153L246 137" stroke="#a97b55" stroke-width="7" stroke-linecap="round"/><path d="M222 151L245 135.500" stroke="#c9a27c" stroke-width="2.500" stroke-linecap="round"/>
      ${kid(231, 139, 1.55, { rot: -50, head: 22, top: '#c9634e', armN: [[1, -13], [2, -10], [3.500, -15]], legN: [[1, 0], [11, 1], [20, 5]], legF: [[0, 1], [10, 3], [18, 9]], toe: -50, happy: true })}
      <path d="M160 48L200.500 105.500" stroke="#4a565d" stroke-width="3.200" stroke-dasharray="4.500 1.800"/>
      ${leg(108, 52, 72, 226, '#5a8bb0', '#3f6f94')}${leg(108, 52, 146, 226, '#5a8bb0', '#3f6f94')}
      <path d="M110 176Q166 202 222 176" stroke="${WHITE}" stroke-width="4" stroke-dasharray="8 6" fill="none"/><path d="M233 169L226 182L218 171ZM99 169L106 182L114 171Z" fill="${WHITE}" stroke="${WHITE}" stroke-width="2" stroke-linejoin="round"/>
      ${tag(276, 82, 'くさり', 187, 86)}${tag(286, 154, 'いす', 242, 140)}${tag(160, 22, 'よこぎ', 150, 46)}
      ${tag(288, 194, 'まえ')}${tag(42, 188, 'うしろ')}
      ${T(166, 261, 'くさりで つるした いす', 14)}`);
  }

  // ---------- すべりだい ----------
  {
    const ch = 'M118 80C162 88 196 160 246 190Q258 197 286 196';
    add('slide-basics', '320 266', 'こうえんの すべりだい。かいだんを のぼって、てっぺんから すわって すべりおりる', `
      ${park(266, 150)}${sun(284, 36)}${cloud(196, 32, 0.8)}${tree(250, 154, 1)}${tree(216, 150, 0.8)}
      <path d="M8 228Q40 206 160 206T314 224Q280 246 160 246T8 228Z" fill="#d9c08f"/>
      ${shadow(100, 222, 70, 6)}${shadow(266, 220, 38, 5)}
      <path d="M92 84V222M122 84V222" stroke="#5a8bb0" stroke-width="7" stroke-linecap="round"/><path d="M94 84V222M124 84V222" stroke="#3f6f94" stroke-width="2.500"/><path d="M92 128L122 164M122 128L92 164" stroke="#5a8bb0" stroke-width="3.500"/>
      <path d="M218 176V218M270 200V220" stroke="#5a8bb0" stroke-width="6" stroke-linecap="round"/>
      <path d="M26 214L82 82" stroke="#3f6f94" stroke-width="6" stroke-linecap="round"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => { const y = 206 - i * 18, x = 29.500 + i * 7.640; return `<path d="M${x} ${y}h20" stroke="#e5b844" stroke-width="5" stroke-linecap="round"/><path d="M${x} ${y + 2}h20" stroke="#c4972c" stroke-width="1.800"/>`; }).join('')}
      <path d="M84 80V34Q84 30 88 30H116Q120 30 120 34V62M84 50H120" stroke="#5a8bb0" stroke-width="4.500" fill="none" stroke-linecap="round"/>
      <rect x="78" y="80" width="46" height="8" rx="2" fill="#e5b844"/><rect x="78" y="85" width="46" height="3" fill="#c4972c"/>
      <path d="${ch}" transform="translate(5 -9)" stroke="#a84c39" stroke-width="9" fill="none" stroke-linecap="round"/>
      ${kid(108, 72, 1.35, { top: '#e5b844', bottom: '#5f9f7f', long: true, hair: '#6b4a35', legN: [[1, 1], [11, 1], [20, 8]], legF: [[1, 0], [12, 0], [21, 6]], toe: 0, armN: [[1, -13], [5, -8], [9, -3]] })}
      ${kid(199, 138, 1.35, { rot: -6, top: '#6a98bd', legN: [[1, 1], [9, 7], [17, 14]], legF: [[1, 0], [10, 6], [18, 12]], toe: 10, armF: [[1, -14], [8, -20], [13, -28]], armN: [[0, -14], [-7, -20], [-11, -27]], happy: true })}
      <path d="${ch}" stroke="#d98472" stroke-width="7" fill="none" stroke-linecap="round" transform="translate(-1 2)"/><path d="${ch}" stroke="#c9634e" stroke-width="7" fill="none" stroke-linecap="round" transform="translate(-3 7)"/>
      ${kid(47, 138, 1.35, { top: '#c9634e', legN: [[1, 0], [10, 2], [10, 10]], legF: [[-1, 0], [0, 9], [1, 23]], armN: [[1, -13], [8, -11], [13, -17]], armF: [[1, -13], [9, -15], [15, -22]] })}
      ${num(18, 60, '1')}${tag(54, 60, 'のぼる')}${num(148, 58, '2')}${tag(184, 58, 'すわる')}${num(232, 112, '3')}${tag(268, 112, 'すべる')}
      ${tag(38, 238, 'かいだん', 46, 189)}
      ${T(192, 258, 'のぼって、すわって すべる', 14)}`);
  }

  // ---------- すなば ----------
  add('sandbox-basics', '320 266', 'こうえんの すなば。ふちで かこまれた なかに すなが あって、バケツと シャベルで やまを つくって あそぶ', `
    ${park(266, 92)}${cloud(60, 28, 0.8)}${tree(26, 104, 1.1)}${tree(296, 104, 1.2)}
    <path d="M196 98V52M222 98V52M196 56H222" stroke="#5a8bb0" stroke-width="4" stroke-linecap="round"/><path d="M222 58Q236 62 246 82T268 96" stroke="#c9634e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M196 66h26M196 78h26M196 90h26" stroke="#5a8bb0" stroke-width="2.500"/>
    <path d="M58 112H262L314 164V214L300 228H20L6 214V164Z" fill="#8a9293"/><path d="M58 108H262L314 160V204L300 218H20L6 204V160Z" fill="#c9cfcd"/><path d="M58 108H262L314 160V164L262 113H58L6 164V160Z" fill="#e6e9e6"/>
    <path d="M64 120H256L300 164V198L292 206H28L20 198V164Z" fill="#b89a63"/><path d="M64 126H256L300 170V198L292 206H28L20 198V170Z" fill="#e3cd97"/><path d="M36 180Q120 166 200 184T300 178V198L292 206H28L20 198Z" fill="#d9c08a"/>
    ${[[60, 142], [84, 134], [236, 136], [262, 156], [40, 190], [210, 146], [272, 192], [184, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="#b89a63"/>`).join('')}
    ${shadow(146, 190, 66, 8)}<path d="M82 190Q106 176 118 152Q132 128 146 128T174 152Q186 176 210 190Q146 200 82 190Z" fill="#cfab6a"/><path d="M146 128Q160 128 174 152Q186 176 210 190Q184 196 160 195Q174 168 146 128Z" fill="#b38f52"/><path d="M130 193V184A13 13 0 0 1 156 184V195Z" fill="#7d6236"/>
    ${shadow(62, 178, 20, 4)}${kid(58, 152, 1.55, { top: '#6a98bd', long: true, hair: '#6b4a35', bottom: '#e5b844', rot: 14, legN: [[1, 0], [10, 0], [9, 12]], legF: [[0, 0], [8, 2], [5, 14]], armN: [[2, -13], [11, -12], [21, -15]], armF: [[2, -13], [12, -16], [23, -21]], happy: true })}
    ${shadow(248, 180, 20, 4)}
    <g transform="translate(222 148) rotate(38)"><path d="M0 -6V20" stroke="#e5b844" stroke-width="4.500" stroke-linecap="round"/><path d="M-6 -7H6" stroke="#c4972c" stroke-width="4.500" stroke-linecap="round"/><path d="M-7 18H7V28Q6 36 0 39Q-6 36 -7 28Z" fill="#4f7fa8"/><path d="M0 18H7V28Q6 36 0 39Z" fill="#3b6386"/></g>
    ${kid(254, 152, 1.55, { flip: -1, top: '#c9634e', rot: 10, legN: [[1, 0], [10, 0], [9, 12]], legF: [[0, 0], [8, 2], [5, 14]], armN: [[2, -13], [10, -9], [20, -7]], armF: [[2, -13], [11, -12], [21, -11]] })}
    ${shadow(238, 203, 18, 4)}<path d="M223 176Q238 156 254 176" stroke="${WHITE}" stroke-width="2.600" fill="none"/><path d="M221 176H256L250 202Q238 206 227 202Z" fill="#c9634e"/><path d="M243 176H256L250 202Q246 204 241 204Z" fill="#a84c39"/><ellipse cx="238.500" cy="176" rx="17.500" ry="4.500" fill="#d98472"/><ellipse cx="238.500" cy="176.500" rx="14" ry="3" fill="#d9c08a"/>
    ${tag(146, 88, 'やま', 146, 134)}${tag(206, 232, 'シャベル', 203, 176)}${tag(276, 236, 'バケツ', 246, 192)}${tag(27, 112, 'ふち', 34, 142)}${tag(66, 226, 'すな', 60, 198)}
    ${T(160, 259, 'ふちで かこんだ すなの ばしょ', 13)}`);

  // ---------- ポスト ----------
  {
    const env = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-11" y="-7.500" width="22" height="15" rx="1" fill="${WHITE}"/><path d="M-10 -6.500L0 1.500L10 -6.500" stroke="#c9bda4" stroke-width="1.500" fill="none"/><rect x="5" y="0" width="4" height="5" fill="#e58f86"/></g>`;
    const yubin = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-6 -6H6M-6 -1H6M0 -1V7" stroke="${WHITE}" stroke-width="2.600" fill="none"/>`;
    add('post-basics', '320 262', 'まちの あかい ポスト。てがみや はがきを いれると、ゆうびんの ひとが あつめて とどけて くれる', `
      ${bg(262, '#dcebee')}${cloud(150, 34, 0.9)}${cloud(48, 26, 0.6)}
      <path d="M0 170V92H40V74H86V112H118V98H156V126H190V170Z" fill="#c3d8de"/><path d="M12 104h12M12 120h12M52 88h10M68 88h10M52 104h10M68 104h10M128 112h14M128 128h14" stroke="#dcebee" stroke-width="7"/>
      <rect y="166" width="320" height="38" fill="#e5dac4"/><rect y="200" width="320" height="5" fill="#b7ab94"/><rect y="205" width="320" height="57" fill="#6f7b82"/>
      ${tree(214, 170, 1.1)}
      <path d="M234 170V104H314V170Z" fill="#f8efdc"/><path d="M224 106L274 66L324 106Z" fill="#6a98bd"/><path d="M274 66L324 106H308L274 78Z" fill="#4f7fa8"/><rect x="284" y="120" width="22" height="50" fill="#a97b55"/><rect x="288" y="125" width="14" height="18" fill="#c9a27c"/><rect x="246" y="116" width="22" height="18" fill="#a9cfe0"/><path d="M257 116v18" stroke="${WHITE}" stroke-width="2"/>
      <path d="M240 194V170" stroke="#8a6449" stroke-width="5"/><path d="M228 158Q228 152 234 152H248Q254 152 254 158V172H228Z" fill="#c9634e"/><path d="M246 152H248Q254 152 254 158V172H246Z" fill="#a84c39"/><path d="M232 160H244" stroke="${INK}" stroke-width="2.600"/>${env(238, 152, -14, 0.62)}
      ${shadow(278, 196, 16, 3)}${person(278, 196, 1.2, { top: '#8a7fb0', bottom: '#5a5f70', hair: '#c9c6bf', arm: '<path d="M6 -21.500L8.600 -13.500M-6 -21L-14 -24" stroke="#8a7fb0" stroke-width="3.600" stroke-linecap="round"/><circle cx="-15.500" cy="-24.600" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
      ${shadow(64, 197, 32, 5)}<path d="M54 178H74V196H54Z" fill="#8d9ca4"/><path d="M67 178H74V196H67Z" fill="#6f7f88"/>
      <path d="M36 112Q36 100 48 100H82Q92 100 92 112V180H36Z" fill="#cb4436"/><path d="M82 100Q92 100 92 112V180H82Z" fill="#a33428"/><path d="M36 112Q36 100 48 100H82Q86 100 86 105H50Q42 105 41 112Z" fill="#dc7060"/>
      <rect x="41" y="112" width="18" height="5" rx="1.500" fill="#3a1f1b"/><rect x="62" y="112" width="18" height="5" rx="1.500" fill="#3a1f1b"/><rect x="43" y="124" width="34" height="13" rx="1.500" fill="${WHITE}"/><path d="M47 128.500h22M47 132.500h15" stroke="#b7ab94" stroke-width="1.600"/><rect x="42" y="143" width="36" height="31" rx="2" fill="#d85a49"/>${yubin(60, 158, 1.2)}
      ${env(76, 113, 8, 0.8)}
      ${shadow(108, 198, 14, 3)}${kid(110, 170, 1.4, { flip: -1, top: '#e5b844', bottom: '#4f6f8c', armN: [[2, -13], [9, -20], [15, -35]], armF: [[2, -13], [8, -17], [13, -24]], happy: true })}
      <g transform="translate(14 0)">${shadow(168, 234, 42, 5)}
      <circle cx="140" cy="222" r="12" fill="${INK}"/><circle cx="140" cy="222" r="5.500" fill="#b7bdbf"/><circle cx="198" cy="222" r="12" fill="${INK}"/><circle cx="198" cy="222" r="5.500" fill="#b7bdbf"/>
      <path d="M126 208Q140 200 152 208H170L186 206L182 184H190L200 220" stroke="#cb4436" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M144 206H172V220H150Z" fill="#a33428"/><path d="M184 208Q198 202 210 212" stroke="#cb4436" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="118" y="176" width="32" height="28" rx="3" fill="#cb4436"/><rect x="118" y="176" width="32" height="6" rx="3" fill="#dc7060"/><path d="M142 182H150V201Q150 204 147 204H142Z" fill="#a33428"/>${yubin(131, 192, 0.95)}<path d="M150 202H172" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      ${kid(163, 197, 1.3, { top: '#4f7fa8', bottom: '#3f5068', legN: [[1, 0], [11, 5], [9, 16]], legF: [[0, 0], [11, 3], [11, 15]], armN: [[1, -13], [8, -8], [15, -9]] })}
      <path d="M151.500 164Q151 151 164.500 151Q177 152 176.500 161L180 163.500L166 162Q156 160 151.500 164Z" fill="${WHITE}"/><path d="M151.500 164Q156 160 166 162L176.500 161" stroke="#c9634e" stroke-width="2" fill="none"/></g>
      ${env(180, 92, -10, 1)}<path d="M124 112Q144 88 164 90" stroke="#c97f3e" stroke-width="2.800" stroke-dasharray="5 4" fill="none"/><path d="M196 92Q222 100 232 136" stroke="#c97f3e" stroke-width="2.800" stroke-dasharray="5 4" fill="none"/><path d="M234 147L226 136L238 133Z" fill="#c97f3e"/>
      ${tag(60, 82, 'ポスト', 60, 103)}
      ${T(54, 252, 'いれると', 13, WHITE)}${T(154, 252, 'あつめて', 13, WHITE)}${T(262, 252, 'とどけて くれる', 13, WHITE)}${next(100, 248, '#f2cf6b')}${next(196, 248, '#f2cf6b')}`);
  }

  // ---------- てつぼう ----------
  {
    const post = (x, y) => `<ellipse cx="${x + 1}" cy="206" rx="10" ry="3" fill="#a98f6b"/><path d="M${x - 5} ${y}h10V206h-10z" fill="#c9634e"/><path d="M${x + 1} ${y}h4V206h-4z" fill="#a84c39"/><path d="M${x - 6} ${y - 4}h12v5h-12z" fill="#d98472"/>`;
    const bar = (a, b, y) => `<path d="M${a} ${y}H${b}" stroke="#8d9ca4" stroke-width="6.500"/><path d="M${a} ${y - 1.500}H${b}" stroke="#d5dadb" stroke-width="2"/>`;
    const fist = (x, y, s) => `<ellipse cx="${x}" cy="${y}" rx="${2.500 * s}" ry="${2.700 * s}" fill="#f3cfae"/><path d="M${x - 2 * s} ${y - 0.6 * s}h${4 * s}M${x - 2 * s} ${y + 0.9 * s}h${4 * s}" stroke="#e0b08a" stroke-width="1"/>`;
    add('iron-bar-basics', '320 266', 'てつぼうは、がっこうの たいいくの「きかいうんどう」の ひとつ。ぶらさがったり、まわったり する', `
      ${bg(266, '#dcebee')}${cloud(40, 30, 0.7)}${cloud(286, 34, 0.7)}
      <path d="M20 152V84H132V66H188V84H300V152Z" fill="#efe3cc"/><path d="M14 84H132V78H14ZM188 84H306V78H188ZM126 66H194V60H126Z" fill="#b99b76"/><circle cx="160" cy="80" r="8" fill="${WHITE}"/><path d="M160 75V80L164 82" stroke="${INK}" stroke-width="1.500" fill="none"/>
      <path d="${[30, 54, 78, 102, 202, 226, 250, 274].map(x => `M${x} 92h16v14h-16zM${x} 118h16v14h-16z`).join('')}M138 96h16v14h-16zM166 96h16v14h-16z" fill="#b9d6e0"/><path d="M148 122H172V152H148Z" fill="#a9c1c9"/>
      <rect y="148" width="320" height="118" fill="#dcc498"/><path d="M0 146H320V152H0Z" fill="#8fb583"/>${tree(12, 152, 0.9)}${tree(308, 152, 0.9)}
      <path d="M0 230Q160 220 320 232V266H0Z" fill="#cdb283"/>
      <path d="M62 198H258L280 218H40Z" fill="#6a98bd"/><path d="M40 218H280V225H40Z" fill="#4f7fa8"/><path d="M160 198V218" stroke="#4f7fa8" stroke-width="2"/>
      ${shadow(102, 208, 26, 4)}${shadow(220, 208, 28, 4)}
      ${bar(46, 160, 78)}
      ${person(102, 172, 2.1, { top: '#6a98bd', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-10.500 -31L-10 -43M6 -21.500L10.500 -31L10 -43" stroke="#6a98bd" stroke-width="3.800" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
      ${fist(81, 79, 2)}${fist(123, 79, 2)}
      <g transform="rotate(180 218 104)">${person(218, 124, 1.7, { top: '#e5b844', bottom: '#5f9f7f', long: true, hair: '#6b4a35', arm: '<path d="M-6 -21L-12 -17L-11 -11M6 -21L12 -17L11 -11" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}</g>
      ${bar(160, 276, 106)}${fist(199, 106, 1.700)}${fist(237, 106, 1.700)}
      ${post(44, 74)}${post(160, 74)}${post(276, 102)}
      <path d="M253 88Q272 96 270 122T250 152" stroke="#c97f3e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M240 157L254 145L257 159Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>
      ${tag(102, 50, 'ぶらさがる', null, null, 13)}${tag(236, 58, 'まわる', null, null, 13)}
      ${T(160, 250, 'てつぼう うんどう', 14)}`);
  }
})();
