// 場面の図：ポリぶくろの つくりかた（つぶす・きる・フロストライン・ブローひ・マチ）と、ポリエチレンの ぐうぜん
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, plant, person, add } = window.AHA_SCENE;
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const FOLD = '#4f7fa8', SEAL = '#c9634e';
  // 工場：壁のパネルと床
  const plantRoom = (h, y, wall = '#dfe6e3', line = '#d1dad6', floor = '#a9b3ae', edge = '#c4ccc7') => `${bg(h, wall)}<path d="M0 ${y * 0.36}H320M0 ${y * 0.7}H320M84 0V${y}M236 0V${y}" stroke="${line}" stroke-width="3"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y}" width="320" height="5" fill="${edge}"/>`;
  // ふくらんだ つつ。口の半分 n、つつの半分 r、ys より上はまっすぐ
  const side = (cx, yb, n, r, ys, s) => `C${cx + s * n} ${yb - (yb - ys) * 0.5} ${cx + s * r} ${ys + (yb - ys) * 0.5} ${cx + s * r} ${ys}`;
  const bubPath = (cx, yb, n, r, ys, yt) => `M${cx - n} ${yb}${side(cx, yb, n, r, ys, -1)}V${yt}H${cx + r}V${ys}C${cx + r} ${ys + (yb - ys) * 0.5} ${cx + n} ${yb - (yb - ys) * 0.5} ${cx + n} ${yb}Q${cx} ${yb + 5} ${cx - n} ${yb}Z`;
  const bub = (cx, yb, n, r, ys, yt, o = 0.72, he = ys - 4) => `<path d="${bubPath(cx, yb, n, r, ys, yt)}" fill="#fbfdfb" opacity="${o}"/><path d="M${cx + n} ${yb}${side(cx, yb, n, r, ys, 1)}V${yt}H${cx + r * 0.74}V${ys}C${cx + r * 0.74} ${ys + (yb - ys) * 0.5} ${cx + n * 0.6} ${yb - (yb - ys) * 0.5} ${cx + n * 0.6} ${yb + 2}Z" fill="#a9c3c9" opacity=".55"/><path d="M${cx - r * 0.78} ${he}V${yt + 12}" stroke="#fff" stroke-width="4.500" stroke-linecap="round" opacity=".9"/>`;
  // わっかの口（ダイ）
  const die = (cx, y, r, h) => `<path d="M${cx - r - 7} ${y + 4}H${cx + r + 7}V${y + h}H${cx - r - 7}Z" fill="#7b8e98"/><path d="M${cx + r * 0.5} ${y + 4}H${cx + r + 7}V${y + h}H${cx + r * 0.5}Z" fill="#5d6c75"/><ellipse cx="${cx}" cy="${y + 2}" rx="${r + 9}" ry="${(r * 0.2 + 4).toFixed(1)}" fill="#a9b9c0"/><ellipse cx="${cx}" cy="${y}" rx="${r + 3}" ry="${(r * 0.2 + 1.5).toFixed(1)}" fill="#e8a14f"/><ellipse cx="${cx}" cy="${y}" rx="${r - 3}" ry="${(r * 0.2 - 0.8).toFixed(1)}" fill="#4a4f52"/>`;
  const roller = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5d6c75"/><circle cx="${x - r * 0.12}" cy="${y - r * 0.12}" r="${r * 0.78}" fill="#7b8e98"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.28}" r="${r * 0.4}" fill="#a9b9c0"/><circle cx="${x}" cy="${y}" r="${r * 0.16}" fill="#3a3f42"/>`;
  const roll = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f7faf8"/><path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Q${x + r * 0.8} ${y + r * 0.4} ${x} ${y - r}Z" fill="#c3d3d4"/>${[0.78, 0.56, 0.36].map(k => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="none" stroke="#c3d3d4" stroke-width="1.500"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * 0.25}" fill="#b0835a"/><circle cx="${x}" cy="${y}" r="${r * 0.1}" fill="#6b4a35"/>`;
  // たいらな レジぶくろ
  const bagPath = (x, y, w, h) => { const a = w * 0.25, d = h * 0.36; return `M${x} ${y + h}V${y + 3}q0 -3 3 -3H${x + a}V${y + d * 0.5}Q${x + a} ${y + d} ${x + w / 2} ${y + d}Q${x + w - a} ${y + d} ${x + w - a} ${y + d * 0.5}V${y}H${x + w - 3}q3 0 3 3V${y + h}Z`; };
  const bag = (x, y, w, h, o = 0.96) => `<path d="${bagPath(x, y, w, h)}" fill="#fbfdfb" opacity="${o}"/><path d="M${x + w - w * 0.12} ${y}H${x + w - 3}q3 0 3 3V${y + h}H${x + w - w * 0.16}Z" fill="#c3d3d4" opacity=".85"/><path d="M${x + w * 0.2} ${y + h * 0.5}Q${x + w * 0.24} ${y + h * 0.65} ${x + w * 0.2} ${y + h * 0.86}M${x + w * 0.6} ${y + h * 0.5}Q${x + w * 0.56} ${y + h * 0.65} ${x + w * 0.62} ${y + h * 0.8}" stroke="#dbe5e5" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const line = (d, c, w = 4) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // たっている 筒
  const tube = (x, y, r, h) => `<path d="M${x - r} ${y}V${y + h}A${r} ${r * 0.28} 0 0 0 ${x + r} ${y + h}V${y}Z" fill="#fbfdfb" opacity=".8"/><path d="M${x + r * 0.5} ${y}V${y + h + r * 0.24}Q${x + r} ${y + h + r * 0.2} ${x + r} ${y + h}V${y}Z" fill="#a9c3c9" opacity=".7"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.28}" fill="#b4cbd0"/><path d="M${x - r} ${y}A${r} ${r * 0.28} 0 0 0 ${x + r} ${y}" stroke="#fff" stroke-width="2" fill="none"/><path d="M${x - r * 0.65} ${y + 20}V${y + h - 12}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  const lens = (x, y, r, rot, c = '#6b4a35') => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 ${r}V${r + 26}" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle r="${r}" fill="#dff0f5" opacity=".82"/><circle r="${r}" fill="none" stroke="#e5b844" stroke-width="4"/></g><path d="M${x - r * 0.6} ${y - r * 0.2}Q${x - r * 0.5} ${y - r * 0.6} ${x - r * 0.1} ${y - r * 0.65}" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>`;

  // ---------- つぶして まきとる ----------
  add('pbag-step-nip', '320 236', 'うえのニップロールでつつをはさんでつぶし、なかのくうきをしめだしてまきとる', `
    ${plantRoom(236, 206)}
    <path d="M20 0V206M196 0V206" stroke="#8d9ca4" stroke-width="6"/><path d="M17 62H199" stroke="#7b8e98" stroke-width="7"/>
    <path d="M107 62C104 92 44 100 44 150V236H170V150C170 100 110 92 107 62Z" fill="#fbfdfb" opacity=".8"/><path d="M107 62C110 92 170 100 170 150V236H142V150C142 108 108 96 107 62Z" fill="#a9c3c9" opacity=".6"/><path d="M58 218V152Q59 134 72 122" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M94 88L38 126M120 88L176 126" stroke="#b0835a" stroke-width="6" stroke-linecap="round"/>
    ${arrow(107, 160, 180, 26, '#6fa9ca', 9)}${arrow(84, 178, 200, 18, '#8fc0dc', 7)}${arrow(130, 178, 160, 18, '#8fc0dc', 7)}
    <path d="M107 66V40Q107 20 127 20H262Q281 20 281 40V152" stroke="#f7fbfa" stroke-width="6" fill="none"/><path d="M127 23H262Q278 23 278 40V152" stroke="#a9c3c9" stroke-width="1.500" fill="none"/>
    ${roller(84, 62, 21)}${roller(130, 62, 21)}${roller(262, 38, 15)}
    <path d="M241 152L222 214M241 152L260 214" stroke="#6f7f88" stroke-width="8"/>${roll(241, 152, 40)}
    ${line('M73 72A15 15 0 0 0 96 71', WHITE, 2.4)}<path d="M99 65L100 75L91 71Z" fill="${WHITE}"/>${line('M141 72A15 15 0 0 1 118 71', WHITE, 2.4)}<path d="M115 65L114 75L123 71Z" fill="${WHITE}"/>
    ${arrow(300, 104, 180, 28, '#e09d62', 7)}
    ${tag(60, 22, 'ニップロール', 80, 52)}${tag(186, 44, 'ぺちゃんこ', 158, 21)}${tag(241, 220, 'まきとる', 241, 178)}`);

  // ---------- つつから ふくろへ ----------
  add('bag-from-tube', '320 252', 'つつをぺちゃんこにして、よこはおりめのまま、そこをあたためてくっつけ、きりはなすとふくろになる', `
    ${plantRoom(252, 216, '#cddcd8', '#c0d1cc')}
    ${shadow(42, 201, 34, 5)}<path d="M4 198H172V206H4Z" fill="#8d9ca4"/><path d="M4 198H172V201H4Z" fill="#b7c3c8"/><path d="M14 206V226M160 206V226" stroke="#6f7f88" stroke-width="7"/>
    ${tube(42, 56, 26, 134)}${arrow(86, 122, 90, 12)}
    <path d="M92 48H160V198H92Z" fill="#fbfdfb" opacity=".93"/><path d="M146 48H160V198H140Z" fill="#c3d3d4" opacity=".7"/>${line('M93 50V196M159 50V196', FOLD)}${arrow(180, 122, 90, 12)}
    <path d="M196 38H282V108H196Z" fill="#fbfdfb" opacity=".93"/><path d="M268 38H282V108H262Z" fill="#c3d3d4" opacity=".7"/>${line('M197 40V104M281 40V104', FOLD, 3)}
    <rect x="188" y="88" width="102" height="13" rx="3" fill="#6f7f88"/><rect x="188" y="88" width="102" height="4" rx="2" fill="#a9b9c0"/><path d="M184 105H294" stroke="#f0b46a" stroke-width="9" opacity=".5"/>${line('M197 105H281', SEAL, 5)}
    <path d="M190 119H288" stroke="${INK}" stroke-width="1.600" stroke-dasharray="5 4"/><path d="M286 113H300L308 109V127L300 124Z" fill="#5d6c75"/><path d="M274 119L288 113H301V124H286Z" fill="#dfe6e8"/><path d="M274 119L286 124H301V120Z" fill="#a9b9c0"/>
    <g transform="translate(-7 1) rotate(-3 240 160)"><path d="M198 129H280V178H198Z" fill="#fbfdfb"/><path d="M266 129H280V178H260Z" fill="#c3d3d4" opacity=".7"/>${line('M199 131V176M279 131V176', FOLD, 3)}${line('M199 177H279', SEAL, 5)}</g>
    ${R(4, i => `<path d="M${194 + (i % 2) * 5} ${214 - i * 5}H${280 + (i % 2) * 5}V${218 - i * 5}H${194 + (i % 2) * 5}Z" fill="${i % 2 ? '#fbfdfb' : '#d5e0e0'}"/><path d="M${194 + (i % 2) * 5} ${216 - i * 5}h5" stroke="${SEAL}" stroke-width="3"/>`)}<path d="M184 218H296L292 226H188Z" fill="#b0835a"/>
    ${tag(42, 22, 'つつ')}${tag(126, 22, 'ぺちゃんこ')}${tag(243, 22, 'そこを くっつけて きる', null, null, 11.5)}
    ${tag(82, 237, 'よこは おりめ', 93, 178)}${tag(296, 146, 'きる', 292, 121, 11.5)}${tag(240, 239, 'ふくろが つぎつぎ')}`);

  // ---------- よこは おりめ、そこは すじ 1ぽん ----------
  add('pbag-side-fold', '320 226', 'つつのままつくるので、ふくろのひだりみぎはおりめで、つなぎめがない。そこのすじはよこにいっぽん', `
    ${bg(226, '#79aab0')}<path d="M0 0H320V52H0Z" fill="#6c9da4"/><rect y="186" width="320" height="40" fill="#c49a6c"/><rect y="186" width="320" height="5" fill="#e0bb8d"/>
    ${shadow(66, 193, 46, 6)}${tube(66, 52, 38, 130)}${arrow(140, 118, 90, 20, '#f0c98f', 9)}
    <rect x="150" y="26" width="152" height="6" rx="3" fill="#8a6449"/><path d="M185 32v8q0 5 5 5M267 32v8q0 5 -5 5" stroke="#5d6c75" stroke-width="3" fill="none"/>
    ${bag(170, 42, 112, 136)}${line('M171 46V174M281 46V174', FOLD, 4.5)}${line('M172 172H280', SEAL, 5)}
    ${tag(66, 208, 'つつ')}${tag(179, 208, 'おりめ', 171, 150)}${tag(280, 208, 'おりめ', 281, 150)}${T(228, 164, 'すじ 1ぽん', 13, '#a3432f', 'middle', 700)}`);

  // ---------- フロストライン ----------
  add('pbag-frost-line', '320 256', 'ダイからでたばかりのつつはとうめい。ひえてけっしょうになるとしろくくもる。そのさかいめがフロストライン', `
    ${plantRoom(256, 224, '#a9c4c8', '#9cb9be', '#87979a', '#a5b3b5')}
    <path d="M0 150H320" stroke="#7199a0" stroke-width="12"/><path d="M0 147H320" stroke="#8cb0b6" stroke-width="3"/><path d="M0 190H320" stroke="#c98f5c" stroke-width="8"/><path d="M0 188H320" stroke="#deb082" stroke-width="2.500"/>
    ${die(160, 218, 26, 38)}
    <path d="${bubPath(160, 218, 26, 62, 122, 104)}" fill="#e7f4f6" opacity=".34"/><path d="M134 218C134 198 119 184 109 168Q160 184 211 168C201 184 186 198 186 218Q160 223 134 218Z" fill="#f0b46a" opacity=".34"/>
    <path d="M98 0H222V108Q160 126 98 108Z" fill="#f8fbfa"/><path d="M196 0H222V108Q211 112 196 114Z" fill="#c3d3d4"/><path d="M98 96V108Q160 126 222 108V96Q160 112 98 96Z" fill="#fff" opacity=".6"/>
    <path d="M113 14V92" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M106 128Q109 156 122 176" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".9"/><path d="M222 122C222 170 186 170 186 218" stroke="#e7f4f6" stroke-width="2" fill="none"/><path d="M98 122C98 170 134 170 134 218" stroke="#e7f4f6" stroke-width="2" fill="none"/>
    <path d="M96 108Q160 127 224 108" stroke="${SEAL}" stroke-width="3.500" stroke-dasharray="8 4" fill="none"/>
    ${arrow(160, 34, 0, 34, '#e09d62', 9)}
    ${arrow(116, 210, 80, 20, '#e4f2f8', 6)}${arrow(204, 210, 280, 20, '#e4f2f8', 6)}
    ${tag(54, 84, 'かたまった', 108, 72)}${tag(50, 204, 'とけている', 140, 194)}${tag(270, 50, 'しろく くもる', 210, 62, 11.5)}${tag(262, 172, 'とうめい', 196, 160)}${tag(262, 112, 'フロストライン', 218, 110)}`);

  // ---------- みやすい・みえにくい ----------
  {
    const b = (cx, haze) => `${die(cx, 196, 14, 30)}<path d="${bubPath(cx, 196, 14, 46, 124, 0)}" fill="#dff0f3" opacity=".32"/><path d="M${cx - 46} 0H${cx + 46}V92Q${cx} 104 ${cx - 46} 92Z" fill="#fbfdfb" opacity="${haze}"/><path d="M${cx + 28} 0H${cx + 46}V124C${cx + 46} 160 ${cx + 14} 160 ${cx + 14} 196H${cx + 8}C${cx + 8} 160 ${cx + 28} 160 ${cx + 28} 124Z" fill="#8fb0b8" opacity=".5"/><path d="M${cx - 35} 52V122" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/><path d="M${cx - 48} 92Q${cx} 105 ${cx + 48} 92" stroke="#d9634a" stroke-width="3.500" stroke-dasharray="7 4" fill="none" opacity="${haze > 0.5 ? 1 : 0.35}"/>`;
    add('pbag-frost-ld', '320 244', 'こうみつどはくもりがよくみえるが、こうあつほうのていみつどはとうめいさがあまりかわらずみえにくい', `
    ${plantRoom(244, 206, '#5f8a94', '#557f89', '#84938f', '#a3b0ab')}
    ${b(76, 0.94)}${b(244, 0.1)}
    ${shadow(160, 229, 22, 4)}${person(160, 228, 1.55, { top: '#e5b844', bottom: '#4f6f8c', mouth: 'M-1.500 -27H1.500', arm: `<path d="M-6 -21.500L-13 -26" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-27" r="1.900" fill="#f3cfae"/><path d="M6 -21.500L10 -16L6.500 -24" stroke="#e5b844" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="6.500" cy="-25" r="1.900" fill="#f3cfae"/>` })}<path d="M146.500 176Q146 162.500 160 162.500T173.500 176Z" fill="#f4f1e6"/><path d="M143 175.500H177" stroke="#d9d3c2" stroke-width="3" stroke-linecap="round"/>
    ${T(182, 164, '？', 18, WHITE, 'middle', 700)}
    ${tag(76, 24, 'みやすい')}${tag(244, 24, 'みえにくい')}${tag(76, 230, 'こうみつど')}${tag(244, 230, 'ていみつど')}`);
  }

  // ---------- ブローひ ----------
  add('pbag-blow-ratio', '320 248', 'つつのふとさがダイのくちのなんばいになったかをブローひという', `
    ${plantRoom(248, 212, '#e9dcc6', '#dfd0b7', '#b7a88f', '#d0c2a9')}
    ${die(160, 206, 30, 42)}<path d="${bubPath(160, 206, 30, 90, 112, 0)}" fill="#8dbfca" opacity=".45"/>${bub(160, 206, 30, 90, 112, 0, 0.5)}
    <path d="M70 66V84M250 66V84" stroke="${FOLD}" stroke-width="2.500"/><path d="M80 75H240" stroke="${FOLD}" stroke-width="5"/><path d="M71 75L84 67V83ZM249 75L236 67V83Z" fill="${FOLD}"/>
    ${R(3, i => `<path d="M${74 + i * 60} 94H${126 + i * 60}" stroke="${SEAL}" stroke-width="5" stroke-dasharray="7 4.250" opacity=".75"/>`)}<path d="M130 88V100M190 88V100" stroke="${SEAL}" stroke-width="2"/>
    <path d="M138 206H182" stroke="${SEAL}" stroke-width="5"/><path d="M130 206L142 198V214ZM190 206L178 198V214Z" fill="${SEAL}"/>
    ${tag(160, 50, 'つつの ふとさ')}${T(160, 134, 'ブローひ ＝', 14, '#2f5a66', 'middle', 700)}${T(160, 154, 'なんばい？', 14, '#2f5a66', 'middle', 700)}
    ${tag(254, 180, 'ダイの くち', 184, 205)}
    ${shadow(46, 234, 18, 3)}${person(46, 233, 1.45, { top: '#5f9f7f', bottom: '#5a5f70', long: true, hair: '#6b4a35' })}`);

  // ---------- ひくいみつどと たかいみつど ----------
  add('pbag-blow-ld-hd', '320 250', 'ていみつどはブローひ1.5から2.5、こうみつどは3から5でつくるのがふつう', `
    ${plantRoom(250, 210, '#7fa39a', '#749990', '#8f9b92', '#aeb9b0')}
    ${die(62, 204, 20, 34)}${bub(62, 204, 20, 40, 142, 0, 0.62, 50)}
    ${die(218, 204, 20, 34)}<path d="M198 204V180C198 146 138 146 138 104V0H298V104C298 146 238 146 238 180V204Q218 209 198 204Z" fill="#fbfdfb" opacity=".86"/><path d="M238 204V180C238 146 298 146 298 104V0H276V104C276 146 230 146 230 180V206Z" fill="#a9c3c9" opacity=".6"/><path d="M154 102V14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M27 128H97" stroke="${FOLD}" stroke-width="3"/><path d="M22 128L31 122V134ZM102 128L93 122V134Z" fill="${FOLD}"/><path d="M143 100H293" stroke="${FOLD}" stroke-width="3"/><path d="M138 100L147 94V106ZM298 100L289 94V106Z" fill="${FOLD}"/>
    <path d="M42 204H82M198 204H238" stroke="${SEAL}" stroke-width="4.500"/>
    ${T(61, 78, '1.5〜2.5', 14.5, '#2f5a7c', 'middle', 700)}${T(61, 98, 'ばい', 14, '#2f5a7c', 'middle', 700)}${T(218, 58, '3〜5', 20, '#2f5a7c', 'middle', 700)}${T(218, 79, 'ばい', 14, '#2f5a7c', 'middle', 700)}
    ${tag(62, 232, 'ていみつど')}${tag(218, 232, 'こうみつど')}`);

  // ---------- ブローひが ちいさいと ----------
  add('pbag-blow-small', '320 236', 'ブローひがちいさいと、ふくろはたてにさけやすく、ひだりみぎのおりめもよわくなる', `
    ${room(236, 196, '#ead6c6', '#b98d61')}
    <path d="M10 0H112V160Q112 168 104 168H10Z" fill="#cfdcd9"/><path d="M10 0V168" stroke="#cfdcd9" stroke-width="20"/>${die(56, 142, 14, 26)}${bub(56, 142, 14, 22, 108, 0, 0.8)}
    <g transform="translate(-24 0)"><rect x="142" y="26" width="124" height="6" rx="3" fill="#8a6449"/><path d="M164 32v8q0 5 5 5M242 32v8q0 5 -5 5" stroke="#5d6c75" stroke-width="3" fill="none"/>
    ${bag(150, 42, 108, 134)}
    ${line('M151 46V172M257 46V172', FOLD, 3)}<path d="M151 94l5 4l-6 4l6 5l-5 4M257 94l-5 4l6 4l-6 5l5 4" stroke="${WHITE}" stroke-width="3" fill="none"/><path d="M151 94l5 4l-6 4l6 5l-5 4M257 94l-5 4l6 4l-6 5l5 4" stroke="${SEAL}" stroke-width="1.500" fill="none"/>
    <path d="M206 91L200 112L203 130L197 150L201 176H215L212 152L216 131L210 112Z" fill="#d9b9a5"/><path d="M206 91L200 112L203 130L197 150L201 176" stroke="${SEAL}" stroke-width="2" fill="none"/><path d="M206 91L210 112L216 131L212 152L215 176" stroke="#c3d3d4" stroke-width="2.500" fill="none"/>
    ${arrow(204, 82, 180, 26, SEAL, 6)}</g>
    ${tag(84, 214, 'ブローひが ちいさいと')}${tag(232, 214, 'たてに さけやすい', 183, 148)}${tag(280, 128, 'おりめも', 234, 103)}${tag(280, 150, 'よわい')}`);

  // ---------- マチを うえから ----------
  add('pbag-gusset', '320 226', 'レジぶくろのひだりみぎにはうちがわにおりこんだマチがある。うえからみると、ものをいれるとマチがひろがってあつみがでる', `
    ${bg(226, '#cfa87b')}<path d="M0 56H320M0 112H320M0 168H320" stroke="#c0976a" stroke-width="2"/><path d="M40 80q30 -6 60 0M210 184q34 5 70 0" stroke="#c0976a" stroke-width="1.500" fill="none"/>
    <path d="M18 116H128V124H18Z" fill="#7a5a3c" opacity=".25"/>
    <path d="M18 98H126V118H18L48 108Z" fill="#fbfdfb"/><path d="M18 98L48 108L18 118ZM126 98L96 108L126 118Z" fill="#cfa87b"/><path d="M18 98H126M18 118H126" stroke="#fbfdfb" stroke-width="4.500" stroke-linecap="round"/><path d="M52 108H92" stroke="#d5e0e0" stroke-width="3" stroke-linecap="round"/>
    ${line('M18 98L48 108L18 118M126 98L96 108L126 118', FOLD, 4.500)}
    ${arrow(166, 108, 90, 20, '#fbead3', 9)}
    <path d="M186 82H302V148H186Z" fill="#7a5a3c" opacity=".25"/><rect x="184" y="78" width="112" height="60" fill="#a9bcc0"/><path d="M184 78H296V88H184Z" fill="#8ea5aa"/>
    <rect x="190" y="84" width="34" height="48" rx="2" fill="#6a98bd"/><path d="M190 108H224" stroke="#fffdf8" stroke-width="8"/><path d="M190 84H224V90H190Z" fill="#93b8d5"/>
    <circle cx="243" cy="98" r="15" fill="#c9634e"/><circle cx="239" cy="94" r="7" fill="#d98472"/><path d="M243 98q1 -7 5 -8" stroke="#6b4a35" stroke-width="2.500" fill="none"/><circle cx="246" cy="124" r="11" fill="#e5b844"/><circle cx="243" cy="121" r="5" fill="#f2d57e"/><rect x="263" y="84" width="27" height="47" rx="10" fill="#c98f5c"/><path d="M268 95l15 -4M268 107l15 -4M268 119l15 -4" stroke="#e8c08f" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M184 78H296M184 138H296" stroke="#fbfdfb" stroke-width="5" stroke-linecap="round"/>${line('M184 78V138M296 78V138', FOLD, 5.500)}
    ${tag(160, 28, 'マチ（ガゼット）を うえから みると', null, null, 13)}${tag(72, 150, 'たたんだ とき')}${tag(240, 166, 'いれると ひろがる')}${tag(118, 198, 'あおい ところが マチ')}
    <path d="M34 198H16" stroke="${FOLD}" stroke-width="6" stroke-linecap="round"/>`);

  // ---------- いたで おしこむ ----------
  add('pbag-gusset-board', '320 252', 'ふくらんだつつがあがっていくとちゅうで、ひだりみぎからいたでおしこんでマチをおる', `
    ${plantRoom(252, 230, '#d3dde4', '#c5d1da')}
    <path d="M22 0V230M298 0V230" stroke="#8d9ca4" stroke-width="7"/>
    <path d="M88 252V170C88 146 116 140 116 112V28H204V112C204 140 232 146 232 170V252Z" fill="#fbfdfb" opacity=".88"/><path d="M204 28V112C204 140 232 146 232 170V252H208V172C208 150 188 140 188 112V28Z" fill="#a9c3c9" opacity=".5"/><path d="M102 240V174" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M116 112C116 128 108 135 101 143L138 112V28H116ZM204 112C204 128 212 135 219 143L182 112V28H204Z" fill="#8fb4d3" opacity=".5"/>${line('M138 108V34M182 108V34', FOLD, 3)}
    <path d="M36 82L138 106V114L36 128Z" fill="#e09d62"/><path d="M36 118L138 110V114L36 128Z" fill="#b9743c"/><path d="M36 82L138 106L36 90Z" fill="#f0b98a"/><path d="M284 82L182 106V114L284 128Z" fill="#d18d52"/><path d="M284 118L182 110V114L284 128Z" fill="#a96834"/><path d="M284 82L182 106L284 90Z" fill="#e8ab76"/>
    <path d="M20 98H38V112H20ZM282 98H300V112H282Z" fill="#5d6c75"/>
    <rect x="104" y="6" width="112" height="24" rx="12" fill="#5d6c75"/><rect x="108" y="8" width="104" height="9" rx="4.500" fill="#93a1a7"/>
    ${arrow(82, 68, 100, 28, SEAL, 7)}${arrow(238, 68, 260, 28, SEAL, 7)}${arrow(160, 142, 0, 60, '#e09d62', 10)}
    ${tag(56, 158, 'いた', 62, 106)}${tag(264, 158, 'いた', 258, 106)}`);

  // ---------- Tシャツの かたち ----------
  add('tshirt-bag', '320 246', 'ぺちゃんこのつつのうえをとじて、まんなかをくりぬくと、のこったところがもちてになる。Tシャツのかたちのレジぶくろ', `
    ${bg(246, '#b98d61')}<path d="M0 214H320" stroke="#a67c52" stroke-width="2"/><rect x="8" y="34" width="304" height="176" rx="8" fill="#4f8478"/><rect x="8" y="34" width="304" height="170" rx="8" fill="#5f9688"/><path d="M8 76H312M8 119H312M8 162H312M58 34V204M108 34V204M158 34V204M208 34V204M258 34V204" stroke="#72a698" stroke-width="1"/>
    <path d="M28 56H138V198H28Z" fill="#3c6a5f" opacity=".5"/><rect x="24" y="52" width="110" height="140" fill="#fbfdfb"/><path d="M118 52H134V192H114Z" fill="#c3d3d4" opacity=".7"/><path d="M38 58V188M120 58V188" stroke="#a9c3c9" stroke-width="1.600" stroke-dasharray="5 4"/>
    <path d="M51.500 52V77Q51.500 102 79 102T106.500 77V52Z" fill="#cbbfe2"/><path d="M51.500 55V77Q51.500 102 79 102T106.500 77V55" stroke="#7a63aa" stroke-width="2.500" stroke-dasharray="6 4" fill="none"/>
    ${line('M26 54H132M26 189H132', SEAL, 5)}
    ${arrow(172, 124, 90, 20, '#fbead3', 9)}
    <path d="${bagPath(188, 56, 110, 140)}" fill="#3c6a5f" opacity=".5"/>${bag(184, 52, 110, 140, 1)}${line('M186 54H210M268 54H292M186 189H292', SEAL, 5)}
    ${tag(79, 18, 'くりぬく', 79, 78)}${tag(82, 228, 'うえと したを とじる', 60, 190)}
    ${tag(196, 18, 'もちて', 198, 70)}${tag(282, 18, 'もちて', 280, 70)}${tag(239, 228, 'Tシャツの かたち')}`);

  // ---------- おりめを かぞえよう ----------
  add('pbag-look-fold', '320 238', 'レジぶくろをたいらにおき、ひだりみぎのおりめとそこのすじをみる。マチのおりめはなんぼんか', `
    ${bg(238, '#d8b78c')}<path d="M0 58H320M0 118H320M0 178H320" stroke="#c9a577" stroke-width="2"/><path d="M200 26q44 -6 96 2M8 210q26 5 40 0" stroke="#c9a577" stroke-width="1.500" fill="none"/>
    <path d="${bagPath(50, 26, 128, 168)}" fill="#8a6440" opacity=".28"/>${bag(44, 20, 128, 168, 1)}${line('M45 24V184M171 24V184', FOLD, 4)}${line('M47 181H169', SEAL, 5)}
    <path d="M320 212L246 160Q238 153 230 158Q222 166 232 174L292 238H320Z" fill="#f3cfae"/><path d="M320 226L240 172Q234 172 232 174L292 238H320Z" fill="#e3b48e"/><path d="M276 238L320 192V238Z" fill="#6a98bd"/>
    ${lens(184, 114, 31, -48)}<path d="M171 86V142" stroke="${FOLD}" stroke-width="8" opacity=".85"/><path d="M222 144Q234 138 240 148T232 168Q222 166 220 158Z" fill="#f3cfae"/>${T(192, 124, '？', 26, '#a3432f', 'middle', 700)}
    ${tag(254, 62, 'おりめは')}${tag(262, 86, 'なんぼん？', null, null, 13)}${tag(108, 216, 'そこの すじ', 108, 181)}`);

  // ---------- マチ あり・なし ----------
  add('pbag-look-gusset', '320 236', 'ゴミぶくろやロールのふくろのひだりみぎもみて、マチがあるふくろとないふくろをくらべる', `
    ${room(236, 176, '#dfe7d8', '#c9a27c')}<path d="M0 40H320M0 86H320M0 132H320M64 0V172M160 0V172M256 0V172" stroke="#d1dbc9" stroke-width="2"/>
    ${shadow(74, 194, 60, 7)}
    <path d="M22 192V66Q22 40 34 34H50V60Q52 84 73 84T96 60V34H108V192Z" fill="#fbfdfb"/><path d="M108 34L118 46L126 36V182L108 192Z" fill="${FOLD}"/><path d="M108 34L118 46V150L108 192Z" fill="#86aecd"/><path d="M36 100Q40 140 34 180M84 104Q80 140 88 176" stroke="#dbe5e5" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${shadow(250, 196, 62, 7)}<path d="M204 66H294V184H204Z" fill="#a7c9c3" opacity=".9"/><path d="M280 66H294V184H274Z" fill="#7eaaa3" opacity=".7"/><path d="M216 84V166M252 90Q248 130 254 170" stroke="#c9e0db" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M204 180H294" stroke="#6d9992" stroke-width="3"/>
    <rect x="194" y="42" width="110" height="26" rx="13" fill="#6d9992"/><rect x="196" y="44" width="106" height="11" rx="5.500" fill="#a7c9c3"/><ellipse cx="297" cy="55" rx="7" ry="13" fill="#c9e0db"/><ellipse cx="297" cy="55" rx="3" ry="6" fill="#8a6449"/>
    ${shadow(163, 212, 20, 4)}${person(163, 211, 1.7, { top: '#e5b844', bottom: '#4f6f8c', arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L10 -18L10 -23" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>` })}${lens(180, 154, 12, 0)}<circle cx="180" cy="174" r="3.600" fill="#f3cfae"/>
    ${tag(74, 218, 'マチ あり', 116, 168)}${tag(252, 218, 'マチ なし？')}`);

  // ---------- ふうせん みたいに ----------
  add('pbag-kid-balloon', '320 236', 'ふうせんをふくらませるように、とかしたポリエチレンのつつにかぜをいれてふくらませる', `
    <path d="M0 0H160V236H0Z" fill="#cfe3d6"/><path d="M0 188H160V236H0Z" fill="#8fb48b"/><path d="M160 0H320V236H160Z" fill="#dfe6e3"/><path d="M160 64H320M160 128H320M246 0V188" stroke="#d1dad6" stroke-width="3"/><path d="M160 188H320V236H160Z" fill="#a9b3ae"/><path d="M160 188H320V193H160Z" fill="#c4ccc7"/>
    ${shadow(42, 198, 24, 5)}${person(42, 197, 2, { top: '#6a98bd', bottom: '#5a5f70', mouth: 'M2 -27H4', arm: `<path d="M-5 -20L4 -17L10 -23M6 -21L10 -20L11 -23" stroke="#5f8bb0" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="11" cy="-25" r="2.100" fill="#f3cfae"/>` })}
    <path d="M54 143Q62 143 67 136L70 143Q63 149 54 146Z" fill="#a94a38"/><path d="M66 138C52 108 64 62 104 58C142 56 156 92 138 116C122 138 92 142 66 138Z" fill="${SEAL}"/><path d="M66 138C92 142 122 138 138 116C152 96 148 70 128 62C140 88 124 124 66 138Z" fill="#a94a38"/><path d="M78 100Q80 78 98 71" stroke="#eeb0a2" stroke-width="6" stroke-linecap="round" fill="none"/>
    ${die(238, 182, 22, 34)}${bub(238, 182, 22, 54, 112, 0, 0.85)}
    ${arrow(238, 82, 0, 84, '#6fa9ca', 11)}
    ${arrow(172, 108, 90, 18, '#e09d62', 8)}
    ${tag(92, 218, 'ふうせん')}${tag(238, 220, 'ふくろの つつ')}`);

  // ---------- ポリエチレンの ぐうぜん ----------
  const lump = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 5Q-16 -3 -8 -5Q-5 -11 2 -8Q10 -10 11 -3Q16 2 11 5Z" fill="#fffdf4"/><path d="M-13 5Q0 1 13 1Q14 4 11 5Z" fill="#cfcabb"/></g>`;
  const flask = (x, y, liq) => `<g transform="translate(${x} ${y})"><path d="M-6 -46H6V-28L22 -4Q24 0 19 0H-19Q-24 0 -22 -4L-6 -28Z" fill="#e4f2f5" opacity=".9"/><path d="M-13 -17H13L21 -4Q22 -1 18 -1H-18Q-22 -1 -21 -4Z" fill="${liq}"/>${lump(0, -7, 0.85)}<path d="M6 -46V-28L22 -4Q24 0 19 0H12Q15 -4 3 -24V-46Z" fill="#8fb6c0" opacity=".55"/><rect x="-8" y="-49" width="16" height="4" rx="2" fill="#a9c9d1"/></g>`;
  const scientist = (x, y, s, hair, tie, mouth = '') => `${person(x, y, s, { top: '#f4f1e6', hair, legs: false, ...(mouth ? { mouth } : {}) })}<path transform="translate(${x} ${y}) scale(${s})" d="M-2.500 -23.800H2.500L0 -13Z" fill="${tie}"/>${mouth ? `<ellipse cx="${x}" cy="${y - 26.6 * s}" rx="${1.3 * s}" ry="${1.6 * s}" fill="#8e3b30"/>` : ''}`;
  {
    const OH = 'M0 -27';
    const col = (i, wall) => `<path d="M${i * 107} 0H${i * 107 + 107}V200H${i * 107}Z" fill="${wall}"/>`;
    add('pbag-pe-accidents', '320 240', 'ポリエチレンは、1898ねんペヒマン、1930ねんマーベル、1933ねんICIしゃと、なんどもぐうぜんみつかった', `
    ${bg(240, '#b98d61')}${col(0, '#cfe0d3')}${col(1, '#ead9c0')}${col(2, '#c8d3dc')}
    ${scientist(30, 156, 1.6, '#8b8378', '#5f7f6f', OH)}${scientist(136, 156, 1.6, '#5a4334', '#8a4a3a', OH)}${scientist(243, 156, 1.6, '#6b4a35', '#4f6f8c', OH)}
    <rect y="146" width="320" height="94" fill="#b98d61"/><rect y="146" width="320" height="5" fill="#dcb587"/><rect y="186" width="320" height="54" fill="#a47a50"/>
    <path d="M55 160L61 134M97 160L91 134M54 134H98" stroke="#5d6c75" stroke-width="2.500" fill="none"/><path d="M76 158C67 154 71 147 76 140C81 147 85 154 76 158Z" fill="#e09d62"/><path d="M71 159H81V164H71Z" fill="#7b8e98"/>${flask(76, 133, '#e5c46a')}
    <path d="M182 118V96H204V146" stroke="#8d9ca4" stroke-width="4" fill="none"/><rect x="194" y="124" width="17" height="38" rx="6" fill="#5f8a94"/><rect x="194" y="124" width="6" height="38" rx="3" fill="#86acb5"/>${flask(174, 162, '#a9cdd6')}<rect x="167" y="110" width="14" height="8" rx="2" fill="#8a6449"/>
    <rect x="266" y="112" width="46" height="50" rx="11" fill="#7b8e98"/><path d="M300 112Q312 112 312 124V150Q312 162 300 162Q305 152 305 137T300 112Z" fill="#5d6c75"/><rect x="262" y="106" width="54" height="9" rx="3" fill="#93a1a7"/>${[270, 283, 296, 309].map(x => `<rect x="${x - 3}" y="102" width="6" height="6" rx="1" fill="#5d6c75"/>`).join('')}<circle cx="287" cy="138" r="16" fill="#a9b9c0"/><circle cx="287" cy="138" r="13" fill="#3a4a54"/>${lump(287, 144, 0.8)}
    ${tag(160, 24, 'べつの じっけんで ぐうぜん できた', null, null, 13)}
    ${[['1898', 'ペヒマン'], ['1930', 'マーベル'], ['1933', 'ICIしゃ']].map(([y, n], i) => T(53 + i * 107, 207, y, 17, WHITE, 'middle', 700) + T(53 + i * 107, 227, n, 13, WHITE)).join('')}${next(104, 201, '#f0c98f')}${next(211, 201, '#f0c98f')}`);
  }

  // ---------- だれも きょうみを もたなかった ----------
  {
    const back = (x, y, s, o) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-31" r="8.600" fill="${o.hair}"/><path d="M-6 -26Q0 -22 6 -26V-24Q0 -20.500 -6 -24Z" fill="#e8b993"/></g>`;
    add('pbag-pe-marvel', '320 240', 'マーベルは、さいしょのまっすぐなポリエチレンだったかもしれないものを、ざっしにみじかくかいただけで、だれもきょうみをもたなかった', `
    ${bg(240, '#d9c7a6')}<rect y="150" width="320" height="90" fill="#8a6449"/>
    <path d="M148 14H312V118H148Z" fill="#94694a"/><path d="M154 20H306V62H154ZM154 68H306V112H154Z" fill="#6b4a35"/>${R(18, i => { const h = 28 + (i * 7) % 11; return `<path d="M${157 + i * 8.2} ${62 - h}h7v${h}h-7ZM${157 + i * 8.2} ${112 - h}h7v${h}h-7Z" fill="${['#a5645a', '#6f8f7f', '#c9a35c', '#6d84a0', '#94775c'][i % 5]}"/>`; })}
    ${back(212, 158, 2, { top: '#6a98bd', bottom: '#4a5163', hair: '#5a4334' })}${back(264, 158, 1.9, { top: '#b0645a', bottom: '#5a5f70', hair: '#8b6a4a', long: true })}
    <rect y="156" width="320" height="84" fill="#b98d61"/><rect y="156" width="320" height="5" fill="#dcb587"/>
    <path d="M22 50H140V206H22Z" fill="#6b4a2f" opacity=".3" transform="rotate(-4 80 126)"/>
    <g transform="rotate(-4 80 126)"><path d="M16 44H134V198H16Z" fill="#d3c8ac"/><path d="M18 42H136V194H18Z" fill="#fffaf0"/><path d="M18 42H26V194H18Z" fill="#e3d8bd"/>${R(9, i => `<path d="M36 ${60 + i * 9.500}h${i === 4 ? 48 : 88}" stroke="#c9c1ae" stroke-width="3"/>`)}<rect x="33" y="146" width="94" height="24" rx="3" fill="#f2d57e"/><path d="M36 182h88" stroke="#c9c1ae" stroke-width="3"/></g>
    <g transform="rotate(-4 80 126)">${T(80, 163, 'みじかく', 14, '#6b4a1f', 'middle', 700)}</g>
    ${tag(80, 224, '1930ねんの ざっし')}${tag(238, 224, 'だれも きょうみ なし')}${tag(238, 180, '…それきり', null, null, 13)}`);
  }

  // ---------- やりなおして できた ----------
  add('pbag-pe-perrin', '320 236', '1935ねん12がつ20にち、ICIしゃのペリンたちがやりなおしたじっけんで、しろいかたまりができた', `
    ${bg(236, '#b9c9d6')}<path d="M0 156H320V236H0Z" fill="#a47a50"/><rect y="156" width="320" height="6" fill="#dcb587"/>
    ${scientist(196, 170, 1.75, '#5a4334', '#4f6f8c')}${scientist(250, 170, 1.75, '#7a5a3c', '#8a4a3a')}
    <path d="M150 156H320V172H150Z" fill="#a47a50"/><rect x="146" y="156" width="174" height="6" fill="#dcb587"/>
    ${shadow(80, 181, 62, 6)}<path d="M38 172V184M122 172V184" stroke="#4a5860" stroke-width="10"/><rect x="26" y="76" width="108" height="100" rx="18" fill="#7b8e98"/><path d="M112 76H116Q134 76 134 94V158Q134 176 116 176H112Q122 154 122 126T112 76Z" fill="#5d6c75"/><rect x="20" y="66" width="120" height="15" rx="4" fill="#93a1a7"/><rect x="20" y="66" width="120" height="5" rx="2.500" fill="#c3ced2"/>${[34, 57, 80, 103, 126].map(x => `<rect x="${x - 5}" y="59" width="10" height="9" rx="2" fill="#5d6c75"/>`).join('')}<rect x="37" y="94" width="78" height="58" rx="8" fill="#2f5a66"/><path d="M36 90Q38 86 44 86H70" stroke="#a9b9c0" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${T(76, 119, 'こうあつ', 14, WHITE, 'middle', 700)}${T(76, 140, 'エチレン', 14, WHITE, 'middle', 700)}
    ${arrow(172, 178, 90, 22, '#f0c98f', 9)}
    <ellipse cx="240" cy="183" rx="54" ry="10" fill="#7a5a3c" opacity=".4"/><ellipse cx="240" cy="178" rx="52" ry="11" fill="#6f98ad"/><ellipse cx="240" cy="175.500" rx="46" ry="8" fill="#a8c8d6"/>${lump(240, 170, 2)}
    <rect x="74" y="12" width="172" height="30" rx="4" fill="#fffaf0"/><rect x="74" y="12" width="172" height="7" rx="3" fill="${SEAL}"/>${T(160, 36, '1935ねん 12がつ20にち', 13.5, '', 'middle', 700)}
    ${tag(80, 215, 'やりなおして できた')}${tag(240, 215, 'しろい かたまり', 240, 176)}`);

  // ---------- さんそが きっかけ ----------
  {
    const ball = (x, y, c = '#e09d62', r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.33}" r="${r * 0.36}" fill="#fff" opacity=".55"/>`;
    const eth = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-4 -2H4M-4 2H4" stroke="#fbead3" stroke-width="1.600"/>${ball(-7.5, 0)}${ball(7.5, 0)}</g>`;
    const pot = (cx) => `<path d="M${cx - 56} 188V204M${cx + 56} 188V204" stroke="#4a5860" stroke-width="10"/><rect x="${cx - 72}" y="48" width="144" height="146" rx="26" fill="#7b8e98"/><path d="M${cx + 46} 48Q${cx + 72} 48 ${cx + 72} 74V168Q${cx + 72} 194 ${cx + 46} 194Q${cx + 62} 160 ${cx + 62} 121T${cx + 46} 48Z" fill="#5d6c75"/><rect x="${cx - 76}" y="40" width="152" height="13" rx="4" fill="#a9b9c0"/>${[-60, -20, 20, 60].map(d => `<rect x="${cx + d - 5}" y="34" width="10" height="8" rx="2" fill="#5d6c75"/>`).join('')}<rect x="${cx - 65}" y="60" width="130" height="122" rx="24" fill="#a9b9c0"/><rect x="${cx - 61}" y="64" width="122" height="114" rx="21" fill="#2f5a66"/><path d="M${cx - 52} 100V84Q${cx - 52} 73 ${cx - 40} 73" stroke="#5f8a94" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
    const pts = [[216, 99], [227, 110], [238, 99], [249, 110], [260, 99], [271, 110], [282, 99]];
    add('oxygen-accident', '320 246', 'エチレンだけでは、ぎゅっとおしてもつながらない。ほんのすこしさんそがまざると、そこからくさりがのびはじめる', `
    ${bg(246, '#dcd3e2')}<path d="M0 60H320M0 130H320" stroke="#d0c5d8" stroke-width="3"/><rect y="200" width="320" height="46" fill="#a47a50"/><rect y="200" width="320" height="5" fill="#dcb587"/>
    ${pot(82)}${eth(52, 98, 20)}${eth(104, 88, -30)}${eth(80, 120, 70)}${eth(114, 132, 10)}${eth(46, 144, -40)}${eth(88, 158, 15)}
    ${pot(238)}<circle cx="199" cy="110" r="15" fill="#a9dcf5" opacity=".28"/><path d="M199 110L${pts.map(p => p.join(' ')).join('L')}" stroke="#fbead3" stroke-width="2.200" fill="none"/>${ball(199, 110, '#8fd0f0', 8.5)}${pts.map(p => ball(p[0], p[1])).join('')}
    ${arrow(292, 128, 90, 26, '#f2cf6b', 6)}${eth(204, 150, -25)}${eth(246, 158, 20)}
    ${tag(82, 18, 'さんそ なし')}${tag(238, 18, 'さんそが すこし')}${tag(212, 78, 'さんそ', 199, 108)}${tag(82, 227, 'つながらない', null, null, 13)}${tag(238, 227, 'くさりが のびる', null, null, 13)}`);
  }
})();
