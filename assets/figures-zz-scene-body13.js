// 場面の図：かさぶたの ことば（sc-w）・しめらせて なおす（sc-m）・ろくおんの こえ（vr）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#dfae88', PUR = '#8d7cc4';
  const g = (x, y, s, b, r = 0) => `<g transform="translate(${x} ${y}) scale(${s})${r ? ` rotate(${r})` : ''}">${b}</g>`;
  const B = (x, y, s, z = 13, c = '', a = 'middle') => T(x, y, s, z, c, a, 700);
  // かさぶた（まんなかが x, y）
  const scab = (x, y, s) => g(x, y, s, `<g transform="translate(-160 -94)"><path d="M98 94C104 84 116 86 124 80C136 74 146 80 158 75C172 72 182 80 194 80C204 84 216 84 222 94C212 100 204 104 196 110C184 120 172 121 160 121C146 121 134 119 124 110C116 102 106 100 98 94Z" fill="#8f4c38"/><path d="M98 94C104 84 116 86 124 80C136 74 146 80 158 75C172 72 182 80 194 80C204 84 216 84 222 94C206 90 190 92 176 88C160 84 140 92 126 90C114 90 106 92 98 94Z" fill="#b56a50"/><path d="M140 84L146 94L141 104M174 84L170 96L178 106M122 92L128 100M198 88L194 98" stroke="#6f3829" stroke-width="2.200" fill="none" stroke-linecap="round"/></g>`);
  const scabT = (x, y, s) => g(x, y, s, '<path d="M-13 -1C-14 -8 -7 -10 -1 -9C5 -11 14 -8 13 0C14 7 7 10 0 9C-7 11 -14 7 -13 -1Z" fill="#8f4c38"/><path d="M-13 -1C-14 -8 -7 -10 -1 -9C5 -11 13 -8 12 -2C6 3 -6 5 -13 -1Z" fill="#a8604a"/><path d="M-7 -4Q-3 -6 1 -5M4 1L8 -1M-5 4L0 2" stroke="#c98a70" stroke-width="2" fill="none" stroke-linecap="round"/>');
  const cut = (x, y, w, h, cx, r = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eebd96"/><rect x="${x}" y="${y}" width="${w}" height="15" fill="#f9ddc4"/><path d="M${x} ${y + 15}H${x + w}" stroke="#dca07c" stroke-width="3"/><rect x="${x}" y="${y + h - 14}" width="${w}" height="14" fill="#f0dfa6"/><path d="M${cx - r} ${y - 1}C${cx - r + 8} ${y + 20} ${cx - r * 0.4} ${y + 28} ${cx} ${y + 28}S${cx + r - 8} ${y + 20} ${cx + r} ${y - 1}Z" fill="#f6b8b0"/>`;
  const pig = (x, y, s, patch = '') => g(x, y, s, `<path d="M-42 -34q-10 -2 -7 -9t8 0" stroke="#d98c8a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-28 -14V0M-14 -12V0M14 -12V0M27 -14V0" stroke="#dd9290" stroke-width="9"/><path d="M-32 -2.500h8.500M-18 -2.500h8.500M10 -2.500h8.500M23 -2.500h8.500" stroke="#8a5a58" stroke-width="5"/><ellipse cx="-4" cy="-29" rx="39" ry="21" fill="#f0b0ac"/><path d="M-42 -25C-36 -8 26 -4 35 -26C30 -14 -18 -16 -42 -25Z" fill="#dd9290"/><circle cx="35" cy="-37" r="17" fill="#f4bbb6"/><path d="M22 -47L20 -61L34 -53ZM40 -53L50 -60L49 -45Z" fill="#dd9290"/><ellipse cx="49" cy="-33" rx="6.500" ry="7.500" fill="#dd9290"/><path d="M48 -34h.1M52 -34h.1" stroke="#9c5552" stroke-width="2.600" stroke-linecap="round"/><circle cx="38" cy="-41" r="2.200" fill="${INK}"/>${patch}`);
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="9.500" fill="#2e8a63"/><circle cx="${x}" cy="${y}" r="4.300" fill="none" stroke="#fff" stroke-width="2.300"/>`;
  const ng = (x, y) => `<circle cx="${x}" cy="${y}" r="9.500" fill="#c9634e"/><path d="M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`;
  const steam = (x, y) => `<path d="M${x} ${y}q5 -5 0 -10t0 -10" stroke="#d99a55" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const hairs = a => `<path d="${a.map(([x, y]) => `M${x} ${y}C${x - 2} ${y - 14} ${x + 2} ${y - 22} ${x + 8} ${y - 28}`).join('')}" stroke="#7d604c" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
  // さいぼう。k: s にこにこ、t がんばる
  const cell = (x, y, s = 1, k = 's') => g(x, y, s, `<ellipse rx="13" ry="10.500" fill="#fde6da"/><path d="M12.500 -3Q15 9 0 10.500Q-11 10 -12.500 3Q2 9 12.500 -3Z" fill="#f3bcae"/><path d="M-4 -2h.1M5 -2h.1" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>${k === 't' ? `<path d="M-2 4.500Q.5 2 3 4.500" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M9 -13q3 4 0 5.500q-3 -1.500 0 -5.500Z" fill="#6a98bd"/>` : `<path d="M-2 3Q.5 6 3 3" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/>`}`);
  // すすむ みち（さきが x, y、むきは r）
  const way = (d, x, y, r, c = '#c9634e', w = 5) => `<path d="${d}" stroke="${WHITE}" stroke-width="${w + 4}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${x} ${y}) rotate(${r})" d="M0 0L-13 -8V8Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
  // よこむきの うで。(x, y) は そでの はし。ながさ 146
  const fore = (x, y, c = '#6a98bd', d = '#4f7b9e') => `<path d="M${x + 122} ${y - 9}H${x + 142}M${x + 124} ${y}H${x + 146}M${x + 122} ${y + 9}H${x + 141}" stroke="${SK}" stroke-width="8.500" stroke-linecap="round"/><path d="M${x + 104} ${y - 12}Q${x + 114} ${y - 24} ${x + 126} ${y - 22}" stroke="${SK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${x + 20} ${y - 18}Q${x + 70} ${y - 18} ${x + 100} ${y - 13}H${x + 118}Q${x + 128} ${y - 12} ${x + 128} ${y}T${x + 118} ${y + 13}H${x + 100}Q${x + 70} ${y + 18} ${x + 20} ${y + 18}Z" fill="${SK}"/><path d="M${x + 20} ${y + 8}Q${x + 70} ${y + 9} ${x + 126} ${y + 6}Q${x + 124} ${y + 13} ${x + 118} ${y + 13}H${x + 100}Q${x + 70} ${y + 18} ${x + 20} ${y + 18}Z" fill="${SD}"/><path d="M${x} ${y - 23}H${x + 24}Q${x + 30} ${y} ${x + 24} ${y + 23}H${x}Z" fill="${c}"/><path d="M${x} ${y + 10}H${x + 27}L${x + 24} ${y + 23}H${x}Z" fill="${d}"/>`;

  // ---------- かせる ----------
  add('sc-w-kase', '320 220', 'はれもののひょうめんがかわいてかさぶたになることをかせるといい、そのかたちがかせ（痂）', `
    ${bg(220, '#dcebee')}${hairs([[12, 142], [308, 142]])}
    <rect y="140" width="320" height="80" fill="#eebd96"/><path d="M0 140C20 140 26 104 74 104S128 140 148 140H176C196 140 202 104 246 104S300 140 320 140V156H0Z" fill="#f9ddc4"/><path d="M0 156H320" stroke="#dca07c" stroke-width="3"/><rect y="206" width="320" height="14" fill="#f0dfa6"/>
    <path d="M22 136C36 126 40 104 74 104S114 126 128 136C120 164 30 164 22 136Z" fill="#e58f82"/><path d="M34 130C44 122 48 108 74 108S104 122 114 130C104 120 92 116 74 116S44 120 34 130Z" fill="#f3b8ab"/><path d="M48 118Q56 110 68 109" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M194 136C208 126 212 106 246 106S286 126 300 136C292 160 202 160 194 136Z" fill="#eeaa9c"/>${scab(246, 108, .74)}
    ${steam(222, 88)}${steam(247, 84)}${steam(272, 88)}
    ${arrow(186, 116, 90, 36, '#e09d62', 11)}
    ${tag(160, 22, 'かわいて かさぶたに なる', null, null, 14)}${tag(74, 184, 'はれもの', null, null, 13)}${tag(160, 86, 'かせる', null, null, 14)}${tag(246, 184, 'かせ（痂）', null, null, 14)}`);

  // ---------- スキャブ ----------
  {
    const limb = x => `<path d="M${x} 112H${x + 104}V166H${x}Z" fill="${SK}"/><path d="M${x} 150H${x + 104}V166H${x}Z" fill="${SD}"/><path d="M${x} 116H${x + 104}" stroke="#fbe3cb" stroke-width="4"/>`;
    add('sc-w-scab', '320 226', 'えいごのスキャブは、ふるいえいごのシェアブから。けずる、ひっかくといういみのふるいことばにつながる。きずのかさぶたのいみは1400ねんごろから', `
      ${bg(226, '#e8d9b8')}<rect x="108" width="104" height="226" fill="#d9e0c4"/><rect x="216" width="104" height="226" fill="#cfe3ea"/>
      ${limb(0)}${limb(108)}${limb(216)}
      <path d="M14 128L30 146M26 124L44 144M38 121L57 141" stroke="#d9786a" stroke-width="3.500" stroke-linecap="round"/>
      <path d="M104 50L78 62L88 104L104 100Z" fill="#c9a24a"/><path d="M80 66C70 74 60 84 54 100C48 110 50 118 56 124L62 134L70 126L78 132L84 120C92 114 98 106 100 92Z" fill="#f0c49e"/><path d="M52 104L44 122M61 110L56 130M71 112L69 132" stroke="#f0c49e" stroke-width="10" stroke-linecap="round"/><path d="M57 110L51 124M67 113L63 130" stroke="${SD}" stroke-width="1.800" stroke-linecap="round"/>
      <path d="M128 128h.1M146 138h.1M164 126h.1M182 136h.1M196 124h.1M138 150h.1M172 150h.1" stroke="#ec9d90" stroke-width="13" stroke-linecap="round"/><path d="M128 128h.1M146 138h.1M164 126h.1M182 136h.1M196 124h.1M138 150h.1M172 150h.1" stroke="#d9675c" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="268" cy="138" rx="35" ry="20" fill="#f2b3a4"/>${scabT(268, 138, 2)}
      <rect x="104" width="4" height="226" fill="${WHITE}"/><rect x="212" width="4" height="226" fill="${WHITE}"/><circle cx="106" cy="84" r="12" fill="${WHITE}"/><circle cx="214" cy="84" r="12" fill="${WHITE}"/>${next(103, 84)}${next(211, 84)}
      ${tag(160, 23, 'スキャブ（scab）', null, null, 15)}${B(52, 187, 'ひっかく', 13)}${B(52, 205, 'けずる', 13)}${B(160, 187, 'ひふの', 13)}${B(160, 205, 'びょうき', 13)}${B(268, 187, 'きずの', 13)}${B(268, 205, 'かさぶた', 13)}${B(271, 58, '1400ねん', 13)}${B(271, 75, 'ごろ から', 13)}`);
  }

  // ---------- スケイビーズ ----------
  add('sc-w-scabies', '320 244', 'かいせんをえいごでスケイビーズという。ラテンごのひっかくからきていて、スキャブとしんせきのことば', `
    ${bg(244, '#d6e8ea')}${cloud(30, 26, .7)}<path d="M0 200Q80 182 160 196T320 190V244H0Z" fill="#a9c08a"/><path d="M0 222Q120 206 320 220V244H0Z" fill="#8fab72"/>
    <path d="M142 214Q152 196 150 176Q134 160 96 142L102 128Q140 140 160 158Q180 140 218 128L224 142Q186 160 170 176Q168 196 180 214Z" fill="#9a7250"/><path d="M160 158Q180 140 218 128L224 142Q186 160 170 176Q168 196 180 214H164Q160 190 160 158Z" fill="#7d5a3e"/>
    <path d="M14 104C6 78 26 58 44 62C54 38 98 38 108 60C130 56 148 80 138 104C144 128 122 142 104 136C86 146 58 146 48 136C28 142 8 126 14 104Z" fill="#5f9f7f"/><path d="M14 104C6 78 26 58 44 62C54 38 98 38 108 60C84 56 36 74 26 122C16 118 12 112 14 104Z" fill="#7bb596"/>
    <path d="M182 104C172 80 190 58 212 62C222 38 266 38 276 60C298 56 316 80 306 104C312 128 290 142 272 136C254 146 226 146 216 136C196 142 176 126 182 104Z" fill="#6fa36a"/><path d="M182 104C172 80 190 58 212 62C222 38 266 38 276 60C252 56 204 74 194 122C184 118 180 112 182 104Z" fill="#8cba84"/>
    <rect x="26" y="72" width="100" height="24" rx="12" fill="${WHITE}"/>${B(76, 89, 'スキャブ', 15)}<circle cx="42" cy="116" r="15" fill="${SK}"/>${scabT(42, 116, .8)}${B(90, 121, 'かさぶた', 14, WHITE)}
    <rect x="189" y="72" width="110" height="24" rx="12" fill="${WHITE}"/>${B(244, 89, 'スケイビーズ', 15)}<circle cx="212" cy="116" r="15" fill="${SK}"/><path d="M205 112h.1M215 109h.1M212 118h.1M220 119h.1M205 122h.1" stroke="#d9675c" stroke-width="5" stroke-linecap="round"/>${B(260, 121, 'かいせん', 14, WHITE)}
    ${tag(244, 24, 'ラテンご「ひっかく」', null, null, 13)}${arrow(244, 69, 180, 27, '#e0894a', 9)}
    ${tag(160, 226, 'しんせきの ことば', 160, 184, 14)}`);

  // ---------- クラスト ----------
  add('sc-w-crust', '320 224', 'おいしゃさんのえいごではクラストともいう。パンのかたいみみとおなじことば', `
    ${bg(224, '#f1e3c6')}<path d="M0 52H158M0 100H158M52 0V148M106 0V148" stroke="#fbf3e0" stroke-width="2.500"/><rect y="146" width="160" height="78" fill="#b98a5e"/><rect y="146" width="160" height="6" fill="#d0a477"/>
    ${shadow(82, 178, 66, 7, .2)}<rect x="12" y="164" width="138" height="13" rx="5" fill="#dcb984"/><path d="M12 171H150V172Q150 177 145 177H17Q12 177 12 172Z" fill="#b98f5c"/>
    <path d="M48 164V108C28 100 30 58 62 56C84 48 130 52 140 60C158 74 152 100 140 108V158Q140 164 134 164Z" fill="#9c6233"/><path d="M34 164Q28 164 28 158V110C6 98 12 58 44 58H92C124 58 130 98 108 110V158Q108 164 102 164Z" fill="#bf7f42"/><path d="M42 156Q36 156 36 151V105C20 94 24 67 46 67H90C112 67 116 94 100 105V151Q100 156 94 156Z" fill="#fbecc8"/><path d="M50 84h.1M70 78h.1M86 92h.1M58 104h.1M78 116h.1M52 128h.1M88 138h.1M66 142h.1" stroke="#ecd4a0" stroke-width="5" stroke-linecap="round"/><path d="M24 72Q32 63 46 62" stroke="#dca467" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <path d="M160 0H320V224H160Z" fill="#cfe3e6"/><path d="M160 176H320V224H160Z" fill="#9fb98a"/><path d="M160 176H320V182H160Z" fill="#b7cc9f"/>
    <path d="M320 74C290 66 262 64 236 70C206 76 188 96 190 122L194 224H258L262 146Q290 150 320 146Z" fill="${SK}"/><path d="M320 128C296 132 270 128 258 134C246 142 246 180 242 224H258L262 146Q290 150 320 146Z" fill="${SD}"/><path d="M320 62Q298 58 282 60L278 154Q300 156 320 154Z" fill="#5f86a8"/><path d="M320 132Q300 136 279 134L278 154Q300 156 320 154Z" fill="#476b8a"/>
    <ellipse cx="225" cy="106" rx="29" ry="24" fill="#f2b3a4"/>${scabT(225, 106, 1.65)}
    <rect x="157" width="6" height="224" fill="${WHITE}"/>
    ${tag(160, 23, 'どちらも クラスト', null, null, 15)}${tag(80, 202, 'パンの みみ', 104, 136, 13)}${tag(240, 202, 'きずの かさぶた', 228, 112, 13)}`);

  // ---------- やまいだれを さがす ----------
  {
    const K = (x, y, k, s, c = INK) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:900 ${s}px serif;fill:${c}">${k}</text>`;
    add('sc-look-words', '320 250', 'みてみよう。くすりのはこやかんばん、えほんでやまいだれのつくかんじをさがしてかぞえる', `
      ${room(250, 184, '#efe2ca', '#c49a70')}
      <rect x="186" y="42" width="124" height="98" rx="4" fill="#a97b54"/><rect x="192" y="48" width="112" height="86" fill="#cfe6ef"/><path d="M192 118H304V134H192Z" fill="#a9c08a"/><rect x="206" y="84" width="84" height="44" fill="#f7f1e2"/><path d="M200 86H296L290 76H206Z" fill="#7a9bb0"/><rect x="239" y="106" width="18" height="22" fill="#8fb3c4"/><rect x="211" y="54" width="74" height="28" rx="4" fill="${WHITE}"/><rect x="211" y="54" width="74" height="28" rx="4" fill="#dcebe2"/>${K(248, 77, '病院', 24, '#2f6b55')}
      <rect x="12" y="116" width="112" height="7" fill="#a97b54"/><path d="M12 121H124V125H12Z" fill="#845c3b"/><path d="M96 66L108 60V110L96 116Z" fill="#b8c9ce"/><path d="M28 66L40 60H108L96 66Z" fill="${WHITE}"/><rect x="28" y="66" width="68" height="50" fill="#f6f4ea"/><rect x="28" y="106" width="68" height="10" fill="#6a98bd"/>${K(62, 100, '頭痛', 29)}
      ${shadow(160, 236, 30, 4)}${person(160, 236, 2.1, { top: '#e5b844', bottom: '#5a7f9c', arm: `<path d="M-6 -21.500L-13 -20" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><path d="M6 -21.500L13 -20" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-20.500" r="1.900" fill="${SK}"/><circle cx="14" cy="-20.500" r="1.900" fill="${SK}"/>` })}
      
      <path d="M200 196Q226 186 252 196Q278 186 304 196V234Q278 224 252 236Q226 224 200 234Z" fill="#c9634e"/><path d="M204 192Q228 183 252 193Q276 183 300 192V228Q276 219 252 230Q228 219 204 228Z" fill="#fdf6e2"/><path d="M252 193Q260 189 268 188V223Q260 225 252 230Q244 225 236 223V188Q244 189 252 193Z" fill="#e5d6b0" opacity=".7"/>${K(276, 215, '疲', 25)}<circle cx="224" cy="202" r="7" fill="#e9b98c"/><path d="M212 219Q224 206 238 219Z" fill="#6a98bd"/>
      ${tag(160, 20, '「疒」を さがそう', null, null, 15)}${tag(66, 146, 'くすりの はこ', null, null, 12)}${tag(248, 151, 'かんばん', null, null, 12)}${tag(280, 177, 'えほん', null, null, 12)}${tag(62, 212, 'いくつ ある？', null, null, 14)}`);
  }
  // ---------- かわかす・しめらせる ----------
  add('sc-m-compare', '320 236', 'かわかすとかさぶたのしたをくぐる。しめらせるとひょうめんをそのまますすみ、ブタのじっけんではやく2ばいのはやさ', `
    ${bg(236, '#f3dfb8')}<rect x="160" width="160" height="236" fill="#cde4ee"/>
    ${steam(34, 88)}${steam(80, 74)}${steam(126, 88)}
    <g>${cut(0, 118, 157, 118, 80, 56)}${cut(163, 118, 157, 118, 240, 56)}</g>${scab(80, 116, .88)}
    ${way('M22 126Q32 144 46 150', 58, 153, 10)}
    <path d="M184 117Q240 109 296 117L288 129Q240 140 192 129Z" fill="#8cc3dd" opacity=".85"/><path d="M196 115Q216 111 236 111" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/>${drop(206, 86, 5)}${drop(240, 78, 6.5)}${drop(274, 86, 5)}
    ${way('M184 126Q200 142 232 145H246', 260, 145, 0)}
    <rect x="157" width="6" height="236" fill="${WHITE}"/>
    ${tag(80, 24, 'かわかす', null, null, 15)}${tag(240, 24, 'しめらせる', null, null, 15)}${tag(80, 184, 'したを くぐる', null, null, 13)}${tag(240, 184, 'ひょうめんを すすむ', null, null, 13)}
    ${g(196, 226, .42, pig(0, 0, 1))}${B(222, 217, 'はやさ 2ばい', 14, '#8c3f2e', 'start')}`);

  // ---------- かわいた かさぶたは じゃま ----------
  add('sc-m-dry', '320 224', 'かわいたかさぶたは、あたらしいひふのひろがりをおくらせる。さいぼうはかさぶたのしたをくぐる', `
    ${bg(224, '#f3dfb8')}${sun(286, 32, 15)}${steam(66, 74)}${steam(254, 82)}${hairs([[20, 98], [296, 98]])}
    ${cut(0, 96, 320, 128, 160, 122)}<path d="M38 95C60 150 110 172 160 172S260 150 282 95Z" fill="#f6b8b0"/>
    ${scab(160, 96, 1.62)}
    ${cell(44, 114, 1)}${cell(58, 134, 1)}${cell(77, 151, 1, 't')}${cell(101, 162, 1, 't')}
    ${way('M122 162Q136 167 150 167', 164, 167, 0)}
    ${tag(160, 23, 'かわいた かさぶたが じゃま', 160, 92, 14)}${tag(160, 203, 'したを くぐるので おそい', null, null, 14)}`);

  // ---------- しっとりなら すいすい ----------
  add('sc-m-moist', '320 232', 'しめらせてかさぶたをつくらないと、あたらしいひふはひょうめんをすすんでずっとはやくひろがる', `
    ${bg(232, '#cde4ee')}${cloud(52, 58, .6)}${cloud(270, 54, .7)}${hairs([[16, 104], [298, 104]])}
    ${cut(0, 102, 320, 130, 160, 122)}<path d="M38 101C60 144 110 156 160 156S260 144 282 101Z" fill="#f6b8b0"/>
    <path d="M38 101Q160 84 282 101C262 138 210 150 160 150S58 138 38 101Z" fill="#8cc3dd"/><path d="M38 101Q160 84 282 101L279 106Q160 92 41 106Z" fill="#d6eef7"/><path d="M130 116h.1M190 112h.1M170 124h.1M108 110h.1M218 118h.1" stroke="#c5e4f0" stroke-width="6" stroke-linecap="round"/>
    ${cell(48, 113)}${cell(64, 130)}${cell(87, 141)}${cell(112, 147)}${cell(272, 113)}${cell(256, 130)}${cell(233, 141)}${cell(208, 147)}
    ${way('M84 76H120', 136, 76, 0)}${way('M236 76H200', 184, 76, 180)}
    ${tag(160, 23, 'しっとり なら すいすい', null, null, 15)}${g(30, 216, .48, pig(0, 0, 1))}${tag(182, 207, 'ブタの じっけんで 2ばいの はやさ', null, null, 13)}`);

  // ---------- ワセリン ----------
  add('sc-m-vaseline', '320 240', 'ワセリンをぬってしめらせておくと、かさぶたができず、はやくなおり、あとがおおきくなったりかゆくなったりするのもふせげる', `
    ${room(240, 168, '#e8eedd', '#c49a70')}
    <path d="M0 74C38 66 74 70 98 84C122 98 126 118 122 138L112 240H56L58 152Q30 152 0 150Z" fill="${SK}"/><path d="M0 134C26 136 50 130 62 136C76 146 74 190 74 240H56L58 152Q30 152 0 150Z" fill="${SD}"/><path d="M0 60Q22 58 36 62L40 158Q20 160 0 158Z" fill="#5f86a8"/><path d="M0 138H39L40 158Q20 160 0 158Z" fill="#476b8a"/>
    <ellipse cx="90" cy="112" rx="24" ry="19" fill="#eeb0a4"/><path d="M78 108L98 104M82 118L102 114" stroke="#d9675c" stroke-width="2.800" stroke-linecap="round"/><path d="M62 112C60 92 78 86 94 87S122 96 119 114S104 138 86 136S64 130 62 112Z" fill="#f6ebb4" opacity=".45"/><path d="M72 102Q80 94 92 94" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M114 104L156 58L160 152Z" fill="${WHITE}" opacity=".7"/><circle cx="224" cy="104" r="69" fill="#b07a5c"/><clipPath id="f-sc-m-vaseline-c"><circle cx="224" cy="104" r="64"/></clipPath><g clip-path="url(#f-sc-m-vaseline-c)"><rect x="156" y="36" width="140" height="140" fill="#dcebee"/>${cut(156, 104, 140, 72, 224, 44)}<path d="M160 104C160 88 186 84 224 84S288 88 288 104Q270 108 266 108C254 122 240 124 224 124S194 122 182 108Q170 108 160 104Z" fill="#f3e29c"/><path d="M178 94Q200 89 222 89" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    ${shadow(158, 226, 34, 5, .2)}<path d="M128 186H188V216Q188 226 178 226H138Q128 226 128 216Z" fill="#f4f6f2"/><path d="M174 186H188V216Q188 226 178 226H168Q174 222 174 214Z" fill="#d5dad4"/><ellipse cx="158" cy="186" rx="30" ry="8" fill="#dfe4de"/><ellipse cx="158" cy="187" rx="25" ry="6" fill="#f3e29c"/><rect x="128" y="199" width="60" height="18" fill="#5f93b8"/>${B(158, 213, 'ワセリン', 13, '#fff')}
    ${tag(160, 20, 'ぬって しめらせて おく', null, null, 14)}${tag(224, 150, 'かさぶたが できない', null, null, 12.5)}${tag(257, 193, 'はやく なおる', null, null, 12.5)}${tag(256, 218, 'あとも めだちにくい', null, null, 11.5)}`);

  // ---------- ハイドロコロイド ----------
  add('sc-m-pad', '320 222', 'ハイドロコロイドのばんそうこうは、きずからでたたいえきをすってしろくふくらみ、しめらせたままにする', `
    ${bg(222, '#dfe8d6')}${hairs([[18, 122], [294, 122]])}${cut(0, 120, 320, 102, 160, 78)}
    <path d="M40 120C44 112 62 110 78 106C96 74 126 64 160 64S224 74 242 106C258 110 276 112 280 120Z" fill="#e6c48e"/><path d="M40 120C44 112 62 110 78 106C96 74 126 64 160 64C126 72 108 88 96 112L92 120Z" fill="#f4dcae"/>
    <path d="M84 120C94 86 126 75 160 75S226 86 236 120Z" fill="#fbf6e6"/><path d="M204 84C224 92 232 106 236 120H206Q214 100 204 84Z" fill="#e6dec8"/><path d="M106 104Q120 88 142 84" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M84 120H236C224 140 196 148 160 148S96 140 84 120Z" fill="#e9d38a"/><path d="M92 122Q160 127 228 122" stroke="#f8ecbd" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${arrow(128, 100, 0, 26, '#d9a53c', 7)}${arrow(160, 92, 0, 34, '#d9a53c', 7)}${arrow(192, 100, 0, 26, '#d9a53c', 7)}
    ${tag(160, 23, 'たいえきを すって しろく ふくらむ', null, null, 14)}${tag(160, 193, 'きずは しめった まま', 160, 141, 14)}`);

  // ---------- くちの なか ----------
  {
    const tooth = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#fffdf6"/><path d="M${x + w - 4} ${y + 4}V${y + h - 5}" stroke="#ddd8c8" stroke-width="2.500" stroke-linecap="round"/>`;
    add('sc-m-mouth', '320 244', 'くちのなかはつばでぬれていて、かわいたかさぶたはできない。さいぼうはしめったフィブリンのうえをそのまますすみ、はやくなおる', `
      ${bg(244, SK)}<path d="M320 60C300 150 240 226 120 244H320Z" fill="${SD}" opacity=".55"/><circle cx="22" cy="96" r="24" fill="#eda9a0" opacity=".6"/><path d="M84 36Q96 44 108 36" stroke="${SD}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M14 82C46 56 72 60 96 64C120 60 150 56 182 82C186 164 146 208 98 208S10 164 14 82Z" fill="#d97f78"/><path d="M24 88C52 70 76 72 96 74C118 72 146 70 172 88C174 156 140 194 98 194S22 156 24 88Z" fill="#8e3b30"/>
      <clipPath id="f-sc-m-mouth-m"><path d="M24 88C52 70 76 72 96 74C118 72 146 70 172 88C174 156 140 194 98 194S22 156 24 88Z"/></clipPath><g clip-path="url(#f-sc-m-mouth-m)">${[33, 53, 74, 98, 121, 142].map((x, i) => tooth(x, 66, [19, 20, 23, 22, 20, 19][i], [22, 27, 31, 31, 27, 22][i])).join('')}<path d="M40 200C36 146 66 134 98 142C130 134 160 146 156 200Z" fill="#e58f86"/><path d="M98 142C130 134 160 146 156 200H128Q134 160 98 142Z" fill="#d3746c"/><path d="M98 148V184" stroke="#c9665f" stroke-width="3" stroke-linecap="round"/><path d="M56 160Q64 148 78 148" stroke="#fbd5cd" stroke-width="4.500" fill="none" stroke-linecap="round"/></g>
      <ellipse cx="124" cy="164" rx="12" ry="8" fill="#c9554b"/><ellipse cx="124" cy="164" rx="9" ry="5.500" fill="#f6efd6"/>${drop(70, 172, 5, 0, '#bfe3f2')}${drop(86, 128, 4.5, 0, '#bfe3f2')}${drop(48, 130, 4.5, 0, '#bfe3f2')}${drop(146, 126, 4.5, 0, '#bfe3f2')}
      <path d="M132 164L196 74L214 176Z" fill="${WHITE}" opacity=".6"/><circle cx="246" cy="118" r="65" fill="#b06f55"/><clipPath id="f-sc-m-mouth-z"><circle cx="246" cy="118" r="60"/></clipPath><g clip-path="url(#f-sc-m-mouth-z)"><rect x="180" y="52" width="130" height="130" fill="#b9dfee"/><path d="M180 116H206C216 136 230 140 246 140S276 136 286 116H312V184H180Z" fill="#e58f86"/><path d="M180 154H312V184H180Z" fill="#d3746c"/><path d="M204 116C216 119 276 119 288 116C278 136 264 142 246 142S214 136 204 116Z" fill="#f3e6b4"/><path d="M216 122L236 138M232 120L256 139M252 120L268 134M276 120L254 139M256 120L232 138M238 120L222 132" stroke="#d3bd78" stroke-width="1.800"/><path d="M180 100Q213 94 246 100T312 100V108H180Z" fill="#e2f3f9"/></g>
      ${cell(204, 111, .8)}${cell(222, 112, .8)}${way('M236 111H252', 266, 111, 0)}
      ${tag(160, 19, 'くちの なかの きず', null, null, 15)}${tag(80, 225, 'つばで ぬれて いる', 70, 176, 13)}${tag(246, 80, 'しめった まま', null, null, 12)}${tag(250, 205, 'はやく なおる', null, null, 13)}`);
  }

  // ---------- みずぶくれ ----------
  add('sc-m-blister', '320 228', 'みずぶくれのかわ（やね）は、そのままきずをおおうふたになる。はがすとなおるのがおそくなる', `
    ${bg(228, '#d9e8df')}<rect x="190" width="130" height="228" fill="#ecd8c0"/>
    <rect y="130" width="320" height="98" fill="#eebd96"/><rect y="130" width="320" height="16" fill="#f9ddc4"/><path d="M0 146H320" stroke="#dca07c" stroke-width="3"/><rect y="214" width="320" height="14" fill="#f0dfa6"/>
    <path d="M24 132C44 74 72 62 96 62S148 74 168 132Q132 148 96 148T24 132Z" fill="#a9d8ec"/><path d="M36 132Q96 146 156 132Q132 154 96 154T36 132Z" fill="#f0a89d"/><path d="M24 138H16C44 72 70 56 96 56S148 72 176 138H168C142 78 120 65 96 65S50 78 24 138Z" fill="#f4cfb0"/><path d="M34 112C48 78 70 62 96 61" stroke="#fdeedd" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M58 104Q66 88 80 82" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M214 131H296Q282 152 255 152T214 131Z" fill="#e78579"/><path d="M222 135Q255 142 288 135" stroke="#f3b0a6" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M291 132C302 108 294 86 274 88C262 90 262 102 271 104" stroke="#dfae88" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M290 131C299 108 291 88 274 87C263 88 260 100 270 104" stroke="#f9ddc4" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <rect x="187" width="6" height="228" fill="${WHITE}"/>
    ${tag(97, 23, 'みずぶくれの かわ ＝ ふた', null, null, 13)}${tag(30, 58, 'やね', 58, 78, 13)}${ok(44, 190)}${tag(108, 190, 'きずを おおう', null, null, 13)}${ng(256, 24)}${tag(256, 56, 'はがすと', 280, 88, 13)}${tag(256, 180, 'なおるのが', null, null, 13)}${tag(256, 202, 'おそく なる', null, null, 13)}`);

  // ---------- びょういんに みせる ----------
  add('sc-m-doctor', '320 246', 'ちが10ぷんおさえてもとまらない、みどりいろのかさぶたやうみ、ねつがあるときは、びょういんにみせる', `
    ${bg(246, '#d6e8ea')}${cloud(236, 48, .7)}<rect y="196" width="320" height="50" fill="#cdbf9f"/><rect y="196" width="320" height="7" fill="#9fba83"/>${tree(306, 200, 1)}
    <path d="M202 90H306V200H202Z" fill="#f4f1e8"/><path d="M286 90H306V200H286Z" fill="#d9d4c6"/><rect x="196" y="82" width="116" height="10" rx="2" fill="#7a9bb0"/><rect x="236" y="154" width="36" height="46" fill="#8fc0dc"/><path d="M254 154V200" stroke="${WHITE}" stroke-width="3"/><rect x="230" y="148" width="48" height="7" fill="#c9634e"/><path d="M210 154h18v20h-18zM281 154h18v20h-18z" fill="#bcdbe8"/><path d="M247 96h14v10h10v14h-10v10h-14v-10h-10v-14h10z" fill="#c9634e"/>
    <rect x="8" y="42" width="184" height="48" rx="12" fill="#f6ddd2"/><rect x="8" y="96" width="184" height="48" rx="12" fill="#e2ebcd"/><rect x="8" y="150" width="184" height="42" rx="12" fill="#fbe7b8"/>
    <path d="M10 62H58V80H18Q10 80 10 72Z" fill="${SK}"/><path d="M10 73H58V80H18Q10 80 10 72Z" fill="${SD}"/><rect x="24" y="55" width="24" height="12" rx="2" fill="${WHITE}"/><circle cx="36" cy="63" r="4.500" fill="#d9574a"/><path d="M58 48L42 58" stroke="${SK}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="36" cy="120" r="20" fill="${SK}"/><circle cx="36" cy="120" r="14" fill="#f0a89d"/><path d="M25 119C24 111 32 109 37 110C45 109 49 115 47 121C47 129 40 131 35 130C28 131 24 126 25 119Z" fill="#7f9f56"/><path d="M29 117Q34 113 40 115M33 124L41 122" stroke="#b4cb84" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <circle cx="34" cy="172" r="15" fill="#f6b9a4"/><path d="M18 170C15 154 26 152 34 152S53 154 50 170C46 162 24 162 18 170Z" fill="#5a4334"/><rect x="20" y="160" width="28" height="8" rx="3" fill="#8fc0dc"/><path d="M27 173h4M38 173h4" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M31 181Q34 178 37 181" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="26" cy="178" r="3" fill="#e07c72"/><circle cx="43" cy="178" r="3" fill="#e07c72"/>
    ${T(62, 63, '10ぷん おさえても', 13, '', 'start')}${T(62, 81, 'ちが とまらない', 13, '', 'start')}${T(62, 117, 'みどりの', 13, '', 'start')}${T(62, 135, 'かさぶた・うみ', 13, '', 'start')}${T(62, 176, 'ねつが ある', 13, '', 'start')}
    ${shadow(215, 236, 20, 3)}${shadow(245, 236, 14, 3)}${person(215, 236, 1.35, { top: '#8d7cc4', bottom: '#5a5f70', long: true, hair: '#4a3a30' })}${person(245, 236, 1, { top: '#5f9f7f', bottom: '#4f6f8c' })}${arrow(275, 208, 0, 14, '#e09d62', 9)}
    ${tag(100, 22, 'こんな ときは みせる', null, null, 14)}${tag(254, 141, 'びょういん', null, null, 11.5)}`);

  // ---------- はった ひ・つぎの ひ ----------
  {
    const pd = (x, y, r) => `<rect x="${x - 34}" y="${y - 14}" width="70" height="32" rx="15" fill="#7a5a40" opacity=".2"/><rect x="${x - 35}" y="${y - 16}" width="70" height="32" rx="15" fill="#e9c58c"/><path d="M${x - 35} ${y + 2}Q${x} ${y + 12} ${x + 35} ${y + 1}Q${x + 34} ${y + 16} ${x + 20} ${y + 16}H${x - 20}Q${x - 34} ${y + 16} ${x - 35} ${y + 2}Z" fill="#cfa569"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r * .52).toFixed(1)}" fill="#fffaf0"/><path d="M${x - r * .5} ${y - r * .18}Q${x - r * .2} ${y - r * .32} ${x + r * .1} ${y - r * .3}" stroke="#e9dfc8" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const day = (x, n, c) => `<rect x="${x - 23}" y="42" width="46" height="46" rx="4" fill="${WHITE}"/><path d="M${x - 23} 54V46Q${x - 23} 42 ${x - 19} 42H${x + 19}Q${x + 23} 42 ${x + 23} 46V54Z" fill="${c}"/><path d="M${x - 14} 62h28M${x - 14} 71h28M${x - 14} 80h28" stroke="#d5d1c4" stroke-width="4" stroke-dasharray="4 4"/><circle cx="${x + n}" cy="71" r="5.500" fill="${c}"/>`;
    add('sc-look-moist', '320 226', 'みてみよう。ハイドロコロイドのばんそうこうをはったひとつぎのひで、しろくふくらんだところのおおきさをくらべる', `
      ${bg(226, '#e6ead2')}<rect x="160" width="160" height="226" fill="#dbe7ee"/><rect y="98" width="320" height="128" fill="#c49a70"/><rect y="98" width="320" height="6" fill="#dcb78c"/><path d="M0 184H320" stroke="#b1865d" stroke-width="3"/>
      ${day(80, -4, '#c9634e')}${day(240, 4, '#c9634e')}
      ${shadow(80, 168, 68, 6, .18)}${shadow(240, 168, 68, 6, .18)}${fore(3, 144)}${fore(166, 144)}${pd(70, 142, 9)}${pd(233, 142, 23)}
      <rect x="157" width="6" height="226" fill="${WHITE}"/>
      ${tag(80, 22, 'はった ひ', null, null, 14)}${tag(240, 22, 'つぎの ひ', null, null, 14)}${tag(160, 203, 'しろい ところを くらべる（はがさない）', null, null, 13)}`);
  }
  const SKV = ['#f3cfae', '#e6b58e'], HAIR = { b: ['#5a4334', '#7d604c'], k: ['#3f3834', '#6a5f58'] };
  const sideRaw = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', rot = 0, body = true, flip = false, extra = '' } = o, [h, hl] = HAIR[hair];
    const m = { smile: `<path d="M24 24Q31 31 38 25" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, o: `<ellipse cx="37" cy="27" rx="4.500" ry="6" fill="#8e3b30"/>`, none: '' }[mouth] ?? mouth;
    const e = { open: `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`, shut: `<path d="M17 4Q24 -5 30 4" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, down: `<path d="M17 1Q24 8 30 1" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, tight: `<path d="M18 -4L28 2L18 7" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 112C-54 74 -30 58 -4 58S44 76 46 112Z" fill="${top}"/><path d="M-52 112C-54 86 -44 70 -28 63C-36 80 -36 96 -32 112Z" fill="${topD}"/><path d="M-20 36H16V58Q0 72 -20 60Z" fill="${SKV[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#c9634e"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${SKV[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${SKV[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/><path d="M-40 -24C-34 -40 -20 -50 0 -51" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${SKV[0]}"/><path d="M-15 8Q-7 9 -11 19" stroke="${SKV[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const AIR = '#4f8fbf', BONE = '#e07b2e';
  // うずまき（かぎゅう）
  const spiral = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0m-2 0a2 2 0 1 1 4 0a4.500 4.500 0 1 1 -9 0a7 7 0 1 1 14 0a9.500 9.500 0 1 1 -19 0" stroke="#8f83bf" stroke-width="3.200" fill="none" stroke-linecap="round"/>`;
  // くうきの みち：なみなみの おと
  const waves = (x, y, n = 3, s = 1, c = AIR, dir = 1) => `<path d="${Array.from({ length: n }, (_, i) => { const h = (6 + i * 5) * s, X = x + dir * i * 8 * s; return `M${X} ${y - h}Q${X + dir * h * 0.55} ${y} ${X} ${y + h}`; }).join('')}" stroke="${c}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`;
  // ほねの みち：ギザギザ。a から b へ
  const zz = (x1, y1, x2, y2, n = 6, a = 5, w = 4) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, E = L - 11; let d = `M${x1} ${y1}`; for (let i = 1; i <= n; i++) { const t = E * i / n, o = i === n ? 0 : (i % 2 ? a : -a); d += `L${(x1 + ux * t - uy * o).toFixed(1)} ${(y1 + uy * t + ux * o).toFixed(1)}`; } return way(d, x2, y2, Math.round(Math.atan2(uy, ux) * 180 / Math.PI), BONE, w); };
  const SELF = { top: '#5f9f7f', topD: '#477e63' }, MOM = { top: '#8d7cc4', topD: '#6f60a3', hair: 'k', style: 'long' };
  const QUIET = `<path d="M30 27Q35 30 40 26" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const phone = (x, y, s, on) => g(x, y, s, `<rect x="-20" y="-35" width="40" height="70" rx="7" fill="${INK}"/><rect x="-16" y="-28" width="32" height="53" rx="2" fill="#d6e8ea"/>${on ? `<path d="M-7 -12L10 -1.500L-7 9Z" fill="${AIR}"/>` : '<circle cy="-1.500" r="9" fill="#d9574a"/>'}<path d="M-4 30H4" stroke="#a9b7bd" stroke-width="2.400" stroke-linecap="round"/>`);
  // みみを おおう て（side の extra）
  const HANDC = `<path d="M-46 118L-66 74L-30 34" stroke="#477e63" stroke-width="25" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-44 116L-62 74L-32 40" stroke="#5f9f7f" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-15 14L-14 -10M-22 14L-25 -8M-9 16L-4 -6M-27 20L-34 2" stroke="${SK}" stroke-width="8.500" stroke-linecap="round"/><path d="M-33 14Q-18 4 -4 14Q0 30 -14 34Q-30 38 -33 14Z" fill="${SK}"/><path d="M-19 2L-18 10M-9 2L-11 10M-28 6L-26 12" stroke="${SD}" stroke-width="2" stroke-linecap="round"/><path d="M-28 30Q-16 38 -4 24" stroke="${SD}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${WHITE}"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" fill="#cfe6ef"/><path d="M${x + 5} ${y + h - 18}Q${x + w / 2} ${y + h - 32} ${x + w - 5} ${y + h - 16}V${y + h - 5}H${x + 5}Z" fill="#a9c08a"/><path d="M${x + w / 2} ${y}V${y + h}" stroke="${WHITE}" stroke-width="4"/>`;

  // ---------- くうきの みち ----------
  add('vr-air', '320 236', 'くうきの みち：こえの ふるえが みみの あなに はいり、こまくを ふるわせ、3つの ちいさな ほねを とおって、うずまき（かぎゅう）に とどく', `
    ${bg(236, '#dcebee')}<path d="M80 0H320V236H80C92 200 74 180 84 158V84C76 60 90 30 80 0Z" fill="#eebd96"/>
    <path d="M124 0H320V236H140C130 200 150 176 142 150V82C146 56 122 30 124 0Z" fill="#f0e2c2"/><path d="M150 26h.1M182 14h.1M214 30h.1M280 24h.1M300 58h.1M170 208h.1M206 220h.1M252 206h.1M296 216h.1M304 176h.1M160 190h.1M246 12h.1" stroke="#dccaa0" stroke-width="7" stroke-linecap="round"/>
    <path d="M84 92C60 40 20 44 22 88C24 118 38 122 40 142C42 170 70 180 84 154Z" fill="${SK}"/><path d="M84 92C66 60 40 60 40 88C40 104 56 102 60 116C64 134 50 136 54 150C62 166 76 164 84 154Z" fill="${SD}"/><path d="M30 76Q34 58 50 56" stroke="#fbe3cb" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M56 104C80 108 110 102 150 102V136C110 138 80 134 56 138Q64 122 56 104Z" fill="#a8604a"/><path d="M60 106C84 110 112 105 150 105V112C112 111 84 116 62 113Z" fill="#8b4a38"/>
    <path d="M150 92C176 82 206 88 214 102V138C200 152 168 152 150 144Z" fill="#c98a72"/>
    <path d="M148 97Q158 119 148 141" stroke="#fdf0dc" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M156 122L166 102" stroke="#fffdf2" stroke-width="7" stroke-linecap="round"/><circle cx="167" cy="101" r="6" fill="#fffdf2"/><path d="M178 100L182 122L192 121" stroke="#f4dc98" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="178" cy="100" r="6.500" fill="#f4dc98"/><path d="M196 121L210 113M196 121L210 128M211 111V130" stroke="#fffdf2" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    <circle cx="238" cy="120" r="25" fill="#d8d0ee"/><path d="M214 108Q210 120 214 132L226 138V102Z" fill="#d8d0ee"/>${spiral(238, 120, 1.9)}
    <path d="M262 122Q286 124 320 112V126Q286 138 260 134Z" fill="#edc95a"/>${way('M270 128Q284 128 296 124', 311, 120, -14, '#8f83bf', 4)}
    ${waves(8, 121, 3, 1)}${way('M42 121H112', 128, 121, 0, AIR)}
    ${tag(130, 20, 'くうきの みち（きどうおん）', null, null, 13.5)}${tag(62, 212, 'みみの あな', 92, 132, 12)}${tag(124, 180, 'こまく', 150, 134, 12)}${tag(196, 62, '3つの ちいさな ほね', 180, 108, 12)}${tag(236, 180, 'うずまき（かぎゅう）', 238, 140, 12)}${tag(288, 90, 'のうへ', null, null, 12)}`);

  // ---------- ほねの みち ----------
  add('vr-bone', '320 236', 'ほねの みち：あたまの ほねが ふるえて、こまくを とおらずに、ちょくせつ うずまき（かぎゅう）に とどく', `
    ${bg(236, '#f3e6d6')}<path d="M0 0H26V236H0ZM52 0H78V236H52ZM104 0H130V236H104ZM156 0H182V236H156ZM208 0H234V236H208ZM260 0H286V236H260Z" fill="#efdcc6"/>
    ${sideRaw(114, 114, 1.09, { mouth: 'o', ...SELF })}
    <g transform="translate(114 114) scale(1.09)"><path d="M-45 20C-57 -18 -40 -54 3 -54C34 -54 46 -34 42 -13C30 -19 18 -20 8 -12C0 -6 0 4 -8 8C-20 6 -26 16 -30 28C-37 30 -42 27 -45 20Z" fill="#f8efd6"/><path d="M-37 12C-46 -18 -32 -46 3 -46C26 -46 36 -34 35 -22C22 -26 10 -24 1 -17C-7 -10 -8 0 -14 2C-24 2 -30 8 -37 12Z" fill="#e8bd9c"/><path d="M-41 14C-50 -18 -35 -50 3 -50" stroke="#dcc894" stroke-width="1.800" fill="none" stroke-linecap="round"/></g>
    <path d="M44 88Q38 100 42 114M35 84Q27 102 32 120M96 44Q111 38 128 43" stroke="${BONE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${spiral(127, 127, .95)}${zz(104, 60, 121, 114, 6, 5)}${zz(126, 184, 128, 141, 5, 5)}
    ${tag(160, 21, 'ほねの みち（こつどうおん）', null, null, 14)}${tag(248, 66, 'あたまの ほね', 156, 86, 12.5)}${T(248, 93, 'ブルブル ふるえる', 12.5)}${tag(256, 134, 'うずまき', 131, 128, 12.5)}${tag(248, 194, 'こまくを とおらず', null, null, 12.5)}${tag(248, 216, 'うずまきへ', null, null, 12.5)}`);

  // ---------- まざった こえ ----------
  add('vr-mix', '320 250', 'はなして いる じぶんには、くうきの みちの こえと ほねの みちの こえが まざって きこえる', `
    ${room(250, 196, '#e4ead6', '#c9a27c')}${plant(18, 196)}
    ${sideRaw(82, 134, .94, { mouth: 'open', ...SELF })}<rect y="206" width="320" height="44" fill="#dcbb8e"/><rect y="206" width="320" height="4" fill="#ecd2aa"/>
    ${spiral(93, 146, .7)}${way('M130 160C176 166 178 46 96 50C36 52 0 104 24 136Q32 148 50 148', 66, 148, 0, AIR, 4.5)}${zz(82, 194, 91, 157, 4, 4, 3.6)}
    <rect x="196" y="54" width="112" height="34" rx="12" fill="#cfe3f0"/><rect x="196" y="110" width="112" height="34" rx="12" fill="#f8d9bd"/><path d="M204 71q4 -12 8 0t8 0t8 0" stroke="${AIR}" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M204 131L210 122L216 132L222 122L228 131" stroke="${BONE}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${B(268, 76, 'くうき', 14)}${B(268, 132, 'ほね', 14)}<path d="M252 92V106M245 99H259" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/>${arrow(252, 172, 180, 14, '#c97f3e', 9)}
    ${tag(246, 188, 'じぶんで きく こえ', null, null, 13)}${tag(160, 20, '2つの みちが まざる', null, null, 14)}<g class="lb"><path d="M170 217H190" stroke="${AIR}" stroke-width="5" stroke-linecap="round"/>${T(196, 221, 'くうきの みち', 12.5, '', 'start')}<path d="M170 240L176 234L182 240L188 234" stroke="${BONE}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(196, 241, 'ほねの みち', 12.5, '', 'start')}</g>`);

  // ---------- マイクが ひろう おと ----------
  add('vr-recorder', '320 228', 'マイクは くうきの ふるえ しか ひろえない。あたまの なかを とおる ほねの みちの おとは、マイクには はいらない', `
    ${bg(228, '#dbe6ee')}${win(196, 20, 104, 56)}<rect x="170" y="158" width="150" height="70" fill="#b98a5e"/><rect x="164" y="154" width="156" height="9" fill="#d0a477"/>
    ${sideRaw(76, 116, 1, { mouth: 'open', ...SELF })}${spiral(90, 128, .8)}${zz(78, 176, 87, 141, 4, 4, 3.8)}
    ${waves(128, 143, 3, 1)}${way('M158 140L196 128', 211, 123, -18, AIR)}
    <path d="M220 154L228 142H254L262 154Z" fill="#8d969c"/>${phone(240, 114, .98, 0)}
    ${tag(289, 104, 'マイク', 243, 147, 12)}${tag(88, 21, 'ほねの みちは あたまの なか', null, null, 11.5)}${tag(242, 194, 'くうきの みち だけ', null, null, 13)}`);

  // ---------- ひくい おと・たかい おと ----------
  {
    const cols = [104, 138, 172, 206, 240, 274], bone = [44, 40, 32, 20, 12, 7];
    add('vr-filter', '320 250', 'ほねの みちは ひくい おとを よく とおし、たかい おとほど よわく なる。くうきの みちは どちらも とおる', `
      ${bg(250, '#eadfc6')}<rect y="36" width="320" height="76" fill="#d6e6ee"/><rect y="112" width="320" height="78" fill="#f5e0c8"/><rect y="190" width="320" height="60" fill="#c9a27c"/><rect y="190" width="320" height="5" fill="#ddbb94"/>
      <path d="M52 50C36 42 26 54 30 66C32 74 38 76 39 82C42 90 52 88 52 80C52 74 58 72 59 63Q60 54 52 50Z" fill="${SK}"/><path d="M50 55C42 50 35 56 37 64M43 66Q50 64 47 74" stroke="${SD}" stroke-width="3" fill="none" stroke-linecap="round"/>${waves(12, 68, 2, .8)}
      <path d="M28 142C26 126 38 119 48 120C62 120 70 130 67 143C66 149 62 150 62 156L50 158H40C38 150 29 150 28 142Z" fill="#fbf4e0"/><path d="M34 140Q34 127 47 126" stroke="#d9c79a" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M20 128Q15 136 19 146M74 126Q80 136 75 146" stroke="${BONE}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${T(48, 104, 'くうきの みち', 12)}${T(48, 178, 'ほねの みち', 12)}
      ${cols.map((x, i) => `<rect x="${x}" y="70" width="22" height="34" rx="3" fill="${AIR}"/><rect x="${x}" y="70" width="7" height="34" rx="3" fill="#7fb0d6"/><rect x="${x}" y="${182 - bone[i]}" width="22" height="${bone[i]}" rx="3" fill="${BONE}"/><rect x="${x}" y="${182 - bone[i]}" width="7" height="${bone[i]}" rx="3" fill="#f0a468"/>`).join('')}<path d="M98 105H304M98 183H304" stroke="#8a7a69" stroke-width="2.500"/>
      <path d="M100 206V222C100 230 136 230 136 222V206Z" fill="#a0432f"/><ellipse cx="118" cy="206" rx="18" ry="6" fill="#fbf4e0"/><path d="M103 212L110 226L118 214L126 226L133 212" stroke="#e5b844" stroke-width="1.800" fill="none"/>
      <path d="M276 222Q280 218 280 210Q281 200 288 200T296 210Q296 218 300 222Z" fill="#e5b844"/><circle cx="288" cy="224" r="3.500" fill="#a9802a"/><path d="M286 197H290" stroke="#a9802a" stroke-width="4" stroke-linecap="round"/><path d="M284 206Q283 212 281 217" stroke="#fbe9a8" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      ${arrow(260, 214, 90, 96, '#fbeed6', 8)}
      ${tag(160, 18, 'とどく おとの おおきさ（ずで あらわした もの）', null, null, 11.5)}${T(118, 243, 'ひくい おと', 12.5)}${T(281, 243, 'たかい おと', 12.5)}`);
  }

  // ---------- ひくく きこえる ----------
  add('vr-lower', '320 250', 'ほねの みちが まざった じぶんで きく こえは ひくく きこえ、ろくおんや ほかの ひとが きく こえは それより たかく きこえる', `
    ${bg(250, '#d6e8ea')}${cloud(276, 34, .7)}<path d="M52 250V118Q92 108 128 112C180 116 196 188 250 190H320V250Z" fill="#8fab72"/><path d="M52 118Q92 108 128 112C180 116 196 188 250 190H320V200H248C190 200 176 126 126 122Q92 118 52 128Z" fill="#aec790"/>
    <rect width="52" height="250" fill="#c3d9dd"/><path d="M26 206V46" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/><path d="M26 30L37 50H15Z" fill="${WHITE}" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M12 82H40" stroke="${AIR}" stroke-width="6" stroke-linecap="round"/><path d="M12 151H40" stroke="${BONE}" stroke-width="6" stroke-linecap="round"/>
    ${shadow(92, 116, 26, 4)}${phone(92, 82, .92, 1)}${waves(120, 82, 3, .9)}
    <g transform="translate(0 0)"><clipPath id="f-vr-lower-c"><rect x="190" y="90" width="130" height="104"/></clipPath><g clip-path="url(#f-vr-lower-c)">${sideRaw(250, 134, .62, { mouth: 'open', ...SELF })}</g>${spiral(256, 142, .5)}</g>${waves(282, 150, 3, .9, BONE)}
    ${B(26, 22, 'たかい', 12.5)}${B(26, 228, 'ひくい', 12.5)}${tag(142, 24, 'ろくおんの こえ', null, null, 13)}${T(158, 50, '（くうき だけ）', 12.5)}${tag(236, 214, 'じぶんで きく こえ', null, null, 13)}${T(236, 240, '（くうき＋ほね）', 13, WHITE, 'middle', 700)}`);

  // ---------- ほかの ひとに とどく こえ ----------
  add('vr-others', '320 250', 'ほかの ひとには、こえは くうきの みち だけで とどく。ろくおんの こえと おなじ', `
    ${bg(250, '#d3e6ea')}${cloud(146, 48, .8)}<path d="M0 150Q80 134 160 148T320 140V250H0Z" fill="#a9c790"/>${tree(150, 156, 1.1)}
    ${sideRaw(64, 118, .82, { mouth: 'open', ...SELF })}<path d="M0 204H320V250H0Z" fill="#8fab72"/>
    ${sideRaw(252, 78, .6, { mouth: QUIET, top: '#e5b844', topD: '#bf9430', hair: 'k', flip: true })}<path d="M200 144H312V151H200Z" fill="#b98a5e"/><path d="M206 151V236M306 151V236" stroke="#94693f" stroke-width="7"/><rect x="196" y="224" width="122" height="7" fill="#b98a5e"/>${phone(256, 192, .84, 0)}
    ${waves(106, 140, 3, .9)}${way('M136 128L196 97', 209, 90, -27, AIR)}${way('M136 152L212 184', 226, 190, 23, AIR)}
    <circle cx="298" cy="170" r="12" fill="${WHITE}"/><path d="M292 167H304M292 173H304" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>
    ${tag(64, 26, 'はなす ひと', null, null, 13)}${tag(252, 22, 'きく ひと', null, null, 13)}${tag(103, 230, 'どちらも くうきの みち だけ', null, null, 13)}`);

  // ---------- かぞくの こえ ----------
  {
    const me = y => sideRaw(226, y, .62, { mouth: QUIET, flip: true, ...SELF });
    add('vr-family', '320 262', 'かぞくの こえは、ふだんも ろくおんでも、おなじ くうきの みちで きいて いる', `
      ${bg(262, '#f3e6d6')}<rect y="38" width="320" height="108" fill="#f0dfc8"/><rect y="150" width="320" height="112" fill="#d8e4ec"/>${win(128, 46, 52, 44)}
      <clipPath id="f-vr-family-a"><rect y="38" width="320" height="108"/></clipPath><g clip-path="url(#f-vr-family-a)">${sideRaw(58, 86, .66, { mouth: 'open', ...MOM })}${me(88)}</g>
      <clipPath id="f-vr-family-b"><rect y="150" width="320" height="112"/></clipPath><g clip-path="url(#f-vr-family-b)">${me(202)}</g><path d="M0 246H140V262H0Z" fill="#b98a5e"/><rect y="242" width="140" height="6" fill="#d0a477"/>${phone(60, 209, .92, 1)}
      ${waves(92, 108, 3, .9)}${way('M120 108H171', 186, 108, 0, AIR)}${waves(88, 214, 3, .9)}${way('M116 214H171', 186, 214, 0, AIR)}
      <rect y="146" width="320" height="5" fill="${WHITE}"/>
      ${tag(160, 20, 'かぞくの こえを きく とき', null, null, 14)}${tag(292, 58, 'ふだん', null, null, 12)}${tag(285, 168, 'ろくおん', null, null, 11.5)}${tag(150, 148, 'おなじ くうきの みち', null, null, 13)}`);
  }

  // ---------- みみを ふさいでも ----------
  add('vr-cover', '320 244', 'みみを てで ふさいで こえを だしても、ほねの みちで じぶんの こえが きこえる。くうきの みちは さえぎられる', `
    ${bg(244, '#e6dff0')}<path d="M0 0H320V22H0Z" fill="#d9cfe8"/><path d="M0 206H320V244H0Z" fill="#c9b7a0"/>
    ${sideRaw(156, 132, 1, { mouth: 'open', ...SELF, extra: HANDC })}
    ${spiral(171, 142, .8)}<path d="M206 160C262 166 262 52 168 52C96 52 70 96 92 128" stroke="${WHITE}" stroke-width="8" fill="none" opacity=".7"/><path d="M206 160C262 166 262 52 168 52C96 52 70 96 92 128" stroke="${AIR}" stroke-width="4.600" fill="none" stroke-linecap="round" stroke-dasharray="7 8"/><path d="M104 146L86 135L101 124Z" fill="${AIR}" stroke="${AIR}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="84" cy="96" r="14" fill="${WHITE}"/><path d="M77 89L91 103M91 89L77 103" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/>
    ${zz(158, 196, 168, 155, 5, 4.5, 4)}
    ${tag(160, 21, 'あー と いって みると', null, null, 14)}${tag(54, 48, 'くうきの みちは', null, null, 11.5)}${tag(54, 70, 'てで さえぎる', null, null, 12)}${tag(258, 196, 'ほねの みちで', 163, 180, 12.5)}${tag(258, 219, 'きこえる', null, null, 12.5)}`);

  // ---------- ふさぐと こもる ----------
  add('vr-occlusion', '320 240', 'みみを ふさぐと、じぶんの こえが かえって おおきく、こもって ひびく。とくに ひくい おとが つよく なる', `
    ${bg(240, '#dcebee')}<rect x="160" width="160" height="240" fill="#f1dcc6"/><path d="M0 178H160V240H0Z" fill="#b7cfd4"/><path d="M160 178H320V240H160Z" fill="#dcb993"/>
    <circle cx="238" cy="112" r="66" fill="#f5c69c" opacity=".55"/><circle cx="238" cy="112" r="50" fill="#f2b27c" opacity=".55"/>
    ${sideRaw(76, 106, .76, { mouth: 'open', ...SELF })}${sideRaw(238, 106, .76, { mouth: 'open', ...SELF, extra: HANDC })}<path d="M0 190H160V240H0Z" fill="#b7cfd4"/><path d="M160 190H320V240H160Z" fill="#dcb993"/>
    ${spiral(86, 114, .55)}${spiral(250, 114, .55)}${zz(80, 154, 85, 124, 4, 2.5, 2.6)}
    ${zz(241, 160, 249, 125, 4, 5, 5.5)}<path d="M184 74A66 66 0 0 0 176 134M194 88A50 50 0 0 0 191 128M292 74A66 66 0 0 1 300 134M282 88A50 50 0 0 1 285 128" stroke="${BONE}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="157" width="6" height="240" fill="${WHITE}"/>
    ${tag(80, 23, 'ふさがない', null, null, 14)}${tag(240, 23, 'ふさぐ', null, null, 14)}${tag(80, 212, 'いつもの こえ', null, null, 13)}${tag(240, 204, 'ボワンと おおきく', null, null, 13)}${tag(240, 227, 'ひくく こもる', null, null, 13)}`);
})();
