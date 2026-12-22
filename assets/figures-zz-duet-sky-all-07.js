// 説明図：そらとけしき その7（つきの じめんと みちかけ）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const DAY = [[0, '#7fbbdb'], [1, '#e2f0ee']], NIGHT = [[0, '#232a4a'], [1, '#4c5480']];
  const dots = (l, c = '#eef0f6') => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  // 2だんの 名札
  const two = (x, y, a, b, w, z = 13) => `<g class="lb"><rect x="${x - w / 2}" y="${y - 19}" width="${w}" height="38" rx="12" fill="${WHITE}"/>${T(x, y - 3, a, z, '', 'middle', 700)}${T(x, y + 13, b, 12)}</g>`;
  // ちきゅう（半径 r）。side は かげの むき（0=みぎが かげ）
  const earth = (x, y, r, half) => `<g transform="translate(${x} ${y}) scale(${f1(r / 2) / 10})"><circle r="23" fill="#8fc0dc" opacity=".22"/><circle r="20" fill="#5b97c4"/><path d="M-14 -10C-10 -17 -2 -18 3 -15C7 -13 6 -8 2 -7C-2 -5 -3 -1 -7 -1C-11 -2 -16 -5 -14 -10ZM4 1C9 -2 16 1 16 5C14 12 9 17 5 17C2 13 4 9 2 6C1 4 2 2 4 1Z" fill="#6bab78"/><path d="M-7 -18.500Q0 -21.500 7 -18.700Q0 -16 -7 -18.500ZM-15 7Q-9 4 -4 7T4 6Q-1 10 -7 9.500T-15 7ZM5 -6Q10 -9 16 -6Q11 -4 5 -6Z" fill="${WHITE}" opacity=".85"/>${half ? '<path d="M0 -20A20 20 0 0 1 0 20Z" fill="#1c2547" opacity=".55"/>' : '<path d="M8 -18.300A20 20 0 0 1 8 18.300A24 24 0 0 0 8 -18.300Z" fill="#1f2b4f" opacity=".28"/>'}</g>`;
  // つきの もよう（半径 40 の ざひょう）。c = [まるの色, うみの色, あかるい点の色]
  const YEL = ['#f2e2a4', '#d9c27c', '#fbf2cc'], GRY = ['#e4dfd1', '#aaa69c', '#f4f1e6'];
  const maria = c => `<path d="M-14 -29C-4 -32 2 -24 1 -17C0 -9 -8 -6 -14 -8C-18 -4 -17 4 -20 9C-24 13 -33 9 -34 0C-35 -8 -30 -13 -26 -15C-26 -22 -21 -27 -14 -29ZM5 -22C11 -25 17 -20 16 -14C22 -13 26 -7 24 -2C29 1 29 9 24 10C20 9 19 5 16 5C15 10 10 11 9 6C10 1 6 -2 6 -7C2 -10 1 -19 5 -22ZM-13 9C-7 7 0 10 -1 16C-3 22 -10 23 -14 19C-17 23 -24 21 -23 15C-21 11 -17 13 -13 9Z" fill="${c[1]}"/><ellipse cx="29" cy="-13" rx="4" ry="5" fill="${c[1]}"/><circle cx="-4" cy="31" r="2.600" fill="${c[2]}"/><circle cx="-13" cy="-1" r="2" fill="${c[2]}"/><circle cx="14" cy="24" r="2.400" fill="${c[1]}" opacity=".6"/><circle cx="6" cy="-32" r="1.800" fill="${c[1]}" opacity=".6"/>`;
  // みちかけ。k は ひかる わりあい、みぎが ひかる。rot で まわす
  const phase = (x, y, r, k, rot = 0, c = YEL, dark = '#454c6b') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${+(r / 40).toFixed(3)})"><circle r="40" fill="${c[0]}"/>${maria(c)}${k >= 1 ? '' : `<path d="M0 -40.300A40.300 40.300 0 0 0 0 40.300A${f1(Math.abs(1 - 2 * k) * 40)} 40.300 0 0 ${k < 0.5 ? 0 : 1} 0 -40.300Z" fill="${dark}"/>`}</g>`;
  const glow = (x, y, r, c = '#f4e6ae') => `<circle cx="${x}" cy="${y}" r="${f1(r * 1.5)}" fill="${c}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${f1(r * 1.22)}" fill="${c}" opacity=".18"/>`;
  const note = (y, s, z = 13, x = 160) => tag(x, y, s, null, null, z);
  const SPACE = [[0, '#1b2140'], [1, '#3d4570']];
  const STARS = [[18, 20, 1.2], [58, 12, 1], [104, 28, 1.2], [150, 14, 1], [198, 24, 1.2], [246, 12, 1], [304, 24, 1.2], [310, 74, 1], [12, 66, 1], [128, 62, 1], [276, 60, 1]];
  // つきの じめんの くぼみ
  const pits = (l, c = '#9b978d', e = '#dbd7ca') => l.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y + 1}" rx="${r}" ry="${f1(r * 0.32)}" fill="${e}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * 0.3)}" fill="${c}"/>`).join('');

  // ---------- つきの うみ ----------
  add('mn-maria', '320 236', 'くろっぽいうみは、くぼみにくろいようがんがながれこんでかたまったところ。しろっぽいところはたかいとち', `${back('mn-maria-s', 236, SPACE)}${dots(STARS)}
    <path d="M0 122L14 104L28 112L46 92L64 106L78 100L98 128Q104 146 122 158Q176 180 226 156Q240 146 246 126L262 104L276 112L294 94L308 104L320 98V236H0Z" fill="#cfcabd"/>
    <path d="M46 92L64 106L60 124L50 112ZM14 104L28 112L26 126ZM78 100L98 128Q104 146 122 158L104 152Q84 134 78 100ZM262 104L276 112L272 128ZM294 94L308 104L306 124L298 112Z" fill="#a9a498"/>
    <path d="M0 236V168Q30 156 60 170T122 178Q176 198 232 176Q276 162 320 174V236Z" fill="#b3aea1"/>
    <path d="M103 138H242Q238 148 226 156Q176 180 122 158Q108 150 103 138Z" fill="#3f4048"/><path d="M103 138Q172 128 242 138Q172 148 103 138Z" fill="#5d5f69"/><path d="M128 138q12 -4 26 0M176 140q14 -4 30 0" stroke="#747681" stroke-width="2" fill="none" stroke-linecap="round"/>
    <g fill="#8f8a7e"><ellipse cx="34" cy="146" rx="9" ry="3"/><ellipse cx="288" cy="148" rx="10" ry="3.200"/><ellipse cx="66" cy="194" rx="7" ry="2.400"/></g>
    <path d="M62 62L150 134" stroke="#f0e2b0" stroke-width="2" stroke-dasharray="4 4"/>${glow(44, 46, 28)}${phase(44, 46, 30, 1, 0, GRY)}<circle cx="57" cy="43" r="11" stroke="#e9a35f" stroke-width="3" fill="none"/>
    <g class="lb"><path d="M206 60L190 137" stroke="${WHITE}" stroke-width="1.500"/><circle cx="190" cy="138" r="3.500" fill="${WHITE}"/><rect x="108" y="22" width="196" height="42" rx="13" fill="${WHITE}"/>${T(206, 40, 'くろい ようがんが', 13)}${T(206, 56, 'かたまった「うみ」', 13)}</g>
    ${tag(272, 84, 'たかい とち', 290, 110, 13)}${note(214, 'みずの うみ では ない', 14)}`);

  // ---------- つきの すな ----------
  const peb = (x0, x1, y0, y1, n) => { let d = ''; for (let i = 0; i < n; i++) { const x = x0 + ((i * 61.8) % 100) / 100 * (x1 - x0), y = y0 + ((i * i * 7.3 + i * 29 + 13) % 100) / 100 * (y1 - y0), r = 1.4 + (i * 7 % 5) * 0.7; d += `<path d="M${f1(x - r)} ${f1(y)}l${f1(r)} ${f1(-r)}l${f1(r)} ${f1(r * 0.8)}l${f1(-r * 0.6)} ${f1(r)}z" fill="${i % 3 ? '#b7a988' : '#f6efdb'}"/>`; } return d; };
  add('mn-regolith', '320 256', 'ひょうめんはこまかいすなやいしのくずにおおわれている。あたらしいうみでやく2メートル、ふるいたかいとちで20メートルほど', `${back('mn-regolith-s', 256, SPACE)}${dots(STARS)}
    <path d="M0 146H140Q156 144 164 118Q170 90 190 90H320V256H0Z" fill="#dccfae"/><path d="M0 146H140Q156 144 164 118Q170 90 190 90H320V95H192Q175 96 169 120Q160 150 142 151H0Z" fill="#f2e9d0"/>
    <path d="M0 155H146Q160 158 172 172Q182 180 198 180H320V256H0Z" fill="#a5a195"/><path d="M0 155H146Q156 157 164 164L150 256H0Z" fill="#55565f"/>
    <path d="M20 176l30 -6l24 10M86 196l30 -8l18 6M30 214l26 -4" stroke="#6e7079" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M190 200l30 -8l26 8M258 196l30 6l24 -8M200 226l24 -6" stroke="#bdb9ac" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${peb(186, 316, 102, 174, 46)}${peb(4, 140, 149, 153, 16)}
    <path d="M290 100V170" stroke="#c97f3e" stroke-width="4"/><path d="M283 103L290 92L297 103ZM283 167L290 178L297 167Z" fill="#c97f3e"/>
    <path d="M118 132V141M118 170V160" stroke="#e9a35f" stroke-width="4"/><path d="M111 137L118 146L125 137ZM111 164L118 155L125 164Z" fill="#e9a35f"/>
    ${tag(74, 104, 'あたらしい うみ', null, null, 13)}${tag(242, 66, 'ふるい たかい とち', null, null, 13)}${tag(62, 128, 'やく 2m', null, null, 14)}${tag(242, 134, 'やく 20m', null, null, 14)}
    ${tag(160, 234, 'うえの こまかい すなと いしの くず', 206, 164, 13)}`);

  // ---------- つきの でき かた ----------
  add('mn-impact', '320 248', 'やく45おくねんまえ、かせいくらいのてんたいがちきゅうにぶつかり、とびちったかけらがあつまってつきになったというせつがいちばんゆうりょく', `<defs><clipPath id="mn-impact-e"><circle cx="82" cy="124" r="54"/></clipPath></defs>${back('mn-impact-s', 248, SPACE)}${dots(STARS)}
    <circle cx="82" cy="124" r="62" fill="#f0a05a" opacity=".22"/><circle cx="82" cy="124" r="54" fill="#c9764a"/>
    <g clip-path="url(#mn-impact-e)"><path d="M28 96Q56 84 78 98T138 92V74H28ZM24 142Q54 128 86 144T140 136V152Q108 160 82 154T24 156Z" fill="#de935c"/><path d="M40 118q14 -7 28 0M88 122q16 -6 30 1M54 170q18 -6 34 0" stroke="#f6c878" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M98 72A54 54 0 0 1 98 176A66 66 0 0 0 98 72Z" transform="translate(6 8)" fill="#7a3f2c" opacity=".35"/><circle cx="122" cy="86" r="26" fill="#f4b867" opacity=".5"/><circle cx="122" cy="86" r="17" fill="#fbdc8a" opacity=".6"/></g>
    <path d="M192 14L158 40M206 32L168 56M176 6L146 30" stroke="#e9a08a" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <circle cx="140" cy="62" r="24" fill="#c9584a"/><path d="M118 54Q134 44 152 48L160 52Q146 58 120 64ZM124 80Q140 70 162 72Q150 86 140 86Q130 86 124 80Z" fill="#dd7c66"/>
    <path d="M122 84l-20 -12l12 12l-22 2l22 5l-9 14l16 -10l4 20l6 -20l17 10l-9 -15l20 -4l-20 -5z" fill="#fff2bd"/><circle cx="124" cy="85" r="7" fill="${WHITE}"/>
    <path d="M148 92Q206 92 246 128" stroke="#f0e2b0" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/><path d="M144 106Q190 122 238 150" stroke="#f0e2b0" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/>
    ${[[158, 104, 5, '#c9764a'], [170, 88, 4, '#d8a07a'], [180, 116, 5.5, '#a98c7c'], [196, 98, 4.5, '#b9a89a'], [202, 126, 4, '#c98a66'], [218, 110, 5, '#aaa69c'], [224, 136, 4, '#c4beb0'], [160, 126, 3.5, '#d8a07a'], [236, 124, 3.5, '#d9d4c6'], [184, 140, 3, '#aaa69c']].map(([x, y, r, c]) => `<path d="M${x - r} ${y}l${r * 0.7} ${-r}l${r} ${r * 0.3}l${r * 0.4} ${r}l${-r} ${r * 0.8}z" fill="${c}"/>`).join('')}
    ${glow(272, 146, 24)}${phase(272, 146, 24, 1, 0, GRY)}
    ${tag(82, 130, 'ちきゅう', null, null, 13)}${tag(246, 54, 'かせいくらいの ほし', 150, 60, 13)}${tag(272, 188, 'つき', null, null, 13)}${two(150, 220, 'やく 45おくねんまえ', '（いちばん ゆうりょくな せつ）', 206, 13.5)}`);

  // ---------- つきの ひると よる ----------
  const therm = (x, y, h, l, c) => `<rect x="${x - 9}" y="${y}" width="18" height="${h}" rx="9" fill="${WHITE}"/><circle cx="${x}" cy="${y + h}" r="14" fill="${WHITE}"/><path d="M${x} ${y + h - l}V${y + h}" stroke="${c}" stroke-width="8" stroke-linecap="round"/><circle cx="${x}" cy="${y + h}" r="9.500" fill="${c}"/><path d="M${x + 5} ${y + 12}h4M${x + 5} ${y + 24}h4M${x + 5} ${y + 36}h4M${x + 5} ${y + 48}h4M${x + 5} ${y + 60}h4" stroke="#8a8d92" stroke-width="1.500"/><circle cx="${x - 3}" cy="${y + h - 3}" r="2.500" fill="#fff" opacity=".5"/>`;
  add('mn-temp', '320 240', 'つきにはくうきがないので、ひるはやく107ど、よるはやくマイナス153どになる', `${bg(240, '#171c36')}<path d="M0 0H160V240H0Z" fill="#20274a"/>
    ${dots([[18, 78, 1], [94, 16, 1.2], [142, 40, 1], [182, 20, 1.6], [214, 46, 1.2], [246, 18, 1.4], [276, 42, 1.8], [304, 16, 1.2], [306, 74, 1.4], [186, 76, 1.2], [230, 80, 1.6]])}
    <circle cx="42" cy="40" r="38" fill="#ffe9a0" opacity=".2"/><circle cx="42" cy="40" r="28" fill="#ffe9a0" opacity=".45"/><circle cx="42" cy="40" r="19" fill="#fff6d2"/>
    <path d="M0 146L22 122L48 142L74 126L104 144L132 130L160 142V240H0Z" fill="#c4bdab"/><path d="M22 122L48 142L40 150L26 138ZM74 126L104 144L92 150L78 140ZM132 130L160 142V150L140 142Z" fill="#9a9384"/><path d="M0 154Q80 144 160 154V240H0Z" fill="#e4dbc2"/>
    <path d="M160 142L186 126L212 144L244 122L272 142L298 128L320 142V240H160Z" fill="#3b4163"/><path d="M160 154Q240 144 320 154V240H160Z" fill="#4d547a"/>
    ${pits([[28, 172, 15], [140, 166, 9], [124, 204, 13]], '#c1b699', '#f3ecd8')}${pits([[300, 170, 13], [178, 172, 10], [292, 206, 14]], '#3f4568', '#626a92')}
    ${shadow(64, 164, 22, 4, 0.22)}${shadow(224, 164, 22, 4, 0.3)}${therm(54, 74, 78, 66, '#d9584a')}${therm(214, 74, 78, 12, '#5f8fc0')}
    <path d="M22 98q-5 6 0 12t0 12M86 98q5 6 0 12t0 12" stroke="#f0a05a" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M254 98V122M243.600 104L264.400 116M243.600 116L264.400 104M180 104V120M173 108L187 116M173 116L187 108" stroke="#a9c9e6" stroke-width="3" stroke-linecap="round"/>
    ${two(80, 192, 'ひる', 'やく 107ど', 100, 14)}${two(240, 192, 'よる', 'やく −153ど', 108, 14)}<rect x="158" width="4" height="240" fill="${WHITE}"/>${note(223, 'くうきが ない から', 14)}`);

  // ---------- もようは おなじ ばしょ ----------
  add('mn-look-face', '320 230', 'まんげつのころと、はんげつのころのもようをくらべる。みえているがわのもようは、おなじばしょにある', `${back('mn-look-face-s', 230, [[0, '#1f2748'], [1, '#4a5a88']])}${dots([[14, 16, 1.2], [160, 22, 1.4], [152, 62, 1], [306, 16, 1.2], [168, 116, 1.2], [10, 128, 1], [312, 130, 1.2]])}
    <path d="M0 190Q46 168 92 184T190 180T320 178V230H0Z" fill="#2c4660"/>
    ${glow(82, 80, 48)}${phase(82, 80, 48, 1)}${glow(238, 80, 48)}${phase(238, 80, 48, 0.5, 180).replace(/<path d="M-14 -29.*?<path d="M0 -40/, m => m.replace(/^/, '<g transform="rotate(180)">').replace('<path d="M0 -40', '</g><path d="M0 -40'))}
    <circle cx="62" cy="58" r="20" stroke="#e08a3e" stroke-width="3.500" fill="none"/><circle cx="218" cy="58" r="20" stroke="#e08a3e" stroke-width="3.500" fill="none"/><path d="M82 48Q140 14 196 46" stroke="#f0b679" stroke-width="2.500" stroke-dasharray="2 6" stroke-linecap="round" fill="none"/>
    ${tag(82, 154, 'まんげつの ころ', null, null, 13)}${tag(238, 154, 'はんげつの ころ', null, null, 13)}${note(206, 'もようは おなじ ばしょ？', 14)}`);

  // ---------- たいようと ちきゅうと つき ----------
  // ひだりはんぶんが ひかる つき
  const lit = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${f1(r * 1.25)}" fill="#f4e6ae" opacity=".14"/><g transform="translate(${x} ${y}) scale(${+(r / 40).toFixed(3)})"><circle r="40" fill="#efe4bd"/><circle cx="-18" cy="-10" r="8" fill="#d3c394"/><circle cx="-10" cy="16" r="6" fill="#d3c394"/><circle cx="-26" cy="10" r="4" fill="#d3c394"/><path d="M0 -40.300A40.300 40.300 0 0 1 0 40.300Z" fill="#4a5070"/><circle cx="14" cy="-14" r="6" fill="#3f4562"/><circle cx="20" cy="12" r="8" fill="#3f4562"/></g>`;
  const big = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${f1(r * 1.55)}" fill="#f2b64f" opacity=".16"/><circle cx="${x}" cy="${y}" r="${f1(r * 1.25)}" fill="#f2b64f" opacity=".3"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f4c65c"/><circle cx="${f1(x - r * 0.2)}" cy="${f1(y - r * 0.2)}" r="${f1(r * 0.7)}" fill="#fbdc86"/>`;
  const rays = (x0, x1, ys) => `<path d="${ys.map(y => `M${x0} ${y}H${x1 - 6}`).join('')}" stroke="#f6d98a" stroke-width="2.500" stroke-dasharray="9 6" opacity=".75"/><path d="${ys.map(y => `M${x1 - 7} ${y - 5}L${x1} ${y}L${x1 - 7} ${y + 5}Z`).join('')}" fill="#f6d98a"/>`;
  add('mn-half-lit', '320 226', 'つきはいつもはんぶんがたいようにてらされている', `${back('mn-half-lit-s', 226, SPACE)}${dots(STARS)}${dots([[170, 178, 1], [296, 170, 1.2], [110, 186, 1]])}
    ${big(44, 98, 36)}${rays(104, 160, [62, 86, 110, 134])}${lit(226, 98, 52)}${tag(48, 162, 'たいよう', null, null, 13)}${note(202, 'たいようの がわが いつも はんぶん ひかる', 13)}`);

  const RS = 66, EX = 152, EY = 112, PX = 186;
  const stage = (id, ex = EX) => `${back(id + '-s', 236, SPACE)}${dots([[60, 22, 1.2], [104, 16, 1], [190, 18, 1.2], [306, 128, 1], [290, 168, 1.2], [62, 176, 1], [262, 190, 1], [100, 190, 1.2], [14, 190, 1]])}${big(8, EY, 34)}${rays(58, ex - 56, [EY - 44, EY + 44])}<circle cx="${ex}" cy="${EY}" r="${RS}" stroke="#aeb7dc" stroke-width="2.200" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/>${earth(ex, EY, 21, 1)}`;
  const sight = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#8fd0c0" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="5 5"/>`;
  // ちきゅうから みえる かたち
  const seen = (k, rot) => `<rect x="226" y="8" width="86" height="80" rx="14" fill="#141933" opacity=".8"/>${k ? glow(269, 38, 20) : ''}${phase(269, 38, 20, k || 0.001, rot, YEL, '#4a5070')}<g class="lb">${T(269, 79, 'みえる かたち', 12, '#fdf3cf')}</g>`;
  add('mn-phase-angle', '320 236', 'たいよう・ちきゅう・つきのならびかたで、ちきゅうからみえるひかっためんのわりあいがかわる', `${stage('mn-phase-angle', PX)}
    ${sight(PX - 26, EY, PX - RS + 16, EY)}${sight(PX + 26, EY, PX + RS - 16, EY)}${sight(PX, EY - 26, PX, EY - RS + 16)}${sight(PX, EY + 26, PX, EY + RS - 16)}
    ${lit(PX - RS, EY, 17)}${lit(PX + RS, EY, 17)}${lit(PX, EY - RS, 17)}${lit(PX, EY + RS, 17)}
    ${[[45, 0], [135, 0], [225, 0], [315, 0]].map(([a]) => { const t = a * Math.PI / 180; return `<path transform="translate(${f1(PX + Math.cos(t) * RS)} ${f1(EY + Math.sin(t) * RS)}) rotate(${a})" d="M0 -7L6 5H-6Z" fill="#e9a35f"/>`; }).join('')}
    ${note(214, 'ならびかたで みえる ところが かわる', 13.5)}`);
  add('mn-new', '320 236', 'つきがたいようとおなじほうこうにあると、ひかったがわがちきゅうのはんたいをむくのでみえない（しんげつ）', `${stage('mn-new')}${sight(EX - 26, EY, EX - RS + 18, EY)}${lit(EX - RS, EY, 15)}${seen(0, 0)}${note(214, 'おなじ ほうこう → しんげつ', 14)}`);
  add('mn-quarter', '320 236', 'たいようとちょっかくのほうこうにあると、ひかったがわのはんぶんがみえる（はんげつ）', `${stage('mn-quarter')}${sight(EX, EY + 26, EX, EY + RS - 18)}${sight(EX - 26, EY, 60, EY)}<path d="M${EX - 32} ${EY}V${EY + 32}H${EX}" stroke="#e9a35f" stroke-width="3" fill="none" stroke-linejoin="round"/>${lit(EX, EY + RS, 15)}${seen(0.5, 0)}${note(214, 'ちょっかく → はんげつ', 14)}`);
  add('mn-full', '320 236', 'たいようとはんたいのほうこうにあると、ひかったがわがまるごとみえる（まんげつ）', `${stage('mn-full')}${sight(EX + 26, EY, EX + RS - 18, EY)}${lit(EX + RS, EY, 15)}${seen(1, 0)}${note(214, 'はんたい → まんげつ', 14)}`);
})();
