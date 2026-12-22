// 場面の図 たべもの その1（「きほん」の図の描き直し）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, drop, add } = window.AHA_SCENE;

  // おこめ：田んぼの穂の1粒を大きく切った断面
  const momi = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-13 0C-9 -8 6 -8 14 0C6 8 -9 8 -13 0Z" fill="#d9b45a"/><path d="M-13 0C-6 2 6 2 14 0C6 8 -9 8 -13 0Z" fill="#bd9440"/><path d="M-8 -3Q2 -6 9 -1.500" stroke="#ecd28c" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>`;
  const ine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-3 -22 -12 -32M0 0Q1 -24 2 -34M0 0Q4 -20 13 -30" stroke="#7da35c" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M2 -34Q5 -42 12 -36M-12 -32Q-17 -39 -22 -32M13 -30Q20 -35 23 -27" stroke="#d9b45a" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-dasharray="3 2.400"/></g>`;
  add('rice-basics', '320 250', 'もみのなかみ。そとがわからもみがら、ちゃいろいぬか、はしにはいが、なかのしろいところがはいにゅう', `
    ${bg(250, '#dcebee')}${cloud(262, 30, 0.8)}<path d="M0 62Q60 34 120 56T240 48T320 58V90H0Z" fill="#a9c79a"/>
    <rect y="76" width="320" height="174" fill="#dcc47e"/><path d="M0 76H320V96H0Z" fill="#cbb56a"/><path d="M0 204Q160 192 320 204V250H0Z" fill="#a8865e"/>
    ${[14, 48, 82, 116, 150, 184, 218, 252, 286, 316].map((x, i) => ine(x, 102 + (i % 2) * 4, 0.72)).join('')}${[8, 300, 320].map((x, i) => ine(x, 236 - i * 3, 1.350)).join('')}
    <path d="M0 58C18 62 28 84 34 118Q37 132 48 138" stroke="#7da35c" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${momi(14, 82, 60, 1.100)}${momi(40, 88, 40, 1.100)}${momi(20, 116, 96, 1.100)}
    <path d="M46 142C50 92 112 72 164 74C222 75 276 92 290 134C286 184 224 206 162 207C106 207 50 192 46 142Z" fill="#2a2924" opacity=".13" transform="translate(4 7)"/>
    <path d="M46 142C50 92 112 72 164 74C222 75 276 92 290 134C286 184 224 206 162 207C106 207 50 192 46 142Z" fill="#dcb65c"/><path d="M46 142C50 192 106 207 162 207C224 206 286 184 290 134C272 174 218 193 162 193C112 193 62 180 46 142Z" fill="#bd9440"/><path d="M62 122C84 88 128 80 164 81C204 82 236 94 260 109" stroke="#efd792" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M60 141C62 104 116 88 162 89C214 89 264 102 274 135C270 174 214 191 160 191C112 191 62 178 60 141Z" fill="#a06a3a"/>
    <path d="M69 141C70 111 118 97 162 98C210 98 256 109 265 136C262 167 208 182 160 182C116 182 70 172 69 141Z" fill="#fbf8ec"/><path d="M69 141C70 172 116 182 160 182C208 182 262 167 265 136C250 160 204 168 160 168C120 168 82 162 69 141Z" fill="#e9e2cc"/>
    <path d="M69 142C77 139 94 141 100 152C104 162 103 170 101 175C82 169 70 159 69 142Z" fill="#e8b84a"/><path d="M75 148Q88 150 93 166" stroke="#f7dc8e" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${T(168, 143, 'はいにゅう', 15)}
    ${tag(214, 58, 'もみがら', 200, 82)}${tag(272, 196, 'ぬか', 232, 166)}${tag(62, 222, 'はいが', 86, 158)}`);

  // マヨネーズ
  const egg = (x, y) => `<path d="M${x - 24} ${y - 22}l6 -5l6 6l6 -7l6 7l6 -7l6 7l6 -6l6 5C${x + 25} ${y - 6} ${x + 14} ${y} ${x} ${y}S${x - 25} ${y - 6} ${x - 24} ${y - 22}Z" fill="#f7ead8"/><path d="M${x + 8} ${y - 21}l4 -1l6 -5l6 5C${x + 25} ${y - 6} ${x + 14} ${y} ${x} ${y}C${x + 8} ${y - 4} ${x + 10} ${y - 12} ${x + 8} ${y - 21}Z" fill="#e2cbb0"/>`;
  add('mayonnaise-basics', '320 250', 'マヨネーズは、しょくぶつゆと、すと、たまごのきみをまぜたもの。あぶらがおもさの65パーセントいじょう', `
    ${room(250, 146, '#dfe9dc', '#cfa676')}<path d="M0 146H320V154H0Z" fill="#dcb98c"/><path d="M0 188H320V250H0Z" fill="#b98d60"/><path d="M0 188H320V192H0Z" fill="#a47a50"/>
    <path d="M0 0H320V34H0Z" fill="#d3e0d0"/>
    ${shadow(46, 172, 32, 5)}
    <path d="M38 30H54V54C54 62 70 66 70 84V166Q70 172 64 172H28Q22 172 22 166V84C22 66 38 62 38 54Z" fill="#f6ecc4"/><path d="M38 54H54C54 62 70 66 70 84V166Q70 172 64 172H28Q22 172 22 166V84C22 66 38 62 38 54Z" fill="#efc95f"/><path d="M58 68Q70 72 70 84V166Q70 172 64 172H56Q60 168 60 160V84Q60 76 58 68Z" fill="#d6a93e"/><path d="M29 86V150" stroke="#fbe7a4" stroke-width="4" stroke-linecap="round"/><rect x="36" y="20" width="20" height="13" rx="3" fill="#c9634e"/><path d="M49 20h4q3 0 3 3v7q0 3 -3 3h-4z" fill="#a84c39"/>
    ${T(89, 120, '＋', 17)}
    ${shadow(120, 172, 22, 4)}<path d="M114 76H126V90C126 96 136 98 136 108V167Q136 172 131 172H109Q104 172 104 167V108C104 98 114 96 114 90Z" fill="#eff3ea"/><path d="M104 112H136V167Q136 172 131 172H109Q104 172 104 167Z" fill="#e6dcae"/><path d="M128 112H136V167Q136 172 131 172H125Q128 170 128 166Z" fill="#cdbf88"/><path d="M109 108V160" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".8"/><rect x="112" y="67" width="16" height="11" rx="3" fill="#5f9f7f"/><path d="M123 67h2q3 0 3 3v5q0 3 -3 3h-2z" fill="#46806a"/>
    ${T(150, 120, '＋', 17)}
    ${shadow(184, 173, 27, 4)}<circle cx="184" cy="143" r="15" fill="#e9a93a"/><circle cx="180" cy="138" r="8" fill="#f5c767"/>${egg(184, 172)}
    ${next(220, 146)}
    ${shadow(270, 173, 32, 5)}<path d="M264 34H276L281 58H259Z" fill="#c9634e"/><path d="M272 34H276L281 58H274Z" fill="#a84c39"/><rect x="254" y="56" width="32" height="12" rx="3" fill="#c9634e"/><path d="M277 56h6q3 0 3 3v6q0 3 -3 3h-6z" fill="#a84c39"/>
    <path d="M256 68H284C288 82 299 88 299 106V162Q299 173 289 173H251Q241 173 241 162V106C241 88 252 82 256 68Z" fill="#fbefc4"/><path d="M280 68H284C288 82 299 88 299 106V162Q299 173 289 173H279Q287 170 287 160V106C287 92 282 84 280 68Z" fill="#e6d294"/><path d="M249 104V126" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><rect x="241" y="130" width="58" height="24" fill="#c9634e"/><path d="M287 130H299V154H287Z" fill="#a84c39"/><path d="M252 142q5 -8 10 0t10 0t10 0" stroke="#fbefc4" stroke-width="3.600" fill="none" stroke-linecap="round"/>
    ${tag(46, 128, 'あぶら')}${tag(120, 142, 'す')}${tag(184, 98, 'たまごの きみ', 184, 132, 11.500)}${tag(272, 18, 'マヨネーズ')}
    <rect x="20" y="201" width="280" height="18" rx="9" fill="${WHITE}"/><path d="M29 201H202V219H29A9 9 0 0 1 29 201Z" fill="#efc95f"/><path d="M29 214H202V219H29Q23 219 21 214Z" fill="#d6a93e"/>
    ${T(160, 239, 'あぶらが おもさの 65％いじょう', 13, WHITE)}`);

  // ケチャップ
  const tomato = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 20})"><path d="M0 -16C14 -22 23 -10 21 2C19 14 10 19 0 19S-19 14 -21 2C-23 -10 -14 -22 0 -16Z" fill="#cf4a34"/><path d="M12 -17C22 -14 23 -4 21 2C19 14 10 19 0 19C12 12 16 -2 12 -17Z" fill="#a83624"/><ellipse cx="-11" cy="-5" rx="4" ry="6" fill="#e58572"/><path d="M0 -15L-11 -17L-5 -11L-8 -4L0 -10L8 -4L5 -11L11 -17L2 -15L3 -22H-1Z" fill="#4f9a74"/></g>`;
  add('ketchup-basics', '320 280', 'ケチャップは、につめたトマトに、しお・す・さとう・たまねぎ・スパイスをいれてあじをつけたもの', `
    ${room(280, 142, '#f3e6d6', '#cfa676')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 40 + 20} 0V138" stroke="#e8d7c1" stroke-width="1.500"/>`).join('')}<path d="M0 50H320M0 96H320" stroke="#e8d7c1" stroke-width="1.500"/>
    <rect y="142" width="320" height="22" fill="#dcb98c"/><rect y="164" width="320" height="116" fill="#b98d60"/><rect x="8" y="196" width="304" height="74" rx="8" fill="#f1dfc4"/><rect x="8" y="238" width="304" height="8" fill="#c49a6c"/><rect y="164" width="320" height="4" fill="#a47a50"/>
    ${shadow(48, 153, 38, 5)}${tomato(34, 134, 19)}${tomato(66, 138, 16)}${tomato(50, 108, 16)}
    ${next(94, 118)}
    <rect x="106" y="144" width="108" height="14" rx="4" fill="#4a5257"/><path d="M122 144q4 -10 8 0q4 -12 8 0q4 -10 8 0q4 -12 8 0q4 -10 8 0q4 -12 8 0q4 -10 8 0q4 -12 8 0z" fill="#6aa5cf"/>
    <path d="M104 100H116V108H104ZM204 100H216V108H204Z" fill="#4a5257"/><path d="M114 88H206V128Q206 138 196 138H124Q114 138 114 128Z" fill="#8fa3ad"/><path d="M186 88H206V128Q206 138 196 138H176Q186 136 186 126Z" fill="#6f8590"/><path d="M121 104V126" stroke="#c6d2d8" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="160" cy="88" rx="46" ry="10" fill="#b7c5cc"/><ellipse cx="160" cy="89" rx="41" ry="7.500" fill="#b8402c"/><ellipse cx="148" cy="88" rx="7" ry="2.600" fill="#da7a66"/><ellipse cx="172" cy="91" rx="5" ry="2" fill="#da7a66"/><ellipse cx="182" cy="87" rx="3.500" ry="1.500" fill="#da7a66"/>
    <path d="M186 88L204 46" stroke="#b0835a" stroke-width="5" stroke-linecap="round"/>
    ${[140, 158, 176].map(x => `<path d="M${x} 74q-6 -7 0 -13t0 -13" stroke="${WHITE}" stroke-width="3.600" fill="none" stroke-linecap="round"/>`).join('')}
    ${next(228, 118)}
    ${shadow(275, 154, 28, 4)}<path d="M268 38H282L286 58H264Z" fill="${WHITE}"/><path d="M278 38H282L286 58H279Z" fill="#dcd6c8"/><rect x="258" y="56" width="34" height="11" rx="3" fill="${WHITE}"/><path d="M283 56h6q3 0 3 3v5q0 3 -3 3h-6z" fill="#dcd6c8"/>
    <path d="M261 67H289C291 78 301 82 301 96V144Q301 154 291 154H259Q249 154 249 144V96C249 82 259 78 261 67Z" fill="#cf4a34"/><path d="M285 67H289C291 78 301 82 301 96V144Q301 154 291 154H281Q290 151 290 142V96C290 84 286 78 285 67Z" fill="#a83624"/><path d="M256 96V136" stroke="#e58572" stroke-width="4" stroke-linecap="round"/><circle cx="273" cy="114" r="14" fill="#fbf1d9"/>${tomato(273, 115, 9)}
    ${arrow(160, 168, 0, 19)}
    <path d="M26 212H46L49 238H23Z" fill="#dfe9ee"/><path d="M27 222H45.500L48 238H24.500Z" fill="${WHITE}"/><path d="M27 212Q27 203 36 203T45 212Z" fill="#8fa3ad"/><circle cx="33" cy="208" r="1" fill="${INK}"/><circle cx="37" cy="206.500" r="1" fill="${INK}"/><circle cx="40" cy="209" r="1" fill="${INK}"/>
    <path d="M91 201H99V210Q106 213 106 219V238H84V219Q84 213 91 210Z" fill="#e6dcae"/><path d="M100 211Q106 214 106 219V238H98Q101 230 100 211Z" fill="#cdbf88"/><rect x="90" y="198" width="10" height="6" rx="2" fill="#5f9f7f"/>
    <path d="M136 218Q148 200 160 210Q168 200 176 214L182 226H132Z" fill="${WHITE}" opacity="0"/><path d="M140 222Q150 204 160 206T180 222Z" fill="${WHITE}"/><path d="M163 206Q172 208 180 222H168Z" fill="#e3ddcf"/><path d="M134 221H186Q184 238 172 238H148Q136 238 134 221Z" fill="#6a98bd"/><path d="M174 221H186Q184 238 172 238H164Q174 234 174 221Z" fill="#4f7fa8"/>
    <path d="M222 199C223 208 240 211 240 224C240 234 232 238 222 238S204 234 204 224C204 211 221 208 222 199Z" fill="#d79a4c"/><path d="M224 206C230 211 240 213 240 224C240 234 232 238 222 238C232 230 232 216 224 206Z" fill="#b47a34"/><path d="M219 210Q208 220 214 233M222 208V236" stroke="#efc084" stroke-width="1.600" fill="none" stroke-linecap="round"/>
    <path d="M270 211H296V232Q296 238 290 238H276Q270 238 270 232Z" fill="#e8eef0"/><path d="M272 219H294V231Q294 236 289 236H277Q272 236 272 231Z" fill="#a8643a"/><rect x="268" y="203" width="30" height="9" rx="3" fill="#8a6449"/><circle cx="278" cy="225" r="1.600" fill="#d99a5e"/><circle cx="286" cy="229" r="1.600" fill="#d99a5e"/><circle cx="288" cy="222" r="1.600" fill="#6b4a35"/>
    ${tag(160, 20, 'につめる', null, null, 13)}${tag(50, 72, 'トマト')}
    ${T(36, 261, 'しお', 12)}${T(95, 261, 'す', 12)}${T(160, 261, 'さとう', 12)}${T(222, 261, 'たまねぎ', 12)}${T(283, 261, 'スパイス', 12)}`);

  // とうふ：上の段で しぼるまで、下の段で 右から左へ かためる
  const bean = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="7" ry="5.600" fill="#e3c27a"/><path d="M-6 2.500Q0 5 6.500 1.500Q5 5.600 0 5.600T-6 2.500Z" fill="#c49f55"/><ellipse cx="-2" cy="-2" rx="2.600" ry="1.500" fill="#f5e2b0"/></g>`;
  add('tofu-basics', '320 280', 'だいずをふやかしてすりつぶし、にて、しぼるととうにゅうとおからにわかれる。とうにゅうをかためるととうふ', `
    ${bg(280, '#e4ecdf')}<rect y="98" width="320" height="42" fill="#cfa676"/><rect y="98" width="320" height="6" fill="#e0bd90"/><rect y="136" width="320" height="5" fill="#a47a50"/><rect y="232" width="320" height="48" fill="#cfa676"/><rect y="232" width="320" height="6" fill="#e0bd90"/>
    ${shadow(42, 101, 30, 4)}<path d="M12 64H72Q70 99 52 99H32Q14 99 12 64Z" fill="#6a98bd"/><path d="M58 64H72Q70 99 52 99H42Q58 92 58 64Z" fill="#4f7fa8"/><ellipse cx="42" cy="64" rx="30" ry="9" fill="#8fb6d3"/><ellipse cx="42" cy="65" rx="26" ry="6.500" fill="#cfe6ef"/>${bean(28, 65, 10)}${bean(42, 62, -20)}${bean(56, 65, 15)}${bean(37, 69, 0)}${bean(50, 69, -10)}
    ${next(80, 74)}
    ${shadow(120, 101, 28, 4)}<path d="M94 64H146Q144 92 132 95V99H108V95Q96 92 94 64Z" fill="#a9785a"/><path d="M134 64H146Q144 92 132 95V99H122Q134 88 134 64Z" fill="#875a40"/><ellipse cx="120" cy="64" rx="26" ry="8" fill="#c79a7c"/><ellipse cx="120" cy="65" rx="21" ry="5.500" fill="#f1e2b8"/>${bean(107, 65, 0, 0.700)}${bean(132, 66, 20, 0.700)}<path d="M119 64L134 28" stroke="#b98d60" stroke-width="8" stroke-linecap="round"/><path d="M121 65L136 29" stroke="#96693f" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M100 48Q104 40 114 41" stroke="#e09d62" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M96 46L99 55L106 49Z" fill="#e09d62"/>
    ${next(156, 74)}
    <rect x="170" y="95" width="58" height="6" rx="2" fill="#4a5257"/><path d="M178 95q3 -9 6 0q3 -10 6 0q3 -9 6 0q3 -10 6 0q3 -9 6 0q3 -10 6 0q3 -9 6 0z" fill="#e09d62"/>
    <path d="M172 58H226V80Q226 87 219 87H179Q172 87 172 80Z" fill="#8fa3ad"/><path d="M214 58H226V80Q226 87 219 87H206Q214 86 214 78Z" fill="#6f8590"/><path d="M165 65h8M225 65h8" stroke="#6f8590" stroke-width="5" stroke-linecap="round"/><ellipse cx="199" cy="58" rx="27" ry="7" fill="#b7c5cc"/><ellipse cx="199" cy="59" rx="23" ry="4.800" fill="#f4e8c6"/>${[188, 200, 212].map(x => `<path d="M${x} 48q-5 -5 0 -10t0 -10" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    ${next(239, 74)}
    <path d="M282 16V26" stroke="#8a6449" stroke-width="3"/><path d="M279 26H285L290 34C302 44 304 66 282 68C260 66 262 44 274 34Z" fill="#fbf4e2"/><path d="M285 28L290 34C302 44 304 66 282 68C296 58 294 42 285 28Z" fill="#ddd0b2"/><path d="M281 32Q272 44 274 58M283 32Q286 46 283 62" stroke="#ddd0b2" stroke-width="1.600" fill="none"/><path d="M273 31H291" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/>
    <path d="M264 40Q258 48 260 58M300 40Q307 48 304 58" stroke="#e09d62" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${drop(275, 74, 3, 0, WHITE)}${drop(289, 75, 3, 0, WHITE)}${drop(282, 80, 3, 0, WHITE)}${shadow(282, 101, 26, 3)}<path d="M258 86H306L301 100H263Z" fill="#6a98bd"/><ellipse cx="282" cy="86" rx="24" ry="5" fill="#8fb6d3"/><ellipse cx="282" cy="86.500" rx="20" ry="3.400" fill="${WHITE}"/>
    ${T(42, 125, 'ふやかす', 12)}${T(120, 125, 'すりつぶす', 12)}${T(199, 125, 'にる', 12)}${T(282, 125, 'しぼる', 12)}
    ${tag(42, 34, 'だいず', 42, 62)}
    ${arrow(196, 174, 236, 50)}${arrow(281, 178, 180, 24)}
    ${shadow(276, 236, 34, 4)}<path d="M252 212C254 196 264 188 276 188S298 196 300 212Z" fill="#f0dfb2"/><path d="M284 190Q298 196 300 212H282Q290 202 284 190Z" fill="#d6bf86"/>${[[264, 204], [272, 196], [280, 206], [268, 209], [288, 202]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700" fill="#c9ab6c"/>`).join('')}<path d="M244 211H308Q304 234 290 234H262Q248 234 244 211Z" fill="#c9634e"/><path d="M294 211H308Q304 234 290 234H278Q292 228 294 211Z" fill="#a84c39"/>
    ${shadow(180, 236, 28, 4)}<path d="M156 182H204L199 230Q198 235 193 235H167Q162 235 161 230Z" fill="#cde2e8"/><path d="M158 194H202L198 228Q197 232 193 232H167Q163 232 162 228Z" fill="${WHITE}"/><path d="M192 194H202L198 228Q197 232 193 232H184Q190 224 192 194Z" fill="#e3ddcf"/><ellipse cx="180" cy="194" rx="22" ry="4.500" fill="#fffaf0"/>
    ${arrow(116, 212, -90, 27)}
    <g transform="translate(131 178) rotate(-62)"><rect x="-9" y="-6" width="18" height="24" rx="4" fill="#eff5f6"/><path d="M-9 2H9V14Q9 18 5 18H-5Q-9 18 -9 14Z" fill="#8fb6d3"/><path d="M4 2H9V14Q9 18 5 18H2Q4 16 4 12Z" fill="#6a98bd"/><rect x="-5" y="-12" width="10" height="7" rx="2" fill="#eff5f6"/></g>${drop(118, 190, 2.800)}${drop(118, 200, 2.800)}
    ${shadow(62, 237, 50, 5)}<path d="M8 226H116Q112 238 98 238H26Q12 238 8 226Z" fill="#6a98bd"/><path d="M8 226H116L114 230H10Z" fill="#8fb6d3"/><path d="M24 188L38 176H104L92 188Z" fill="${WHITE}"/><path d="M24 188H92V227H24Z" fill="#f6f1e4"/><path d="M92 188L104 176V215L92 227Z" fill="#dcd4c0"/>
    ${T(62, 262, 'とうふ', 15)}${T(180, 261, 'とうにゅう', 12.500)}${T(276, 261, 'おから', 12.500)}${tag(132, 156, 'にがり', 139, 180)}`);

  // らっかせい：畑の土の断面
  const pod = `<path d="M-47 0C-47 -25 -24 -29 -9 -18C0 -12 6 -12 13 -17C28 -28 50 -22 50 0S28 28 13 17C6 12 0 12 -9 18C-24 29 -47 25 -47 0Z"`;
  const lf = (x, y, r, s = 1, c = '#5f9f7f') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse cx="11" cy="-6" rx="10" ry="6" fill="${c}"/><ellipse cx="11" cy="7" rx="10" ry="6" fill="#46806a"/><ellipse cx="26" cy="-6" rx="10" ry="6" fill="${c}"/><ellipse cx="26" cy="7" rx="10" ry="6" fill="#46806a"/><path d="M0 0H30" stroke="#8fbf8a" stroke-width="2"/></g>`;
  add('peanut-basics', '320 250', 'つちの なかの、からつきの らっかせいと、わった さやの なかに ならぶ 2つの まめ', `
    ${bg(250, '#dcebee')}${cloud(46, 30, 0.8)}${sun(284, 30, 12)}<path d="M0 66Q80 50 160 62T320 58V96H0Z" fill="#a9c79a"/>
    <path d="M0 88Q80 80 160 86T320 84V250H0Z" fill="#a37a52"/><path d="M0 88Q80 80 160 86T320 84V100Q240 104 160 101T0 104Z" fill="#8a6343"/><path d="M0 206Q160 194 320 206V250H0Z" fill="#8a6343"/>
    ${[[16, 128, 5], [150, 196, 5], [306, 116, 6], [22, 190, 7], [300, 196, 5], [158, 128, 4]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.650}" fill="#c4a27a"/>`).join('')}
    <path d="M160 88C158 104 162 116 158 134M160 98Q150 104 148 114M160 104Q168 110 170 118" stroke="#d9c4a2" stroke-width="2.400" fill="none" stroke-linecap="round"/>
    <path d="M160 82C142 68 130 80 131 98C132 118 138 128 148 141M160 82C180 66 192 80 190 98C188 118 178 126 166 138" stroke="#8fbf8a" stroke-width="3.600" fill="none" stroke-linecap="round"/>
    <path d="M160 88V46M160 80L132 52M160 80L190 52" stroke="#6fa06a" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${lf(134, 56, 200)}${lf(188, 56, -20)}${lf(160, 52, -128)}${lf(160, 50, -52)}${lf(146, 74, 172, 0.900)}${lf(174, 74, 8, 0.900)}
    <g transform="translate(90 152) rotate(-12) scale(1.180)"><g transform="translate(3 5)" opacity=".2">${pod} fill="#2a2924"/></g>${pod} fill="#dfc088"/><path d="M50 0C50 22 28 28 13 17C6 12 0 12 -9 18C-24 29 -47 25 -47 0C-38 14 -22 14 -9 6C0 1 8 2 16 6C28 12 42 12 50 0Z" fill="#c09c60"/>
    <path d="M-40 -8Q-26 -14 -10 -7T14 -7T42 -9M-43 3Q-26 0 -8 2T16 2T46 2M-34 13Q-22 14 -8 8T16 8T38 12M-30 -20Q-36 0 -28 19M-16 -20Q-20 0 -14 18M20 -19Q17 0 22 19M36 -18Q40 0 35 18" stroke="#b08a4e" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M-34 -14Q-26 -21 -16 -18M22 -16Q30 -19 38 -13" stroke="#f3e0b4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(228 146) rotate(8) scale(1.300)"><g transform="translate(3 5)" opacity=".2">${pod} fill="#2a2924"/></g>${pod} fill="#c9a669"/><path d="M-41 0C-41 -20 -22 -23 -8 -13C0 -8 6 -8 14 -12C26 -22 44 -17 44 0S26 22 14 12C6 8 0 8 -8 13C-22 23 -41 20 -41 0Z" fill="#f6ecd2"/><path d="M-41 0C-41 -20 -22 -23 -8 -13C0 -8 6 -8 14 -12C26 -22 44 -17 44 0C38 -10 26 -12 14 -5C6 -1 0 -1 -8 -5C-22 -14 -36 -12 -41 0Z" fill="#dfcfa6"/>
    ${[-21, 25].map(x => `<ellipse cx="${x}" cy="1" rx="16" ry="12.500" fill="#b5654a"/><path d="M${x + 6} -10.500C${x + 19} -6 ${x + 20} 13 ${x} 13.500C${x + 8} 7 ${x + 10} -2 ${x + 6} -10.500Z" fill="#8f4a34"/><ellipse cx="${x - 6}" cy="-4" rx="5" ry="3" fill="#d98f74"/>`).join('')}</g>
    ${tag(74, 204, 'から（さや）', 82, 172)}${tag(228, 206, 'まめ', 203, 146)}<g class="lb"><path d="M228 196L258 154" stroke="${INK}" stroke-width="1.300"/><circle cx="258" cy="154" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
    ${T(160, 238, 'から（さや）の なかに まめ', 14, WHITE)}`);

  // ゼリー
  add('jelly-basics', '320 240', 'おさらの うえの ぷるんと した あかい ゼリーと、カップの ゼリー。ゼリーは ジュースを かためた もの', `
    ${bg(240, '#dcebee')}<rect x="20" y="0" width="120" height="70" fill="#f3f8f8"/><path d="M80 0V70M20 34H140" stroke="#c4d8de" stroke-width="4"/><rect y="112" width="320" height="128" fill="#e6c79c"/><path d="M0 112H320V118H0Z" fill="#f0d8b4"/><path d="M0 206H320V240H0Z" fill="#d3ab7a"/>
    ${shadow(96, 184, 82, 11)}<ellipse cx="94" cy="174" rx="80" ry="15" fill="#d5dfe2"/><ellipse cx="94" cy="171" rx="80" ry="14" fill="${WHITE}"/><ellipse cx="94" cy="171" rx="62" ry="9.500" fill="#e2eaec"/>
    <path d="M42 168L52 100Q55 86 70 86H118Q133 86 136 100L146 168Q138 178 94 178T42 168Z" fill="#d9635c" opacity=".94"/><path d="M112 86H118Q133 86 136 100L146 168Q141 175 118 177Q124 130 112 86Z" fill="#b8453f"/><path d="M42 168L52 100Q55 86 70 86H76Q66 128 68 177Q48 174 42 168Z" fill="#e88c82"/><path d="M92 92V177" stroke="#c9524b" stroke-width="3" opacity=".5"/><ellipse cx="94" cy="92" rx="34" ry="7" fill="#ee9f95"/><path d="M58 112L53 146" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <path d="M36 98Q28 110 32 124M24 104Q18 114 21 124M152 98Q160 110 156 124M164 104Q170 114 167 124" stroke="#e09d62" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${shadow(200, 183, 24, 4)}<path d="M178 116H222L217 178Q217 183 212 183H188Q183 183 183 178Z" fill="#f3f8f8"/><path d="M180 132H220L216 176Q216 180 212 180H188Q184 180 184 176Z" fill="#e79b45"/><path d="M210 132H220L216 176Q216 180 212 180H203Q209 172 210 132Z" fill="#c97f2e"/><ellipse cx="200" cy="132" rx="20" ry="4" fill="#f3bb74"/><path d="M203 131L214 88L224 84" stroke="#c9634e" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${next(231, 152)}
    ${shadow(278, 183, 29, 4)}<path d="M246 124H308L298 178Q297 183 292 183H262Q257 183 256 178Z" fill="#f3f8f8"/><path d="M249 130H305L296 176Q295 180 291 180H263Q259 180 258 176Z" fill="#eba95a"/><path d="M290 130H305L296 176Q295 180 291 180H278Q288 170 290 130Z" fill="#d08a3a"/><ellipse cx="277" cy="130" rx="28" ry="6" fill="#f6cb8e"/><path d="M256 138L262 170" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".75"/><path d="M262 128Q268 118 284 121Q292 123 293 129Q278 134 262 128Z" fill="#f3b765"/><path d="M267 126Q274 122 283 124" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".8"/>
    ${tag(196, 68, 'ジュース', 200, 144)}${tag(276, 92, 'ゼリー', 278, 146)}${tag(94, 58, 'ゼリー', 94, 90)}
    ${T(160, 228, 'ジュースを ぷるんと かためた もの', 14)}`);
})();
