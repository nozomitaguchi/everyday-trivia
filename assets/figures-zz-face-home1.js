// ものの顔：おうちの なか（レジぶくろ〜カーテン）。描き方は figures-zz-face01.js と同じ
(() => {
  const { INK, WHITE, bg, shadow, cloud, add } = window.AHA_SCENE;
  const face = (id, alt, svg) => add(`cover-${id}`, '320 240', alt, svg);

  face('plastic-bag', 'くだものの はいった しろい レジぶくろ', `${bg(240, '#6fa9ad')}<rect y="178" width="320" height="62" fill="#548d93"/>${shadow(162, 207, 104, 10)}
    <path d="M92 34H112Q124 34 124 48C124 74 138 82 160 82S196 74 196 48Q196 34 208 34H228V120H92Z" fill="#b9c9c8"/>
    <path d="M78 46Q78 34 90 34H100Q110 34 110 46C110 82 128 104 160 104S210 82 210 46Q210 34 220 34H230Q242 34 242 46C242 82 252 106 258 140C264 178 258 206 236 208H84C62 206 56 178 62 140C68 106 78 82 78 46Z" fill="#f6f5ee"/>
    <circle cx="124" cy="172" r="27" fill="#e8a59a"/><circle cx="196" cy="174" r="26" fill="#f0cf93"/><circle cx="161" cy="160" r="25" fill="#edb7a9"/><path d="M161 138q1 -8 7 -11" stroke="#b9a596" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M78 46Q78 34 90 34H100Q110 34 110 46C110 82 128 104 160 104S210 82 210 46Q210 34 220 34H230Q242 34 242 46C242 82 252 106 258 140C264 178 258 206 236 208H84C62 206 56 178 62 140C68 106 78 82 78 46Z" fill="#fffdf8" opacity=".3"/>
    <path d="M242 46C242 82 252 106 258 140C264 178 258 206 236 208H206C232 196 240 170 234 140C228 108 224 84 224 34H230Q242 34 242 46Z" fill="#cfd8d5"/>
    <path d="M94 44C94 84 88 110 80 134M104 78C106 100 100 116 100 132M216 78C214 100 218 114 220 128M160 104C158 114 152 120 148 126" stroke="#d3dad6" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M72 146C68 166 70 184 78 194" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M106 203L118 192M206 203L195 194" stroke="#d3dad6" stroke-width="4" stroke-linecap="round"/>`);

  const tulip = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-52" stroke="#4f8f6c" stroke-width="5"/><path d="M0 -4C-20 -10 -22 -28 -20 -38C-8 -32 -1 -20 0 -4ZM0 -2C16 -8 20 -22 19 -32C8 -28 1 -16 0 -2Z" fill="#5f9f7f"/><path d="M-17 -82Q-8 -80 -6 -74Q-4 -86 0 -90Q4 -86 6 -74Q8 -80 17 -82C22 -60 14 -48 0 -48S-22 -60 -17 -82Z" fill="#ecbf4b"/><path d="M17 -82C22 -60 14 -48 0 -48C10 -56 6 -66 6 -74Q8 -80 17 -82Z" fill="#cf9c2e"/></g>`;
  face('mirror', 'はなを うつして いる まるい かがみ', `${bg(240, '#efbdb6')}<rect y="176" width="320" height="64" fill="#d79a90"/>${shadow(178, 208, 66, 8)}${shadow(76, 208, 30, 5)}
    <path d="M168 164H188L192 196H164Z" fill="#a9763f"/><path d="M180 164H188L192 196H183Z" fill="#8a5c2e"/><path d="M124 206Q124 190 146 190H210Q232 190 232 206Z" fill="#c98f5c"/><path d="M124 206Q124 200 128 198H228Q232 200 232 206Z" fill="#a9763f"/>
    <circle cx="178" cy="104" r="75" fill="#c98f5c"/><path d="M231 51A75 75 0 0 1 125 157A80 80 0 0 0 231 51Z" fill="#a9763f"/><path d="M116 78A67 67 0 0 1 152 42" stroke="#e6bb86" stroke-width="6" fill="none" stroke-linecap="round"/>
    <clipPath id="cover-mirror-c"><circle cx="178" cy="104" r="62"/></clipPath><g clip-path="url(#cover-mirror-c)"><rect x="110" y="36" width="136" height="136" fill="#cfe6ee"/><rect x="110" y="138" width="136" height="40" fill="#aeccd8"/>${tulip(148, 146, 0.86)}<path d="M136 144H160L157 172H139Z" fill="#7fa9c6"/><path d="M206 30L236 60L166 176L130 150Z" fill="#fff" opacity=".28"/><path d="M240 62L250 74L196 180L182 174Z" fill="#fff" opacity=".28"/></g>
    ${tulip(76, 172, 1.080)}<path d="M57 166H95L90 202Q89 207 84 207H68Q63 207 62 202Z" fill="#6a98bd"/><path d="M82 166H95L90 202Q89 207 84 207H74Q82 196 82 166Z" fill="#4a7598"/><path d="M54 162H98V172H54Z" fill="#8fb6d3"/>`);

  face('pet-bottle', 'ふたを とった ペットボトル', `${bg(240, '#eec472')}<rect y="180" width="320" height="60" fill="#d29f4a"/>${shadow(146, 207, 56, 8)}${shadow(236, 206, 26, 5)}
    <path d="M130 44H162V58C162 72 190 78 190 104V188C190 200 186 206 178 206Q170 206 166 198Q162 206 146 206T126 198Q122 206 114 206C106 206 102 200 102 188V104C102 78 130 72 130 58Z" fill="#dff0f3"/>
    <path d="M102 100C118 95 134 104 150 99S180 97 190 100V188C190 200 186 206 178 206Q170 206 166 198Q162 206 146 206T126 198Q122 206 114 206C106 206 102 200 102 188Z" fill="#8cc4d8"/>
    <path d="M162 58C162 72 190 78 190 104V188C190 200 186 206 178 206Q172 206 169 201C174 190 176 176 176 160V104C176 86 152 78 152 58V44H162Z" fill="#5f9fba" opacity=".75"/>
    <path d="M102 176Q112 172 118 180Q122 188 126 198Q122 206 114 206C106 206 102 200 102 188ZM126 198Q128 178 146 178T166 198Q162 206 146 206T126 198ZM166 198Q170 188 174 180Q180 172 190 176V188C190 200 186 206 178 206Q170 206 166 198Z" fill="#b5dde8"/><path d="M118 180Q122 188 126 198Q128 178 146 178T166 198Q170 188 174 180" stroke="#4f8fab" stroke-width="3" fill="none" stroke-linejoin="round"/>
    <path d="M100 112H192V160H100Z" fill="#4f9a74"/><path d="M174 112H192V160H174Z" fill="#3a7d5b"/><path d="M100 118H192M100 154H192" stroke="${WHITE}" stroke-width="3"/><path d="M132 147C124 130 138 122 160 123C163 140 152 154 132 147Z" fill="#cfe3a8"/><path d="M130 150Q140 138 152 131" stroke="#4f9a74" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M111 104C112 88 126 84 134 72" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M111 166V174" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <rect x="126" y="54" width="40" height="7" rx="3" fill="#b5dde8"/><rect x="131" y="30" width="30" height="24" rx="2" fill="#eef8fa"/><path d="M131 38H161M131 46H161" stroke="#93c3d3" stroke-width="3"/><path d="M153 30H161V54H153Z" fill="#5f9fba" opacity=".5"/><ellipse cx="146" cy="31" rx="15" ry="4" fill="#7fb4c8"/>
    <path d="M214 184V200Q214 207 236 207T258 200V184Z" fill="${WHITE}"/><path d="M246 184H258V200Q258 205 246 206.500Z" fill="#d3d1c5"/><path d="M221 190V204M228 191V206M235 191V206M242 191V206M249 190V205" stroke="#c9c6b8" stroke-width="2"/><ellipse cx="236" cy="184" rx="22" ry="7" fill="#f3f1e8"/><ellipse cx="236" cy="184.500" rx="17" ry="4.800" fill="#bdbaad"/>`);

  const wave = Array.from({ length: 19 }, () => 'q2 -9 4 0t4 0').join('');
  face('cardboard', 'ふたの あいた ダンボールばこ', `${bg(240, '#8db3cd')}<rect y="168" width="320" height="72" fill="#6d97b4"/>${shadow(164, 205, 112, 11)}
    <path d="M116 82H244L254 38H126Z" fill="#d9a971"/><path d="M126 38H254L253 43H125Z" fill="#efcf9f"/>
    <path d="M116 82H244L200 112H72Z" fill="#8a5c33"/><path d="M116 82H244L200 112H116Z" fill="#a8743f"/>
    <path d="M200 112L244 82V172L200 206Z" fill="#a8743f"/><rect x="72" y="112" width="128" height="94" fill="#cf9b61"/>
    <path d="M72 112L116 82L80 58L36 86Z" fill="#e0b27b"/><path d="M72 112L36 86V91L72 117Z" fill="#f2d7ab"/>
    <path d="M200 112L244 82L276 100L236 132Z" fill="#dba970"/><path d="M200 112L236 132L276 100V105L236 138L200 117Z" fill="#f2d7ab"/><path d="M200 120L236 141L244 134V146L200 128Z" fill="#7d5026" opacity=".45"/>
    <path d="M66 150H208V160H72Z" fill="#7d5026" opacity=".35"/><path d="M72 112H200L212 142H60Z" fill="#e8bf8b"/><path d="M60 142H212V154H60Z" fill="#8a5c33"/><path d="M60 142H212M60 154H212" stroke="#f5dcb4" stroke-width="3"/><path d="M60 148${wave}" stroke="#f5dcb4" stroke-width="2" fill="none"/>
    <path d="M150 197V176M140 184L150 172L160 184M176 197V176M166 184L176 172L186 184" stroke="#8a5c33" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

  face('microwave', 'とびらの あいた でんしレンジ', `${bg(240, '#e39c82')}<rect y="166" width="320" height="74" fill="#f0dcc0"/><rect y="162" width="320" height="7" fill="#fbf0dd"/>${shadow(178, 193, 100, 9)}
    <path d="M100 60L116 44H260L272 60Z" fill="#fdfbf3"/><rect x="100" y="60" width="172" height="130" rx="6" fill="#e6e6e0"/><path d="M112 190h16v6h-16zM244 190h16v6h-16z" fill="#4a5054"/>
    <rect x="108" y="68" width="116" height="114" rx="5" fill="#4a5054"/><rect x="114" y="74" width="104" height="102" rx="3" fill="#f3d68c"/><path d="M114 74H218L204 86H128Z" fill="#fff0c0"/><path d="M114 74L128 86V148L114 176Z" fill="#dcb765"/><path d="M218 74L204 86V148L218 176Z" fill="#dcb765"/><path d="M128 148H204L218 176H114Z" fill="#c9a04e"/>
    <ellipse cx="166" cy="163" rx="44" ry="9" fill="#8fb4c6"/><ellipse cx="166" cy="160.500" rx="44" ry="8.500" fill="#d9ecf1"/><ellipse cx="166" cy="160.500" rx="32" ry="5.500" fill="#b9d8e2"/>
    <path d="M186 122q17 -2 16 12t-18 14" fill="none" stroke="#a83d31" stroke-width="7"/><path d="M142 112H190V148Q190 160 178 160H154Q142 160 142 148Z" fill="#cf5a4a"/><path d="M178 112H190V148Q190 160 178 160H168Q178 152 178 112Z" fill="#a83d31"/><ellipse cx="166" cy="112" rx="24" ry="6" fill="#eb9a8c"/><ellipse cx="166" cy="112.500" rx="19.500" ry="4" fill="${WHITE}"/><path d="M151 124V144" stroke="#f3c4ba" stroke-width="5" stroke-linecap="round"/>
    <rect x="232" y="72" width="32" height="18" rx="3" fill="#33454d"/><path d="M238 81h6M248 81h10" stroke="#9fe0c4" stroke-width="4" stroke-linecap="round"/>${[0, 1, 2].map(i => `<rect x="233" y="${98 + i * 11}" width="13" height="7" rx="2.500" fill="#aeb6b8"/><rect x="250" y="${98 + i * 11}" width="13" height="7" rx="2.500" fill="#aeb6b8"/>`).join('')}<circle cx="248" cy="152" r="13" fill="#aeb6b8"/><circle cx="248" cy="150" r="12" fill="#fdfbf3"/><path d="M248 150V141" stroke="#cf5a4a" stroke-width="4" stroke-linecap="round"/>
    <path d="M106 62L54 42Q46 40 46 48V208Q46 215 54 212L106 188Z" fill="#fdfbf3"/><path d="M97 71L60 58V194L97 179Z" fill="#5b6c74"/><path d="M97 71L82 66L60 122V166Z" fill="#8299a3"/><path d="M46 48Q46 40 54 42V212Q46 215 46 208Z" fill="#cfcfc6"/><path d="M106 62V188L101 190V60Z" fill="#cfcfc6"/>`);

  const print = (x, y, r, sky, art) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-37" y="-43" width="80" height="94" rx="2" fill="#2a2924" opacity=".13"/><rect x="-40" y="-47" width="80" height="94" rx="2" fill="${WHITE}"/><rect x="-33" y="-40" width="66" height="66" fill="${sky}"/>${art}</g>`;
  face('photo', 'カメラと けしきの しゃしん', `${bg(240, '#9dcdc6')}${shadow(120, 205, 78, 8)}
    ${print(156, 84, -10, '#f3c79a', '<circle cx="4" cy="4" r="14" fill="#e58f5c"/><path d="M-33 6H33V26H-33Z" fill="#6a98bd"/><path d="M-10 13h26M-4 20h14" stroke="#f3c79a" stroke-width="3" stroke-linecap="round"/>')}
    ${print(222, 104, 13, '#a9d0dd', '<path d="M-33 16L-8 -18L10 4L18 -6L33 14V26H-33Z" fill="#6f8fa8"/><path d="M-8 -18L-17 -6L-10 -9L-5 -4L1 -7Z" fill="#fffdf8"/><path d="M-33 14Q0 6 33 16V26H-33Z" fill="#5f9f7f"/><circle cx="21" cy="-28" r="6" fill="#f2cf6b"/>')}
    <path d="M78 104L86 88H142L150 104Z" fill="#8d989c"/><path d="M118 88H142L150 104H124Z" fill="#6c777b"/><rect x="94" y="92" width="36" height="13" rx="2" fill="#33454d"/><path d="M99 95h12l-5 8h-7z" fill="#7fa9c6"/><rect x="160" y="97" width="18" height="9" rx="2" fill="#cf5a4a"/><rect x="54" y="96" width="20" height="10" rx="2" fill="#b7bdbf"/>
    <rect x="46" y="103" width="146" height="100" rx="11" fill="#dfe3e4"/><path d="M46 122H192V184H46Z" fill="#8a4f35"/><path d="M176 122H192V184H176Z" fill="#6b3a25"/><path d="M46 184H192V192Q192 203 181 203H57Q46 203 46 192Z" fill="#b7bdbf"/><rect x="164" y="109" width="18" height="8" rx="3" fill="#f2cf6b"/>
    <circle cx="116" cy="154" r="46" fill="#5a2f1d"/><circle cx="114" cy="152" r="44" fill="#dfe3e4"/><path d="M145 121A44 44 0 0 1 83 183A52 52 0 0 0 145 121Z" fill="#a4adb0"/><circle cx="114" cy="152" r="34" fill="#33454d"/><circle cx="114" cy="152" r="25" fill="#4c7594"/><circle cx="114" cy="152" r="15" fill="#23323a"/><path d="M96 146A19 19 0 0 1 108 134" stroke="#cfe6ee" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="123" cy="162" r="4" fill="#8fb6d3"/>`);

  const blossom = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s} ${s * 0.72})" fill="#f6d9d2">${[0, 72, 144, 216, 288].map(r => `<ellipse transform="rotate(${r})" cy="-8" rx="5.500" ry="7"/>`).join('')}<circle r="4" fill="#ecbf4b"/></g>`;
  face('futon', 'たたみに しいた ふとんと まくら', `${bg(240, '#c4b3d1')}<path d="M0 84H320V240H0Z" fill="#b9bd84"/><path d="M0 84H320V89H0Z" fill="#8a6449"/><path d="M20 89H34L-14 240H-46ZM286 89H300L366 240H334Z" fill="#5d7c42"/>
    <path d="M0 104H320M0 124H320M0 148H320M0 176H320M0 208H320" stroke="#a9ad72" stroke-width="2"/>
    <path d="M84 98H238Q246 98 249 106L280 200Q282 212 268 212H56Q42 212 44 200L74 106Q76 98 84 98Z" fill="#2a2924" opacity=".14"/>
    <path d="M88 86H232Q240 86 243 94L270 188Q272 204 258 204H62Q48 204 50 188L77 94Q80 86 88 86Z" fill="${WHITE}"/><path d="M50 186L52 180H268L270 188Q272 204 258 204H62Q48 204 50 188Z" fill="#d9d5c7"/><path d="M243 94L270 188Q272 204 258 204H250L228 86H232Q240 86 243 94Z" fill="#e2dfd4"/>
    <path d="M112 78Q160 70 208 78Q218 80 219 92T210 110Q160 118 110 110Q100 104 101 92T112 78Z" fill="#dcd8ca"/><path d="M114 75Q160 67 206 75Q215 77 216 88T207 104Q160 111 113 104Q103 99 104 88T114 75Z" fill="#fff"/><path d="M116 98Q160 105 204 98" stroke="#d9d5c7" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M66 126Q160 112 254 126C262 140 270 164 275 182Q278 199 262 199Q160 207 58 199Q42 199 45 182C50 164 58 140 66 126Z" fill="#cf6f62"/><path d="M254 126C262 140 270 164 275 182Q278 199 262 199Q250 200.500 238 201C246 180 240 150 230 122Z" fill="#b15549"/><path d="M45 182Q160 196 275 182Q278 199 262 199Q160 207 58 199Q42 199 45 182Z" fill="#b15549"/>
    ${blossom(92, 164, 1.150)}${blossom(136, 176, 1)}${blossom(180, 162, 1.150)}${blossom(222, 175, 1)}
    <path d="M70 114Q160 100 250 114Q258 116 260 128Q262 142 252 142Q160 130 68 142Q58 142 60 128Q62 116 70 114Z" fill="${WHITE}"/><path d="M60 130Q160 116 260 130Q261 142 252 142Q160 130 68 142Q59 142 60 130Z" fill="#dcd8ca"/>`);

  face('air-conditioner', 'すずしい かぜを だす エアコン', `${bg(240, '#7fb2cb')}<path d="M0 214H320V240H0Z" fill="#c9a27c"/><rect y="208" width="320" height="8" fill="${WHITE}"/>
    <path d="M62 116L272 116L262 130H74Z" fill="#2a2924" opacity=".15"/>
    <g fill="none" stroke-linecap="round" stroke="#e6f4f8"><path d="M92 134C94 158 74 164 78 192" stroke-width="9"/><path d="M137 136C140 162 118 172 124 198" stroke-width="9" opacity=".85"/><path d="M183 136C186 162 164 172 170 198" stroke-width="9"/><path d="M228 134C230 158 210 166 214 192" stroke-width="9" opacity=".85"/><path d="M114 138C116 154 104 160 104 172M160 138C162 154 150 162 150 176M206 138C208 154 196 160 196 172" stroke-width="4" opacity=".7"/></g>
    <rect x="46" y="38" width="228" height="82" rx="13" fill="#f7f5ec"/><path d="M59 38H261Q272 38 274 49H46Q48 38 59 38Z" fill="#fff"/><path d="M254 38H261Q274 38 274 51V107Q274 120 261 120H254Z" fill="#d6d3c6"/>
    <path d="M46 94H274V107Q274 120 261 120H59Q46 120 46 107Z" fill="#dcd9cd"/><path d="M60 98H260V117H60Z" fill="#33454d"/><path d="M78 98V117M96 98V117M114 98V117M132 98V117M150 98V117M168 98V117M186 98V117M204 98V117M222 98V117M240 98V117" stroke="#5b7480" stroke-width="3"/>
    <path d="M60 110H260L252 129Q251 132 247 132H73Q69 132 68 129Z" fill="${WHITE}"/><path d="M66 124H254L252 129Q251 132 247 132H73Q69 132 68 129Z" fill="#c9cfcd"/>
    <path d="M60 58H190" stroke="#e6e3d8" stroke-width="4" stroke-linecap="round"/><circle cx="240" cy="82" r="4" fill="#5fc08a"/><circle cx="227" cy="82" r="3" fill="#e5b844"/>`);

  // カーテン：ひだを たてに ならべる
  const drape = (pts, x0) => pts.map(([a, b, c, d], i) => `<path d="M${a} 50H${b}C${b} 110 ${d} 150 ${d} 204Q${(c + d) / 2} 210 ${c} 204C${c} 150 ${a} 110 ${a} 50Z" fill="${['#6db39a', '#4a917a', '#5aa389', '#3f8069'][(i + x0) % 4]}"/>`).join('');
  const L = [0, 1, 2, 3, 4, 5].map(i => [46 + i * 13, 60 + i * 13, 46 + i * 10, 57 + i * 10]);
  const R = [0, 1, 2, 3, 4, 5, 6].map(i => [183 + i * 13, 197 + i * 13, 196 + i * 11.300, 208.500 + i * 11.300]);
  face('curtain', 'はんぶん あいた カーテンと まど', `${bg(240, '#f0c48c')}<rect y="200" width="320" height="40" fill="#c08a5a"/><path d="M124 206H200L230 240H110Z" fill="#f6dba4" opacity=".75"/>
    <rect x="74" y="54" width="172" height="134" fill="${WHITE}"/><rect x="82" y="62" width="156" height="118" fill="#b5dcea"/><circle cx="178" cy="86" r="22" fill="#fbe9b0" opacity=".7"/><circle cx="178" cy="86" r="13" fill="#f2cf6b"/>${cloud(140, 108, 0.8)}<path d="M82 154Q120 130 160 148T238 142V180H82Z" fill="#7fb68c"/><path d="M82 168Q130 152 238 166V180H82Z" fill="#5f9f7f"/><path d="M156 62H164V180H156Z" fill="${WHITE}"/><path d="M162 62H165V180H162Z" fill="#d9d5c7"/><path d="M68 184H252V194H68Z" fill="${WHITE}"/><path d="M68 190H252V194H68Z" fill="#d9d5c7"/>
    <path d="M134 62L150 62L116 180H100Z" fill="#fff" opacity=".35"/>
    ${drape(L, 0)}${drape(R, 1)}
    <rect x="42" y="40" width="236" height="9" rx="4.500" fill="#8a5c2e"/><path d="M46 40H274V43H46Z" fill="#b98a4a"/><circle cx="42" cy="44.500" r="8" fill="#a9763f"/><circle cx="278" cy="44.500" r="8" fill="#8a5c2e"/>${[52, 72, 92, 112, 190, 208, 226, 244, 262].map(x => `<circle cx="${x}" cy="48" r="5" fill="none" stroke="#f2cf6b" stroke-width="2.600"/>`).join('')}`);
})();
