// ものの顔（表紙の絵）。F['cover-<もの の id>']。4:3 で描き、16:9 や正方形に切りとられても入るよう、ものは x 45〜275・y 30〜212 に収める
(() => {
  const { INK, WHITE, bg, shadow, drop, add } = window.AHA_SCENE;
  const face = (id, alt, svg) => add(`cover-${id}`, '320 240', alt, svg);

  face('pencil', 'えんぴつと けしゴム', `${bg(240, '#a9cbd6')}
    <path d="M66 208L238 58" stroke="#2a2924" stroke-width="36" opacity=".12"/>
    <g transform="translate(52 196) rotate(-41)"><path d="M0 0L50 -20H190V20H50Z" fill="#edcfa6"/><path d="M0 0L50 7V20Z" fill="#d3ab7a"/><path d="M0 0L16 -6.400Q19 0 16 6.400Z" fill="#33322e"/>
    <path d="M50 -20Q40 -13 50 -7Q39 0 50 7Q40 13 50 20H190V-20Z" fill="#e5b844"/><path d="M50 -20Q40 -13 50 -7H190V-20Z" fill="#f2cf6b"/><path d="M50 7Q40 13 50 20H190V7Z" fill="#c99a35"/>
    <rect x="190" y="-21" width="22" height="42" fill="#b7bdbf"/><path d="M190 -21H212V-8H190Z" fill="#dfe3e4"/><path d="M196 -21V21M206 -21V21" stroke="#8d989c" stroke-width="2"/><path d="M212 -19H226Q236 -19 236 0T226 19H212Z" fill="#d98a86"/><path d="M212 -19H226Q234 -19 235 -7H212Z" fill="#eba9a4"/></g>
    <g transform="translate(212 176) rotate(-14)"><rect x="-34" y="-12" width="76" height="34" rx="6" fill="#2a2924" opacity=".12"/><rect x="-38" y="-18" width="76" height="34" rx="6" fill="${WHITE}"/><path d="M-38 6H38V10Q38 16 32 16H-32Q-38 16 -38 10Z" fill="#dcd9cf"/><path d="M-14 -18H32Q38 -18 38 -12V10Q38 16 32 16H-14Z" fill="#4f7fa8"/><path d="M-14 6H38V10Q38 16 32 16H-14Z" fill="#3f698d"/><path d="M-14 -8H38V-2H-14Z" fill="${WHITE}"/></g>
    ${[[158, 196], [150, 204], [166, 206], [142, 196], [156, 212]].map(([x, y], i) => `<path d="M${x} ${y}q4 -4 8 -1" stroke="${i % 2 ? '#6d6a63' : '#8d989c'}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`).join('')}`);

  const egg = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -40C18 -40 31 -10 31 6A31 31 0 0 1 -31 6C-31 -10 -18 -40 0 -40Z" fill="${WHITE}"/><path d="M8 -38C22 -30 31 -8 31 6A31 31 0 0 1 -20 29C4 32 22 14 20 -8C19 -20 14 -31 8 -38Z" fill="#e6ddcb"/></g>`;
  face('egg', 'たまごと、わった たまご', `${bg(240, '#e9b978')}
    ${shadow(160, 204, 118, 12)}
    <path d="M52 92Q52 52 84 52H236Q268 52 268 92V144H52Z" fill="#5b87a8"/><path d="M62 96Q62 62 88 62H232Q258 62 258 96V144H62Z" fill="#4c7594"/>
    ${egg(92, 128, 1)}${egg(228, 128, 1)}
    <g transform="translate(0 -14)"><path d="M129 134L137 122L146 132L155 119L165 131L174 120L183 131L191 123V140C191 160 178 170 160 170S129 160 129 140Z" fill="#e6ddcb"/>
    <ellipse cx="160" cy="137" rx="28" ry="10" fill="#fdf4dc"/><ellipse cx="160" cy="133" rx="17" ry="10.500" fill="#e9a93a"/><ellipse cx="155" cy="129.500" rx="7" ry="3.400" fill="#f6cd74"/>
    <path d="M127 132L137 146L146 138L155 148L165 139L174 148L183 139L193 132C194 158 180 170 160 170S126 158 127 132Z" fill="${WHITE}"/></g>
    <g transform="translate(170 72) rotate(20) scale(.9)"><path d="M-30 10C-30 -12 -14 -32 0 -32S30 -12 30 10L21 2L12 13L2 2L-8 13L-18 3Z" fill="${WHITE}"/><path d="M8 -30C20 -24 30 -8 30 10L21 2L14 10C16 -6 14 -20 8 -30Z" fill="#e6ddcb"/></g>
    <path d="M44 150Q44 142 52 142H268Q276 142 276 150L268 196Q266 204 258 204H62Q54 204 52 196Z" fill="#7fa9c6"/><path d="M52 142H268Q276 142 276 150L275 156H45L44 150Q44 142 52 142Z" fill="#9fc0d6"/>
    <path d="M118 156L126 204H110ZM202 156L210 204H194Z" fill="#6893b2"/>`);

  face('turtle', 'あるいて いる カメ', `${bg(240, '#a8cdb4')}<path d="M0 176Q90 162 170 172T320 164V240H0Z" fill="#d9c08f"/><path d="M0 214Q60 200 130 214T320 208V240H0Z" fill="#7fb0c9"/><path d="M20 224q10 -5 20 0t20 0M220 222q10 -5 20 0t20 0" stroke="#cde2e8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M272 172c0 -16 -4 -26 -10 -36M280 172c0 -18 4 -30 12 -42M276 172V126" stroke="#4f8f6c" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${shadow(160, 190, 92, 9)}
    <path d="M240 150Q262 154 266 166Q250 168 232 160Z" fill="#6f8f4f"/>
    <path d="M112 150L98 184Q96 190 104 190H122Q126 190 126 184L138 152Z" fill="#5d7c42"/><path d="M204 150L210 184Q211 190 218 190H234Q240 190 238 184L228 148Z" fill="#5d7c42"/>
    <path d="M100 150C84 148 80 134 72 122C62 124 46 118 46 104C46 88 60 78 76 80C92 82 98 96 98 110C102 124 112 130 122 134Z" fill="#87a861"/><path d="M50 112C58 120 68 122 74 120C82 132 86 146 102 150L122 146L112 140C98 138 92 124 86 114C76 118 62 118 50 112Z" fill="#6f8f4f"/>
    <circle cx="66" cy="97" r="6" fill="${WHITE}"/><circle cx="65" cy="98" r="3.600" fill="${INK}"/><circle cx="66.500" cy="96.500" r="1.200" fill="${WHITE}"/><path d="M48 108Q54 112 62 110" stroke="#4a5f33" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="74" cy="107" r="4" fill="#e3aab2" opacity=".8"/>
    <path d="M96 156H250Q246 168 228 168H122Q102 168 96 156Z" fill="#ead9a8"/>
    <path d="M92 152C92 92 130 60 174 60S252 94 254 152Q174 166 92 152Z" fill="#b98a4a"/><path d="M196 63C232 74 253 108 254 152Q224 158 196 159C222 130 220 92 196 63Z" fill="#9c7039"/>
    <path d="M152 78H192L206 106L188 132H156L138 106Z" fill="#d6ab66"/><path d="M144 76L130 102L106 104C114 90 128 80 144 76Z" fill="#d6ab66"/><path d="M130 112L148 138L142 152C126 152 110 150 100 147C100 134 101 122 104 112Z" fill="#c99b56"/><path d="M200 78C218 84 232 94 239 108L214 104Z" fill="#c0904e"/><path d="M214 112L242 114C245 124 246 136 246 146C232 150 214 152 200 152L196 138Z" fill="#b5833f"/><path d="M156 140H188L192 153C180 154 164 154 150 153Z" fill="#c0904e"/>
    <path d="M88 150Q174 166 258 150Q262 158 254 162Q174 174 94 162Q84 158 88 150Z" fill="#8a6230"/>
    <path d="M134 158L128 190Q127 196 135 196H152Q158 196 157 190L160 162Z" fill="#87a861"/><path d="M182 162L190 190Q191 196 198 196H214Q221 196 219 190L210 158Z" fill="#87a861"/><path d="M131 193h5M140 193h5M149 193h5M195 193h5M204 193h5M212 193h4" stroke="#ead9a8" stroke-width="3" stroke-linecap="round"/>`);

  face('umbrella', 'あめの なかで ひらいた かさ', `${bg(240, '#7f9fb5')}
    ${[[52, 60], [84, 36], [262, 48], [288, 92], [40, 118], [292, 160], [62, 178], [254, 196], [228, 30], [120, 28], [98, 206], [212, 176]].map(([x, y]) => drop(x, y, 5, 14, '#cfe3ea')).join('')}
    <g transform="rotate(14 160 120)"><path d="M160 104V192Q160 210 175 210T190 196" stroke="#6b4a35" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M160 104V178" stroke="#dfe3e4" stroke-width="5"/>
    <path d="M54 126Q72 98 160 98T266 126Q160 146 54 126Z" fill="#8e3f30"/>
    <path d="M160 36C98 38 58 76 54 126Q74 108 96 126Q118 108 139 126Q160 110 181 126Q202 108 224 126Q246 108 266 126C262 76 222 38 160 36Z" fill="#c9634e"/>
    <path d="M160 36C126 44 98 78 96 126Q118 108 139 126C140 88 146 58 160 36Z" fill="#f0cf73"/><path d="M160 36C174 58 180 88 181 126Q202 108 224 126C222 78 194 44 160 36Z" fill="#e5b844"/><path d="M160 36C222 38 262 76 266 126Q246 108 224 126C222 78 194 44 160 36Z" fill="#a84c39"/>
    <path d="M160 40V26" stroke="#6b4a35" stroke-width="6" stroke-linecap="round"/>${[54, 96, 139, 181, 224, 266].map(x => `<circle cx="${x}" cy="127" r="3.600" fill="${WHITE}"/>`).join('')}</g>`);

  const seeds = l => l.map(([x, y, r = 0]) => `<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="2" ry="3.200" fill="#f2cf6b"/>`).join('');
  const berry = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -38C24 -50 50 -36 47 -8C44 22 20 52 0 58C-20 52 -44 22 -47 -8C-50 -36 -24 -50 0 -38Z" fill="#cf5a4a"/><path d="M20 -44C40 -44 49 -28 47 -8C44 22 20 52 0 58C-6 56 -12 53 -18 48C16 36 38 -4 20 -44Z" fill="#b34436"/><path d="M-34 -20C-34 -30 -28 -35 -20 -36" stroke="#e58f80" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${seeds([[-26, -10, 10], [-8, -20], [12, -20], [30, -12, -10], [-34, 6, 12], [-16, 6, 6], [2, 0], [20, 6, -6], [-22, 24, 14], [-4, 22], [14, 26, -10], [-6, 42]])}
    <path d="M0 -40C-10 -58 -30 -58 -40 -46C-30 -44 -26 -36 -20 -28C-14 -34 -8 -34 -4 -26C0 -34 6 -34 10 -26C14 -34 20 -36 24 -30C28 -38 34 -44 42 -44C34 -58 12 -58 0 -40Z" fill="#4f9a74"/><path d="M0 -42Q2 -56 10 -62" stroke="#3d8260" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  face('strawberry', 'いちご 2つと、はんぶんに きった いちご', `${bg(240, '#f0c4c0')}${shadow(160, 196, 116, 16, 0.1)}<ellipse cx="160" cy="186" rx="118" ry="26" fill="${WHITE}"/><ellipse cx="160" cy="183" rx="96" ry="18" fill="#e9eef0"/>
    ${berry(106, 122, -14, 1.050)}${berry(222, 124, 16, 0.980)}
    <g transform="translate(164 150) rotate(8) scale(.92)"><path d="M0 -38C24 -50 50 -36 47 -8C44 22 20 52 0 58C-20 52 -44 22 -47 -8C-50 -36 -24 -50 0 -38Z" fill="#b34436"/><path d="M-3 -36C20 -46 42 -34 40 -8C37 18 16 45 -3 51C-21 45 -41 18 -43 -8C-45 -34 -24 -46 -3 -36Z" fill="#e27c6c"/><path d="M-3 -26C14 -34 30 -26 28 -6C26 12 12 32 -3 38C-16 32 -30 12 -32 -6C-33 -26 -18 -34 -3 -26Z" fill="#f6c6b8"/><path d="M-3 -14C6 -18 14 -10 12 0C10 10 4 18 -3 22C-10 18 -16 10 -17 0C-18 -10 -11 -18 -3 -14Z" fill="#fff3e6"/>
    <path d="M-3 -36C-12 -54 -30 -52 -38 -42C-28 -40 -24 -34 -18 -30C-10 -36 4 -36 12 -30C18 -34 26 -42 36 -42C28 -54 8 -54 -3 -36Z" fill="#5fae86"/></g>`);

  const jar = (x, y, c) => `<path d="M${x} ${y}v-15q0 -4 3 -5v-4h8v4q3 1 3 5v15z" fill="${WHITE}"/><path d="M${x} ${y}v-10h14v10z" fill="${c}"/><rect x="${x + 2.500}" y="${y - 27}" width="9" height="4" rx="1" fill="#6a98bd"/>`;
  face('fridge', 'とびらの あいた れいぞうこ', `${bg(240, '#e8d3b0')}<rect y="196" width="320" height="44" fill="#c9a27c"/>${shadow(158, 212, 82, 9)}
    <rect x="86" y="28" width="108" height="184" rx="10" fill="#f4f1e6"/><path d="M86 138H194V202Q194 212 184 212H96Q86 212 86 202Z" fill="#fdfbf3"/><path d="M180 138H194V202Q194 212 184 212H180Z" fill="#dcd6c4"/><path d="M86 138H194" stroke="#c9c2ae" stroke-width="3"/><rect x="96" y="150" width="6" height="30" rx="3" fill="#6a98bd"/>
    <rect x="94" y="36" width="92" height="96" rx="4" fill="#4c7594"/><rect x="99" y="41" width="82" height="87" rx="2" fill="#cfe6ee"/><rect x="99" y="41" width="82" height="9" fill="#f5fbfc"/><path d="M99 72H181M99 100H181" stroke="#8fb4c6" stroke-width="3"/>
    ${jar(106, 70.500, '#f7efe0')}${jar(124, 70.500, '#e9b04e')}<path d="M146 70v-14l7 -6h14l7 6v14z" fill="${WHITE}"/><path d="M146 58h28v6h-28z" fill="#c9634e"/>
    <circle cx="113" cy="91.500" r="7" fill="#c9634e"/><circle cx="127" cy="91.500" r="7" fill="#d98472"/><path d="M142 98.500c-6 -10 0 -17 7 -17s13 7 7 17z" fill="#5fae86"/><path d="M160 98l14 -13 4 4 -11 9z" fill="#e09d62"/><path d="M175 86l5 -6M176 87l6 -2" stroke="#4f9a74" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M106 128V112H174V128Z" fill="#a9cddb"/><path d="M112 118c8 -9 18 -9 24 0zM140 118c8 -8 18 -8 24 0z" fill="#5fae86"/>
    <path d="M194 32L252 20Q258 19 258 26V146Q258 153 252 152L194 138Z" fill="#fdfbf3"/><path d="M198 40L250 30V142L198 131Z" fill="#cfe6ee"/><path d="M198 70L250 66V74L198 77ZM198 104L250 106V114L198 110Z" fill="#8fb4c6"/>
    ${[206, 218, 230, 241].map(x => `<ellipse cx="${x}" cy="${65}" rx="4.800" ry="6.500" fill="${WHITE}"/>`).join('')}${jar(206, 105, '#c9634e')}<path d="M226 106v-18h14v18z" fill="#e5b844"/><rect x="229" y="82" width="8" height="6" fill="#c99a35"/>
    <path d="M250 30L258 24V146Q258 153 252 152L250 142Z" fill="#dcd6c4"/>`);
})();
