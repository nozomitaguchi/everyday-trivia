// 場面の図：おうちのなか その7（ポリぶくろ・はみがきこの、話の1枚目）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, person } = window.AHA_SCENE;
  // こまかすぎる 小数を まるめて 登録する
  const add = (n, b, a, svg) => window.AHA_SCENE.add(n, b, a, svg.replace(/\d+\.\d{3,}/g, v => String(Math.round(v * 10) / 10)));
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // レジぶくろ。(x, y) は そこの まんなか、もとの大きさは 幅 80 高さ 88
  const bag = (x, y, s = 1, { c = '#fbfaf5', d = '#d3dbd9', b = '#b9c8c7', more = '' } = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 -88H-19Q-15 -87 -15 -80C-14 -62 14 -62 15 -80Q15 -87 19 -88H25L28 -60H-28Z" fill="${b}"/><path d="M-32 -83Q-32 -88 -27 -88H-24Q-19 -88 -19 -82C-19 -50 19 -50 19 -82Q19 -88 24 -88H27Q32 -88 32 -83C32 -58 40 -40 40 -16Q40 0 30 0H-30Q-40 0 -40 -16C-40 -40 -32 -58 -32 -83Z" fill="${c}"/>${more}<path d="M25 -88H27Q32 -88 32 -83C32 -58 40 -40 40 -16Q40 0 30 0H20C36 -16 25 -48 25 -88Z" fill="${d}"/><path d="M-26 -80C-26 -62 -30 -50 -32 -38M-22 -58L-23 -44M22 -58L20 -46" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-35 -26Q-36 -14 -32 -7" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>`;
  // はみがきこの チューブ。(0,0) が くちの先、右むき
  const tube = (l, w, c = '#6a98bd', d = '#4f7fa8') => `<path d="M${-l} ${-w / 2}H${-l + 7}V${w / 2}H${-l}Z" fill="#b7c4c9"/><path d="M${-l + 7} ${-w / 2}L-16 ${-w * 0.36}L-8 ${-w * 0.17}V${w * 0.17}L-16 ${w * 0.36}L${-l + 7} ${w / 2}Z" fill="${WHITE}"/><path d="M${-l * 0.82} ${-w * 0.47}L${-l * 0.36} ${-w * 0.405}V${w * 0.405}L${-l * 0.82} ${w * 0.47}Z" fill="${c}"/><path d="M${-l + 7} ${w * 0.2}L-8 ${w * 0.08}V${w * 0.17}L-16 ${w * 0.36}L${-l + 7} ${w / 2}Z" fill="${d}" opacity=".45"/><path d="M${-l + 13} ${-w * 0.34}L-20 ${-w * 0.25}" stroke="#fff" stroke-width="${w * 0.07}" opacity=".7" stroke-linecap="round"/><rect x="-9" y="${-w * 0.17}" width="9" height="${w * 0.34}" rx="1.500" fill="#cfd9dc"/><path d="M-6 ${-w * 0.17}V${w * 0.17}M-3 ${-w * 0.17}V${w * 0.17}" stroke="#93a1a7" stroke-width="1"/>`;
  const at = (x, y, r, s, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r})${k === 1 ? '' : ` scale(${k})`}">${s}</g>`;
  // はブラシ。(0,0) が けの つけねの 左、柄は右へ
  const brush = (l, w = 44, c = '#e5b844', d = '#c4972c') => `<path d="M-8 0H${w + 6}L${w + 30} 2H${l - 6}Q${l} 2 ${l} 8T${l - 6} 14H${w + 26}L${w} 11H-8Q-13 11 -13 5.500T-8 0Z" fill="${c}"/><path d="M-12 7H${w}L${w + 26} 10H${l}Q${l} 14 ${l - 6} 14H${w + 26}L${w} 11H-8Q-12 11 -12 7Z" fill="${d}"/><path d="M0 -20H${w}V0H0Z" fill="${WHITE}"/><path d="${R(Math.floor(w / 8), i => `M${6 + i * 8} -19V0`)}" stroke="#a9cbd6" stroke-width="2.600"/>`;
  const tooth = 'M-22 -26C-16 -34 -6 -32 0 -28C6 -32 16 -34 22 -26C28 -16 24 -4 20 4C16 14 16 28 10 30C4 32 4 16 0 16S-4 32 -10 30C-16 28 -16 14 -20 4C-24 -4 -28 -16 -22 -26Z';
  const smile = (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s}" fill="#cfe6ee" opacity=".55"/><circle cx="${x}" cy="${y}" r="${s}" fill="none" stroke="#8dbbd3" stroke-width="1"/><circle cx="${x - s * 0.35}" cy="${y - s * 0.35}" r="${s * 0.25}" fill="#fff"/>`;
  const pellet = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.600" ry="3.300" fill="${WHITE}"/><path d="M${x - 4} ${y + 1.200}Q${x} ${y + 5} ${x + 4} ${y + 1.200}Q${x} ${y + 3} ${x - 4} ${y + 1.200}Z" fill="#a9b9c0"/>`;
  const capt = (cx, y, lines, size = 12, gap = 15) => lines.map((s, i) => T(cx, y + i * gap, s, size)).join('');
  // れきしの コマ：上が 絵（たかさ ph）、下が 字
  const panels = (name, w, h, ph, list, pos) => list.map(([year, lines, art], i) => { const [x, y] = pos(i), yw = [...year].length * 9.4 + 13 + (/[ぁ-ん]/.test(year) ? 12 : 0); return `<g transform="translate(${x} ${y})"><clipPath id="${name}-${i}"><path d="M0 9Q0 0 9 0H${w - 9}Q${w} 0 ${w} 9V${ph}H0Z"/></clipPath><path d="M0 12H${w}V${h - 9}Q${w} ${h} ${w - 9} ${h}H9Q0 ${h} 0 ${h - 9}Z" fill="${WHITE}"/><g clip-path="url(#${name}-${i})">${art}</g><g class="lb"><path d="M0 9Q0 0 9 0H${yw}V11Q${yw} 20 ${yw - 9} 20H0Z" fill="#4f7fa8"/>${T(yw / 2, 14.8, year, 13, '#fff', 'middle', 700)}<text class="tx" y="${ph + 0.8}" text-anchor="middle" style="font-size:11.5px;letter-spacing:0">${lines.map(l => `<tspan x="${w / 2}" dy="14.200">${l}</tspan>`).join('')}</text></g></g>`; }).join('');

  // ---------- こうみつど・ていみつど ----------
  {
    const X = [54, 160, 266];
    const lens = (i, c, s) => `<circle cx="${X[i] + 2}" cy="87" r="47" fill="#2a2924" opacity=".13"/><path d="M${X[i] - 15} 126L${X[i]} 158L${X[i] + 15} 126Z" fill="${WHITE}" opacity=".75"/><circle cx="${X[i]}" cy="84" r="47" fill="${WHITE}"/><circle cx="${X[i]}" cy="84" r="43" fill="${c}"/><g transform="translate(${X[i]} 84)" fill="none" stroke-linecap="round" stroke-linejoin="round">${s}</g>`;
    const fold = 'M-29 22V-18Q-29 -24 -24.200 -24T-19.300 -18V18Q-19.300 24 -14.500 24T-9.700 18V-18Q-9.700 -24 -4.800 -24T0 -18V18Q0 24 4.800 24T9.700 18V-18Q9.700 -24 14.500 -24T19.300 -18V18Q19.300 24 24.200 24T29 18V-22';
    const tang = 'M-34 6C-20 -22 -8 22 6 2C18 -16 -14 -30 -22 -12C-28 8 6 30 18 14C30 0 10 -26 26 -22';
    const br = 'M-21 -9C-32 -16 -28 -28 -14 -33M-7 7C-14 18 -24 14 -26 26M8 -2C22 4 24 -8 36 -2M-8 -22C0 -34 10 -28 14 -36M4 22C2 32 10 34 14 32M22 6C32 10 28 20 34 18M-16 -2C-6 -8 -4 -14 2 -12';
    const st = [-24, -8, 8, 24];
    add('polyethylene-hdpe-ldpe', '320 292', 'こうみつどはえだがなく、きちんとたたまれてならぶ。ていみつどはながいえだでからまる。ちょくさじょうていみつどはみじかいえだがそろってつく', `
      ${bg(292, '#dfe9dc')}<path d="M0 34H320M0 74H320M0 114H320M40 0V34M120 0V34M200 0V34M280 0V34M107 34V74M213 34V74M107 114V160M213 114V160" stroke="#ecf2e9" stroke-width="2.500"/>
      <rect y="204" width="320" height="88" fill="#d8b588"/><rect y="204" width="320" height="4" fill="#ecd3ae"/><path d="M0 222H320" stroke="#c49a6c" stroke-width="1.500"/>
      ${shadow(56, 217, 38, 5)}${bag(54, 217, 0.76)}
      ${shadow(162, 217, 38, 5)}<path d="M126 154H194V210Q194 217 187 217H133Q126 217 126 210Z" fill="#a9cdd6" opacity=".72"/><circle cx="147" cy="200" r="13" fill="#d98472" opacity=".8"/><circle cx="172" cy="202" r="12" fill="#e5b844" opacity=".75"/><rect x="126" y="154" width="68" height="9" fill="#4f7fa8"/><path d="M126 157H194" stroke="#8fc0dc" stroke-width="2"/><path d="M133 170V206" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M185 163H194V210Q194 217 187 217H182Q187 214 185 206Z" fill="#6f9fae" opacity=".5"/>
      ${shadow(268, 217, 40, 5)}<path d="M258 164Q246 152 252 150Q262 150 266 158Q270 149 281 151Q285 155 274 164Z" fill="#e6ece8"/><path d="M257 164H275C278 174 306 178 304 200Q304 217 292 217H240Q228 217 228 200C226 178 254 174 257 164Z" fill="#f0f3ee"/><path d="M270 164H275C278 174 306 178 304 200Q304 217 292 217H272C296 204 288 180 270 164Z" fill="#c3cfca"/><path d="M257 170Q250 180 242 186M264 170L262 188M246 196Q242 204 246 211" stroke="#c3cfca" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      ${lens(0, '#cfe0ec', `<path d="${fold}" stroke="#4f7fa8" stroke-width="4.200"/><path d="${fold}" transform="translate(-1 -1)" stroke="#8dbbd3" stroke-width="1.200"/>`)}
      ${lens(1, '#f7dfd3', `<path d="${br}" stroke="#d98472" stroke-width="3.200"/><path d="${tang}" stroke="#b8503c" stroke-width="4.200"/>`)}
      ${lens(2, '#d6e8d9', `<path d="${st.map(x => `M${x} -29V29`).join('')}" stroke="#3f7f62" stroke-width="4.200"/><path d="${st.map((x, i) => [-22, -7, 8, 23].map((y, k) => { const s = (i + k) % 2 ? 1 : -1; return `M${x} ${y}L${x + s * 6} ${y - 3}`; }).join('')).join('')}" stroke="#6fae87" stroke-width="3.200"/>`)}
      ${tag(54, 18, 'こうみつど', null, null, 13)}${tag(160, 18, 'ていみつど', null, null, 13)}${tag(265, 18, 'ちょくさじょう', null, null, 12)}
      ${capt(54, 237, ['えだ なし', 'きちんと たたむ'], 12, 16)}${capt(160, 237, ['ながい えだ', 'からまる'], 12, 16)}${capt(266, 237, ['みじかい えだ', 'すべって のびる'], 12, 16)}
      ${tag(54, 274, 'シャカシャカ', null, null, 13)}${tag(160, 274, 'しっとり', null, null, 13)}${tag(266, 274, 'やぶれにくい', null, null, 13)}`);
  }

  // ---------- せきゆから ふくろまで ----------
  {
    const eth = (x, y) => `<path d="M${x} ${y - 2}h9M${x} ${y + 2}h9" stroke="${INK}" stroke-width="1.400"/><circle cx="${x}" cy="${y}" r="5" fill="#e09d62"/><circle cx="${x + 10}" cy="${y}" r="5" fill="#e09d62"/><circle cx="${x - 1.500}" cy="${y - 1.500}" r="1.700" fill="#f7d9b8"/><circle cx="${x + 8.500}" cy="${y - 1.500}" r="1.700" fill="#f7d9b8"/>`;
    const P = Array.from({ length: 8 }, (_, i) => [24 + i * 9.4, i % 2 ? 229 : 218]);
    add('polyethylene-how-made', '320 306', 'げんゆからナフサをとりだし、あつくしてエチレンにし、つなげてポリエチレンにし、つぶにして、ふくろをつくる', `
      ${bg(306, '#dcebee')}${cloud(196, 48, 0.7)}
      <path d="M0 112H320V175H0Z" fill="#b99b76"/><path d="M0 112H320V117H0Z" fill="#8fb48b"/><path d="M8 142Q30 130 58 137T104 142Q96 156 56 155T8 142Z" fill="#35332f"/><path d="M20 142Q40 135 60 140" stroke="#6b6761" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      <path d="M76 72V146" stroke="#4a4f52" stroke-width="4"/><path d="M76 118V146" stroke="#8d9ca4" stroke-width="1.500"/>
      <path d="M40 112L50 66L60 112H53L50 88L47 112Z" fill="#a84c39"/><path d="M20 66L76 52L78 59L22 74Z" fill="#c9634e"/><path d="M20 66L76 52L77 55L21 69Z" fill="#e09a8b"/><path d="M70 46Q86 52 82 72L73 71Q76 58 70 56Z" fill="#a84c39"/><rect x="14" y="66" width="14" height="19" rx="2" fill="#5d6c75"/><rect x="14" y="98" width="20" height="14" fill="#5d6c75"/><path d="M22 84L27 100" stroke="#8d9ca4" stroke-width="3"/>
      <path d="M76 104H146M156 104H214" stroke="#6f7f88" stroke-width="8"/><path d="M76 102H146M156 102H214" stroke="#b7c4c9" stroke-width="2.500"/>
      <rect x="137" y="36" width="26" height="76" rx="11" fill="#b7c4c9"/><path d="M153 36.500Q163 38 163 48V112H153Z" fill="#8d9ca4"/><path d="M137 52H163M137 66H163M137 80H163M137 94H163" stroke="#6f7f88" stroke-width="2"/><rect x="141" y="42" width="4" height="66" rx="2" fill="#eaf1f2"/>
      <path d="M160 73H184V104" stroke="#8d9ca4" stroke-width="5" fill="none" stroke-linejoin="round"/>
      <path d="M208 112V62L216 50H256L264 62V112Z" fill="#8a7a69"/><path d="M252 50H256L264 62V112H252Z" fill="#6b5a4c"/><rect x="226" y="34" width="13" height="18" fill="#6b5a4c"/><rect x="215" y="66" width="34" height="38" rx="4" fill="#4a3a30"/><path d="M219 104C214 92 222 88 223 74C231 80 230 86 233 84C235 80 235 76 234 72C245 80 248 94 243 104Z" fill="#e09d62"/><path d="M225 104C223 96 229 94 230 88C237 92 240 98 237 104Z" fill="#f2cf6b"/>
      <path d="M264 92H304V168H52V186" stroke="#6f7f88" stroke-width="11" fill="none" stroke-linejoin="round"/><path d="M264 89.500H306.500V165.500H50V186" stroke="#b7c4c9" stroke-width="3" fill="none" stroke-linejoin="round"/>
      <rect y="174" width="320" height="132" fill="#f3e6d6"/><rect y="262" width="320" height="44" fill="#d8bd97"/><rect y="258" width="320" height="5" fill="${WHITE}"/>
      <path d="M52 168V186" stroke="#6f7f88" stroke-width="11"/><path d="M49.500 172V186" stroke="#b7c4c9" stroke-width="3"/>
      ${eth(276, 66)}${eth(292, 78)}
      <path d="M24 254L20 266M88 254L92 266" stroke="#5d6c75" stroke-width="6"/><rect x="10" y="184" width="94" height="74" rx="18" fill="#9fb0b7"/><path d="M84 184H86Q104 184 104 202V240Q104 258 86 258H84Q94 250 94 221T84 184Z" fill="#7b8e98"/><rect x="16" y="203" width="80" height="40" rx="12" fill="#3f6f7d"/>
      <path d="${P.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')}" stroke="#fbead3" stroke-width="2.200" fill="none"/>${P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.800" fill="#e09d62"/><circle cx="${x - 1.400}" cy="${y - 1.400}" r="1.600" fill="#f7d9b8"/>`).join('')}
      ${arrow(126, 226, 90, 14)}${arrow(222, 226, 90, 14)}
      <path d="M132 234H202L196 264H138Z" fill="#6a98bd"/><path d="M186 234H202L196 264H182Z" fill="#4f7fa8"/>${[[140, 231], [150, 229], [161, 231], [172, 229], [183, 231], [194, 232], [146, 224], [157, 222], [168, 223], [179, 224], [153, 216], [164, 215], [174, 217], [162, 208]].map(([x, y]) => pellet(x, y)).join('')}<rect x="129" y="233" width="76" height="6" rx="3" fill="#8fb4d3"/>
      ${shadow(268, 264, 38, 4)}${bag(266, 264, 0.84)}
      ${num(16, 18, 1)}${tag(56, 18, 'げんゆ')}${num(122, 18, 2)}${tag(161, 18, 'ナフサ')}${num(218, 18, 3)}${tag(264, 18, 'エチレン')}${tag(228, 134, 'あっちっち', 231, 98, 11.5)}
      ${num(17, 287, 4)}${tag(64, 287, 'つなげる')}${num(142, 287, 5)}${tag(176, 287, 'つぶ')}${num(236, 287, 6)}${tag(278, 287, 'ふくろ')}`);
  }

  // ---------- ふくらませて つくる ----------
  {
    add('plastic-bag-inflation-molding', '320 344', 'つぶをとかして、わっかのあなからつつのかたちでおしだし、かぜでふくらませて、うえにひっぱりながらひやし、ぺちゃんこにしてまきとる', `
      ${bg(344, '#dfe6e3')}<path d="M0 90H320M0 180H320M100 0V300M214 0V300" stroke="#d1dad6" stroke-width="3"/><rect y="296" width="320" height="48" fill="#a9b3ae"/><rect y="296" width="320" height="5" fill="#c4ccc7"/>
      <path d="M108 296V20M204 296V20M108 24H290V60" stroke="#8d9ca4" stroke-width="5" fill="none"/>
      <path d="M22 282V298M108 282V298" stroke="#5d6c75" stroke-width="8"/><rect x="8" y="248" width="124" height="38" rx="5" fill="#6f7f88"/><rect x="8" y="248" width="124" height="6" rx="3" fill="#93a1a7"/><rect x="16" y="259" width="118" height="17" rx="4" fill="#4a3a30"/><path d="M18 267.500H134" stroke="#e09d62" stroke-width="15"/><path d="M62 267.500H134" stroke="#f0b46a" stroke-width="15"/>${R(8, i => `<path d="M${24 + i * 14} 275L${31 + i * 14} 260" stroke="#8d9ca4" stroke-width="4" stroke-linecap="round"/>`)}${[[22, 264], [29, 271], [38, 264], [50, 271]].map(([x, y]) => pellet(x, y)).join('')}
      <path d="M14 208H68L52 250H30Z" fill="#8fb4d3" opacity=".85"/><path d="M54 208H68L52 250H44Z" fill="#5f8fb5" opacity=".8"/>${[[24, 215], [34, 213], [44, 215], [55, 214], [29, 222], [40, 222], [50, 223], [35, 230], [45, 231], [40, 239], [38, 246]].map(([x, y]) => pellet(x, y)).join('')}<rect x="11" y="205" width="60" height="5" rx="2.500" fill="#cfe0ec"/>
      <path d="M126 254H186V298H126Z" fill="#7b8e98"/><path d="M170 254H186V298H170Z" fill="#5d6c75"/><path d="M128 267.500H141V246M171 246V267.500H141" stroke="#f0b46a" stroke-width="6" fill="none"/><path d="M156 298V252" stroke="#cfe6ee" stroke-width="7"/><ellipse cx="156" cy="246" rx="27" ry="8" fill="#a9b9c0"/><ellipse cx="156" cy="244" rx="21" ry="5.500" fill="#e8a14f"/><ellipse cx="156" cy="244" rx="15" ry="3.500" fill="#4a4f52"/>
      <path d="M136 244C136 222 112 204 112 176V104C112 78 150 74 152 48H162C164 74 202 78 202 104V176C202 204 178 222 178 244Q156 252 136 244Z" fill="#fbfdfb" opacity=".72"/><path d="M178 246C178 222 202 204 202 176V104C202 78 164 74 162 48H157C160 78 184 84 184 108V176C184 206 168 222 168 247Z" fill="#a9c3c9" opacity=".6"/><path d="M122 178V110Q122 98 132 92" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${arrow(156, 176, 0, 46, '#6fa9ca', 9)}
      ${R(3, i => `${arrow(118 + i * 5, 196 + i * 13, 90, 16, '#5f9fd0', 5)}${arrow(196 - i * 5, 196 + i * 13, 270, 16, '#5f9fd0', 5)}`)}
      <path d="M157 58V42Q157 27.500 170 27.500H281Q292 28 292 40V212" stroke="#eef5f4" stroke-width="4.500" fill="none"/><path d="M170 30H281Q289.500 30 289.500 40V212" stroke="#a9c3c9" stroke-width="1.300" fill="none"/>
      <circle cx="143" cy="42" r="12" fill="#5d6c75"/><circle cx="141" cy="40" r="7" fill="#8d9ca4"/><circle cx="171" cy="42" r="12" fill="#5d6c75"/><circle cx="169" cy="40" r="7" fill="#8d9ca4"/><circle cx="279" cy="41" r="11" fill="#5d6c75"/><circle cx="277" cy="39" r="6" fill="#8d9ca4"/>
      <path d="M260 212L238 298M260 212L282 298" stroke="#6f7f88" stroke-width="7"/><circle cx="260" cy="212" r="32" fill="#f4f8f6"/><path d="M260 180A32 32 0 0 1 260 244Q284 228 260 180Z" fill="#c3d3d4"/><circle cx="260" cy="212" r="24" fill="none" stroke="#c3d3d4" stroke-width="1.500"/><circle cx="260" cy="212" r="16" fill="none" stroke="#c3d3d4" stroke-width="1.500"/><circle cx="260" cy="212" r="8" fill="#b0835a"/><circle cx="260" cy="212" r="3.500" fill="#6b4a35"/>
      ${arrow(224, 134, 0, 26, '#e09d62', 8)}${arrow(304, 122, 180, 22, '#e09d62', 7)}
      ${tag(42, 188, 'つぶ', 40, 214)}${tag(56, 318, 'とかす', 92, 268)}${tag(172, 318, 'わっかの あな', 173, 246)}${T(156, 159, 'かぜ', 14, '#33698c', 'middle', 700)}
      ${tag(248, 92, 'ふくらむ', 197, 110)}${tag(50, 158, 'ひやす', 109, 196)}${tag(56, 58, 'ぺちゃんこ', 157, 58)}${tag(264, 262, 'まきとる', 264, 230)}`);
  }

  // ---------- ポリエチレンの れきし ----------
  {
    const flask = (x, y, liq, lump) => `<g transform="translate(${x} ${y})"><path d="M-6 -46H6V-28L22 -4Q24 0 19 0H-19Q-24 0 -22 -4L-6 -28Z" fill="#d9ecf0" opacity=".9"/><path d="M-13 -17H13L21 -4Q22 -1 18 -1H-18Q-22 -1 -21 -4Z" fill="${liq}"/>${lump}<path d="M6 -46V-28L22 -4Q24 0 19 0H12Q15 -4 3 -24V-46Z" fill="#8fb6c0" opacity=".55"/><rect x="-8" y="-49" width="16" height="4" rx="2" fill="#a9c9d1"/></g>`;
    const lump = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-13 5Q-16 -3 -8 -5Q-5 -11 2 -8Q10 -10 11 -3Q16 2 11 5Z" fill="#fffdf4"/><path transform="translate(${x} ${y}) scale(${s})" d="M-13 5Q0 1 13 1Q14 4 11 5Z" fill="#cfcabb"/>`;
    const desk = `<rect y="62" width="150" height="20" fill="#b98d61"/><rect y="62" width="150" height="3" fill="#dcb587"/>`;
    const L = [
      ['1898', ['ぐうぜん', 'みつかる'], `${bg(80, '#cfe0d3', 150)}<rect x="84" y="14" width="56" height="4" fill="#94694a"/><path d="M92 14V4H100V14ZM106 14V0H112V14ZM119 14V6H132V14Z" fill="#6fa9ad"/>${desk}<path d="M58 62L64 46M98 62L92 46M58 46H98" stroke="#5d6c75" stroke-width="2.500"/><path d="M78 62C70 58 74 52 78 47C82 52 86 58 78 62Z" fill="#e09d62"/>${flask(78, 46, '#e5c46a', lump(0, -7, 0.85))}`],
      ['1933', ['また ぐうぜん', '（さんそ）'], `${bg(80, '#c8d3dc', 150)}${desk}<rect x="42" y="18" width="66" height="46" rx="12" fill="#7b8e98"/><path d="M94 18H96Q108 18 108 30V52Q108 64 96 64H94Q102 56 102 41T94 18Z" fill="#5d6c75"/><rect x="38" y="12" width="74" height="9" rx="3" fill="#93a1a7"/>${[46, 62, 88, 104].map(x => `<rect x="${x - 3}" y="8" width="6" height="6" rx="1" fill="#5d6c75"/>`).join('')}<circle cx="73" cy="42" r="18" fill="#93a1a7"/><circle cx="73" cy="42" r="15" fill="#3a4a54"/>${lump(73, 49, 0.9)}<circle cx="64" cy="35" r="2.600" fill="#8fc0dc"/><circle cx="69.500" cy="35" r="2.600" fill="#8fc0dc"/><circle cx="79" cy="33" r="2.600" fill="#8fc0dc"/><circle cx="84.500" cy="34" r="2.600" fill="#8fc0dc"/><path d="M108 32H124V22" stroke="#6f7f88" stroke-width="4" fill="none"/><circle cx="124" cy="17" r="9" fill="${WHITE}"/><path d="M124 18L129 12" stroke="#c9634e" stroke-width="2" stroke-linecap="round"/>`],
      ['1939', ['こうじょうで', 'つくりはじめる'], `${bg(80, '#dcebee', 150)}${cloud(64, 26, 0.6)}<rect y="66" width="150" height="14" fill="#8fb48b"/><path d="M96 22H106L108 66H94ZM114 28H123L125 66H112Z" fill="#b0645a"/><path d="M102 22H106L108 66H103ZM119 28H123L125 66H120Z" fill="#8e4a42"/><path d="M100 18Q92 14 98 8Q104 2 112 8Q124 4 126 12Q124 20 112 18Z" fill="${WHITE}"/><path d="M24 40L46 28V40L68 28V40L90 28V68H24Z" fill="#d9c4a2"/><path d="M46 28V40L41 31ZM68 28V40L63 31ZM90 28V68H84V31Z" fill="#b99b76"/><path d="M90 46H132V68H90Z" fill="#c9a27c"/><path d="M32 47H42V55H32ZM50 47H60V55H50ZM68 47H78V55H68Z" fill="#8dbbd3"/><rect x="104" y="53" width="14" height="15" fill="#6b5a4c"/>`],
      ['1940ごろ', ['せんそうで', 'レーダーに'], `${bg(80, '#50658a', 150)}<path d="M0 60Q40 48 76 58T150 54V80H0Z" fill="#6f84a6"/>${[[18, 40], [98, 10], [132, 18], [140, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.300" fill="#fbead3"/>`).join('')}<g transform="translate(62 44)"><path d="M-38 -16H-29L-20 -4H-36Z" fill="#8d9a86"/><path d="M-40 -3Q0 -14 26 -4Q34 0 26 6Q0 11 -30 5Z" fill="#b5bfa8"/><path d="M-34 2H30Q30 5 26 6Q0 11 -30 5Z" fill="#8d9a86"/><path d="M-6 2L-22 18H-12L12 3Z" fill="#717f6c"/><path d="M4 -8Q10 -14 18 -7Z" fill="#cde2e8"/><path d="M32 -10V12" stroke="#4a4f52" stroke-width="2.500" stroke-linecap="round"/></g><path d="M104 34Q111 44 104 54M113 28Q124 44 113 60M122 22Q137 44 122 66" stroke="#f2cf6b" stroke-width="2.800" fill="none" stroke-linecap="round"/>`],
      ['1953', ['しょくばいで', 'かんたんに'], `${bg(80, '#e6dcea', 150)}${desk}<path d="M50 22Q50 14 60 13V6H84V13Q94 14 94 22V60Q94 64 90 64H54Q50 64 50 60Z" fill="#e8f3f4"/><path d="M52 34H92V58Q92 62 88 62H56Q52 62 52 58Z" fill="#bcd8df"/><path d="M84 13Q94 14 94 22V60Q94 64 90 64H82Q87 60 86 40T80 13Z" fill="#8fb6c0" opacity=".5"/><rect x="57" y="2" width="30" height="7" rx="2" fill="#6b5a4c"/>${[[61, 53], [76, 56], [69, 43]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#9079bb"/><circle cx="${x - 1.500}" cy="${y - 1.500}" r="1.700" fill="#d5c9e8"/>`).join('')}<path d="M55 26V50" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>${R(6, i => `<circle cx="${104 + i * 7}" cy="${i % 2 ? 40 : 33}" r="4" fill="#e09d62"/>`)}<path d="M104 33L111 40L118 33L125 40L132 33L139 40" stroke="#fbead3" stroke-width="1.500" fill="none"/>`],
      ['いま', ['いちばん', 'たくさん'], `${bg(80, '#6fa9ad', 150)}<rect y="60" width="150" height="20" fill="#548d93"/><use href="#polyethylene-history-b" transform="translate(48 68) scale(0.52)"/><use href="#polyethylene-history-b" transform="translate(132 66) scale(0.46)"/><path d="M66 40Q66 34 72 33V27H80V33Q86 34 86 40V70H66Z" fill="#e5b844"/><path d="M80 33Q86 34 86 40V70H79Z" fill="#c4972c"/><rect x="70" y="22" width="12" height="7" rx="1.500" fill="#c9634e"/><path d="M92 48Q92 42 98 42H110Q116 42 116 48V72H92Z" fill="${WHITE}"/><path d="M109 42Q116 42 116 48V72H108Z" fill="#cfd9dc"/><rect x="98" y="35" width="12" height="7" rx="1.500" fill="#6a98bd"/><path d="M116 50Q124 50 123 58T116 64" stroke="#cfd9dc" stroke-width="3" fill="none"/><use href="#polyethylene-history-b" transform="translate(20 74) scale(0.38)"/><use href="#polyethylene-history-b" transform="translate(80 78) scale(0.36)"/>`],
    ];
    add('polyethylene-history', '320 378', '1898ねんにぐうぜんみつかり、1933ねんにまたぐうぜんみつかり、1939ねんにこうじょうでつくりはじめ、1940ねんごろにせんそうでレーダーにつかわれ、1953ねんにしょくばいができて、いまはいちばんたくさんつくられるプラスチックになった', `
      <defs><g id="polyethylene-history-b">${bag(0, 0)}</g></defs>${bg(378, '#d8bd97')}<path d="M75 48H245C330 48 -10 172 75 172H245C330 172 -10 296 75 296H245" stroke="#c9634e" stroke-width="5" stroke-dasharray="1 9" stroke-linecap="round" fill="none"/>
      ${panels('polyethylene-history', 148, 114, 80, L, i => [i % 2 ? 166 : 6, 8 + Math.floor(i / 2) * 124])}
      ${[0, 1, 2].map(i => `<circle cx="160" cy="${48 + i * 124}" r="9" fill="${WHITE}"/>${next(157.5, 48 + i * 124)}`).join('')}`);
  }

  // ---------- レジぶくろの れきし ----------
  {
    const paper = (x, y, s, more = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-15 -42L-11 -45L-7 -42L-3 -45L1 -42L5 -45L9 -42L13 -45L15 -42V0H-15Z" fill="#d3a878"/><path d="M8 -43L9 -42L13 -45L20 -46V-4L15 0H8Z" fill="#a87c52"/>${more}</g>`;
    const shop = c => `<rect y="44" width="150" height="16" fill="${c}"/>`;
    const strip = (c, n) => R(n, i => `<path d="M${i * 10} 0h10v7q-5 5 -10 0z" fill="${i % 2 ? WHITE : c}"/>`);
    const L = [
      ['1850ねんだい', ['かみぶくろを きかいで', 'つくる(ウォール)'], `${bg(60, '#e2d3bf', 150)}${shop('#a98a63')}<circle cx="26" cy="38" r="12" fill="#d3a878"/><circle cx="26" cy="38" r="4" fill="#6b4a35"/><path d="M26 26L52 32" stroke="#c49a6c" stroke-width="3"/><rect x="46" y="22" width="36" height="30" rx="3" fill="#5d6c75"/><rect x="74" y="22" width="8" height="30" rx="3" fill="#4a5860"/><circle cx="58" cy="37" r="10" fill="#e5b844"/><circle cx="58" cy="37" r="4" fill="#5d6c75"/><path d="M58 25V49M46 37H70M50 29L66 45M66 29L50 45" stroke="#e5b844" stroke-width="3"/><circle cx="58" cy="37" r="7" fill="none" stroke="#c4972c" stroke-width="2"/><rect x="82" y="44" width="66" height="5" rx="2.500" fill="#6b4a35"/><use href="#plastic-bag-history-p" transform="translate(97 44) scale(0.46)"/><use href="#plastic-bag-history-p" transform="translate(116 44) scale(0.46)"/><use href="#plastic-bag-history-p" transform="translate(135 44) scale(0.46)"/>`],
      ['1871', ['そこが たいらな', 'かみぶくろ(ナイト)'], `${bg(60, '#cfe0d3', 150)}${shop('#b98d61')}<circle cx="70" cy="13" r="6" fill="#c9634e"/><path d="M76 16L88 2L92 5L84 20Z" fill="#e2b45f"/><path d="M60 14Q54 4 60 4Q62 8 66 14Z" fill="#5f9f7f"/><use href="#plastic-bag-history-p" transform="translate(74 54) scale(0.95)"/><path d="M57 54H93" stroke="#865e3a" stroke-width="3" stroke-linecap="round"/>${shadow(112, 53, 10, 2)}<circle cx="112" cy="47" r="7" fill="#c9634e"/><circle cx="110" cy="45" r="2" fill="#e9a598"/>`],
      ['1919', ['ひもの もちての', 'かみぶくろ(デューベナー)'], `${bg(60, '#cdd9e4', 150)}${shop('#b98d61')}<use href="#plastic-bag-history-p" transform="translate(80 56) scale(0.8)"/><path d="M70 24V20Q70 7 80 7T90 20V24" stroke="${WHITE}" stroke-width="2.600" fill="none"/><path d="M73 22V56M87 22V56" stroke="${WHITE}" stroke-width="2.200"/>`],
      ['1959', ['つつを くりぬく ふくろ', '(トゥーリン)'], `${bg(60, '#e6e0d0', 150)}${shop('#8d9ca4')}<path d="M8 27H64V49H8Z" fill="#fbfaf5"/><path d="M8 43H64V49H8Z" fill="#c3cfca"/><ellipse cx="8" cy="38" rx="4" ry="11" fill="#b9c8c7"/><path d="M44 27V49M61 27V49" stroke="#a9b9b7" stroke-width="1.500" stroke-dasharray="3 2"/>${arrow(80, 38, 90, 9, '#e09d62', 6)}<path d="M94 52V20H112V28Q112 36 118 36T124 28V20H142V52Z" fill="#fbfaf5"/><path d="M134 20H142V52H134Z" fill="#c3cfca"/><path d="M113 7H123V20Q123 27 118 27T113 20Z" fill="#b9c8c7"/><path d="M128 6l4 -3M130 12h5" stroke="#8a7a69" stroke-width="1.800" stroke-linecap="round"/>`],
      ['1962', ['にっぽんで', 'レジぶくろの げんけい'], `${bg(60, '#7fa3bd', 150)}<path d="M0 12H150M0 24H150M0 36H150M0 48H150M20 0V60M40 0V60M60 0V60M80 0V60M100 0V60M120 0V60M140 0V60" stroke="#93b4cb" stroke-width="1"/><use href="#plastic-bag-history-b" transform="translate(80 55) scale(0.55)"/><path d="M106 7V55M103 7H109M103 55H109" stroke="${WHITE}" stroke-width="1.800"/><path d="M128 54L118 14L122 12L132 53L131 57Z" fill="#e5b844"/><path d="M128 54L132 53L131 57Z" fill="${INK}"/>`],
      ['1970ねんだい', ['にっぽんの スーパーに', 'ひろがる'], `${bg(60, '#f3e6d6', 150)}<rect y="48" width="150" height="12" fill="#c4b594"/>${strip('#5f9f7f', 15)}${[[32, 1, '#c9634e', 1], [78, 0.98, '#e5b844', 0], [124, 1, '#6a98bd', 1]].map(([x, s, c, l]) => person(x, 57, s * 0.78, { top: c, long: !!l, hair: l ? '#6b4a35' : '#3f3a36' })).join('')}<use href="#plastic-bag-history-b" transform="translate(46 59) scale(0.24)"/><use href="#plastic-bag-history-b" transform="translate(92 59) scale(0.24)"/><use href="#plastic-bag-history-b" transform="translate(138 59) scale(0.24)"/>`],
      ['1976', ['アメリカの', 'スーパーへ(モービル)'], `${bg(60, '#dcebee', 150)}<rect y="50" width="150" height="10" fill="#9aa39c"/><path d="M58 12H146V50H58Z" fill="#e7d3ae"/><path d="M58 8H146V18H58Z" fill="#c9634e"/><path d="M64 24H92V46H64ZM112 24H140V46H112Z" fill="#8dbbd3"/><rect x="95" y="24" width="14" height="26" fill="#6f9fae"/><path d="M102 24V50" stroke="#dcebee" stroke-width="1.500"/><g transform="translate(18 28)"><path d="M-6 -4H0L6 16H34" stroke="#5d6c75" stroke-width="2.500" fill="none"/><path d="M2 2H38L34 14H6Z" fill="#a9b9c0"/><path d="M2 2H38M4 8H36M12 2L13 14M20 2V14M28 2L27 14" stroke="#5d6c75" stroke-width="1.300"/><circle cx="10" cy="22" r="3.200" fill="${INK}"/><circle cx="30" cy="22" r="3.200" fill="${INK}"/></g><use href="#plastic-bag-history-b" transform="translate(40 38) scale(0.27)"/>`],
      ['2020', ['にっぽんで', 'レジぶくろが ゆうりょうに'], `${bg(60, '#cfe0d3', 150)}${shop('#b98d61')}<path d="M16 22H50V32H16Z" fill="#4a4f52"/><rect x="20" y="24.500" width="26" height="5" fill="#a9d3b4"/><path d="M12 33H54V50H12Z" fill="#7b8e98"/><path d="M46 33H54V50H46Z" fill="#5d6c75"/><path d="M16 37H42M16 42H42" stroke="#cfd9dc" stroke-width="3" stroke-dasharray="4 2"/><use href="#plastic-bag-history-b" transform="translate(84 54) scale(0.5)"/><circle cx="122" cy="33" r="12" fill="#c4972c"/><circle cx="121" cy="32" r="11" fill="#f2cf6b"/><path d="M116 26L121 32L126 26M121 32V39M116.500 33H125.500M116.500 36H125.500" stroke="#a87c2a" stroke-width="1.700" fill="none" stroke-linecap="round"/><path d="M108 53C106 47 112 46 118 48L136 44L150 44V56L122 57Z" fill="#f3cfae"/>`],
    ];
    add('plastic-bag-history', '320 420', 'レジぶくろのれきし。1850ねんだいかみぶくろのきかい、1871ねんそこがたいらなかみぶくろ、1919ねんひものもちて、1959ねんトゥーリンのふくろ、1962ねんにっぽんでげんけい、1970ねんだいにっぽんでひろがる、1976ねんアメリカのスーパー、2020ねんゆうりょうか', `
      <defs><g id="plastic-bag-history-b">${bag(0, 0)}</g><g id="plastic-bag-history-p">${paper(0, 0, 1)}</g></defs>${bg(420, '#6fa9ad')}<path d="M80 42H240C340 42 -20 145 80 145H240C340 145 -20 248 80 248H240C340 248 -20 351 80 351H240" stroke="#fbead3" stroke-width="5" stroke-dasharray="1 9" stroke-linecap="round" fill="none"/>
      ${panels('plastic-bag-history', 150, 95, 60, L, i => [i % 2 ? 166 : 4, 8 + Math.floor(i / 2) * 103])}
      ${[0, 1, 2, 3].map(i => `<circle cx="160" cy="${42 + i * 103}" r="8" fill="${WHITE}"/>${next(157.500, 42 + i * 103)}`).join('')}`);
  }

  // ---------- ポリエチレンと ビニール ----------
  {
    add('plastic-bag-polyethylene', '320 236', 'おみせのふくろはポリエチレン、ほんとうのビニールはうきわ', `
      ${bg(236, '#f3e6d6')}<path d="M14 40H146V46H14ZM14 88H146V94H14Z" fill="#b98d61"/>${[[22, 14, '#c9634e'], [40, 20, '#e5b844'], [58, 14, '#5f9f7f'], [104, 18, '#6a98bd'], [122, 14, '#e09d62']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="14" height="${40 - y}" rx="2" fill="${c}"/><rect x="${x + 9}" y="${y}" width="5" height="${40 - y}" rx="2" fill="#2a2924" opacity=".15"/>`).join('')}${[24, 40, 120, 136].map(x => `<circle cx="${x}" cy="81" r="7" fill="#e09d62"/><circle cx="${x - 2}" cy="79" r="2" fill="#f7d9b8"/>`).join('')}
      <rect y="164" width="160" height="72" fill="#c49a6c"/><rect y="164" width="160" height="5" fill="#ecd3ae"/>
      ${shadow(82, 177, 48, 6)}<path d="M50 104Q52 70 60 74L70 104ZM70 100Q80 66 84 72L82 104Z" fill="#5f9f7f"/>${bag(80, 177, 1.08, { more: '<circle cx="-14" cy="-19" r="13" fill="#e6b0a6"/><circle cx="12" cy="-20" r="13" fill="#ecd59b"/><circle cx="-2" cy="-37" r="11" fill="#e6b0a6"/>' })}
      <path d="M160 0H320V236H160Z" fill="#bfe0ea"/>${sun(292, 30, 13)}${cloud(206, 34, 0.8)}<path d="M160 74H320V236H160Z" fill="#5f9fc0"/><path d="M160 74H320V92H160Z" fill="#4f8fb3"/><path d="M160 150Q240 132 320 152V236H160Z" fill="#8fc6d6"/><path d="M160 186Q240 168 320 190V236H160Z" fill="#ecd9ae"/><path d="M160 186Q240 168 320 190" stroke="${WHITE}" stroke-width="5" fill="none"/>
      <path d="M176 98q6 -4 12 0t12 0M290 104q5 -4 10 0t10 0M172 140q6 -4 12 0" stroke="#cfe6ee" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      <ellipse cx="242" cy="150" rx="55" ry="22" fill="#33698c" opacity=".3"/>
      <g transform="translate(240 128)"><ellipse rx="52" ry="39" fill="#c9634e"/><path d="M-52 0A52 39 0 0 0 52 0A52 33 0 0 1 -52 0Z" fill="#a84c39"/>${[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => `<path d="M${a * 16} ${b * 37}Q${a * 32} ${b * 34} ${a * 42} ${b * 23}L${a * 20} ${b * 9}Q${a * 16} ${b * 14} ${a * 8} ${b * 15}Z" fill="${b > 0 ? '#e4e0d3' : WHITE}"/>`).join('')}<ellipse rx="22" ry="15" fill="#5f9fc0"/><path d="M-22 0A22 15 0 0 1 22 0A22 10 0 0 0 -22 0Z" fill="#a84c39"/><path d="M-42 -10Q-34 -26 -16 -31" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/><path d="M36 -20l5 -7l5 3l-4 7z" fill="#e5b844"/></g>
      <path d="M160 0V236" stroke="${WHITE}" stroke-width="5"/>
      ${tag(80, 196, 'ポリエチレン', null, null, 14)}${T(80, 224, 'おみせの ふくろ', 13)}${tag(242, 196, 'ほんとうの ビニール', null, null, 13)}${T(242, 224, 'うきわ など', 13)}`);
  }

  // ---------- たてに さける ----------
  {
    const hand = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 -90H16V-30H-14Z" fill="#6a98bd"/><path d="M6 -90H16V-30H6Z" fill="#4f7fa8"/><path d="M-12 -32H14V-14H-12Z" fill="#f3cfae"/><path d="M-26 -14Q-26 -20 -18 -20H20Q28 -20 28 -12V-4Q28 6 18 6H-16Q-26 6 -26 -4Z" fill="#f3cfae"/><path d="M-13 -8V4M0 -8V4M13 -8V4" stroke="#d9a883" stroke-width="2" stroke-linecap="round"/></g>`;
    const sack = c => `<path d="M-34 -108C-26 -122 -18 -122 -16 -112C-12 -76 12 -76 16 -112C18 -122 26 -122 34 -108C34 -78 46 -58 46 -26Q46 0 34 0H-34Q-46 0 -46 -26C-46 -58 -34 -78 -34 -108Z" fill="${c}"/>`;
    const s2 = '<path d="M25 -118Q31 -116 34 -108C34 -78 46 -58 46 -26Q46 0 34 0H24C40 -20 25 -76 25 -118Z" fill="#cfd8d5"/>';
    add('plastic-bag-tear', '320 262', 'レジぶくろはたてにひっぱるとつよいのに、あながあくとうえからしたへまっすぐさけやすい', `
      ${bg(262, '#cfe0d3')}<rect x="160" width="160" height="262" fill="#f3dccb"/><rect y="206" width="160" height="56" fill="#b98d61"/><rect x="160" y="206" width="160" height="56" fill="#c9a27c"/><path d="M0 206H320" stroke="${WHITE}" stroke-width="4"/>
      ${shadow(82, 212, 44, 5)}<g transform="translate(82 202)">${sack('#fbfaf5')}<circle cx="-18" cy="-22" r="17" fill="#ecc0b8"/><circle cx="16" cy="-21" r="17" fill="#efdca8"/><rect x="-12" y="-66" width="24" height="42" rx="3" fill="#cfe0ec"/><path d="M-24 -110C-22 -84 -34 -62 -36 -44M-12 -74L-20 -46M12 -74L20 -48M24 -108L28 -70" stroke="#d3dbd9" stroke-width="2.500" fill="none" stroke-linecap="round"/>${s2}</g>
      ${hand(82, 84)}
      ${arrow(26, 74, 0, 34, '#e09d62', 9)}${arrow(26, 196, 180, 34, '#e09d62', 9)}
      ${shadow(242, 212, 50, 5)}<g transform="translate(240 202)"><rect x="-12" y="-68" width="25" height="66" rx="3" fill="#6a98bd"/><path d="M5 -68H10Q13 -68 13 -65V-5Q13 -2 10 -2H5Z" fill="#4f7fa8"/>
        <path d="M-34 -108C-26 -122 -18 -122 -16 -112C-13 -86 -7 -84 -2 -84L-3 -76L-9 -40L-14 0H-34Q-46 0 -46 -26C-46 -58 -34 -78 -34 -108Z" fill="#fbfaf5"/><path d="M34 -108C26 -122 18 -122 16 -112C13 -86 7 -84 2 -84L3 -76L9 -40L15 0H34Q46 0 46 -26C46 -58 34 -78 34 -108Z" fill="#fbfaf5"/>${s2}
        <path d="M-2 -84L-3 -76L-9 -40L-14 0H-20L-15 -40L-8 -76Z" fill="#c3cfca"/><path d="M2 -84L3 -76L9 -40L15 0H21L15 -40L8 -76Z" fill="#e3e8e4"/>
        <path d="M-6 -82Q0 -88 6 -82Q8 -76 3 -73L0 -66L-3 -73Q-8 -76 -6 -82Z" fill="#8e3b30"/><path d="M-26 -108C-24 -84 -36 -62 -37 -44M24 -108L28 -70" stroke="#d3dbd9" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>
      ${hand(240, 84)}
      ${arrow(302, 194, 180, 62, '#c9634e', 8)}
      ${tag(82, 236, 'ひっぱると つよい', null, null, 13)}${tag(240, 236, 'でも さけやすい', null, null, 13)}`);
  }

  // ---------- おおきさの ばんごう ----------
  {
    const who = (x, c, hair, long) => `${person(x, 206, 2.15, { top: WHITE, long, hair, legs: false })}<path transform="translate(${x} 206) scale(2.150)" d="M-4.500 -23.500V-19H4.500V-23.500H6V-12.300Q0 -11 -6 -12.300V-23.500Z" fill="${c}"/>`;
    const say = (x, s, d) => `<path d="M${x + d * 2} 84L${x + d * 8} 104L${x + d * 18} 84Z" fill="${WHITE}"/><rect x="${x - 46}" y="28" width="92" height="58" rx="16" fill="${WHITE}"/>`;
    add('plastic-bag-size', '320 246', 'おなじおおきさのレジぶくろでも、ひがしにほんでは12ごう、にしにほんでは30ごうとよぶ', `
      ${bg(246, '#dfe9dc')}<rect width="160" height="246" fill="#f7dfc9"/><path d="M0 128H320" stroke="#fff" stroke-width="3" opacity=".6"/>${R(16, i => `<path d="M${i * 20} 0h20v12q-10 9 -20 0z" fill="${i % 2 ? WHITE : i < 8 ? '#d98472' : '#6fa985'}"/>`)}
      ${who(56, '#c9634e', '#5a4334', false)}${who(264, '#5f9f7f', '#6b4a35', true)}
      <rect y="180" width="320" height="66" fill="#b98d61"/><rect y="180" width="320" height="9" fill="#ecd3ae"/><path d="M0 189H320V193H0Z" fill="#94694a"/>
      ${shadow(162, 186, 46, 4)}${bag(160, 186, 1.12, { more: '<path d="M-26 -84C-26 -50 -26 -20 -24 0M26 -84C24 -50 25 -20 24 0" stroke="#d3dbd9" stroke-width="1.600" fill="none"/>' })}
      ${say(56, '', 1)}${say(264, '', -1)}
      ${T(56, 48, 'ひがし', 13)}${T(56, 74, '12ごう', 21, '#b8503c', 'middle', 700)}${T(264, 48, 'にし', 13)}${T(264, 74, '30ごう', 21, '#3f7f62', 'middle', 700)}
      ${tag(160, 217, 'おなじ ふくろ', null, null, 14)}`);
  }

  // ---------- レジぶくろの きまり ----------
  {
    const q = (y, h) => `<rect x="8" y="${y + 2}" width="166" height="${h}" rx="14" fill="#2a2924" opacity=".1"/><rect x="8" y="${y}" width="166" height="${h}" rx="14" fill="${WHITE}"/>`;
    const ok = (y, art) => `<rect x="214" y="${y}" width="100" height="74" rx="12" fill="#8fc0a2"/><path d="M214 ${y + 50}H314V${y + 62}Q314 ${y + 74} 302 ${y + 74}H226Q214 ${y + 74} 214 ${y + 62}Z" fill="#5f9f7f"/><g transform="translate(264 ${y + 48})">${art}</g>${T(264, y + 67, 'ただで いい', 12.5, '#fff', 'middle', 700)}`;
    const thick = (x, s, c, d, m) => `<g transform="translate(${x} 0) scale(${s})"><path d="M-14 -38H14V0H-14Z" fill="${c}"/><path d="M9 -38H14V0H9Z" fill="${d}"/><path d="M-6 -30Q0 -34 6 -30V-27H-6Z" fill="#5f9f7f"/>${m}</g>`;
    add('plastic-bag-fee-rules', '320 378', 'もちてがある？プラスチック？あつい・うみでとける・しょくぶついりのどれか？で、おかねがいるかきまる', `
      ${bg(378, '#f3e6d6')}
      ${person(274, 338, 1.7, { top: '#c9634e', legs: false, hair: '#3f3a36' })}<rect y="312" width="320" height="66" fill="#b98d61"/><rect y="312" width="320" height="8" fill="#ecd3ae"/>
      ${q(12, 60)}${q(100, 60)}${q(188, 74)}
      ${bag(146, 66, 0.52)}<ellipse cx="146" cy="26" rx="23" ry="9" fill="none" stroke="#c9634e" stroke-width="2.200"/>
      ${bag(146, 154, 0.52, { c: '#e3f0f3', d: '#a9cbd6', b: '#8fb6c4' })}
      ${ok(6, '<path d="M-17 -40H17V0H-17Z" fill="#eaf5f3" opacity=".9"/><path d="M11 -40H17V0H11Z" fill="#b5d2cd"/><ellipse cx="0" cy="-10" rx="9" ry="8" fill="#e09d62" opacity=".75"/><path d="M-17 -40H17" stroke="#fff" stroke-width="2"/><path d="M-12 -34V-6" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>')}
      ${ok(94, '<path d="M-10 -34Q-10 -46 -3 -46T4 -34" stroke="#865e3a" stroke-width="2.500" fill="none"/><path d="M-19 -35H13V0H-19Z" fill="#d3a878"/><path d="M13 -35L20 -39V-4L13 0Z" fill="#a87c52"/><path d="M-13 -35V0" stroke="#c49a6c" stroke-width="1.500"/>')}
      ${ok(188, `${thick(-30, 0.95, '#5a7f9e', '#3f617d', '')}<path d="M-44 -36H-42V0H-44Z" fill="#8fb4d3"/>${thick(1, 0.95, '#d5eaf2', '#9cc4d6', '<path d="M-14 -12q3.500 -4 7 0t7 0t7 0t7 0V0H-14Z" fill="#5f9fc0"/>')}${thick(32, 0.95, '#f4ecc9', '#d8cb93', '<path d="M0 -4V-14M0 -12Q-9 -13 -8 -21Q0 -20 0 -12ZM0 -9Q8 -10 8 -18Q0 -17 0 -9Z" fill="#4d8a63" stroke="#4d8a63" stroke-width="1.500"/>')}`)}
      ${arrow(210, 42, 90, 24)}${arrow(210, 130, 90, 24)}${arrow(210, 225, 90, 24)}
      ${arrow(66, 97, 180, 16)}${arrow(66, 185, 180, 16)}${arrow(66, 290, 180, 19)}
      ${T(17, 47, 'もちてが ある？', 13.5, '', 'start')}${T(17, 135, 'プラスチック？', 13.5, '', 'start')}
      ${T(17, 210, 'ぶあつい・うみで とける・', 12, '', 'start')}${T(17, 230, 'しょくぶつ いりの', 12, '', 'start')}${T(17, 250, 'どれか？', 12, '', 'start')}
      ${T(193, 26, 'いいえ', 12)}${T(193, 114, 'いいえ', 12)}${T(193, 209, 'はい', 12)}${T(80, 91, 'はい', 12, '', 'start')}${T(80, 179, 'はい', 12, '', 'start')}${T(80, 283, 'いいえ', 12, '', 'start')}
      ${shadow(174, 358, 34, 4)}${bag(170, 358, 0.68)}${[[228, 358], [240, 350], [222, 348]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 2}" rx="10" ry="6" fill="#a87c2a"/><ellipse cx="${x}" cy="${y}" rx="10" ry="6" fill="#f2cf6b"/><ellipse cx="${x}" cy="${y}" rx="6" ry="3.200" fill="#dcb244"/>`).join('')}
      <rect x="10" y="328" width="116" height="34" rx="17" fill="#c9634e"/>${T(68, 350, 'おかねが いる', 14.5, '#fff', 'middle', 700)}`);
  }

  // ---------- はみがきこの なかみ ----------
  {
    const ys = [32, 80, 128, 176, 224], px = 92, py = 177;
    const words = ['よごれを おとす こな', 'しっとり させる', 'あわ', 'スーッと する', 'むしばを ふせぐ'], lx = 182;
    const inner = [
      ['#d5dcdf', [[-9, -6], [0, -10], [9, -5], [-4, 1], [6, 3], [-11, 5], [-2, 10], [11, 11], [4, -2]].map(([x, y], i) => `<path d="M${x - 4} ${y}l3 -4l5 1l1 5l-4 3z" fill="${i % 2 ? WHITE : '#a9b6bb'}"/>`).join('')],
      ['#d3e6f1', `<path d="M0 -14C7 -5 10 0 10 5A10 10 0 0 1 -10 5C-10 0 -7 -5 0 -14Z" fill="#6a98bd"/><path d="M-5 4Q-4 9 1 10" stroke="#d9ecf5" stroke-width="2.500" fill="none" stroke-linecap="round"/>`],
      ['#a9d3da', `${smile(-6, -4, 8)}${smile(7, 3, 7)}${smile(-4, 10, 5)}${smile(6, -10, 4)}`],
      ['#e3f0d9', '<path d="M-1 13C-16 6 -14 -8 -10 -14C2 -12 6 0 -1 13Z" fill="#5f9f7f"/><path d="M-1 13C-2 0 6 -8 14 -8C16 2 10 11 -1 13Z" fill="#4d8a63"/><path d="M-1 13Q-3 0 -9 -11M-1 13Q4 2 12 -6" stroke="#b5dcc0" stroke-width="1.300" fill="none"/>'],
      ['#f3d9d2', `<path d="M0 -15L13 -10V0Q12 11 0 16Q-12 11 -13 0V-10Z" fill="#c9634e"/><path d="M0 -15L13 -10V0Q12 11 0 16Z" fill="#a84c39"/><path transform="translate(0 -1) scale(.27)" d="${tooth}" fill="${WHITE}"/>`],
    ];
    add('toothpaste-ingredients', '320 256', 'はみがきこには、よごれをおとすこな、しっとりさせるもの、あわ、スーッとするもの、むしばをふせぐものがはいっている', `
      ${bg(256, '#cfe5e6')}<path d="M0 50H320M0 110H320M0 170H320M40 0V50M120 0V50M260 0V50M20 50V110M300 50V110M120 110V170M20 170V204" stroke="#e3f0f0" stroke-width="2.500"/>
      <rect y="206" width="320" height="50" fill="#eee7da"/><rect y="206" width="320" height="6" fill="${WHITE}"/><path d="M0 212H320V216H0Z" fill="#cfc6b4"/>
      ${ys.map(y => `<path d="M${px} ${py}L164 ${y - 16}V${y + 16}Z" fill="${WHITE}" opacity=".42"/>`).join('')}
      ${at(84, 154, 78, tube(144, 60))}
      <path d="M78 152C76 160 82 162 76 168C64 166 62 174 66 180H116C122 172 114 164 104 168C98 162 92 164 90 152Z" fill="#8fd0c4"/><path d="M100 167Q114 164 119 172Q119 177 116 180H98Q106 174 100 167Z" fill="#69b3a7"/><path d="M72 174q4 -4 9 -2" stroke="#e3f6f2" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${shadow(80, 214, 66, 4)}${at(112, 200, 0, `<g transform="scale(-1 1)">${brush(104, 44)}</g>`)}
      ${ys.map((y, i) => `<circle cx="${lx + 1}" cy="${y + 2}" r="22" fill="#2a2924" opacity=".12"/><circle cx="${lx - 10}" cy="${y}" r="22" fill="${WHITE}"/><circle cx="${lx - 10}" cy="${y}" r="19.500" fill="${inner[i][0]}"/><g transform="translate(${lx - 10} ${y})">${inner[i][1]}</g>`).join('')}
      ${words.map((s, i) => { const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0) * 11.5 + 11; return `<g class="lb"><rect x="188" y="${ys[i] - 11}" width="${(w + 3).toFixed(1)}" height="22" rx="11" fill="${WHITE}"/>${T(199.5, ys[i] + 4.200, s, 11.5, '', 'start')}</g>`; }).join('')}
      ${tag(56, 238, 'はみがきこ', null, null, 13)}`);
  }

  // ---------- フッそ ----------
  {
    const f = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.34}" fill="#cde8d6"/>`;
    const acid = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e5b844"/><circle cx="${x - 1.500}" cy="${y - 1.500}" r="1.500" fill="#fbf1c9"/>`;
    const germ = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 0L-19 -3M-10 -9L-14 -14M0 -13V-19M10 -9L14 -14M13 0L19 -3M-9 9L-12 14M9 9L12 14" stroke="#6f5a99" stroke-width="3" stroke-linecap="round"/><circle r="13.500" fill="#9079bb"/><path d="M5 -12.500A13.500 13.500 0 0 1 0 13.500Q12 4 5 -12.500Z" fill="#6f5a99"/><circle cx="-4.500" cy="-2" r="1.800" fill="${INK}"/><circle cx="4.500" cy="-2" r="1.800" fill="${INK}"/><path d="M-4 6Q0 3 4 6" stroke="${INK}" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>`;
    add('toothpaste-fluoride', '320 262', 'フッそは、はをさんにつよくし、なおすのをはやくし、ばいきんがさんをだすのをおさえる', `
      ${bg(262, '#b8645f')}<path d="M0 0H320V40Q160 74 0 40Z" fill="#a3524e"/><path d="M0 120Q160 96 320 120V262H0Z" fill="#c97770"/>
      ${[-24, 344].map(x => `<g transform="translate(${x} 128) scale(1.900)"><path d="${tooth}" fill="#eee6d6"/></g>`).join('')}
      <g transform="translate(160 118) scale(2.300)"><path d="${tooth}" fill="#fffdf8"/><path d="M12 -31C16 -31 20 -29 22 -26C28 -16 24 -4 20 4C16 14 16 28 10 30Q7 30 6 24C10 10 22 -4 12 -31Z" fill="#dcdfda"/><path d="M-19 -20Q-22 -10 -17 -2" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/></g>
      <path d="M126 51Q100 45 99 82Q99 104 110 122" stroke="#8fcaa8" stroke-width="7" fill="none" stroke-linecap="round"/>${[[118, 50], [104, 62], [99, 80], [101, 98], [108, 115]].map(([x, y]) => f(x, y)).join('')}
      ${[[66, 72], [74, 98], [60, 118]].map(([x, y]) => `${acid(x, y)}`).join('')}<path d="M73 71L89 74L79 86M81 97L92 98L84 111" stroke="#f7e3a1" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M75 82L77 90L84 86ZM80 107L81 115L88 112Z" fill="#f7e3a1"/>
      <path d="M192 82Q200 66 214 66Q224 78 220 96Q206 100 192 82Z" fill="#cdbd98"/><path d="M203 88Q212 84 220 88Q220 93 219 97Q210 98 203 88Z" fill="#a3cfe0"/>
      ${[[206, 76], [214, 82], [204, 84]].map(([x, y]) => f(x, y, 4)).join('')}${[[250, 62], [262, 76], [246, 84], [270, 92], [256, 100]].map(([x, y], i) => i % 2 ? f(x, y, 4.500) : `<rect x="${x - 4.500}" y="${y - 4.500}" width="9" height="9" rx="2" fill="#a3cfe0"/><path d="M${x - 2.500} ${y - 2.500}h4" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/>`).join('')}${arrow(226, 78, 270, 12, '#f0b27a', 6)}
      <path d="M0 176Q50 146 92 166Q126 180 160 170Q196 180 228 166Q272 146 320 176V262H0Z" fill="#e3988f"/><path d="M0 204Q160 184 320 204V262H0Z" fill="#cf7f78"/><path d="M18 178Q50 160 84 172M236 172Q270 160 302 178" stroke="#f0b8b0" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${germ(160, 178, 1.25)}${acid(134, 156, 4)}${acid(187, 157, 4)}
      ${[[118, 172], [122, 190], [136, 203], [184, 203], [198, 190], [202, 172], [160, 209]].map(([x, y]) => f(x, y)).join('')}
      ${tag(60, 24, '① つよく する')}${tag(246, 24, '② はやく なおす')}${tag(160, 238, '③ ばいきんの さんを おさえる')}
      ${tag(276, 138, 'フッそ', 262, 80, 11.5)}${tag(34, 146, 'さん', 59, 119, 11.5)}`);
  }

  // ---------- こうじょうの ながれ ----------
  {
    // くちを したに して 立てた チューブ。op=おしりが あいて いる
    const up = (x, y, op, fill = 0) => `<g transform="translate(${x} ${y})"><path d="M-7 0V-9H7V0Z" fill="#c9634e"/><path d="M2 0V-9H7V0Z" fill="#a84c39"/><path d="${op ? 'M-13 -62H13V-15Q13 -9 7 -9H-7Q-13 -9 -13 -15Z' : 'M-14 -62H14L13 -15Q13 -9 7 -9H-7Q-13 -9 -13 -15Z'}" fill="${WHITE}"/>${fill ? `<path d="M-13 ${-9 - fill}H13V-15Q13 -9 7 -9H-7Q-13 -9 -13 -15Z" fill="#a6ddd3"/>` : ''}<path d="M-13 -42H13V-22H-13Z" fill="#6a98bd" opacity="${fill ? 0.55 : 1}"/><path d="M6 -62H13V-15Q13 -9 7 -9H4Q7 -30 6 -62Z" fill="#2a2924" opacity=".14"/>${op ? '<ellipse cy="-62" rx="13" ry="4" fill="#cfd9dc"/><ellipse cy="-61.500" rx="10.500" ry="2.700" fill="#7b8e98"/>' : '<path d="M-14 -64H14V-57H-14Z" fill="#b7c4c9"/><path d="M-11 -63V-58M-7 -63V-58M-3 -63V-58M1 -63V-58M5 -63V-58M9 -63V-58" stroke="#7b8e98" stroke-width="1.200"/>'}</g>`;
    const pot = (x, y, w) => `<path d="M${x - w} ${y}H${x + w}V${y + 34}Q${x + w} ${y + 58} ${x} ${y + 58}T${x - w} ${y + 34}Z" fill="#a9b9c0"/><path d="M${x + w * 0.6} ${y}H${x + w}V${y + 34}Q${x + w} ${y + 58} ${x} ${y + 58}Q${x + w * 0.7} ${y + 48} ${x + w * 0.6} ${y}Z" fill="#7b8e98"/><path d="M${x - w * 0.8} ${y + 8}V${y + 34}" stroke="#e3ebee" stroke-width="3" stroke-linecap="round"/>`;
    add('toothpaste-making', '320 306', 'こうじょうのながれ。はかる、ねる、あわをぬく、チューブにいれる、ねつでとじる、はこにつめる', `
      ${bg(306, '#dfe6e3')}<path d="M0 40H320M0 80H320M106 0V126M212 0V126M106 170V262M212 170V262" stroke="#d1dad6" stroke-width="2.500"/>
      <path d="M0 126H320V140H0Z" fill="#b7c4bf"/><path d="M0 126H320V130H0Z" fill="#f0f4f1"/><rect y="140" width="320" height="166" fill="#e9e3d3"/><path d="M106 170V270M212 170V270" stroke="#dcd4c0" stroke-width="2.500"/>
      <rect x="22" y="108" width="68" height="18" rx="4" fill="#5d6c75"/><rect x="42" y="111" width="28" height="11" rx="2" fill="#a9d3b4"/><path d="M47 116.500H65" stroke="#33524a" stroke-width="2.500" stroke-dasharray="4 2"/><rect x="18" y="101" width="76" height="7" rx="3" fill="#8d9ca4"/>
      <path d="M36 88Q44 68 56 66Q68 68 76 88Z" fill="${WHITE}"/><path d="M58 66Q68 68 76 88H64Q66 74 58 66Z" fill="#d5dcdf"/><path d="M24 82H88Q86 101 68 101H44Q26 101 24 82Z" fill="#6a98bd"/><path d="M72 82H88Q86 101 68 101H60Q72 98 72 82Z" fill="#4f7fa8"/>
      ${arrow(118, 92, 90, 12)}${arrow(224, 92, 90, 12)}
      ${pot(160, 66, 33)}<ellipse cx="160" cy="66" rx="33" ry="10" fill="#8d9ca4"/><ellipse cx="160" cy="67" rx="29" ry="8" fill="#a6ddd3"/><path d="M142 67Q150 60 160 66T178 66" stroke="#e6f7f3" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M160 34V68" stroke="#5d6c75" stroke-width="5"/><path d="M148 72Q160 62 172 72" stroke="#5d6c75" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="146" y="33" width="28" height="13" rx="4" fill="#c9634e"/><path d="M140 54A22 6 0 0 0 180 54" stroke="#c97f3e" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M184 49L183 58L175 55Z" fill="#c97f3e"/>
      <path d="M280 118H306V154H36V178" stroke="#6f7f88" stroke-width="10" fill="none" stroke-linejoin="round"/><path d="M280 116H308V151.500H34V178" stroke="#b7c4c9" stroke-width="2.800" fill="none" stroke-linejoin="round"/>
      ${pot(262, 66, 33)}<path d="M229 67Q229 48 262 47T295 67Z" fill="#b7c4c9"/><path d="M276 49Q295 53 295 67H281Q284 56 276 49Z" fill="#8d9ca4"/><circle cx="262" cy="88" r="19" fill="#5d6c75"/><circle cx="262" cy="88" r="15.500" fill="#a6ddd3"/>${[[255, 95, 3.4], [266, 92, 3], [259, 84, 3.6], [269, 81, 2.8], [262, 76, 2.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#eefaf7" stroke="#6fb3a7" stroke-width="1"/>`).join('')}<path d="M262 48V34H286" stroke="#6f7f88" stroke-width="6" fill="none" stroke-linejoin="round"/>${arrow(306, 34, 90, 9, '#6fa9ca', 6)}<circle cx="292" cy="24" r="2.800" fill="#fff"/><circle cx="302" cy="20" r="2.200" fill="#fff"/>
      <rect y="258" width="320" height="10" rx="0" fill="#4a5860"/><rect y="258" width="320" height="3" fill="#7b8e98"/>${R(11, i => `<circle cx="${14 + i * 29}" cy="273" r="6" fill="#8d9ca4"/><circle cx="${14 + i * 29}" cy="273" r="2" fill="#4a5860"/>`)}<rect y="280" width="320" height="26" fill="#c4b594"/>
      <path d="M22 174H50V184L41 192H31L22 184Z" fill="#7b8e98"/><path d="M42 174H50V184L41 192H38Z" fill="#5d6c75"/><path d="M33 192H39V226H33Z" fill="#8fd0c4"/>${up(36, 258, 1, 28)}${up(78, 258, 1)}
      ${arrow(112, 226, 90, 10)}
      <path d="M150 172V184H128V190M150 184H190V190" stroke="#5d6c75" stroke-width="5" fill="none"/><path d="M118 188H142V203H118Z" fill="#c9634e"/><path d="M178 188H202V203H178Z" fill="#c9634e"/><path d="M142 190H146V201H142ZM174 190H178V201H174Z" fill="#f0b27a"/>${up(160, 258, 0)}<path d="M136 210q4 4 0 8t0 8M184 210q4 4 0 8t0 8" stroke="#d98472" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${arrow(222, 226, 90, 10)}
      <path d="M232 206H306L314 214V258H226V214Z" fill="#c9a27c"/><path d="M226 214H298V258H226Z" fill="#d8b588"/><path d="M298 214H314V258H298Z" fill="#a98a63"/><path d="M232 206H306L298 214H226Z" fill="#8a6a4a"/><path d="M226 214L216 204L222 200L232 206Z" fill="#e3c69d"/>${[0, 1, 2, 3].map(i => `<path d="M${231 + i * 16} 190H${245 + i * 16}V214H${231 + i * 16}Z" fill="${WHITE}"/><path d="M${231 + i * 16} 196H${245 + i * 16}V208H${231 + i * 16}Z" fill="#6a98bd"/><path d="M${241 + i * 16} 190H${245 + i * 16}V214H${241 + i * 16}Z" fill="#2a2924" opacity=".18"/>`).join('')}<path d="M256 214H268V228H256Z" fill="#ecd9b4"/>
      ${num(18, 18, 1)}${tag(55, 18, 'はかる')}${num(126, 18, 2)}${tag(158, 18, 'ねる')}${num(222, 18, 3)}${tag(270, 18, 'あわを ぬく', null, null, 11.5)}
      ${num(18, 292, 4)}${tag(55, 292, 'いれる')}${num(126, 292, 5)}${tag(163, 292, 'とじる')}${num(236, 292, 6)}${tag(267, 292, 'はこ')}`);
  }

  // ---------- はみがきこの れきし ----------
  {
    const g = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${x - 1}" cy="${y - 1}" r="1" fill="#cde8d6"/>`;
    const table = (c = '#b98d61', l = '#ecd3ae') => `<rect y="66" width="102" height="20" fill="${c}"/><rect y="66" width="102" height="3" fill="${l}"/>`;
    const L = [
      ['1625', ['えどで', 'ちょうじやが', 'こなの はみがきを', 'うる'], `${bg(86, '#e2d3bf', 102)}<rect y="0" width="102" height="26" fill="#94694a"/><path d="M6 24H96V46H6Z" fill="#3f617d"/><path d="M28.500 28V46M51 28V46M73.500 28V46" stroke="#e2d3bf" stroke-width="2.500"/>${table()}<path d="M16 68Q12 54 22 50L20 45H36L34 50Q44 54 40 68Z" fill="#f3e6c8"/><path d="M31 50H34Q44 54 40 68H33Q38 58 31 50Z" fill="#cfb98d"/><path d="M21 50H35" stroke="#c9634e" stroke-width="2.500"/><path d="M52 68Q62 52 70 51Q80 52 90 68Z" fill="${WHITE}"/><path d="M71 51Q80 52 90 68H78Q78 58 71 51Z" fill="#d8d2c2"/><path d="M48 68H94V72H48Z" fill="#c9634e"/>`],
      ['1841', ['えのぐの', 'チューブが', 'はつめい される'], `${bg(86, '#dfe9dc', 102)}<path d="M50 14H92V56H50Z" fill="#c49a6c"/><path d="M54 18H88V52H54Z" fill="#cfe6ee"/><path d="M54 40Q68 30 88 42V52H54Z" fill="#79a975"/><circle cx="79" cy="26" r="4" fill="#f2cf6b"/>${table()}${at(66, 70, -8, tube(52, 26, '#5f9f7f', '#3f7f62'))}<path d="M66 70q10 -5 14 2q8 4 2 6q-12 2 -16 -4z" fill="#5f9f7f"/>`],
      ['1880', ['シェフィールドが', 'チューブの', 'はみがき'], `${bg(86, '#cfe5e6', 102)}${table('#eee7da', WHITE)}<path d="M14 36H30L28 66H16Z" fill="#a9cbd6"/><path d="M20 38L12 14" stroke="#e5b844" stroke-width="3.500" stroke-linecap="round"/><path d="M8 10L16 7L18 17L10 20Z" fill="${WHITE}"/>${at(76, 62, 14, tube(56, 28, '#8fd0c4', '#5fa598'))}<path d="M75 62q10 -2 10 5q8 6 -2 8q-12 0 -10 -7z" fill="#a6ddd3"/><path d="M80 66q5 1 4 5" stroke="#fff" stroke-width="1.800" fill="none" stroke-linecap="round"/>`],
      ['1888', ['しせいどうの', 'にほん はじめての', 'ねりはみがき'], `${bg(86, '#f3dccb', 102)}${table()}${shadow(46, 74, 30, 4)}<path d="M18 44H70V66Q70 74 62 74H26Q18 74 18 66Z" fill="#f4f1e6"/><path d="M58 44H70V66Q70 74 62 74H50Q60 66 58 44Z" fill="#cdc8b6"/><path d="M18 54H70V62H18Z" fill="#6a98bd"/><ellipse cx="44" cy="44" rx="26" ry="7.500" fill="#fffdf8"/><ellipse cx="44" cy="44.500" rx="21.500" ry="5.300" fill="#e58f86"/><path d="M32 44Q40 36 48 42Q54 38 57 45Z" fill="#f3b9b0"/><path d="M76 74L70 50Q82 42 92 48L96 72Z" fill="#f4f1e6"/><path d="M86 46Q90 46 92 48L96 72L88 73Z" fill="#cdc8b6"/>`],
      ['1901', ['ちゃいろい', 'しみの はの', 'なぞに きづく'], `${bg(86, '#dfe4ee', 102)}<g transform="translate(50 52) scale(.98)"><path d="${tooth}" fill="#fffdf8"/><path d="M12 -31C28 -24 26 -4 20 4C16 14 16 28 10 30Q7 30 6 24C10 10 22 -4 12 -31Z" fill="#d8dad2"/><path d="M-17 -14q6 -5 10 0q6 2 2 7q-8 5 -12 0zM4 -20q6 -2 8 3q2 6 -5 5q-7 -2 -3 -8zM-6 2q5 -2 6 2q-2 4 -6 2zM10 -4q5 -2 6 3q-3 4 -6 1z" fill="#a8763f"/></g><circle cx="66" cy="38" r="17" fill="#fff" opacity=".35"/><circle cx="66" cy="38" r="17" fill="none" stroke="#5d6c75" stroke-width="4"/><path d="M78 50L93 68" stroke="#8a5a3c" stroke-width="7" stroke-linecap="round"/><path d="M84 18Q84 11 90 11T96 17Q96 21 90 24V28" stroke="#c9634e" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="90" cy="34" r="2.300" fill="#c9634e"/>`],
      ['1922', ['にほんで', 'チューブを つくる'], `${bg(86, '#d9dfe0', 102)}<rect y="70" width="102" height="6" fill="#4a5860"/>${[10, 34, 58, 82, 100].map(x => `<circle cx="${x}" cy="80" r="4.500" fill="#8d9ca4"/>`).join('')}<path d="M38 0H64V26H38Z" fill="#7b8e98"/><path d="M56 0H64V26H56Z" fill="#5d6c75"/><path d="M44 26H58V38H44Z" fill="#b7c4c9"/>${[18, 51, 84].map(x => `<g transform="translate(${x} 70)"><path d="M-5 0V-6H5V0Z" fill="#93a1a7"/><path d="M-10 -34H10V-10Q10 -6 5 -6H-5Q-10 -6 -10 -10Z" fill="#dfe6e8"/><path d="M4 -34H10V-10Q10 -6 5 -6H2Z" fill="#a9b9c0"/><ellipse cy="-34" rx="10" ry="3" fill="#7b8e98"/><path d="M-6 -28V-13" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`).join('')}`],
      ['1945', ['すいどうに', 'フッそを いれる'], `${bg(86, '#cfe5e6', 102)}<path d="M0 26H102M0 56H102M30 26V56M74 0V26M74 56V86" stroke="#e3f0f0" stroke-width="2"/><path d="M50 14H64V24H50Z" fill="#8d9ca4"/><path d="M42 10H72" stroke="#c9634e" stroke-width="7" stroke-linecap="round"/><path d="M102 22H56Q38 22 38 40V44H52V40Q52 36 58 36H102Z" fill="#b7c4c9"/><path d="M102 31H58Q46 31 46 44H52V40Q52 36 58 36H102Z" fill="#7b8e98"/><path d="M40 46H50V86H40Z" fill="#8fc0dc"/><path d="M42.500 46V86" stroke="#d9ecf5" stroke-width="2"/>${g(45, 54)}${g(46, 66)}${g(44, 78)}<path d="M18 86Q20 76 40 78H52Q72 76 74 86Z" fill="#8fc0dc"/>${g(28, 82)}${g(62, 82)}`],
      ['1956', ['フッそ いりの', 'クレスト'], `${bg(86, '#e8dff0', 102)}${table('#8a7a9e', '#b9abc9')}<path d="M10 30H78L84 24H18Z" fill="#dfe6e8"/><path d="M10 30H78V52H10Z" fill="${WHITE}"/><path d="M78 30L84 24V46L78 52Z" fill="#b7c4c9"/><path d="M10 30H34V52H10Z" fill="#c9634e"/>${g(44, 41, 3.6)}${g(56, 41, 3.6)}${g(68, 41, 3.6)}<path d="M12 52H76V67H12Z" fill="#6b5d80"/>${at(88, 74, 0, tube(72, 24, '#c9634e', '#a84c39'))}${g(38, 74, 3)}${g(48, 74, 3)}`],
      ['2017', ['にほんで', '1500ppm まで', 'みとめられる'], `${bg(86, '#dcebdf', 102)}${table('#eee7da', WHITE)}<g transform="translate(50 74)"><path d="M-9 0V-10H9V0Z" fill="#5f9f7f"/><path d="M3 0V-10H9V0Z" fill="#3f7f62"/><path d="M-18 -58H18L16 -17Q16 -10 9 -10H-9Q-16 -10 -16 -17Z" fill="${WHITE}"/><path d="M-17.500 -46H17.500L16.500 -26H-16.500Z" fill="#6fae87"/><path d="M8 -58H18L16 -17Q16 -10 9 -10H5Q9 -30 8 -58Z" fill="#2a2924" opacity=".12"/><path d="M-19 -62H19V-55H-19Z" fill="#b7c4c9"/></g>${[[18, 66], [26, 60], [16, 56], [82, 66], [74, 60], [86, 56], [80, 50], [22, 48]].map(([x, y]) => g(x, y, 3.4)).join('')}<path d="M84 34L89 39L97 27" stroke="#c9634e" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
    ];
    add('toothpaste-history', '320 420', 'はみがきこのれきし。1625ねんにえどでこなのはみがき、1841ねんにえのぐのチューブ、1880ねんにチューブのはみがき、1888ねんににほんのねりはみがき、1901ねんにちゃいろいしみのはのなぞ、1922ねんににほんでチューブをつくる、1945ねんにすいどうにフッそ、1956ねんにフッそいりのクレスト、2017ねんににほんで1500ppmまで', `
      ${bg(420, '#c9a27c')}
      ${panels('toothpaste-history', 101, 132, 72, L.map(([a, b, c]) => [a, b, `<g transform="translate(0 -10)">${c}</g>`]), i => [4 + (i % 3) * 105.5, 8 + Math.floor(i / 3) * 138])}
      ${[0, 1, 2].map(r => [0, 1].map(c => { const x = 107.2 + c * 105.5, y = 50 + r * 138; return `<circle cx="${x}" cy="${y}" r="7.500" fill="${WHITE}"/>${next(x - 2.200, y)}`; }).join('')).join('')}`);
  }

  // ---------- よびかた ----------
  {
    const say = (x, w, s, c = WHITE) => `<path d="M${x - 7} 78L${x} 92L${x + 7} 78Z" fill="${c}"/><rect x="${x - w / 2}" y="44" width="${w}" height="36" rx="13" fill="${c}"/>${T(x, 67, s, 15, '', 'middle', 700)}`;
    add('toothpaste-words', '320 288', 'ねりねりのペーストなのに「はみがきこ（こな）」とよぶ。メーカーは「ハミガキ」、くには「しまざい」とよぶ', `
      ${bg(288, '#dcebee')}${cloud(110, 100, 0.55)}${cloud(300, 24, 0.7)}
      <rect y="146" width="320" height="12" fill="#8fb48b"/>
      <path d="M126 116L140 106V116L154 106V116L168 106V146H126Z" fill="#d9c4a2"/><path d="M168 106H188V146H168Z" fill="#b99b76"/><path d="M174 90H183L185 106H172Z" fill="#b0645a"/><path d="M132 124H140V131H132ZM146 124H154V131H146Z" fill="#8dbbd3"/><path d="M158 128H168V146H158Z" fill="#6b5a4c"/><path d="M174 116H183V123H174Z" fill="#8dbbd3"/>
      <path d="M220 114H308V146H220Z" fill="#ece4d2"/><path d="M294 114H308V146H294Z" fill="#cbbfa4"/><path d="M250 102H278V146H250Z" fill="#f6f0e0"/><path d="M247 102L264 90L281 102Z" fill="#a98a63"/><path d="M217 110H250V115H217ZM278 110H311V115H278Z" fill="#a98a63"/><path d="M258 146V128H270V146Z" fill="#6b5a4c"/><path d="M226 121H232V138H226ZM238 121H244V138H238ZM284 121H290V138H284ZM298 121H304V138H298Z" fill="#8dbbd3"/><path d="M254 106H274" stroke="#cbbfa4" stroke-width="2"/>
      ${person(56, 158, 1.5, { top: '#e5b844', long: true, hair: '#6b4a35' })}
      <rect y="158" width="320" height="130" fill="#eee7da"/><rect y="158" width="320" height="6" fill="${WHITE}"/><path d="M0 164H320V168H0Z" fill="#cfc6b4"/>
      <g transform="translate(0 18)">${shadow(118, 226, 96, 7)}${at(212, 206, 4, tube(186, 60))}
      <path d="M208 200C222 192 226 208 238 200C254 188 274 194 276 206C288 206 292 222 278 224H216C204 224 204 214 212 212Z" fill="#a6ddd3"/><path d="M268 196Q275 199 276 206C288 206 292 222 278 224H254Q282 214 268 196Z" fill="#74bdb0"/><path d="M232 210Q246 200 260 205M226 218q8 -3 14 0" stroke="#eefaf7" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>
      ${say(61, 112, 'はみがき こ？', '#fbe9b4')}${say(166, 76, 'ハミガキ')}${say(264, 78, 'しまざい')}
      ${tag(160, 20, 'なまえが いくつも', null, null, 14)}
      ${tag(226, 270, 'ねりねりの ペースト', 246, 235)}${tag(160, 177, 'メーカー', null, null, 11.5)}${tag(264, 177, 'くに', null, null, 11.5)}`);
  }

  // ---------- しましま ----------
  {
    add('toothpaste-stripes', '320 246', 'しましまのはみがきこは、しろいねりものと、いろのついたねりものが、まざらずにいっしょにでてくる', `
      ${bg(246, '#a7d3cf')}<path d="M0 46H320M0 112H320M60 0V46M200 0V46M130 46V112M270 46V112M40 112V178M300 112V178" stroke="#bcdedb" stroke-width="3"/>
      <rect y="192" width="320" height="54" fill="#eee7da"/><rect y="192" width="320" height="6" fill="${WHITE}"/><path d="M0 198H320V202H0Z" fill="#cfc6b4"/>
      <path d="M30 40L186 96L182 118L10 84Z" fill="#2a2924" opacity=".07"/>
      ${at(188, 104, 20, tube(184, 78, '#c9634e', '#a84c39'))}
      <path d="M96 26C92 8 104 0 112 0H146C146 18 128 26 122 42Q112 52 104 44Z" fill="#f3cfae"/><path d="M134 0H146C146 18 128 26 122 42Q116 48 110 47C116 28 134 18 134 0Z" fill="#e0b08a"/><path d="M103 36q6 -6 14 -2l-4 9q-6 3 -9 -1z" fill="#fbe3d3"/>
      <clipPath id="toothpaste-stripes-c"><path d="M184 94L190 113Q214 116 214 140V156H238V136Q238 100 206 97Z"/><path d="M196 158Q190 142 208 143H280Q300 144 298 158Q298 166 290 166H202Q196 166 196 158Z"/></clipPath>
      <path d="M184 94L190 113Q214 116 214 140V156H238V136Q238 100 206 97Z" fill="${WHITE}"/><path d="M196 158Q190 142 208 143H280Q300 144 298 158Q298 166 290 166H202Q196 166 196 158Z" fill="${WHITE}"/><path d="M198 161Q246 164 298 160Q297 166 290 166H202Q198 165 198 161Z" fill="#d5dcdf"/>
      <g fill="none" stroke="#cf4f42" stroke-width="3.600"><path d="M185 98Q220 98 233 128Q237 143 248 147H284Q293 148 296 156"/><path d="M187 104Q216 105 226 132Q230 150 242 154H298"/><path d="M189 110Q212 111 219 138Q222 158 236 161H296"/></g><path d="M202 156Q206 148 216 150" stroke="#cf4f42" stroke-width="3.600" fill="none" stroke-linecap="round"/>
      <path d="M202 164H292V186H202Z" fill="#f7fafa"/><path d="${R(11, i => `M${208 + i * 8} 166V186`)}" stroke="#a9cbd6" stroke-width="2.600"/><path d="M18 188H180L200 184H296Q304 184 304 191T296 198H18Q8 198 8 193T18 188Z" fill="#6a98bd"/><path d="M8 193H304Q303 198 296 198H18Q9 198 8 193Z" fill="#4f7fa8"/>
      <g class="lb"><circle cx="86" cy="68" r="15" fill="${WHITE}"/>${T(86, 75.5, '？', 20, '#b8503c', 'middle', 700)}</g>
      ${tag(224, 24, 'なかは どう なっている？', null, null, 12.5)}
      ${tag(160, 224, 'しろと いろが まざらずに でてくる', null, null, 13)}`);
  }

  // ---------- にがい オレンジジュース ----------
  {
    const head = (x, y, face) => `<g transform="translate(${x} ${y})"><path d="M-38 92Q-38 46 -14 42H14Q38 46 38 92Z" fill="#6a98bd"/><path d="M22 46Q38 54 38 92H26Q30 64 22 46Z" fill="#4f7fa8"/><path d="M-9 30H9V44Q0 52 -9 44Z" fill="#e3b08a"/><ellipse cx="-34" cy="4" rx="6" ry="8" fill="#eabf9b"/><ellipse cx="34" cy="4" rx="6" ry="8" fill="#eabf9b"/><path d="M0 -36C22 -36 34 -22 34 2C34 24 20 36 0 36S-34 24 -34 2C-34 -22 -22 -36 0 -36Z" fill="#f3cfae"/>${face}<path d="M-35 2C-42 -28 -24 -44 2 -43C28 -42 40 -24 35 2C32 -8 28 -14 24 -20C14 -14 -8 -14 -20 -22C-26 -16 -32 -8 -35 2Z" fill="#6b4a35"/><path d="M-26 -26Q-16 -37 0 -38" stroke="#8d6749" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>`;
    const eyes = '<circle cx="-13" cy="3" r="2.800" fill="#3a3833"/><circle cx="13" cy="3" r="2.800" fill="#3a3833"/><circle cx="-21" cy="13" r="5" fill="#eda9a0" opacity=".8"/><circle cx="21" cy="13" r="5" fill="#eda9a0" opacity=".8"/>';
    add('toothpaste-orange-juice', '320 236', 'はをみがいたすぐあとにオレンジジュースをのむと、あまくなくてにがくかんじる', `
      ${bg(236, '#cfe5e6')}<path d="M0 60H105M0 120H105M50 0V60M20 60V120M84 60V120" stroke="#e3f0f0" stroke-width="2.500"/><rect x="105" width="110" height="236" fill="#fbe9c8"/><rect x="215" width="105" height="236" fill="#c3cba4"/>
      ${R(12, i => `<path transform="translate(268 100) rotate(${i * 30})" d="M-7 -140L0 -56L7 -140Z" fill="#d3d9b8"/>`)}
      ${head(52, 98, `${eyes}<path d="M-12 17Q0 13 12 17Q12 27 0 28T-12 17Z" fill="#fffdf8"/><path d="M-12 17Q0 13 12 17Q12 27 0 28T-12 17Z" fill="none" stroke="#c9836f" stroke-width="1.500"/>`)}
      <path d="M46 118H92Q97 118 97 122T92 126H46Z" fill="#e5b844"/><path d="M46 123H97Q96 126 92 126H46Z" fill="#c4972c"/><path d="M40 114H60V121H40Z" fill="#fff"/>${smile(40, 125, 6)}${smile(50, 128, 5)}${smile(60, 125, 6)}${smile(33, 121, 4)}<path d="M80 190Q98 170 92 134" stroke="#6a98bd" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="90" cy="125" r="10" fill="#f3cfae"/><path d="M84 122h9M84 127h9" stroke="#d9a883" stroke-width="1.600" stroke-linecap="round"/>
      ${head(160, 98, '<path d="M-18 3Q-13 -2 -8 3M8 3Q13 -2 18 3" stroke="#3a3833" stroke-width="2.600" fill="none" stroke-linecap="round"/><circle cx="-22" cy="13" r="5" fill="#eda9a0" opacity=".8"/><circle cx="22" cy="13" r="5" fill="#eda9a0" opacity=".8"/>')}
      <path d="M144 114H176L172 158H148Z" fill="#eef7f8"/><path d="M145 124H175L171.500 155H148.500Z" fill="#f0a552"/><path d="M166 124H175L171.500 155H164Z" fill="#d98434"/><ellipse cx="160" cy="124" rx="15" ry="3.500" fill="#f7c27d"/><path d="M144 114H176L175.200 123H144.800Z" fill="#fff" opacity=".5"/><path d="M130 192Q118 164 141 146M190 192Q202 164 179 146" stroke="#6a98bd" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="145" cy="143" r="9.500" fill="#f3cfae"/><circle cx="175" cy="143" r="9.500" fill="#f3cfae"/>
      ${head(268, 98, '<path d="M-20 -2L-9 3L-20 8M20 -2L9 3L20 8" stroke="#3a3833" stroke-width="2.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 -10L-8 -6M20 -10L8 -6" stroke="#6b4a35" stroke-width="2.800" stroke-linecap="round"/><path d="M-13 21Q-8 14 -3 19T7 18T14 22" stroke="#8e3b30" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-2 19Q-3 32 4 32T9 19Z" fill="#d98077"/><path d="M3.500 21V27" stroke="#b8605a" stroke-width="1.500" stroke-linecap="round"/>')}
      <path d="M302 74q6 7 0 11q-6 -4 0 -11zM236 66q5 6 0 9q-5 -3 0 -9z" fill="#8fc0dc"/>
      <rect y="178" width="320" height="58" fill="#b98d61"/><rect y="178" width="320" height="6" fill="#ecd3ae"/>
      <path d="M238 146H266L263 182H241Z" fill="#eef7f8"/><path d="M239.500 160H264.500L262.500 179H241.500Z" fill="#f0a552"/><path d="M257 160H264.500L262.500 179H256Z" fill="#d98434"/><ellipse cx="252" cy="160" rx="12.500" ry="2.800" fill="#f7c27d"/>
      <path d="M105 0V178M215 0V178" stroke="${WHITE}" stroke-width="4"/>${[105, 215].map(x => `<circle cx="${x}" cy="84" r="10" fill="${WHITE}"/>${next(x - 3, 84)}`).join('')}
      ${tag(160, 26, 'すぐ あとに', null, null, 13)}${T(268, 34, 'にがい！', 19, '#b8503c', 'middle', 700)}
      ${tag(160, 210, 'みがいた すぐ あとの ジュース', null, null, 13.5)}`);
  }
})();
