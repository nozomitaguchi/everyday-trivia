// ものの顔：そらとけしき その2（ほし・にじ・かぜ・うみ・かげ・きせつ）
(() => {
  const { INK, WHITE, bg, shadow, add } = window.AHA_SCENE;
  const face = (id, alt, svg) => add(`cover-${id}`, '320 240', alt, svg);
  const f1 = n => +n.toFixed(1);
  const grad = (id, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="240" fill="url(#${id})"/>`;
  const puff = (c, l) => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;

  // ---------- ほし ----------
  const twinkle = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${f1(r * 0.95)}" fill="${c}" opacity=".2"/><path transform="translate(${x} ${y})" d="M0 ${-r}Q${f1(r * 0.13)} ${f1(-r * 0.13)} ${r} 0Q${f1(r * 0.13)} ${f1(r * 0.13)} 0 ${r}Q${f1(-r * 0.13)} ${f1(r * 0.13)} ${-r} 0Q${f1(-r * 0.13)} ${f1(-r * 0.13)} 0 ${-r}Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.24)}" fill="${WHITE}"/>`;
  const dust = Array.from({ length: 46 }, (_, i) => { const t = (i * 0.618) % 1, k = ((i * 0.371) % 1 - 0.5) * 58; return `M${f1(t * 330 - 4)} ${f1(150 - t * 130 + k)}h.1`; });
  face('star', 'いろの ちがう ほしが ひかる よぞらを、ぼうえんきょうで みる こども', `${grad('cover-star-s', [[0, '#2b2f55'], [0.7, '#5b5688'], [1, '#8a759c']])}
    <path d="M-10 178C60 150 120 96 180 66S280 14 330 -14V40C280 60 240 84 190 116S80 190 -10 214Z" fill="#a49bc9" opacity=".28"/><path d="M-10 190C70 160 130 112 190 82S280 34 330 6V26C280 48 240 72 188 104S70 180 -10 202Z" fill="#d8d0ea" opacity=".25"/>
    <g fill="none" stroke="#fdf6dc" stroke-linecap="round"><path d="${dust.filter((_, i) => i % 3).join('')}" stroke-width="2"/><path d="${dust.filter((_, i) => !(i % 3)).join('')}" stroke-width="3.600"/><path d="M30 34h.1M150 22h.1M280 110h.1M300 152h.1M250 148h.1M20 100h.1M222 178h.1" stroke-width="3"/></g>
    ${twinkle(92, 62, 34, '#f6d880')}${twinkle(218, 92, 27, '#b9dcec')}${twinkle(146, 126, 19, '#ee9d80')}${twinkle(268, 50, 16, '#fdf6dc')}${twinkle(48, 128, 13, '#b9dcec')}
    <path d="M0 200Q80 174 170 194T320 184V240H0Z" fill="#3a3a5c"/><path d="M0 220Q90 204 190 214T320 208V240H0Z" fill="#2c2d49"/>
    <path d="M258 186L246 212M258 186L260 212M258 186L272 211" stroke="#1f2036" stroke-width="4" stroke-linecap="round"/><path d="M240 162L276 186L270 195L234 171Z" fill="#8f83bf"/><path d="M234 158L244 164L235 178L225 171Z" fill="#b3a9d8"/><path d="M274 186l8 5l-4 6l-8 -5z" fill="#6b5f9a"/>
    <path d="M280 212C280 200 284 196 292 196S303 201 303 212Z" fill="#cf5a4a"/><circle cx="291" cy="187" r="10.500" fill="#f3cfae"/><path d="M285 178C294 172 304 178 303 189C302 197 296 199 292 198C296 190 292 184 285 184C282 183 282 180 285 178Z" fill="#5a4334"/>`);

  // ---------- にじ ----------
  const bow = ['#cf5a4a', '#e39a55', '#ecc452', '#5aa57e', '#5f9cc6', '#4b6aa3', '#8272b4'];
  face('rainbow', 'あめあがりの そらに かかる なないろの にじ', `${grad('cover-rainbow-s', [[0, '#9cc9dc'], [1, '#e2f0ee']])}
    <path d="M58 200A102 102 0 0 1 262 200Z" fill="${WHITE}" opacity=".35"/>
    <g fill="none" stroke-width="10.500">${bow.map((c, i) => `<path d="M${46 + i * 10} 200V160A${114 - i * 10} ${114 - i * 10} 0 0 1 ${274 - i * 10} 160V200" stroke="${c}"/>`).join('')}</g>
    <path d="M52 132A110 110 0 0 1 128 54" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>
    <path d="M0 194Q80 168 160 184T320 176V240H0Z" fill="#9cc787"/><path d="M0 214Q90 198 180 208T320 202V240H0Z" fill="#7fb270"/>
    ${puff('#cddde4', [[44, 188, 20], [72, 192, 20], [100, 190, 18], [222, 190, 18], [250, 192, 20], [278, 188, 18]])}${puff(WHITE, [[40, 180, 19], [70, 172, 25], [102, 184, 17], [220, 184, 17], [250, 172, 25], [280, 181, 18]])}
    <path d="M142 214V200L158 188L174 200V214Z" fill="#f3e6d6"/><path d="M136 202L158 184L180 202Z" fill="#c9634e"/><rect x="153" y="203" width="10" height="11" fill="#8a6246"/><path d="M196 214v-8M126 216v-7" stroke="#7a5a44" stroke-width="3"/><circle cx="196" cy="200" r="9" fill="#4f8f6c"/><circle cx="126" cy="204" r="8" fill="#4f8f6c"/>`);

  // ---------- かぜ ----------
  const leafs = [[196, 64, 20], [236, 92, -14], [268, 60, 34], [216, 128, 10], [262, 140, -24], [292, 104, 12], [180, 168, 24]];
  face('wind', 'つよい かぜに きが しなり、はっぱが とんで いく', `${bg(240, '#d9e7d0')}${puff('#c6d9c4', [[60, 220, 60], [160, 236, 60], [270, 224, 62]])}
    <path d="M0 194Q90 178 180 188T320 182V240H0Z" fill="#a9c98c"/><path d="M0 214Q90 200 190 208T320 204V240H0Z" fill="#8fb874"/>${shadow(96, 206, 40, 6, 0.16)}
    <path d="M76 206C88 180 90 150 104 116L120 122C108 150 104 180 108 206Q92 200 76 206Z" fill="#94694a"/><path d="M96 203C96 176 104 146 114 120L120 122C108 150 104 180 108 206Z" fill="#754f36"/>
    <path d="M62 104C56 82 72 62 94 62C104 42 134 38 148 54C168 48 188 56 206 72C196 74 190 76 184 80C198 84 210 92 218 104C200 104 188 104 178 108C184 114 188 120 190 128C168 130 150 128 138 124C118 134 98 130 90 122C76 124 66 116 62 104Z" fill="#559a6e"/><path d="M62 104C76 112 100 112 118 104C140 108 160 104 184 80C198 84 210 92 218 104C200 104 188 104 178 108C184 114 188 120 190 128C168 130 150 128 138 124C118 134 98 130 90 122C76 124 66 116 62 104Z" fill="#3f7d5b"/><path d="M80 82C88 70 100 66 110 66M122 58Q136 52 148 62" stroke="#8cc79b" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${[['M20 60H56C78 60 76 34 60 34C50 34 48 46 57 47', 6], ['M154 30H248C276 30 276 4 258 6C247 8 247 20 257 20', 6], ['M150 150H250C284 150 284 184 262 182C250 180 250 166 262 167', 7], ['M16 148H72M138 176H214M226 112H296', 6]].map(([d, w]) => `<path d="${d}" stroke="${WHITE}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`).join('')}
    ${leafs.map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-12 0C-6 -9 6 -9 13 0C6 8 -6 8 -12 0Z" fill="${['#5aa57e', '#e5b844', '#e09d62'][i % 3]}"/><path d="M-16 0H8" stroke="${['#3f7d5b', '#b98a2c', '#b56f3a'][i % 3]}" stroke-width="2" stroke-linecap="round"/></g>`).join('')}
    <path d="M22 212c6 -14 14 -20 24 -22M28 213c8 -10 16 -13 24 -13M240 208c6 -14 14 -20 24 -22M246 209c8 -10 16 -13 24 -13" stroke="#5f8f4f" stroke-width="3.500" fill="none" stroke-linecap="round"/>`);

  // ---------- うみ ----------
  face('sea', 'なみが うちよせる あおい うみと すなはま', `${bg(240, '#bfe0ea')}<circle cx="62" cy="46" r="26" fill="#f6dc8c" opacity=".5"/><circle cx="62" cy="46" r="17" fill="#f2cf6b"/><path d="M118 50q6 -13 20 -9q10 -12 25 -3q16 -3 17 12H112q0 0 6 0z" fill="${WHITE}"/>
    <rect y="78" width="320" height="162" fill="#4f8fb5"/><path d="M0 78H320V92H0Z" fill="#3f7da3"/><path d="M62 78Q86 60 108 70T146 78Z" fill="#6c9a86"/>
    <path d="M22 104h34M88 112h26M150 100h30M44 124h20M246 98h40" stroke="#8fc0d6" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M196 82H246L238 94H204Z" fill="#cf5a4a"/><path d="M220 80V44L246 76Z" fill="${WHITE}"/><path d="M216 78V52L198 76Z" fill="#e6ddcb"/>
    <path d="M320 104C270 100 222 116 200 150C188 170 196 186 214 184C226 182 228 168 218 164C236 158 252 172 246 188H320Z" fill="#5fa6c6"/><path d="M320 126C284 122 250 134 236 160C246 164 250 176 246 188H320Z" fill="#3f7da3"/><path d="M320 146C296 144 270 152 262 172M320 166C304 164 288 168 280 180" stroke="#7fb9d2" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M320 98C262 92 214 110 192 146C178 170 190 194 214 190C230 186 234 166 218 160C212 158 206 164 209 170C200 168 200 156 208 146C226 120 270 106 320 112Z" fill="${WHITE}"/>${[[180, 142, 4], [190, 126, 3.4], [174, 160, 3], [206, 112, 3], [170, 146, 2.2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>`).join('')}
    <path d="M0 170Q40 156 84 170T172 178T250 184T320 178V240H0Z" fill="#8cc4d6"/><path d="M0 184Q44 170 90 184T180 192T320 188V240H0Z" fill="${WHITE}"/><path d="M0 194Q46 180 92 194T182 202T320 197V240H0Z" fill="#ecd3a0"/><path d="M0 214Q80 204 170 216T320 212V240H0Z" fill="#dfc086"/>
    <g transform="translate(76 214) rotate(-12)"><path d="M0 9C-14 9 -18 -2 -14 -10Q0 -20 14 -10C18 -2 14 9 0 9Z" fill="#eba9a4"/><path d="M0 8L-10 -11M0 8L-3.500 -14M0 8L3.500 -14M0 8L10 -11" stroke="#cf7f78" stroke-width="2" stroke-linecap="round"/></g>
    <path transform="translate(232 219) rotate(14)" d="M0 -13L4 -4L13 -4L6 2L9 11L0 6L-9 11L-6 2L-13 -4L-4 -4Z" fill="#e09d62" stroke="#e09d62" stroke-width="4" stroke-linejoin="round"/>`);

  // ---------- かげ ----------
  // 手をふる子の形。影は同じ形をつぶして倒す
  const kid = (c) => { const k = (a, b) => c || a || b; return `<path d="M-9 -34L-10 -4M9 -34L10 -4" stroke="${k('#4f6f8c')}" stroke-width="12" stroke-linecap="round"/><path d="M-15 0h8M7 0h8" stroke="${k('#5a4334')}" stroke-width="9" stroke-linecap="round"/><path d="M-15 -62L-27 -40M15 -64L31 -88" stroke="${k('#cf5a4a')}" stroke-width="10" stroke-linecap="round"/><circle cx="-29" cy="-35" r="5.500" fill="${k('#f3cfae')}"/><circle cx="33" cy="-94" r="5.500" fill="${k('#f3cfae')}"/><path d="M-13 -72H13Q19 -70 19 -60L18 -32Q0 -27 -18 -32L-19 -60Q-19 -70 -13 -72Z" fill="${k('#cf5a4a')}"/><circle cy="-92" r="22" fill="${k('#f3cfae')}"/><path d="M-24 -92C-26 -112 -14 -120 0 -120S26 -112 24 -92C20 -100 12 -104 4 -103C-8 -103 -18 -102 -24 -92Z" fill="${k('#5a4334')}"/>`; };
  face('shadow', 'ひなたに たつ こどもと、じめんに のびる ながい かげ', `${bg(240, '#f3d9a2')}<circle cx="44" cy="44" r="38" fill="#f6c667" opacity=".3"/><circle cx="44" cy="44" r="25" fill="#f2c14c"/>
    <path d="M0 126H320V240H0Z" fill="#dcb27e"/><path d="M0 126H320V134H0Z" fill="#e9c696"/><path d="M0 156H320M0 194H320M62 134L14 240M160 134V240M258 134L306 240" stroke="#cda06c" stroke-width="2.500"/>
    <g transform="translate(112 162) matrix(1.08 0 -1 -.56 0 0)">${kid('#8b6b57')}</g>
    <g transform="translate(112 162)">${kid()}<path d="M13 -72Q19 -70 19 -60L18 -32Q12 -30 6 -29.500Q12 -50 6 -72Z" fill="#b04235"/><circle cx="-8" cy="-91" r="2.600" fill="${INK}"/><circle cx="8" cy="-91" r="2.600" fill="${INK}"/><circle cx="-14" cy="-84" r="4" fill="#e3aab2"/><circle cx="14" cy="-84" r="4" fill="#e3aab2"/><path d="M-5 -83Q0 -78 5 -83" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/></g>`);

  // ---------- きせつ ----------
  face('seasons', 'いっぽんの きの ひだりが なつ、みぎが ふゆ', `${bg(240, '#8cc4dc')}<path d="M160 0H320V240H160Z" fill="#b4bfd3"/>
    <circle cx="50" cy="48" r="31" fill="#f6dc8c" opacity=".45"/><circle cx="50" cy="48" r="21" fill="#f2c14c"/>
    <path d="M0 190Q80 174 160 184V240H0Z" fill="#93c07c"/><path d="M0 212Q80 200 160 206V240H0Z" fill="#7cb068"/><path d="M160 184Q240 172 320 186V240H160Z" fill="${WHITE}"/><path d="M160 206Q240 198 320 210V240H160Z" fill="#dde5ee"/>
    <path d="M142 214C152 180 150 160 148 128H160V212Q150 208 142 214Z" fill="#94694a"/><path d="M160 34C132 24 104 40 100 62C74 64 62 88 72 108C68 132 92 148 114 140C128 152 148 150 160 142Z" fill="#4f9a6e"/><path d="M160 142C148 150 128 152 114 140C96 146 76 138 72 118C96 130 136 124 160 96Z" fill="#3c7d58"/><path d="M96 78C102 58 118 46 138 44" stroke="#8ccb95" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="120" cy="86" r="10" fill="#74b584"/><circle cx="142" cy="70" r="7" fill="#74b584"/>
    <path d="M160 212V60L166 44L170 48L168 84L190 58L195 62L170 98V116L214 84L218 89L186 116L226 116V122L176 126L170 134C170 162 170 186 182 214Q170 208 160 212Z" fill="#7a5a4a"/><path d="M190 58L195 62L182 78L178 74ZM214 84L218 89L198 105L194 99ZM196 116H226V119H196ZM163 52L166 44L170 48L169 64Z" fill="${WHITE}"/><path d="M160 212Q170 200 182 214Z" fill="${WHITE}"/>
    ${[[206, 40, 4], [240, 60, 5], [276, 36, 4.500], [296, 84, 4], [250, 104, 4], [284, 132, 5], [218, 146, 4], [188, 158, 3.500], [236, 20, 3.500], [304, 160, 3.500]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>`).join('')}
    <path d="M44 212V168" stroke="#4f8a4c" stroke-width="5"/><path d="M44 200q-16 -14 -20 -3q8 9 20 7zM44 194q14 -14 20 -4q-6 10 -20 9z" fill="#5f9f57"/><g fill="#f2c14c">${Array.from({ length: 12 }, (_, i) => `<ellipse transform="rotate(${i * 30} 44 158)" cx="44" cy="141" rx="5" ry="9"/>`).join('')}</g><circle cx="44" cy="158" r="11" fill="#7a5238"/><circle cx="41" cy="155" r="5" fill="#94694a"/>
    ${shadow(262, 212, 28, 5, 0.12)}<circle cx="262" cy="194" r="20" fill="#f3f5f6"/><path d="M276 180A20 20 0 0 1 248 208C264 212 281 198 276 180Z" fill="#c6d1de"/><circle cx="262" cy="167" r="14" fill="#f7f8f8"/><path d="M272 157A14 14 0 0 1 253 177C266 180 276 170 272 157Z" fill="#c6d1de"/><path d="M252 156L256 138H270L274 156Z" fill="#cf5a4a"/><path d="M248 154H278V159H248Z" fill="#b04235"/><circle cx="257" cy="166" r="2" fill="${INK}"/><circle cx="267" cy="166" r="2" fill="${INK}"/><path d="M261 169L250 172L261 174Z" fill="#e09d62"/>`);
})();
