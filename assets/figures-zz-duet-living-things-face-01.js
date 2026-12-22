// ものの顔：いきもの その1（duet）。4:3 で描き、ものは x 45〜275・y 30〜212 に収める
(() => {
  const { INK, WHITE, bg, shadow, add } = window.AHA_SCENE;
  const face = (id, alt, svg) => add(`cover-${id}`, '320 240', alt, svg);
  const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${(r * 0.35).toFixed(1)}" fill="${WHITE}"/>`;

  face('ant', 'クッキーの かけらを くわえた あり', `${bg(240, '#ecd9a8')}<path d="M0 186Q90 176 170 184T320 180V240H0Z" fill="#d6b97f"/><path d="M30 214q8 -3 16 0M200 222q8 -3 16 0M120 228q6 -2 12 0" stroke="#c4a46a" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${shadow(160, 194, 108, 9)}
    <path d="M184 120L216 150L238 182M166 122L152 156L148 186M156 124L122 150L96 180" stroke="#3a2c24" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M214 92L210 58L236 42" stroke="#3a2c24" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="96" cy="130" rx="50" ry="38" fill="#4d3a30"/><ellipse cx="84" cy="116" rx="28" ry="15" fill="#6b5244"/><path d="M70 98Q62 130 72 162M100 93Q92 130 102 167" stroke="#3e2f27" stroke-width="3" fill="none"/>
    <circle cx="146" cy="128" r="8" fill="#4d3a30"/><ellipse cx="172" cy="122" rx="26" ry="15" fill="#4d3a30" transform="rotate(-10 172 122)"/><ellipse cx="166" cy="116" rx="13" ry="6" fill="#6b5244"/>
    <path d="M182 132L204 162L214 188M170 134L170 166L178 192M160 134L140 164L124 190" stroke="#4d3a30" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="213" cy="189" r="3" fill="#4d3a30"/><circle cx="178" cy="193" r="3" fill="#4d3a30"/><circle cx="123" cy="191" r="3" fill="#4d3a30"/>
    <path d="M228 90L238 56L266 46" stroke="#4d3a30" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="224" cy="108" rx="27" ry="23" fill="#4d3a30"/><ellipse cx="216" cy="99" rx="13" ry="8" fill="#6b5244"/>${eye(234, 102, 4.5)}
    <path d="M246 116L256 112M246 124L256 128" stroke="#3a2c24" stroke-width="4" stroke-linecap="round"/>
    <rect x="252" y="104" width="30" height="28" rx="7" fill="#d9a35a" transform="rotate(12 267 118)"/><rect x="254" y="104" width="24" height="12" rx="5" fill="#ebc07e" transform="rotate(12 267 118)"/><circle cx="262" cy="122" r="2" fill="#a8743c"/><circle cx="272" cy="114" r="2" fill="#a8743c"/>`);

  face('pill-bug', 'あるく ダンゴムシと、まるまった ダンゴムシ', `${bg(240, '#cfdcae')}<path d="M0 182Q100 172 200 182T320 178V240H0Z" fill="#a88a63"/>
    <path d="M36 222Q50 206 70 212Q60 226 36 222ZM250 218Q262 200 286 206Q276 224 250 218Z" fill="#c9934e"/><path d="M180 230Q196 216 214 222Q204 234 180 230Z" fill="#d9a35a"/>
    ${shadow(122, 190, 76, 7)}${shadow(242, 192, 32, 6)}
    <path d="M70 186l-4 6M90 186l-3 6M110 186l-2 6M130 186l0 6M150 186l2 6M170 186l3 6" stroke="#4f5358" stroke-width="3" stroke-linecap="round"/>
    <clipPath id="cover-pill-bug-c"><path d="M54 184C54 132 90 104 122 104S190 132 192 184Z"/></clipPath>
    <g clip-path="url(#cover-pill-bug-c)"><rect x="50" y="100" width="146" height="90" fill="#7c8187"/>${[0, 2, 4, 6].map(i => `<rect x="${56 + i * 19}" y="100" width="19" height="90" fill="#8b9096"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${55 + i * 19}" y="100" width="2.400" height="90" fill="#5f646a"/>`).join('')}
    <path d="M40 190C46 130 84 100 130 96C98 112 80 140 78 190Z" fill="${WHITE}" opacity=".18"/><path d="M156 100C186 120 196 156 196 190H170C172 150 166 122 156 100Z" fill="#3e4247" opacity=".25"/></g>
    <path d="M192 184C192 166 198 158 206 158S218 168 216 184Z" fill="#666b71"/>${eye(206, 168, 2.600)}
    <path d="M210 160Q216 146 226 140M204 160Q204 146 210 136" stroke="#5f646a" stroke-width="2.400" fill="none" stroke-linecap="round"/>
    <circle cx="242" cy="162" r="30" fill="#7c8187"/><path d="M216 150A30 30 0 0 1 256 136A34 34 0 0 0 220 170Z" fill="#9aa0a6"/><path d="M262 140A30 30 0 0 1 250 190A40 40 0 0 0 262 140Z" fill="#5f646a"/>
    <path d="M216 168Q232 140 262 150M218 180Q238 152 268 162M226 188Q246 166 270 176" stroke="#5f646a" stroke-width="2.400" fill="none" opacity=".8"/>`);

  face('tree', 'のはらに たつ 大きな き', `${bg(240, '#bcdbe8')}<path d="M0 196Q80 186 160 192T320 188V240H0Z" fill="#9fc48a"/><path d="M0 222Q100 212 200 222T320 218V240H0Z" fill="#8ab575"/>
    ${shadow(160, 204, 96, 9, 0.16)}
    <path d="M136 206Q150 198 151 170L150 116H172L170 170Q171 198 184 206Z" fill="#8a6449"/><path d="M136 206Q150 198 151 170L150 116H160L161 172Q160 196 150 206Z" fill="#a07a5a"/>
    <path d="M152 140L120 112M170 132L200 108" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/>
    <circle cx="160" cy="98" r="50" fill="#5f9f7f"/><circle cx="112" cy="116" r="36" fill="#5f9f7f"/><circle cx="208" cy="116" r="36" fill="#4c8467"/><circle cx="128" cy="76" r="32" fill="#6aa987"/><circle cx="194" cy="78" r="32" fill="#5f9f7f"/><circle cx="160" cy="62" r="30" fill="#6aa987"/>
    <circle cx="186" cy="132" r="30" fill="#4c8467"/><circle cx="136" cy="134" r="24" fill="#5f9f7f"/>
    <circle cx="118" cy="66" r="16" fill="#86bfa0"/><circle cx="150" cy="50" r="14" fill="#86bfa0"/><circle cx="98" cy="104" r="14" fill="#78b593"/>
    <circle cx="46" cy="44" r="0" fill="none"/><path d="M40 60q4 -10 14 -7q6 -10 17 -4q10 -2 11 7q5 1 4 5z" fill="${WHITE}"/><path d="M244 44q4 -10 14 -7q6 -10 17 -4q10 -2 11 7q5 1 4 5z" fill="${WHITE}" opacity=".85"/>`);

  face('bird', 'えだに とまった スズメ', `${bg(240, '#efe0c2')}
    <path d="M24 196Q150 176 300 168" stroke="#8a6449" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M230 172Q256 150 276 146M60 192Q52 170 40 160" stroke="#8a6449" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M276 146C290 134 300 138 296 150C288 156 280 152 276 146ZM40 160C26 154 24 140 36 140C44 144 44 152 40 160Z" fill="#7fb06a"/>
    <path d="M160 166L156 188M176 166L178 186" stroke="#c9a27c" stroke-width="3.400" stroke-linecap="round"/><path d="M148 189h14M170 187h14" stroke="#c9a27c" stroke-width="3" stroke-linecap="round"/>
    <path d="M110 122C110 90 140 78 170 84C206 92 232 120 248 148L266 170L236 162C220 172 196 176 172 172C134 168 110 152 110 122Z" fill="#b08560"/>
    <path d="M116 136C124 158 146 170 174 172C150 162 134 148 128 128Z" fill="#e8dcc8"/>
    <path d="M150 112C182 104 218 124 242 158C214 160 186 154 166 142C152 134 146 122 150 112Z" fill="#8a6449"/><path d="M168 122C190 124 210 136 226 152M162 132C182 136 200 144 214 156" stroke="#5e4634" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M178 114q6 4 4 10M196 120q6 4 4 10" stroke="#e8dcc8" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <circle cx="128" cy="96" r="30" fill="#9a5f3e"/><path d="M104 82C110 70 126 64 140 68C126 70 112 76 104 82Z" fill="#b5764f"/>
    <ellipse cx="124" cy="108" rx="18" ry="13" fill="#f3ece0"/><circle cx="130" cy="111" r="5" fill="${INK}"/>
    <path d="M98 102Q104 120 118 122Q108 112 108 100Z" fill="${INK}"/>
    <path d="M100 90L84 97L100 103Z" fill="#4a4038"/>${eye(112, 92, 4)}`);

  face('dragonfly', 'はねを ひろげて とぶ アカトンボ', `${bg(240, '#f0d9a8')}<path d="M0 206Q90 196 170 206T320 200V240H0Z" fill="#d9bd84"/>
    <path d="M40 240Q46 200 38 160M54 240Q56 196 66 168M282 240Q284 210 276 186" stroke="#c4a46a" stroke-width="3" fill="none"/><path d="M38 160q-6 -14 2 -24q6 10 -2 24ZM66 168q2 -14 12 -18q0 12 -12 18Z" fill="#d6b780"/>
    ${shadow(170, 216, 70, 6, 0.1)}
    <g opacity=".72">
    <ellipse cx="228" cy="74" rx="46" ry="12" transform="rotate(-80 228 74)" fill="#eef5f6"/><ellipse cx="186" cy="76" rx="46" ry="13" transform="rotate(-104 186 76)" fill="#eef5f6"/>
    <ellipse cx="228" cy="166" rx="46" ry="12" transform="rotate(80 228 166)" fill="#e2ecee"/><ellipse cx="186" cy="164" rx="46" ry="13" transform="rotate(104 186 164)" fill="#e2ecee"/></g>
    <ellipse cx="236" cy="32" rx="7" ry="4" transform="rotate(-80 236 32)" fill="#c9905a" opacity=".6"/><ellipse cx="176" cy="34" rx="7" ry="4" transform="rotate(-104 176 34)" fill="#c9905a" opacity=".6"/><ellipse cx="236" cy="208" rx="7" ry="4" transform="rotate(80 236 208)" fill="#c9905a" opacity=".6"/><ellipse cx="176" cy="206" rx="7" ry="4" transform="rotate(104 176 206)" fill="#c9905a" opacity=".6"/>
    <path d="M228 74L230 116M186 76L196 116M228 166L230 124M186 164L196 124" stroke="#c9b89a" stroke-width="1.400"/>
    <path d="M204 112L64 117Q56 120 64 123L204 128Z" fill="#c9634e"/><path d="M204 112L64 117Q58 118 60 120H204Z" fill="#dd8270"/>
    <path d="M90 116v8M112 115v10M134 115v10M156 114v12M178 114v12" stroke="#a8473a" stroke-width="2"/>
    <ellipse cx="216" cy="120" rx="17" ry="13" fill="#a8473a"/><ellipse cx="212" cy="115" rx="9" ry="5" fill="#c9634e"/>
    <circle cx="244" cy="111" r="10" fill="#9e3f32"/><circle cx="244" cy="129" r="10" fill="#9e3f32"/><circle cx="241" cy="108" r="3.400" fill="#d98472"/><circle cx="241" cy="126" r="3.400" fill="#d98472"/><circle cx="236" cy="120" r="5" fill="#b5544a"/>`);

  face('duck', 'いけを およぐ カモ', `${bg(240, '#cfe3e6')}<path d="M0 96Q80 90 160 96T320 92V240H0Z" fill="#9cc6d4"/><path d="M200 112h40M24 126h30M256 132h34" stroke="#c4dfe6" stroke-width="3" stroke-linecap="round"/>
    <path d="M250 152C266 140 272 126 266 116C276 120 280 134 272 150Z" fill="${INK}"/>
    <path d="M70 150C70 122 110 110 160 112H222C252 112 270 130 264 152C256 172 230 182 170 182C110 182 72 172 70 150Z" fill="#c9ccc6"/><path d="M120 116C160 110 220 110 246 118C220 122 160 124 120 126Z" fill="#dfe1dc"/>
    <path d="M70 150C70 126 92 114 120 112C110 132 112 162 126 180C92 178 72 168 70 150Z" fill="#8f5a42"/><path d="M76 138C80 124 94 116 112 114C100 122 92 132 88 144Z" fill="#a8704f"/>
    <path d="M132 128C170 118 230 120 256 138C232 152 182 154 142 144Z" fill="#a8a69c"/><path d="M208 136H236L232 146H206Z" fill="#4f7fa8"/>
    <path d="M80 92Q76 112 84 124H114Q106 110 106 92Z" fill="#3f7a5c"/><path d="M82 116Q96 122 110 116" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="94" cy="80" r="25" fill="#3f7a5c"/><path d="M74 72C78 60 90 54 104 56C92 60 82 66 74 72Z" fill="#5f9f7f"/>
    <path d="M72 80Q54 82 50 92Q60 98 74 92Z" fill="#e5b844"/><path d="M50 92Q60 98 74 92V88Q62 92 52 90Z" fill="#c99a35"/>${eye(88, 74, 3.400)}
    <path d="M0 166Q40 158 80 166T160 166T240 166T320 166V240H0Z" fill="#7fb0c9"/><path d="M60 180q20 -6 40 0M150 184q24 -6 48 0M230 178q16 -5 32 0" stroke="#a9cbd8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M90 196q30 -4 60 0q30 4 60 0" stroke="#6a9ab4" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`);

  face('ladybug', 'はっぱの うえの ナナホシテントウ', `${bg(240, '#f2e4c4')}
    <path d="M44 206C60 122 150 54 276 48C262 140 180 208 44 206Z" fill="#7fb06a"/><path d="M44 206C60 122 150 54 276 48C200 70 120 130 44 206Z" fill="#96c380"/><path d="M50 200Q170 132 270 54" stroke="#a9cf93" stroke-width="3" fill="none"/>
    <g transform="translate(164 128) rotate(24) scale(1.12)">
    ${shadow(4, 8, 62, 60, 0.12)}
    <path d="M-56 0L-70 -8M-56 22L-71 26M-46 42L-58 54M56 0L70 -8M56 22L71 26M46 42L58 54M-10 -64L-18 -80M10 -64L18 -80" stroke="#2f2b28" stroke-width="3.600" stroke-linecap="round"/>
    <ellipse cy="-50" rx="30" ry="18" fill="#2f2b28"/><ellipse cx="-17" cy="-50" rx="8" ry="6" fill="${WHITE}"/><ellipse cx="17" cy="-50" rx="8" ry="6" fill="${WHITE}"/>
    <path d="M0 -40C38 -40 58 -12 58 14C58 46 32 66 0 66C-32 66 -58 46 -58 14C-58 -12 -38 -40 0 -40Z" fill="#c9473a"/><path d="M20 -36C46 -24 58 -4 58 14C58 46 32 66 0 66C30 52 40 20 20 -36Z" fill="#a93a30"/>
    <ellipse cx="-24" cy="-14" rx="20" ry="13" fill="#e0705f"/>
    <path d="M0 -40V66" stroke="#2f2b28" stroke-width="2.600"/>
    <circle cy="-34" r="10" fill="#2f2b28"/><circle cx="-28" cy="-6" r="9" fill="#2f2b28"/><circle cx="28" cy="-6" r="9" fill="#2f2b28"/><circle cx="-36" cy="28" r="8.500" fill="#2f2b28"/><circle cx="36" cy="28" r="8.500" fill="#2f2b28"/><circle cx="-14" cy="48" r="8" fill="#2f2b28"/><circle cx="14" cy="48" r="8" fill="#2f2b28"/>
    <ellipse cx="-30" cy="-20" rx="7" ry="4" fill="${WHITE}" opacity=".5"/></g>`);

  face('beetle', 'きに とまった カブトムシ', `${bg(240, '#c7dcb4')}<circle cx="40" cy="40" r="40" fill="#b5cf9f"/><circle cx="290" cy="60" r="44" fill="#b5cf9f"/>
    <path d="M0 176H320V232H0Z" fill="#8a6449"/><path d="M0 176H320V188H0Z" fill="#a07a5a"/><path d="M20 200h60M120 214h80M230 198h70M60 222h40" stroke="#6f5038" stroke-width="3" stroke-linecap="round"/>
    ${shadow(168, 182, 100, 7, 0.2)}
    <path d="M150 168L136 182M196 168L204 182M232 166L250 180" stroke="#2f1d14" stroke-width="4.400" fill="none" stroke-linecap="round"/>
    <path d="M118 170C118 114 160 92 210 96C252 100 274 132 272 170Z" fill="#5a3320"/><path d="M130 160C132 122 160 104 196 102C166 112 148 132 146 162Z" fill="#7d4a2e"/><path d="M150 118Q180 104 214 108" stroke="#c99878" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M196 98Q198 136 196 170" stroke="#3e2418" stroke-width="2.400" fill="none"/>
    <path d="M86 146C84 122 100 108 126 108C120 128 120 150 122 170C100 170 88 162 86 146Z" fill="#4a2a1a"/><path d="M96 130C100 118 110 112 122 112C114 120 108 126 104 136Z" fill="#6b3e26"/>
    <path d="M118 112C104 100 90 98 76 102C86 92 106 94 124 106Z" fill="#4a2a1a"/>
    <path d="M90 140C72 122 56 96 58 66Q60 58 66 60Q68 64 66 70Q72 58 78 62Q80 68 72 76C72 98 84 118 100 134Z" fill="#5a3320"/><path d="M64 72Q66 98 80 118" stroke="#7d4a2e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="96" cy="146" r="4.500" fill="#1f130d"/><circle cx="97.500" cy="144.500" r="1.500" fill="${WHITE}"/>
    <path d="M100 166L88 184M130 170L120 186M176 170L172 186" stroke="#3e2418" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

  face('kangaroo', 'おなかの ふくろから こどもが かおを だした カンガルー', `${bg(240, '#f3dcb0')}<path d="M0 190Q100 180 200 190T320 186V240H0Z" fill="#d9a56a"/><circle cx="262" cy="64" r="22" fill="#f2cf6b" opacity=".5"/>
    <path d="M30 206q6 -10 2 -20M38 206q2 -12 10 -16M270 214q4 -10 0 -18" stroke="#a8874e" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${shadow(170, 210, 90, 7)}
    <g transform="translate(14 14) scale(.92)">
    <path d="M186 162C220 176 250 190 274 204Q278 212 266 210C238 202 206 194 178 184Z" fill="#b07a4c"/>
    <path d="M150 110C178 100 202 130 202 166C202 192 182 206 150 206C126 206 116 186 118 160C120 132 128 116 150 110Z" fill="#c58a5a"/><path d="M176 112C196 124 204 148 202 168C202 192 182 206 160 206C188 190 192 140 176 112Z" fill="#b07a4c"/>
    <path d="M130 196H98Q88 196 90 204Q92 210 100 210H170Q176 204 168 196Z" fill="#a06c42"/>
    <path d="M128 122C120 96 118 76 124 62L152 60C152 80 158 100 170 114Z" fill="#c58a5a"/>
    <path d="M124 92C120 120 120 150 132 176C120 172 114 150 116 126C116 112 118 100 124 92Z" fill="#ecd2b0"/>
    <path d="M124 150Q142 158 160 148Q158 172 140 176Q126 172 124 150Z" fill="#d9a578"/>
    <ellipse cx="136" cy="139" rx="14" ry="13" fill="#dcae80"/><ellipse cx="140" cy="128" rx="4" ry="8" fill="#b07a4c" transform="rotate(16 140 128)"/><ellipse cx="128" cy="129" rx="4" ry="8" fill="#dcae80" transform="rotate(-10 128 129)"/><circle cx="125" cy="141" r="2.400" fill="${INK}"/><circle cx="131" cy="139" r="1.900" fill="${INK}"/><circle cx="125" cy="146" r="2" fill="#e3aab2"/>
    <path d="M124 150Q142 158 160 148" stroke="#b07a4c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M132 108Q120 112 114 122M142 112Q132 118 126 124" stroke="#b07a4c" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="148" cy="32" rx="7" ry="18" fill="#b07a4c" transform="rotate(14 148 32)"/><ellipse cx="140" cy="30" rx="7" ry="18" fill="#c58a5a" transform="rotate(-6 140 30)"/><ellipse cx="140" cy="32" rx="3" ry="11" fill="#e3b8a0" transform="rotate(-6 140 32)"/>
    <path d="M126 46C140 36 156 44 158 58C160 70 148 76 136 74L104 74Q94 72 96 64C98 58 110 52 126 46Z" fill="#c58a5a"/><path d="M104 74Q120 78 136 74C126 70 112 68 100 66Z" fill="#ecd2b0"/>
    <circle cx="97" cy="64" r="3.600" fill="${INK}"/>${eye(128, 56, 3.600)}<circle cx="124" cy="66" r="3.400" fill="#e3aab2" opacity=".8"/></g>`);

  face('frog', 'はすの はっぱに すわった アマガエル', `${bg(240, '#8fbccf')}<path d="M30 60h40M240 40h50M250 120h30M20 130h26" stroke="#b5d5e1" stroke-width="3" stroke-linecap="round"/>
    <path d="M50 190C50 176 100 164 160 164S270 176 270 190S220 214 160 214S50 204 50 190Z" fill="#4c8467"/><path d="M52 186C56 172 104 162 160 162S266 172 268 186C250 198 210 202 160 202S70 198 52 186Z" fill="#5f9f7f"/><path d="M160 186L250 172L254 182Z" fill="#8fbccf"/><path d="M160 186L80 176M160 186L130 166M160 186L200 166" stroke="#78b593" stroke-width="2.400"/>
    <ellipse cx="96" cy="170" rx="28" ry="17" fill="#6a9e4b"/><ellipse cx="224" cy="170" rx="28" ry="17" fill="#5f9145"/>
    <path d="M100 182C96 138 124 108 160 108S224 138 220 182Z" fill="#7fb35a"/><path d="M196 116C214 132 222 158 220 182H200C204 156 202 134 196 116Z" fill="#6a9e4b"/>
    <ellipse cx="160" cy="160" rx="34" ry="24" fill="#f1eccb"/>
    <ellipse cx="160" cy="104" rx="64" ry="40" fill="#7fb35a"/><ellipse cx="140" cy="92" rx="34" ry="16" fill="#9ccb76"/>
    <circle cx="122" cy="72" r="21" fill="#7fb35a"/><circle cx="198" cy="72" r="21" fill="#6a9e4b"/><circle cx="116" cy="66" r="9" fill="#9ccb76"/>
    <circle cx="122" cy="72" r="13" fill="${WHITE}"/><circle cx="198" cy="72" r="13" fill="${WHITE}"/>${eye(124, 74, 7)}${eye(196, 74, 7)}
    <path d="M128 118Q160 134 192 118" stroke="#4a6f35" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="116" cy="110" r="6" fill="#e3aab2" opacity=".7"/><circle cx="204" cy="110" r="6" fill="#e3aab2" opacity=".7"/>
    <path d="M132 166L126 186M188 166L194 186" stroke="#7fb35a" stroke-width="9" stroke-linecap="round"/>
    <circle cx="118" cy="188" r="4.500" fill="#9ccb76"/><circle cx="127" cy="191" r="4.500" fill="#9ccb76"/><circle cx="136" cy="189" r="4.500" fill="#9ccb76"/><circle cx="184" cy="189" r="4.500" fill="#9ccb76"/><circle cx="193" cy="191" r="4.500" fill="#9ccb76"/><circle cx="202" cy="188" r="4.500" fill="#9ccb76"/>`);
})();
