// ものの顔：いきもの その2（duet）
(() => {
  const { INK, WHITE, bg, shadow, add } = window.AHA_SCENE;
  const face = (id, alt, svg) => add(`cover-${id}`, '320 240', alt, svg);
  const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${(r * 0.35).toFixed(1)}" fill="${WHITE}"/>`;

  // ザリガニ（うえから）
  const claw = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-12 -22C-14 -40 -10 -52 -4 -56C-2 -46 -2 -34 -2 -24Z" fill="#b5432f"/><path d="M2 -24C4 -36 8 -48 14 -50C16 -40 12 -28 10 -20Z" fill="#b5432f"/><path d="M-14 10C-16 -10 -10 -26 0 -28C10 -26 16 -10 14 10Q0 18 -14 10Z" fill="#c24a36"/><ellipse cx="-5" cy="-10" rx="5" ry="10" fill="#d8664e"/><circle cx="4" cy="-4" r="1.600" fill="#e88a72"/><circle cx="6" cy="-14" r="1.600" fill="#e88a72"/></g>`;
  face('crayfish', 'はさみを ふりあげた ザリガニ', `${bg(240, '#a8cdd8')}<path d="M0 168Q100 156 200 166T320 162V240H0Z" fill="#d6c39a"/><ellipse cx="44" cy="196" rx="24" ry="12" fill="#a9a196"/><ellipse cx="282" cy="210" rx="20" ry="10" fill="#a9a196"/><ellipse cx="40" cy="192" rx="12" ry="5" fill="#c3bcb1"/>
    <path d="M286 168Q280 120 290 80M298 168Q300 130 312 100" stroke="#5f9f7f" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${shadow(164, 196, 70, 8)}
    <path d="M150 76Q118 42 64 36M170 76Q202 42 256 36" stroke="#a83c2c" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M154 76Q148 60 136 56M166 76Q172 60 184 56" stroke="#a83c2c" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${[0, 1, 2, 3].map(i => `<path d="M134 ${112 + i * 12}L112 ${124 + i * 13}L104 ${140 + i * 13}M186 ${112 + i * 12}L208 ${124 + i * 13}L216 ${140 + i * 13}" stroke="#a83c2c" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <path d="M144 102Q122 100 104 92M176 102Q198 100 216 92" stroke="#b5432f" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${claw(98, 88, -28)}${claw(222, 88, 28)}
    <path d="M140 198L160 194L180 198L188 212Q160 220 132 212Z" fill="#c24a36"/><path d="M152 196L148 214M168 196L172 214" stroke="#a83c2c" stroke-width="2"/>
    <ellipse cx="160" cy="188" rx="19" ry="8" fill="#b5432f"/><ellipse cx="160" cy="176" rx="22" ry="8" fill="#c24a36"/><ellipse cx="160" cy="164" rx="24" ry="8" fill="#b5432f"/><ellipse cx="154" cy="162" rx="10" ry="3" fill="#d8664e"/><ellipse cx="154" cy="174" rx="9" ry="3" fill="#d8664e"/>
    <path d="M152 80L160 62L168 80Z" fill="#c24a36"/>
    <path d="M160 76C182 76 192 100 190 128C188 150 176 160 160 160S132 150 130 128C128 100 138 76 160 76Z" fill="#c24a36"/><path d="M160 76C142 78 132 100 134 126C136 146 146 156 156 158C146 140 144 104 160 76Z" fill="#d8664e"/><path d="M176 84C188 100 190 130 182 150C186 128 184 104 176 84Z" fill="#a83c2c"/>
    <path d="M138 110Q160 118 182 110" stroke="#a83c2c" stroke-width="2" fill="none"/>
    <path d="M150 82L146 72M170 82L174 72" stroke="#a83c2c" stroke-width="3"/>${eye(145, 70, 4)}${eye(175, 70, 4)}`);

  // あさがお
  const leaf = (x, y, r, s = 1, c = '#5f9f7f') => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C-16 -6 -22 -24 -11 -30C-5 -32 0 -28 0 -24C0 -28 5 -32 11 -30C22 -24 16 -6 0 0Z" fill="${c}"/>`;
  const flower = (x, y, r, c, l) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.12}" cy="${y - r * 0.12}" r="${r * 0.78}" fill="${l}"/>${[0, 72, 144, 216, 288].map(a => `<path d="M${x} ${y}L${(x + r * 0.95 * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(y - r * 0.95 * Math.cos(a * Math.PI / 180)).toFixed(1)}" stroke="${WHITE}" stroke-width="2.200" opacity=".55"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r * 0.12}" fill="#f2e7a8"/>`;
  face('morning-glory', 'ぼうに まきついた あさがお', `${bg(240, '#f4e3c4')}
    <path d="M160 198H244L234 240H170Z" fill="#c9734e"/><path d="M154 192H250V204H154Z" fill="#d98a5f"/><path d="M160 198H190L186 240H170Z" fill="#d98a5f" opacity=".6"/>
    <rect x="196" y="28" width="8" height="168" rx="2" fill="#b0835a"/><rect x="196" y="28" width="3" height="168" fill="#c99a6e"/>
    <path d="M200 192C180 182 220 170 200 158C180 146 220 134 200 122C180 110 220 98 200 86C182 76 218 62 200 50C192 44 196 36 204 34" stroke="#5f9f7f" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${leaf(214, 176, 70, 1.1, '#4c8467')}${leaf(184, 150, -80, 1.15)}${leaf(220, 118, 60, 1.05, '#4c8467')}${leaf(178, 96, -60)}${leaf(216, 66, 40, 0.9)}${leaf(186, 180, -100, 0.9)}
    <path d="M154 118L184 108" stroke="#5f9f7f" stroke-width="3"/><path d="M220 146L240 140" stroke="#5f9f7f" stroke-width="3"/>
    ${flower(124, 100, 38, '#4f68ac', '#6a82c6')}${flower(254, 138, 28, '#a55a96', '#bf76b0')}
    <path d="M196 76Q182 66 166 62L152 48Q146 64 156 74Q170 78 196 80Z" fill="#9e5c94"/><path d="M152 48Q146 64 156 74Q150 60 160 52Z" fill="#c785b8"/>
    <path d="M210 36Q216 28 214 18Q222 26 218 38Z" fill="#6a82c6"/>`);

  face('mosquito', 'あしの ながい しまもようの か', `${bg(240, '#d7e6e9')}<path d="M0 206Q80 198 160 206T320 202V240H0Z" fill="#bcd3b0"/><path d="M30 240Q34 214 26 196M290 240Q292 220 300 204" stroke="#9fc48a" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${shadow(170, 216, 70, 5, 0.1)}
    <ellipse cx="200" cy="94" rx="54" ry="12" transform="rotate(10 200 94)" fill="#eef5f6" opacity=".8"/><ellipse cx="196" cy="104" rx="50" ry="11" transform="rotate(18 196 104)" fill="#e2ecee" opacity=".8"/><path d="M152 100L248 108M150 104L240 124" stroke="#c4d2d6" stroke-width="1.200"/>
    ${[['M132 124L100 160L74 204', 0], ['M142 126L146 168L140 208', 0], ['M152 124L206 146L262 202', 0], ['M154 120L214 92L268 150', 0]].map(([d]) => `<path d="${d}" stroke="#2f2d2b" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${WHITE}" stroke-width="2.400" fill="none" stroke-dasharray="3 9" opacity=".85"/>`).join('')}
    <g transform="rotate(20 196 134)"><ellipse cx="196" cy="134" rx="46" ry="10" fill="#2f2d2b"/>${[166, 180, 194, 208, 222].map(x => `<path d="M${x} 125V143" stroke="${WHITE}" stroke-width="3"/>`).join('')}<ellipse cx="190" cy="129" rx="30" ry="3" fill="#5a5754" opacity=".6"/></g>
    <ellipse cx="140" cy="112" rx="20" ry="16" fill="#3a3833"/><path d="M128 100Q142 96 154 104" stroke="${WHITE}" stroke-width="2.600" fill="none" stroke-linecap="round"/><ellipse cx="134" cy="106" rx="8" ry="5" fill="#57534e"/>
    <path d="M102 116L50 142" stroke="#2f2d2b" stroke-width="2.600" stroke-linecap="round"/>
    <path d="M104 106Q92 96 80 92M104 108Q94 104 84 104" stroke="#2f2d2b" stroke-width="1.600" fill="none"/><path d="M86 90l-3 -4M90 96l-4 -3M94 98l-1 -5M88 104l-2 -4M92 105l-1 -5" stroke="#2f2d2b" stroke-width="1.200"/>
    <circle cx="112" cy="112" r="11" fill="#2f2d2b"/><circle cx="108" cy="110" r="6" fill="#57534e"/><circle cx="106" cy="108" r="1.800" fill="${WHITE}"/>`);

  const cap = (x, y, w, h, c, l) => `<path d="M${x - w} ${y}C${x - w} ${y - h * 0.8} ${x - w * 0.5} ${y - h} ${x} ${y - h}S${x + w} ${y - h * 0.8} ${x + w} ${y}Q${x} ${y + h * 0.18} ${x - w} ${y}Z" fill="${c}"/><path d="M${x - w + 6} ${y - 4}C${x - w + 6} ${y - h * 0.7} ${x - w * 0.4} ${y - h * 0.92} ${x} ${y - h * 0.94}C${x - w * 0.5} ${y - h * 0.7} ${x - w * 0.62} ${y - h * 0.4} ${x - w * 0.6} ${y - 4}Z" fill="${l}"/>`;
  face('mushroom', 'もりの じめんに はえた きのこ', `${bg(240, '#d9e3c6')}<circle cx="290" cy="40" r="50" fill="#c6d6ae"/><circle cx="20" cy="70" r="40" fill="#c6d6ae"/><path d="M0 180Q100 170 200 180T320 176V240H0Z" fill="#9c7a55"/>
    <path d="M40 214Q54 198 76 204Q66 220 40 214ZM250 226Q264 210 286 216Q276 232 250 226Z" fill="#c9934e"/><path d="M196 214Q210 202 228 208Q216 220 196 214Z" fill="#d9a35a"/><path d="M60 182q2 -14 -6 -22M66 182q4 -14 12 -18M276 180q-2 -12 6 -20" stroke="#5f9f7f" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${shadow(136, 192, 54, 6, 0.18)}${shadow(228, 194, 32, 5, 0.18)}
    <path d="M122 120L116 188Q138 196 160 188L154 120Z" fill="#efe4cf"/><path d="M144 120L148 190Q156 190 160 188L154 120Z" fill="#d8c9ac"/>
    <path d="M78 122Q138 138 198 122Q196 132 138 136Q80 132 78 122Z" fill="#e9dcc3"/>${cap(138, 124, 64, 70, '#a8683e', '#c4844f')}<path d="M110 86Q118 80 126 84M150 70Q160 66 168 72M166 98Q174 94 180 100" stroke="#d9a678" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <path d="M220 150L216 192Q228 198 240 192L236 150Z" fill="#efe4cf"/><path d="M230 150L232 194L240 192L236 150Z" fill="#d8c9ac"/>${cap(228, 154, 36, 40, '#9a5f3e', '#b5764f')}
    <path d="M86 192L86 178Q92 168 98 178L98 192Q92 196 86 192Z" fill="#efe4cf"/>${cap(92, 178, 12, 14, '#a8683e', '#c4844f')}`);

  // アゲハ
  const wings = `<path d="M156 104C140 70 100 44 58 46C52 62 62 98 82 116C108 122 138 118 156 112Z" fill="#f2d27a"/>
    <g clip-path="url(#cover-butterfly-f)"><path d="M156 104C140 70 100 44 58 46C52 62 62 98 82 116C108 122 138 118 156 112Z" fill="none" stroke="#3a3833" stroke-width="13"/><path d="M150 100L80 52M140 108L64 80M156 96L120 46" stroke="#3a3833" stroke-width="5"/><path d="M76 58Q90 60 104 70" stroke="#f2d27a" stroke-width="3" stroke-dasharray="4 6"/></g>
    <path d="M156 114C130 118 100 124 92 146C90 168 110 182 126 176L118 206L134 182C148 172 156 146 158 118Z" fill="#f2d27a"/>
    <g clip-path="url(#cover-butterfly-h)"><path d="M156 114C130 118 100 124 92 146C90 168 110 182 126 176L118 206L134 182C148 172 156 146 158 118Z" fill="none" stroke="#3a3833" stroke-width="16"/><path d="M154 118L112 140" stroke="#3a3833" stroke-width="7"/></g>
    <circle cx="104" cy="160" r="3.400" fill="#6a98bd"/><circle cx="114" cy="170" r="3.400" fill="#6a98bd"/><circle cx="126" cy="172" r="3" fill="#6a98bd"/><circle cx="128" cy="164" r="5" fill="#e08a4e"/><circle cx="128" cy="164" r="2.200" fill="#3a3833"/>`;
  face('butterfly', 'はねを ひろげた アゲハチョウ', `${bg(240, '#cfe4d0')}<defs><clipPath id="cover-butterfly-f"><path d="M156 104C140 70 100 44 58 46C52 62 62 98 82 116C108 122 138 118 156 112Z"/></clipPath><clipPath id="cover-butterfly-h"><path d="M156 114C130 118 100 124 92 146C90 168 110 182 126 176L118 206L134 182C148 172 156 146 158 118Z"/></clipPath></defs>
    <circle cx="30" cy="210" r="9" fill="#e3aab2"/><circle cx="40" cy="220" r="8" fill="#eebcc2"/><circle cx="290" cy="216" r="9" fill="#f2cf6b"/><circle cx="300" cy="206" r="7" fill="#f6dc8c"/><circle cx="286" cy="40" r="7" fill="#e3aab2"/>
    ${shadow(160, 214, 80, 5, 0.1)}
    ${wings}<g transform="translate(320 0) scale(-1 1)">${wings}</g>
    <ellipse cx="160" cy="122" rx="6" ry="34" fill="#3a3833"/><circle cx="160" cy="84" r="7.500" fill="#3a3833"/><ellipse cx="158" cy="110" rx="2" ry="16" fill="#6b6862"/>
    <path d="M157 78Q150 62 144 52M163 78Q170 62 176 52" stroke="#3a3833" stroke-width="2" fill="none"/><circle cx="144" cy="52" r="3" fill="#3a3833"/><circle cx="176" cy="52" r="3" fill="#3a3833"/>`);

  face('grasshopper', 'くさの うえの トノサマバッタ', `${bg(240, '#ece6c2')}<path d="M0 174Q100 166 200 174T320 170V240H0Z" fill="#b9cc8c"/><path d="M20 240Q24 210 14 186M40 240Q44 206 58 188M270 240Q268 212 282 192M300 240Q300 214 292 194" stroke="#8fae66" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${shadow(164, 180, 100, 6)}
    <path d="M126 132L112 160L104 172M148 134L150 164L146 174" stroke="#6f9a45" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M150 120L250 122Q258 130 248 136L150 142Z" fill="#a7b86a"/>
    <path d="M140 96L264 110Q272 118 262 124L150 130Z" fill="#9a9a5e"/><path d="M140 96L264 110Q268 113 268 116L146 110Z" fill="#b5b478"/><circle cx="200" cy="114" r="3" fill="#6f6f42"/><circle cx="226" cy="116" r="2.600" fill="#6f6f42"/><circle cx="182" cy="120" r="2.600" fill="#6f6f42"/>
    <path d="M196 168L234 102" stroke="#6f9a45" stroke-width="5" stroke-linecap="round"/><path d="M200 162l-6 -3M206 152l-6 -3M212 142l-6 -3M218 132l-6 -3" stroke="#5f8a3a" stroke-width="2"/><path d="M184 170H204" stroke="#6f9a45" stroke-width="4" stroke-linecap="round"/>
    <path d="M160 132C172 104 204 92 236 98Q242 104 234 110C210 112 188 126 176 142Z" fill="#7fa84f"/><path d="M168 122C184 104 206 98 230 100C208 104 190 114 178 128Z" fill="#9cc068"/><path d="M182 132L226 108" stroke="#5f8a3a" stroke-width="2"/>
    <path d="M104 84H148L160 134H114Z" fill="#6f9a45"/><path d="M104 84H148L150 92H106Z" fill="#88b45a"/>
    <path d="M70 112C70 88 88 80 106 84L120 98L116 132C100 138 80 130 70 112Z" fill="#7fa84f"/><path d="M76 104C78 90 90 84 104 86C92 90 84 96 80 108Z" fill="#9cc068"/>
    <ellipse cx="90" cy="100" rx="9" ry="11" fill="#7a6a44"/><circle cx="87" cy="96" r="3" fill="${WHITE}" opacity=".8"/>
    <path d="M86 86Q76 66 60 54M92 84Q88 64 78 50" stroke="#6f9a45" stroke-width="2.400" fill="none" stroke-linecap="round"/>
    <path d="M72 120Q76 128 84 126" stroke="#5f8a3a" stroke-width="2.400" fill="none" stroke-linecap="round"/><circle cx="96" cy="118" r="4" fill="#e3aab2" opacity=".6"/>`);

  face('fish', 'みずの なかを およぐ さかな', `${bg(240, '#8fc1d6')}<path d="M40 0L90 240H130L80 0ZM200 0L250 240H270L220 0Z" fill="${WHITE}" opacity=".1"/>
    <path d="M30 240Q22 200 36 176Q46 200 40 240ZM52 240Q60 206 50 186M290 240Q298 196 284 170Q276 200 280 240Z" fill="#5f9f7f"/><path d="M52 240Q60 206 50 186" stroke="#6aa987" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="68" cy="66" r="7" fill="${WHITE}" opacity=".55"/><circle cx="58" cy="46" r="5" fill="${WHITE}" opacity=".55"/><circle cx="64" cy="30" r="3.500" fill="${WHITE}" opacity=".55"/>
    <path d="M120 92Q148 56 196 86Z" fill="#3f698d"/><path d="M150 152Q170 172 196 150Z" fill="#3f698d"/>
    <path d="M204 104L254 76Q264 74 262 86L248 120L262 154Q264 166 254 164L204 136Z" fill="#3f698d"/><path d="M204 104L254 76Q264 74 262 86L252 110Z" fill="#4f7fa8"/>
    <path d="M60 120C90 80 160 76 214 108L214 132C160 164 90 160 60 120Z" fill="#4f7fa8"/><path d="M60 120C90 80 160 76 214 108L214 116C160 98 100 100 64 124Z" fill="#6a98bd"/><path d="M70 128C100 150 160 156 214 130V132C160 164 90 160 64 124Z" fill="#e8eef0"/>
    <path d="M110 92Q100 120 112 148" stroke="#3f698d" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[[136, 104], [158, 108], [180, 112], [146, 122], [168, 126], [190, 124]].map(([x, y]) => `<path d="M${x} ${y}q6 6 0 12" stroke="#8fb5d2" stroke-width="2" fill="none"/>`).join('')}
    <path d="M118 128Q132 138 146 132Q134 150 118 140Z" fill="#6a98bd"/>
    <circle cx="86" cy="112" r="9" fill="${WHITE}"/>${eye(87, 112, 5)}<path d="M62 124Q68 126 72 122" stroke="#3f698d" stroke-width="2" fill="none" stroke-linecap="round"/>`);

  face('penguin', 'こおりの うえに たつ ペンギン', `${bg(240, '#cfe4ee')}<path d="M0 110H320V170H0Z" fill="#7fb0c9"/><path d="M20 130h40M230 124h50M110 150h30" stroke="#a9cbd8" stroke-width="3" stroke-linecap="round"/>
    <path d="M232 110L250 80L268 92L290 72L300 110Z" fill="${WHITE}"/><path d="M268 92L290 72L300 110H276Z" fill="#dbe8ee"/>
    <path d="M0 176Q80 164 160 172T320 168V240H0Z" fill="#f1f6f8"/><path d="M0 206Q100 196 200 206T320 202V240H0Z" fill="#dbe8ee"/>
    ${shadow(160, 200, 60, 7)}
    <path d="M144 194Q130 196 128 202Q140 204 152 200ZM176 194Q190 196 192 202Q180 204 168 200Z" fill="#e5a14a"/>
    <path d="M118 104Q96 130 98 156Q110 150 122 132ZM202 104Q224 130 222 156Q210 150 198 132Z" fill="#2f3438"/>
    <path d="M160 40C188 40 204 66 206 100C208 140 204 180 190 198H130C116 180 112 140 114 100C116 66 132 40 160 40Z" fill="#2f3438"/><path d="M160 40C140 42 124 64 122 100C120 140 124 176 136 198H130C116 180 112 140 114 100C116 66 132 40 160 40Z" fill="#454b50"/>
    <path d="M160 82C182 82 194 104 194 138C194 172 182 196 160 196S126 172 126 138C126 104 138 82 160 82Z" fill="${WHITE}"/><path d="M178 90C190 104 194 124 194 138C194 172 182 196 160 196C180 186 188 130 178 90Z" fill="#e6edf0"/>
    <circle cx="146" cy="70" r="8" fill="${WHITE}"/><circle cx="174" cy="70" r="8" fill="${WHITE}"/>${eye(147, 70, 4)}${eye(173, 70, 4)}
    <path d="M152 80L160 92L168 80Q160 76 152 80Z" fill="#e5a14a"/><circle cx="140" cy="84" r="4.500" fill="#e3aab2" opacity=".7"/><circle cx="180" cy="84" r="4.500" fill="#e3aab2" opacity=".7"/>`);

  face('rabbit', 'くさの うえに すわった しろい うさぎ', `${bg(240, '#e4ecd2')}<path d="M0 184Q100 174 200 184T320 180V240H0Z" fill="#9fc48a"/><circle cx="270" cy="210" r="5" fill="#f2cf6b"/><circle cx="40" cy="214" r="5" fill="${WHITE}"/><circle cx="60" cy="226" r="4" fill="#f2cf6b"/><path d="M270 215v12M40 219v10" stroke="#5f9f7f" stroke-width="2"/>
    ${shadow(164, 196, 74, 7)}
    <path d="M150 196C112 196 100 172 104 150C108 122 134 106 166 108C200 110 222 134 220 166C218 188 200 196 180 196Z" fill="#fbf7ef"/><path d="M190 114C212 126 222 146 220 166C218 188 200 196 180 196H150C196 186 204 140 190 114Z" fill="#e8e0d3"/>
    <circle cx="222" cy="170" r="13" fill="#fbf7ef"/><circle cx="226" cy="174" r="8" fill="#e8e0d3"/>
    <ellipse cx="128" cy="192" rx="16" ry="7" fill="#efe8dc"/><ellipse cx="196" cy="194" rx="22" ry="7" fill="#e8e0d3"/>
    <ellipse cx="142" cy="64" rx="10" ry="32" transform="rotate(18 142 64)" fill="#e8e0d3"/>
    <circle cx="114" cy="112" r="30" fill="#fbf7ef"/><path d="M132 90C142 104 144 124 134 136C130 124 134 106 132 90Z" fill="#e8e0d3"/>
    <ellipse cx="124" cy="62" rx="11" ry="33" transform="rotate(6 124 62)" fill="#fbf7ef"/><ellipse cx="123" cy="62" rx="5" ry="24" transform="rotate(6 123 62)" fill="#ecb5b8"/>
    ${eye(104, 106, 4.500)}<path d="M86 116Q84 120 88 120Q90 118 86 116Z" fill="#d98a96"/><circle cx="87" cy="117" r="2.600" fill="#d98a96"/><circle cx="104" cy="120" r="5" fill="#ecb5b8" opacity=".6"/>`);

  face('elephant', 'はなを あげた ゾウ', `${bg(240, '#bfd8e0')}<path d="M0 184Q100 176 200 184T320 180V240H0Z" fill="#c9b07c"/><path d="M262 184Q268 150 288 140Q300 160 296 184Z" fill="#8fb57a"/>
    ${shadow(168, 204, 100, 7)}
    <path d="M146 150H168L166 202H144ZM232 150H254L256 202H234Z" fill="#848d92"/>
    <path d="M262 112Q276 130 272 152" stroke="#848d92" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M270 150L268 160L276 158Z" fill="#6f777c"/>
    <path d="M112 84C150 62 220 66 250 92C270 110 272 140 264 160L262 170C230 176 170 176 128 168Q104 140 112 84Z" fill="#9aa3a8"/><path d="M150 72C190 64 230 72 250 92C230 82 196 76 150 82Z" fill="#b0b8bc"/><path d="M128 168C170 176 230 176 262 170L264 160C230 166 170 166 132 160Z" fill="#848d92"/>
    <path d="M122 150H146L144 204H122ZM208 152H232L234 204H210Z" fill="#9aa3a8"/><path d="M124 200h4M132 200h4M140 200h3M212 200h4M220 200h4M228 200h3" stroke="#d6d9d4" stroke-width="3" stroke-linecap="round"/>
    <circle cx="98" cy="98" r="38" fill="#9aa3a8"/><path d="M70 80C76 66 90 60 104 62C90 66 80 72 74 84Z" fill="#b0b8bc"/>
    <path d="M70 108C56 98 54 80 60 66Q64 56 56 50Q48 46 52 38Q62 40 66 50Q74 66 70 80C70 92 76 100 84 104Z" fill="#9aa3a8"/><path d="M58 46h6M60 54h5M64 64h6M66 76h7" stroke="#848d92" stroke-width="2" stroke-linecap="round"/>
    <path d="M78 122Q66 128 60 124Q66 118 78 116Z" fill="#f3ece0"/>
    <path d="M114 70C150 58 166 96 158 124C150 148 128 150 112 136C126 118 126 90 114 70Z" fill="#8a9398"/><path d="M118 74C140 72 152 92 150 112C142 96 132 84 118 74Z" fill="#a7afb3"/>
    ${eye(88, 90, 4)}<circle cx="98" cy="104" r="5" fill="#e3aab2" opacity=".6"/><path d="M82 116Q88 122 96 118" stroke="#6f777c" stroke-width="2" fill="none" stroke-linecap="round"/>`);
})();
