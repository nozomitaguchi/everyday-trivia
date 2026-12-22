// 場面の図 たべもの その2（「きほん」の図の描き直し）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, person, add } = window.AHA_SCENE;

  // チョコレート：カカオの木（実は幹につく）→ まめ → いたチョコ
  const kpod = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -8V0" stroke="#7a5a40" stroke-width="4" stroke-linecap="round"/><path d="M0 -2C14 2 18 18 16 32C14 46 6 54 0 60C-6 54 -14 46 -16 32C-18 18 -14 2 0 -2Z" fill="#dd8f47"/><path d="M0 -2C14 2 18 18 16 32C14 46 6 54 0 60C6 44 8 16 0 -2Z" fill="#b96d2e"/><path d="M-3 2C-9 14 -10 40 -3 54M3 2C10 14 11 38 4 52" stroke="#a45c24" stroke-width="1.500" fill="none"/><path d="M-11 16Q-13 26 -11 36" stroke="#f3bd84" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const kb = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="10" ry="6.500" fill="#80503a"/><path d="M-9.500 2Q0 6 9.800 1Q8 6.500 0 6.500T-9.500 2Z" fill="#5c3626"/><path d="M-5 -2.500Q0 -4.500 5 -3" stroke="#b07a5c" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>`;
  const big = (x, y, r, s, c, d) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C14 -20 46 -20 66 0C46 14 14 14 0 0Z" fill="${c}"/><path d="M0 0H66C46 14 14 14 0 0Z" fill="${d}"/></g>`;
  add('chocolate-basics', '320 262', 'カカオの みと まめから、いたチョコが できる', `
    ${bg(262, '#d5e6d6')}<path d="M0 0H320V60Q240 86 160 62T0 74Z" fill="#b5d2b6"/><path d="M0 164Q90 152 180 162T320 158V262H0Z" fill="#c9a27c"/><path d="M0 212Q160 202 320 212V262H0Z" fill="#b58a62"/>
    <path d="M44 0H78C76 60 78 120 92 172H32C46 120 46 60 44 0Z" fill="#957056"/><path d="M66 0H78C76 60 78 120 92 172H72C70 120 68 60 66 0Z" fill="#775640"/><path d="M54 20V60M56 90V130" stroke="#b18a6c" stroke-width="3" stroke-linecap="round"/>
    ${big(70, 8, 18, 1.150, '#5f9f7f', '#46806a')}${big(62, 4, 52, 0.800, '#7fb58f', '#5f9f7f')}${big(50, 6, 160, 0.900, '#5f9f7f', '#46806a')}
    ${kpod(88, 64, -8, 1.120)}${kpod(35, 74, 8, 0.950)}
    ${shadow(76, 200, 56, 9)}<path d="M22 186H130Q126 206 104 206H48Q26 206 22 186Z" fill="#a9785a"/><path d="M112 186H130Q126 206 104 206H88Q110 204 112 186Z" fill="#875a40"/><ellipse cx="76" cy="186" rx="54" ry="9" fill="#c79a7c"/>
    ${kb(44, 184, 10)}${kb(108, 184, -12)}${kb(64, 187, -20)}${kb(88, 187, 16)}${kb(56, 176, 30)}${kb(76, 176, -8)}${kb(96, 176, 24)}
    ${arrow(172, 136, 90, 26)}
    <g transform="rotate(6 240 130)"><rect x="190" y="72" width="112" height="126" rx="4" fill="#2a2924" opacity=".16"/><rect x="184" y="66" width="112" height="126" rx="4" fill="#4f2f22"/>${[0, 1, 2].map(i => [0, 1, 2, 3].map(j => { const x = 187 + i * 36, y = 69 + j * 30.300; return `<path d="M${x} ${y}h34l-6 6h-22z" fill="#a06c50"/><path d="M${x} ${y}l6 6v17l-6 6z" fill="#8a5a42"/><path d="M${x + 34} ${y}v29h-34l6 -6h22v-17z" fill="#5c3626"/><path d="M${x + 6} ${y + 6}h22v17h-22z" fill="#754a36"/>`; }).join('')).join('')}</g>
    ${tag(148, 66, 'カカオの み', 97, 92)}${tag(150, 220, 'カカオまめ', 111, 184)}${tag(240, 34, 'いたチョコ', 244, 72)}
    ${T(160, 252, 'カカオの まめから できる', 14, WHITE)}`);

  // バター：牛乳を虫めがねで見ると、あぶらのつぶ
  const fat = l => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f0cc62"/><path d="M${x + r * 0.300} ${y - r * 0.950}A${r} ${r} 0 0 1 ${x - r * 0.300} ${y + r * 0.950}Q${x + r * 0.700} ${y + r * 0.300} ${x + r * 0.300} ${y - r * 0.950}Z" fill="#d6a93e"/><circle cx="${x - r * 0.350}" cy="${y - r * 0.350}" r="${r * 0.300}" fill="#fdf0c0"/>`).join('');
  const bottle = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 -96H11V-82C11 -70 24 -68 24 -52V-6Q24 0 18 0H-18Q-24 0 -24 -6V-52C-24 -68 -11 -70 -11 -82Z" fill="#cde2e8"/><path d="M-9 -78H9C11 -66 21 -64 21 -50V-6Q21 -3 17 -3H-17Q-21 -3 -21 -6V-50C-21 -64 -11 -66 -9 -78Z" fill="${WHITE}"/><path d="M6 -78H9C11 -66 21 -64 21 -50V-6Q21 -3 17 -3H8Q13 -6 13 -14V-50C13 -62 6 -66 6 -78Z" fill="#e3ddcf"/><rect x="-13" y="-104" width="26" height="11" rx="3" fill="#6a98bd"/><path d="M6 -104h4q3 0 3 3v5q0 3 -3 3h-4z" fill="#4f7fa8"/></g>`;
  add('butter-basics', '320 240', 'ぎゅうにゅうの なかの ちいさな あぶらの つぶを あつめて ねると、きいろい バターに なる', `
    ${room(240, 140, '#e4ecdf', '#cfa676')}<path d="M0 140H320V148H0Z" fill="#dcb98c"/><path d="M0 204H320V240H0Z" fill="#b98d60"/><rect x="214" y="0" width="84" height="58" fill="#f3f8f8"/><path d="M256 0V58M214 28H298" stroke="#c9d8c8" stroke-width="4"/>
    ${shadow(42, 186, 32, 5)}${bottle(38, 186, 1.120)}
    <path d="M48 142L88 74M48 150L96 160" stroke="#6a98bd" stroke-width="1.600" stroke-dasharray="3 3"/><circle cx="48" cy="146" r="6" fill="none" stroke="#6a98bd" stroke-width="2.400"/>
    <circle cx="124" cy="114" r="55" fill="#6a98bd"/><circle cx="124" cy="114" r="50" fill="#edf5f7"/><path d="M80 138A50 50 0 0 0 168 138Q124 162 80 138Z" fill="#d5e6ec"/>
    ${fat([[100, 88, 7], [126, 78, 6], [150, 94, 7], [90, 114, 6], [113, 108, 8], [138, 116, 7], [160, 122, 5.500], [102, 138, 7], [126, 142, 6.500], [148, 144, 6]])}
    ${arrow(208, 130, 90, 20)}
    ${shadow(262, 190, 54, 7)}<ellipse cx="260" cy="183" rx="54" ry="11" fill="#d5dfe2"/><ellipse cx="260" cy="180" rx="54" ry="10" fill="${WHITE}"/>
    <path d="M218 138L236 122H304L288 138Z" fill="#fbe9a6"/><path d="M218 138H288V182H218Z" fill="#f2d272"/><path d="M288 138L304 122V165L288 182Z" fill="#d6ac46"/><path d="M218 138H288V142H218Z" fill="#fdf3c6"/><path d="M236 142V182M253 142V182M270 142V182" stroke="#e2bd58" stroke-width="1.500"/>
    ${tag(124, 40, 'あぶらの つぶ', 126, 76)}${tag(50, 201, 'ぎゅうにゅう')}${tag(262, 92, 'バター', 266, 130)}
    ${T(160, 227, 'あぶらの つぶを あつめて ねる', 14, WHITE)}`);

  // アイスクリーム：うしろの棚に ミルクと さとう、前に 3つの アイス
  const flake = (x, y, r) => `<path d="M${x - r} ${y}H${x + r}M${x - r / 2} ${(y - r * 0.870).toFixed(1)}L${x + r / 2} ${(y + r * 0.870).toFixed(1)}M${x + r / 2} ${(y - r * 0.870).toFixed(1)}L${x - r / 2} ${(y + r * 0.870).toFixed(1)}" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>`;
  add('ice-cream-basics', '320 280', 'カップの アイスと コーンの アイスと アイスキャンディー。ミルクと さとうを こおらせた おかし', `
    ${bg(280, '#a9cfe0')}<path d="M0 0H320V88H0Z" fill="#f3e6d6"/><rect y="84" width="320" height="9" fill="#c49a6c"/><rect y="93" width="320" height="9" fill="#8dbbd3"/><path d="M0 206H320V280H0Z" fill="#6fa3c0"/><path d="M0 206H320V213H0Z" fill="#dbecf2"/>
    ${shadow(102, 84, 20, 2.500)}${bottle(102, 84, 0.700)}
    ${shadow(214, 84, 32, 2.500)}<path d="M184 48Q196 24 214 26T244 48Z" fill="${WHITE}"/><path d="M218 26Q234 28 244 48H228Q226 34 218 26Z" fill="#e3ddcf"/><path d="M178 47H250Q248 84 226 84H202Q180 84 178 47Z" fill="#c9634e"/><path d="M234 47H250Q248 84 226 84H214Q234 80 234 47Z" fill="#a84c39"/><path d="M186 58Q188 70 196 76" stroke="#e58f7c" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${T(158, 64, '＋', 18)}
    ${arrow(158, 126, 180, 22, '#fffdf8')}
    ${flake(22, 124, 7)}${flake(298, 122, 7)}${flake(110, 128, 5)}${flake(212, 122, 5)}${flake(124, 190, 6)}${flake(300, 184, 5)}${flake(14, 182, 5)}
    ${shadow(64, 221, 40, 5)}<path d="M26 172C22 158 32 146 44 148C48 134 68 130 76 142C92 136 106 150 102 172Z" fill="#fbf1cf"/><path d="M76 142C92 136 106 150 102 172H82C90 162 86 148 76 142Z" fill="#e6d3a0"/><path d="M38 160Q40 154 47 154" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M20 170H108L98 216Q97 221 91 221H37Q31 221 30 216Z" fill="#f6f1e4"/><path d="M90 170H108L98 216Q97 221 91 221H76Q86 206 90 170Z" fill="#d9d1bd"/><path d="M23.500 184H105L101 202H27.500Z" fill="#5f9f7f"/><path d="M88 184H105L101 202H84Z" fill="#46806a"/><rect x="17" y="167" width="94" height="6" rx="3" fill="${WHITE}"/>
    <path d="M138 172H186L163 246Q162 248 161 246Z" fill="#dda55c"/><path d="M174 172H186L163 246Q162 248 161 246Q172 206 174 172Z" fill="#b97f38"/><path d="M143 188L172 214M150 176L177 199M181 188L152 214M173 176L147 199M166 226L158 232" stroke="#b97f38" stroke-width="1.800"/>
    <path d="M133 170C130 150 142 132 162 132S194 150 191 170C188 178 182 174 178 176C172 181 168 175 162 177C156 180 152 175 146 177C140 178 135 177 133 170Z" fill="#e8a9b0"/><path d="M172 134C186 138 193 152 191 170C188 178 182 174 178 176L172 177C182 164 184 148 172 134Z" fill="#cc7f8b"/><path d="M142 156Q144 144 154 141" stroke="#fbe0e2" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    ${shadow(162, 248, 34, 4)}<path d="M136 214H188V248H136Z" fill="#dbecf2"/><path d="M174 214H188V248H174Z" fill="#b5cfdb"/><path d="M136 214L142 208H182L188 214Z" fill="#fffdf8"/><path d="M151 208H172.600L170.500 214H154Z" fill="#c98f48"/>
    ${shadow(252, 247, 22, 3)}<rect x="246" y="206" width="12" height="40" rx="5" fill="#e6c79c"/><path d="M253 206H258V241Q258 246 253 246Z" fill="#c9a27c"/><path d="M226 158Q226 132 252 132T278 158V210Q278 218 270 218H234Q226 218 226 210Z" fill="#fbf1cf"/><path d="M262 134Q278 140 278 158V210Q278 218 270 218H258Q266 214 266 204V158Q266 142 262 134Z" fill="#e6d3a0"/><path d="M242 156V200M256 156V200" stroke="#e6d3a0" stroke-width="5" stroke-linecap="round"/><path d="M233 156V186" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    ${tag(56, 40, 'ミルク', 92, 54)}${tag(276, 34, 'さとう', 226, 38)}
    ${T(160, 270, 'ミルクと さとうを こおらせた おかし', 13, WHITE)}`);

  // ぎゅうにゅう：左むきの うし。おちち → コップ
  add('milk-basics', '320 250', 'しろと くろの もようの うしと、コップの ぎゅうにゅう。ぎゅうにゅうは うしの おちち', `<defs><clipPath id="milk-basics-b"><path d="M66 74C84 66 150 68 176 70C194 72 200 84 199 104C198 126 190 140 172 142C140 146 104 146 84 138C66 130 58 88 66 74Z"/></clipPath></defs>
    ${bg(250, '#dcebee')}${cloud(262, 34, 1)}${cloud(150, 26, 0.700)}<path d="M0 92Q70 70 150 88T320 78V150H0Z" fill="#b9d3a8"/><path d="M0 128Q160 116 320 126V250H0Z" fill="#9cc08a"/><path d="M0 212Q90 202 200 214T320 210V250H0Z" fill="#7da873"/>
    <path d="M232 92h34v-14l-17 -12l-17 12z" fill="#c9634e"/><path d="M252 68l14 10v14h-10z" fill="#a84c39"/><path d="M244 92v-12h10v12z" fill="#fbf1d9"/>
    <path d="M0 116H42M196 114H320M208 106V126M240 105V125M272 104V124M304 103V123" stroke="#f3e6d0" stroke-width="4" stroke-linecap="round"/>
    ${shadow(128, 200, 78, 7)}
    <path d="M94 128H108L106 194H95ZM164 128H180L177 194H166Z" fill="#cfcabd"/><path d="M95 186H106.500V197H94ZM166 186H177.500V197H165Z" fill="#4a4540"/>
    <path d="M196 82C210 88 206 116 208 138" stroke="#e3ddcf" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M205 134Q200 148 208 156Q215 146 211 134Z" fill="#4a4844"/>
    <path d="M136 138C134 156 142 164 154 164S172 156 172 136Z" fill="#eeb3b4"/><path d="M160 138H172C172 156 166 164 154 164Q162 154 160 138Z" fill="#d78f95"/><path d="M144 160v9M152 162v9M161 160v9" stroke="#d78f95" stroke-width="5" stroke-linecap="round"/>
    <path d="M66 74C84 66 150 68 176 70C194 72 200 84 199 104C198 126 190 140 172 142C140 146 104 146 84 138C66 130 58 88 66 74Z" fill="${WHITE}"/>
    <g clip-path="url(#milk-basics-b)"><path d="M58 122Q130 140 202 112V150H58Z" fill="#e3ddcf"/><path d="M96 64C120 64 132 72 128 88C126 102 112 100 104 108C94 114 84 104 88 92C90 82 86 70 96 64ZM150 66H204V96C194 108 184 100 176 104C164 108 152 98 156 86C158 76 148 74 150 66ZM116 124C126 116 140 120 142 130C142 142 124 148 114 142C108 136 108 130 116 124Z" fill="#4a4844"/></g>
    <path d="M76 128H91L89 200H78ZM178 122H194C196 144 193 160 192 200H180C180 170 176 150 178 122Z" fill="${WHITE}"/><path d="M85 134H91L89 200H84ZM188 122H194C196 144 193 160 192 200H187Z" fill="#e3ddcf"/><path d="M77.500 192H89.500L90 204H76ZM180 192H192L193 204H179Z" fill="#4a4540"/>
    <path d="M58 60C74 58 90 72 88 100C84 116 66 112 56 100Z" fill="${WHITE}"/><path d="M80 66C88 74 90 88 88 100C84 112 72 112 64 106C78 102 84 84 80 66Z" fill="#e3ddcf"/>
    <path d="M26 44Q22 36 26 30M62 44Q68 37 65 30" stroke="#e8d9b8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M27 48C14 40 6 46 6 53C12 62 22 60 30 56ZM61 48C74 40 82 46 82 53C76 62 66 60 58 56Z" fill="#4a4844"/>
    <path d="M44 38C58 38 65 46 64 58C63 70 60 80 60 90H28C28 80 25 70 24 58C23 46 30 38 44 38Z" fill="${WHITE}"/><path d="M50 39C60 41 65 48 64 58C63 72 58 76 52 68C46 60 46 48 50 39ZM36 39C28 42 23 49 24 58C25 70 30 74 35 67C40 58 40 48 36 39Z" fill="#4a4844"/>
    <ellipse cx="44" cy="89" rx="20" ry="13" fill="#eeb3b4"/><path d="M24 91A20 13 0 0 0 64 91Q44 104 24 91Z" fill="#d78f95"/><ellipse cx="37" cy="87" rx="2.600" ry="3.400" fill="#a8606a"/><ellipse cx="51" cy="87" rx="2.600" ry="3.400" fill="#a8606a"/><circle cx="33" cy="60" r="4" fill="${WHITE}"/><circle cx="55" cy="60" r="4" fill="${WHITE}"/><circle cx="33" cy="60" r="2.800" fill="#2a2924"/><circle cx="55" cy="60" r="2.800" fill="#2a2924"/>
    ${arrow(236, 170, 90, 50, '#e09d62', 8)}
    <path d="M232 206H320V218H232Z" fill="#c49a6c"/><path d="M232 206H320V210H232Z" fill="#e0bd90"/><path d="M244 218h9v32h-9zM302 218h9v32h-9z" fill="#a47a50"/>${shadow(278, 208, 26, 3)}
    <path d="M250 134H306L300 202Q299 207 294 207H262Q257 207 256 202Z" fill="#eaf4f6"/><path d="M252.500 148H303.500L298 200Q297 204 293 204H263Q259 204 258 200Z" fill="${WHITE}"/><path d="M288 148H303.500L298 200Q297 204 293 204H280Q286 190 288 148Z" fill="#e3ddcf"/><ellipse cx="278" cy="148" rx="25.500" ry="4.500" fill="#fffaf0"/><path d="M259 160L262 188" stroke="#cde2e8" stroke-width="4" stroke-linecap="round"/>
    ${tag(134, 214, 'おちち', 150, 156)}${tag(272, 118, 'ぎゅうにゅう')}
    ${T(118, 241, 'うしの おちちが ぎゅうにゅうに', 13.500, WHITE)}`);

  // チーズ：牛乳をかためて、おもしで水をぬく
  add('cheese-basics', '320 250', 'ぎゅうにゅうを かためて みずを ぬくと チーズに なる', `
    ${room(250, 150, '#f3e6d6', '#cfa676')}<path d="M0 150H320V158H0Z" fill="#dcb98c"/><path d="M0 206H320V250H0Z" fill="#b98d60"/><path d="M206 60H320V68H206Z" fill="#c49a6c"/>
    ${[232, 296].map(x => `<path d="M${x - 20} 46Q${x} 38 ${x + 20} 46V56Q${x} 64 ${x - 20} 56Z" fill="#dba83e"/><ellipse cx="${x}" cy="46" rx="20" ry="5" fill="#f2d272"/>`).join('')}
    ${shadow(46, 190, 38, 6)}<path d="M28 72H64V88C64 96 80 100 80 114V182Q80 190 72 190H20Q12 190 12 182V114C12 100 28 96 28 88Z" fill="#a9b9c0"/><path d="M54 72H64V88C64 96 80 100 80 114V182Q80 190 72 190H58Q66 186 66 176V114C66 102 54 98 54 88Z" fill="#8296a0"/><path d="M12 124H80M12 172H80" stroke="#93a7b1" stroke-width="3"/><path d="M22 112V164" stroke="#d3dde1" stroke-width="5" stroke-linecap="round"/><ellipse cx="46" cy="72" rx="21" ry="6.500" fill="#8296a0"/><ellipse cx="46" cy="72" rx="17.500" ry="4.500" fill="${WHITE}"/><path d="M10 104q-6 8 2 18M82 104q6 8 -2 18" stroke="#8296a0" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${next(91, 144)}
    ${shadow(152, 192, 46, 6)}<path d="M108 178H196L190 190Q189 192 186 192H118Q115 192 114 190Z" fill="#6a98bd"/><path d="M180 178H196L190 190Q189 192 186 192H172Q179 188 180 178Z" fill="#4f7fa8"/><ellipse cx="152" cy="178" rx="44" ry="6" fill="#8fb6d3"/><ellipse cx="152" cy="178.500" rx="39" ry="4" fill="#eef0c8"/>
    <path d="M122 154V176M182 154V176" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/>${[[136, 162], [152, 166], [168, 162], [144, 172], [160, 173]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -5C3 -1 3.500 1 3.500 2.500A3.500 3.500 0 0 1 -3.500 2.500C-3.500 1 -3 -1 0 -5Z" fill="#8dbbd3"/>`).join('')}
    <path d="M124 112H180V150H124Z" fill="#c49a6c"/><path d="M168 112H180V150H168Z" fill="#a47a50"/><path d="M124 122H180M124 140H180" stroke="#8a6449" stroke-width="3"/><rect x="116" y="150" width="72" height="7" rx="2" fill="#a47a50"/><ellipse cx="152" cy="112" rx="28" ry="6" fill="#a47a50"/><ellipse cx="152" cy="111" rx="25" ry="5" fill="#fbf4e2"/>
    <path d="M132 102H172V110Q152 116 132 110Z" fill="#dcb98c"/><path d="M136 80Q152 74 168 80V102Q152 108 136 102Z" fill="#7d8a90"/><path d="M158 77Q164 78 168 80V102Q164 104 158 105Z" fill="#5d6c75"/><ellipse cx="152" cy="80" rx="16" ry="4" fill="#a3b0b5"/>
    ${arrow(116, 106, 180, 20)}${arrow(188, 106, 180, 20)}
    ${next(207, 144)}
    ${shadow(268, 192, 48, 6)}<path d="M222 182H314V188Q314 192 310 192H226Q222 192 222 188Z" fill="#8a5a3c"/><path d="M222 182L230 174H306L314 182Z" fill="#b0835a"/>
    <path d="M226 146L286 122Q308 128 310 146Z" fill="#fbe9a6"/><path d="M226 146H310V178H226Z" fill="#f0cb60"/><path d="M226 146H310V150H226Z" fill="#fdf3c6"/><path d="M296 146H310V178H296Z" fill="#dba83e"/>
    ${tag(47, 48, 'ぎゅうにゅう')}${T(152, 56, 'ぎゅっ', 17, '#b8503c', 'middle', 700)}${tag(268, 104, 'チーズ', 278, 134)}${tag(152, 216, 'みずを ぬく', 160, 176)}
    ${T(160, 243, 'ぎゅうにゅうから チーズ', 13.500, WHITE)}`);

  // とうもろこし：はたけの かぶ
  const blade = (x, y, d, s = 1, c = '#7fb56f', e = '#5f9a5a') => `<g transform="translate(${x} ${y}) scale(${d * s} ${s})"><path d="M0 0C14 -30 40 -34 62 -8C42 -18 22 -10 0 12Z" fill="${c}"/><path d="M0 5C16 -20 40 -26 62 -8C42 -18 22 -10 0 12Z" fill="${e}"/></g>`;
  const far = x => `<path d="M${x} 210V120" stroke="#86ad78" stroke-width="4"/>${blade(x, 180, 1, 0.500, '#93b985', '#86ad78')}${blade(x, 160, -1, 0.500, '#93b985', '#86ad78')}${blade(x, 140, 1, 0.450, '#93b985', '#86ad78')}<path d="M${x} 120l-6 -12M${x} 120v-15M${x} 120l6 -12" stroke="#cdb884" stroke-width="2.200" stroke-linecap="round"/>`;
  add('corn-basics', '320 280', 'とうもろこしの かぶ。てっぺんに おばなの ほ、くきの なかほどに かわに つつまれた めばなの ほが つく', `
    ${bg(280, '#dcebee')}${sun(30, 34, 13)}${cloud(196, 26, 0.800)}<path d="M0 176Q80 160 160 170T320 166V230H0Z" fill="#b9d3a8"/>
    ${[12, 176, 212].map(far).join('')}
    <path d="M0 208Q160 198 320 208V280H0Z" fill="#a8865e"/><path d="M0 208Q160 198 320 208V218Q160 208 0 218Z" fill="#8fb583"/><path d="M0 252Q160 244 320 252V280H0Z" fill="#8a6343"/>
    ${shadow(110, 226, 36, 5)}
    ${blade(112, 118, 1, 0.950, '#6fa564', '#548a52')}${blade(110, 196, -1, 1, '#6fa564', '#548a52')}
    <path d="M104 226C106 170 107 110 108 66H113C114 110 116 170 118 226Z" fill="#86b872"/><path d="M111 66H113C114 110 116 170 118 226H112C112 170 112 110 111 66Z" fill="#639a59"/><path d="M106 196H116.500M106.500 164H115.500M107 104H114" stroke="#639a59" stroke-width="2.500"/>
    <path d="M106 226l-9 7M111 226v9M116 226l9 7" stroke="#86b872" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M110 68L92 34M110 68L100 26M110 68V20M110 68L121 27M110 68L130 37" stroke="#c9a25a" stroke-width="3" stroke-linecap="round"/><path d="M103 54L92 34M106 48L100 26M110 44V20M115 48L121 27M119 53L130 37" stroke="#e2c07a" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 5"/>
    ${blade(110, 88, -1, 0.850)}${blade(108, 132, -1, 1.050)}
    <g transform="translate(116 166) rotate(24)"><path d="M0 -50Q-7 -64 -15 -64M0 -50Q-3 -68 -8 -74M0 -50Q2 -66 1 -76M0 -50Q6 -66 11 -71M1 -50Q9 -60 18 -58" stroke="#c98f4a" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M0 -54C14 -42 17 -12 6 6H-6C-17 -12 -14 -42 0 -54Z" fill="#a8cf8e"/><path d="M0 -54C14 -42 17 -12 6 6H-1C6 -14 7 -38 0 -54Z" fill="#7fb56f"/><path d="M-4 -44C-10 -28 -9 -10 -4 4M3 -42C7 -26 5 -10 2 4" stroke="#6fa564" stroke-width="1.600" fill="none"/></g>
    ${blade(113, 184, 1, 0.800)}
    ${person(36, 232, 1.150, { top: '#c9634e', long: false })}
    <rect x="224" y="100" width="88" height="152" rx="14" fill="#fbf1d9"/><path d="M224 226H312V238Q312 252 298 252H238Q224 252 224 238Z" fill="#ecdcb8"/>
    <path d="M268 112C288 116 292 150 290 196C288 212 280 220 268 220S248 212 246 196C244 150 248 116 268 112Z" fill="#cf9a30"/>
    ${[-1, -0.500, 0, 0.500, 1].map((k, i) => { const c = ['#f7dc7c', '#f7dc7c', '#f0c850', '#f0c850', '#dcaa38'][i]; return `<path d="${[...Array(11)].map((_, j) => { const w = [11, 15, 17.500, 18.500, 19, 19.500, 19.500, 19.500, 19, 18, 16][j]; return `M${(268 + k * w * 0.900 - w * 0.120).toFixed(1)} ${(123 + j * 8.700).toFixed(1)}h${(w * 0.240).toFixed(1)}v3.800h${(-w * 0.240).toFixed(1)}z`; }).join('')}" fill="${c}" stroke="${c}" stroke-width="3.600" stroke-linejoin="round"/>`; }).join('')}
    <path d="M268 232C250 230 238 206 240 180C250 190 262 206 268 224C274 206 286 190 296 180C298 206 286 230 268 232Z" fill="#a8cf8e"/><path d="M268 224C274 206 286 190 296 180C298 206 286 230 268 232Z" fill="#7fb56f"/><path d="M264 230H272V240H264Z" fill="#8fbf7a"/>
    ${tag(168, 34, 'おばな', 121, 32)}${tag(176, 66, 'めばな（ヒゲ）', 146, 102)}${tag(268, 90, 'たべる つぶ', 268, 126)}
    ${T(110, 268, 'とうもろこしの かぶ', 13, WHITE)}`);
})();
