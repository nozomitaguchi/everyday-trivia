// 場面の図：レジぶくろの さけかた（くさりの むき・ブローひ・みてみよう）と、ごうすう・あつさ・マチ
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, plant, person, add } = window.AHA_SCENE;
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const MD = '#4f7fa8', TD = '#4f9a74', RED = '#c9634e', SK = '#f3cfae';
  const line = (d, c, w = 4, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const P = (d, c, x = '') => `<path d="${d}" fill="${c}"${x}/>`;
  // くさり：たて（あお）と よこ（みどり）
  const vc = (x, y, l, c = MD, w = 2.6) => { const n = Math.max(1, Math.round(l / 28)), q = l / n / 4; return line(`M${x} ${y}` + R(n, () => `q3 ${q.toFixed(1)} 0 ${(q * 2).toFixed(1)}t0 ${(q * 2).toFixed(1)}`), c, w); };
  const hc = (x, y, l, c = TD, w = 2.6) => { const n = Math.max(1, Math.round(l / 28)), q = l / n / 4; return line(`M${x} ${y}` + R(n, () => `q${q.toFixed(1)} 3 ${(q * 2).toFixed(1)} 0t${(q * 2).toFixed(1)} 0`), c, w); };
  const plantRoom = (h, y, wall, ln, floor, edge) => `${bg(h, wall)}<path d="M0 ${y * 0.36}H320M0 ${y * 0.7}H320M84 0V${y}M236 0V${y}" stroke="${ln}" stroke-width="3"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y}" width="320" height="5" fill="${edge}"/>`;
  const side = (cx, yb, n, r, ys, s) => `C${cx + s * n} ${yb - (yb - ys) * 0.5} ${cx + s * r} ${ys + (yb - ys) * 0.5} ${cx + s * r} ${ys}`;
  const bubPath = (cx, yb, n, r, ys, yt) => `M${cx - n} ${yb}${side(cx, yb, n, r, ys, -1)}V${yt}H${cx + r}V${ys}C${cx + r} ${ys + (yb - ys) * 0.5} ${cx + n} ${yb - (yb - ys) * 0.5} ${cx + n} ${yb}Q${cx} ${yb + 5} ${cx - n} ${yb}Z`;
  const bub = (cx, yb, n, r, ys, yt, o = 0.72) => `<path d="${bubPath(cx, yb, n, r, ys, yt)}" fill="#fbfdfb" opacity="${o}"/><path d="M${cx + n} ${yb}${side(cx, yb, n, r, ys, 1)}V${yt}H${cx + r * 0.76}V${ys}C${cx + r * 0.76} ${ys + (yb - ys) * 0.5} ${cx + n * 0.6} ${yb - (yb - ys) * 0.5} ${cx + n * 0.6} ${yb + 2}Z" fill="#a9c3c9" opacity=".55"/><path d="M${cx - r * 0.86} ${ys - 4}V${yt + 46}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>`;
  const die = (cx, y, r, h) => `<path d="M${cx - r - 7} ${y + 4}H${cx + r + 7}V${y + h}H${cx - r - 7}Z" fill="#7b8e98"/><path d="M${cx + r * 0.5} ${y + 4}H${cx + r + 7}V${y + h}H${cx + r * 0.5}Z" fill="#5d6c75"/><ellipse cx="${cx}" cy="${y + 2}" rx="${r + 9}" ry="${(r * 0.2 + 4).toFixed(1)}" fill="#a9b9c0"/><ellipse cx="${cx}" cy="${y}" rx="${r + 3}" ry="${(r * 0.2 + 1.5).toFixed(1)}" fill="#e8a14f"/><ellipse cx="${cx}" cy="${y}" rx="${r - 3}" ry="${(r * 0.2 - 0.8).toFixed(1)}" fill="#4a4f52"/>`;
  const roller = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5d6c75"/><circle cx="${x - r * 0.12}" cy="${y - r * 0.12}" r="${r * 0.78}" fill="#7b8e98"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.28}" r="${r * 0.4}" fill="#a9b9c0"/>`;
  // レジぶくろ
  const f1 = n => +n.toFixed(1);
  const bagPath = (x, y, w, h) => { const a = w * 0.25, d = h * 0.36; return `M${x} ${y + h}V${y + 2}q0 -2 2 -2H${f1(x + a)}V${f1(y + d * 0.5)}Q${f1(x + a)} ${f1(y + d)} ${f1(x + w / 2)} ${f1(y + d)}Q${f1(x + w - a)} ${f1(y + d)} ${f1(x + w - a)} ${f1(y + d * 0.5)}V${y}H${f1(x + w - 2)}q2 0 2 2V${y + h}Z`; };
  const bag = (x, y, w, h, o = 0.96) => `<path d="${bagPath(x, y, w, h)}" fill="#fbfdfb" opacity="${o}"/><path d="M${f1(x + w * 0.88)} ${y}H${f1(x + w - 2)}q2 0 2 2V${y + h}H${f1(x + w * 0.84)}Z" fill="#c3d3d4" opacity=".85"/><path d="M${f1(x + w * 0.2)} ${f1(y + h * 0.5)}Q${f1(x + w * 0.24)} ${f1(y + h * 0.65)} ${f1(x + w * 0.2)} ${f1(y + h * 0.86)}M${f1(x + w * 0.64)} ${f1(y + h * 0.5)}Q${f1(x + w * 0.6)} ${f1(y + h * 0.65)} ${f1(x + w * 0.66)} ${f1(y + h * 0.8)}" stroke="#dbe5e5" stroke-width="${f1(Math.min(3, w * 0.04))}" fill="none" stroke-linecap="round"/>`;
  // つまむ手。(x, y) が ゆびさき、うでは 右へ
  const hand = (x, y, rot = 0, c = '#6a98bd', l = 60) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M44 -9H${44 + l}V11H44Z" fill="${c}"/><path d="M44 5H${44 + l}V11H44Z" fill="#2a2924" opacity=".15"/><path d="M28 6Q14 9 3 3" stroke="#e8b993" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="22" y="-11" width="26" height="22" rx="9" fill="${SK}"/><path d="M30 -7Q14 -11 3 -3" stroke="${SK}" stroke-width="8" stroke-linecap="round" fill="none"/></g>`;
  const wood = (h, c, d) => `${bg(h, c)}<path d="M0 ${f1(h * 0.24)}H320M0 ${f1(h * 0.5)}H320M0 ${f1(h * 0.76)}H320" stroke="${d}" stroke-width="2"/>`;
  const big = (x, y, s, c, z = 15) => T(x, y, s, z, c, 'middle', 700);

  // ---------- ふくらませると よこにも ----------
  add('pbag-blow-td', '320 246', 'つつをくうきでふくらませると、くさりはよこにもむく', `
    ${plantRoom(246, 208, '#8fb3b8', '#82a7ad', '#87979a', '#a5b3b5')}
    ${die(160, 200, 26, 46)}${bub(160, 200, 26, 84, 122, 0, 0.82)}
    ${R(4, i => vc(146 + i * 9.5, 158, 34, MD, 2.4))}
    ${R(6, i => vc(98 + i * 25, 50, 80, MD, 2.6))}${R(4, i => hc(88, 60 + i * 20, 144))}
    ${arrow(38, 92, -90, 24, '#e09d62', 9)}${arrow(282, 92, 90, 24, '#e09d62', 9)}
    ${tag(160, 24, 'ふくらませると よこにも', null, null, 13)}${tag(160, 230, 'ブローひで バランスが きまる')}`);

  // ---------- たてに ひく・よこに ひく ----------
  add('pbag-pull-md-td', '320 238', 'フィルムはたてにひっぱるときれにくく、よこにひっぱるとよくのびる', `
    ${wood(238, '#d3ae82', '#c49d70')}<path d="M116 0H320V238H116Z" fill="#a9c0a4"/><path d="M116 0H121V238H116Z" fill="#94ad8f"/>
    ${P('M36 60H84V160H36Z', '#7a5a3c', ' opacity=".2" transform="translate(4 5)"')}${P('M34 56H82V158H34Z', '#f7fbfa')}${P('M74 56H82V158H72Z', '#c3d3d4')}
    ${R(5, i => vc(41 + i * 8.5, 62, 90))}
    ${hand(58, 62, -90, '#6a98bd', 40)}${hand(58, 152, 90, '#6a98bd', 40)}
    ${arrow(98, 34, 0, 26, RED, 8)}${arrow(98, 182, 180, 26, RED, 8)}
    ${P('M166 58Q220 82 274 58V152Q220 128 166 152Z', '#7a5a3c', ' opacity=".2" transform="translate(4 5)"')}${P('M166 56Q220 80 274 56V150Q220 126 166 150Z', '#f7fbfa')}${P('M166 140Q220 116 274 140V150Q220 126 166 150Z', '#c3d3d4')}
    ${[[174, 64, 74], [193, 70, 62], [212, 73, 55], [231, 73, 55], [250, 69, 63], [267, 64, 74]].map(a => vc(...a)).join('')}
    ${hand(172, 103, 180, '#e5b844', 12)}${hand(268, 103, 0, '#e5b844', 40)}
    ${arrow(140, 60, -90, 14, RED, 8)}${arrow(300, 60, 90, 14, RED, 8)}
    ${tag(222, 24, 'よこ：よく のびる', null, null, 12.5)}
    ${tag(58, 222, 'たて：きれにくい', null, null, 11.5)}`);

  // ---------- くさりの あいだが わかれる ----------
  add('pbag-tear-between', '320 252', 'さけめはくさりをきらずに、くさりとくさりのあいだをわけてすすむので、そろったむきにはしりやすい', `
    ${bg(252, '#6f9f9a')}<path d="M0 60H320M0 124H320M0 188H320M60 0V252M130 0V252M200 0V252M270 0V252" stroke="#679691" stroke-width="3"/>
    ${P('M6 26H96V210H6Z', '#2a2924', ' opacity=".14"')}${bag(2, 18, 88, 186)}${line('M46 84L43 104L48 126L44 146', RED, 3)}
    <circle cx="45" cy="126" r="17" fill="none" stroke="#e5b844" stroke-width="3"/><path d="M52 110L142 40M52 142L142 200" stroke="#e5b844" stroke-width="2" stroke-dasharray="5 4"/>
    <circle cx="206" cy="122" r="98" fill="#2a2924" opacity=".14"/><circle cx="203" cy="118" r="98" fill="#e5b844"/><circle cx="203" cy="118" r="92" fill="#f7fbfa"/>
    ${P('M181 29Q203 25 225 29Q222 90 206 150Q196 120 194 100Q186 64 181 29Z', '#e8b3a4')}${P('M190 27Q203 25 216 27Q214 86 206 146Q198 100 190 27Z', '#6f9f9a')}
    ${[[124, 82, 72], [139, 58, 120], [154, 44, 148]].map(a => vc(...a, MD, 4)).join('')}${[[282, 82, 72], [267, 58, 120], [252, 44, 148]].map(a => vc(...a, MD, 4)).join('')}
    ${line('M170 36Q176 90 188 130T190 204M182 32Q188 90 199 132T200 206M236 36Q230 90 221 130T222 204M224 32Q219 90 211 132T212 206', MD, 4)}
    ${arrow(206, 140, 180, 40, RED, 9)}
    ${tag(203, 236, 'くさりの あいだが わかれる', null, null, 13)}`);

  // ---------- てびき ----------
  add('pbag-split-easy', '320 224', 'じゅしメーカーのてびきでも、ながれほうこうのむきがつよいとフィルムはさけやすいとかく', `
    ${bg(224, '#b9cbbd')}<path d="M0 0H320V30H0Z" fill="#a9beae"/><rect y="150" width="320" height="74" fill="#b98d61"/><rect y="150" width="320" height="6" fill="#d3ae82"/>
    ${P('M12 196H172L166 206H18Z', '#2a2924', ' opacity=".16"')}
    ${P('M12 60Q52 46 92 60V198Q52 184 12 198Z', '#4f7fa8')}${P('M92 60Q132 46 172 60V198Q132 184 92 198Z', '#3f6b91')}
    ${P('M18 54Q56 42 92 56V192Q56 178 18 190Z', '#fffdf8')}${P('M92 56Q128 42 166 54V190Q128 178 92 192Z', '#f1ead9')}${P('M92 56Q100 52 106 50V186Q99 188 92 192Z', '#ddd3bd')}
    ${line('M30 92Q56 86 82 92M30 106Q56 100 82 106M30 120Q56 114 82 120M30 134Q56 128 70 131M30 150Q56 144 82 150M30 164Q56 158 70 161', '#c9c0ab', 3)}
    ${big(55, 74, 'てびき', '#2f5a7c')}
    ${P('M112 68H152V166H112Z', '#dcebee')}${R(4, i => vc(118 + i * 9.5, 74, 84, MD, 2.2))}${line('M132 68L134 90L131 108L133 122', RED, 3)}
    ${arrow(198, 116, 90, 14, WHITE, 8)}
    <path d="M206 40H312" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><path d="M226 38v10M292 38v10" stroke="#5d6c75" stroke-width="7" stroke-linecap="round"/>
    ${P('M216 46H302V172L268 176L262 120L258 176L216 172Z', '#f7fbfa')}${P('M290 46H302V172L288 174Z', '#c3d3d4')}
    ${[[224, 52, 112], [236, 52, 112], [248, 52, 112], [274, 52, 112], [285, 52, 112], [296, 52, 112]].map(a => vc(...a)).join('')}${line('M258 176L262 120L268 176', RED, 3)}
    ${tag(259, 20, 'たてに そろう')}${arrow(262, 114, 180, 28, '#e09d62', 7)}${tag(259, 200, 'さけやすい')}`);

  // ---------- ふくろの たて ----------
  add('pbag-bag-axis', '320 256', 'つぶしたつつをふくろ1まいぶんごとによこにとじ、つつとちょっかくにきる。だからふくろのたてがながれほうこう', `
    ${plantRoom(256, 222, '#e3d5c2', '#d9c9b3', '#a99a84', '#c4b69f')}
    ${P('M36 12H134V24H36Z', '#5d6c75')}<rect x="30" y="8" width="110" height="18" rx="9" fill="#7b8e98"/><rect x="36" y="11" width="98" height="5" rx="2.500" fill="#a9b9c0"/>
    ${P('M44 20H126V236H44Z', '#fbfdfb')}${P('M112 20H126V236H110Z', '#c3d3d4')}${line('M45 28V234M125 28V234', '#a9bcc4', 2)}
    <rect x="30" y="228" width="110" height="18" rx="9" fill="#7b8e98"/><rect x="36" y="231" width="98" height="5" rx="2.500" fill="#a9b9c0"/>
    ${[86, 162].map(y => `${line(`M46 ${y}H124`, RED, 5)}<path d="M34 ${y + 9}H138" stroke="${INK}" stroke-width="1.800" stroke-dasharray="5 4"/>`).join('')}
    ${arrow(85, 106, 0, 36, MD, 9)}${tag(172, 60, 'ながれ', 85, 126)}
    ${arrow(186, 140, 90, 22, '#e09d62', 9)}
    <path d="M204 60H312" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><path d="M219 62v6M297 62v6" stroke="#5d6c75" stroke-width="4"/>
    ${bag(208, 66, 100, 118)}${line('M210 181H306', RED, 5)}${arrow(258, 118, 0, 40, MD, 9)}
    ${tag(258, 210, 'ふくろの たて')}`);

  // ---------- おりめ ----------
  add('pbag-fold-weak', '320 236', 'ふくろのひだりみぎのおりめはつつのりょうはし。ブローひがちいさいと、ここもよわくなる', `
    ${wood(236, '#5f8f8a', '#578580')}
    <ellipse cx="80" cy="108" rx="60" ry="36" fill="#2a2924" opacity=".16"/><ellipse cx="76" cy="100" rx="58" ry="34" fill="#fbfdfb"/><ellipse cx="76" cy="100" rx="53" ry="29" fill="#4e7d78"/>${line('M23 100A53 29 0 0 1 129 100', '#a9c3c9', 3)}
    ${arrow(76, 88, 180, 34, '#f0c98f', 8)}${arrow(76, 112, 0, 34, '#f0c98f', 8)}
    <circle cx="20" cy="100" r="6" fill="${RED}" stroke="${WHITE}" stroke-width="2"/><circle cx="132" cy="100" r="6" fill="${RED}" stroke="${WHITE}" stroke-width="2"/>
    ${arrow(172, 100, 90, 20, '#f0c98f', 9)}
    ${P('M192 48H300V158H192Z', '#2a2924', ' opacity=".16"')}${P('M188 42H296V152H188Z', '#fbfdfb')}${P('M280 42H296V152H276Z', '#d5e0e0')}
    ${line('M190 44V150M294 44V150', RED, 5)}${line('M190 84l5 5l-5 5l5 6l-5 5M294 84l-5 5l5 5l-5 6l5 5', WHITE, 2)}
    ${tag(76, 164, 'つつを うえから')}${tag(242, 24, 'りょうはしが おりめ')}
    ${tag(236, 200, 'ここも よわい', 191, 120)}${tag(98, 200, 'ブローひが ちいさいと')}`);

  // ---------- 3〜5ばいに ふくらませる ----------
  add('pbag-balance', '320 256', 'こうみつどはブローひ3から5でおおきくふくらませ、たてとよこのバランスをとる', `
    ${plantRoom(256, 218, '#cfdcc9', '#c3d2bc', '#9aa58f', '#b8c2ac')}
    ${die(160, 212, 24, 44)}
    ${P('M136 212V188C136 162 64 158 64 116V34H256V116C256 158 184 162 184 188V212Q160 217 136 212Z', '#fbfdfb', ' opacity=".9"')}${P('M184 212V188C184 162 256 158 256 116V34H228V116C228 158 174 162 174 188V214Z', '#a9c3c9', ' opacity=".6"')}
    ${P('M64 34V0H256V34Z', '#fbfdfb', ' opacity=".9"')}${P('M228 0H256V34H228Z', '#a9c3c9', ' opacity=".6"')}
    ${R(7, i => vc(82 + i * 26, 44, 82, '#a9c6de', 2.2))}${R(5, i => hc(72, 52 + i * 17, 176, '#acd3bd', 2.2))}
    ${arrow(160, 44, 0, 88, MD, 10)}${arrow(74, 92, -90, 74, TD, 10)}${arrow(246, 92, 90, 74, TD, 10)}
    ${tag(160, 92, 'たても よこも', null, null, 14)}
    ${shadow(36, 239, 18, 3)}${person(36, 238, 1.15, { top: '#e09d62', bottom: '#5a5f70' })}
    ${tag(160, 22, 'こうみつどは 3〜5ばいに ふくらませる')}`);

  // ---------- たてと よこの ひょう ----------
  {
    const cell = (x, y, s, art, c) => `<rect x="${x}" y="${y}" width="118" height="72" rx="8" fill="${c}"/>${art}${T(x + 59, y + 65, s, 12.5)}`;
    const X = 72, Y = 196, sheet = (x, y, w, h) => `${P(`M${x} ${y}h${w}v${h}h${-w}Z`, '#fbfdfb')}${P(`M${x + w - 6} ${y}h6v${h}h-6Z`, '#c3d3d4')}`;
    const cap = (x, y) => `<rect x="${x - 15}" y="${y}" width="30" height="8" rx="2" fill="#6f7f88"/>`;
    const fist = (x, y) => `<rect x="${x - 7}" y="${y - 6}" width="14" height="12" rx="5" fill="${SK}"/>`;
    add('pbag-md-td-table', '320 278', 'たてはひきあげてそろい、ひっぱるときれにくく、さけめがはしりやすい。よこはふくらませてそろい、よくのび、さけめははしりにくい', `
    ${bg(278, '#c9b48f')}<rect x="66" y="0" width="124" height="278" fill="#a9c3d6"/><rect x="194" y="0" width="126" height="278" fill="#a8cdb4"/>
    ${big(131, 24, 'たて', '#2f5a7c')}${big(255, 24, 'よこ', '#2c6b4c')}
    ${T(33, 76, 'そろえかた', 11.5)}${T(33, 156, 'ひっぱると', 11.5)}${T(33, 236, 'さけめ', 12.5)}
    ${cell(X, 34, 'ひきあげる', `${sheet(118, 38, 26, 40)}${cap(131, 77)}${R(3, i => vc(123 + i * 7, 42, 32, MD, 2))}${arrow(158, 42, 0, 26, RED, 7)}`, '#e3edf2')}
    ${cell(Y, 34, 'ふくらませる', `${P('M247 78C247 64 226 66 226 52V38H284V52C284 66 263 64 263 78Z', '#fbfdfb')}${P('M263 78C263 64 284 66 284 52V38H276V52C276 66 257 64 257 78Z', '#c3d3d4')}${cap(255, 77)}${R(3, i => hc(231, 43 + i * 7, 48, TD, 2))}${arrow(206, 52, -90, 9, RED, 6)}${arrow(304, 52, 90, 9, RED, 6)}`, '#e4f1e6')}
    ${cell(X, 114, 'きれにくい', `${sheet(120, 122, 22, 38)}${R(3, i => vc(124 + i * 6, 126, 30, MD, 2))}${fist(131, 122)}${fist(131, 160)}${arrow(156, 118, 0, 13, RED, 6)}${arrow(156, 163, 180, 13, RED, 6)}`, '#e3edf2')}
    ${cell(Y, 114, 'よく のびる', `${P('M230 126Q255 137 280 126V156Q255 145 230 156Z', '#fbfdfb')}${P('M230 151Q255 140 280 151V156Q255 145 230 156Z', '#c3d3d4')}${fist(230, 141)}${fist(280, 141)}${arrow(203, 141, -90, 12, RED, 6)}${arrow(307, 141, 90, 12, RED, 6)}`, '#e4f1e6')}
    ${cell(X, 194, 'はしりやすい', `${sheet(108, 199, 46, 44)}${P('M127 199L130 241L135 199Z', '#e3edf2')}${line('M127 199L130 241L135 199', RED, 2)}${arrow(166, 241, 180, 30, RED, 6)}`, '#f6d9cf')}
    ${cell(Y, 194, 'はしりにくい', `${sheet(230, 199, 50, 44)}${R(4, i => vc(246 + i * 8, 203, 36, '#a9c6de', 2))}${P('M230 217L242 221L230 225Z', '#e4f1e6')}${line('M230 217L242 221L230 225', RED, 2)}${arrow(226, 221, 90, 9, RED, 5)}`, '#e4f1e6')}`);
  }

  // ---------- さけやすさを かえるもの ----------
  add('pbag-not-always', '320 232', 'さけやすさは、じゅしのしゅるい、あつさ、ブローひ、ひやしかたでかわる', `
    ${bg(232, '#d9c7d6')}<path d="M0 0H320V40H0Z" fill="#cbb6c8"/><rect y="152" width="320" height="80" fill="#9c7a94"/><rect y="146" width="320" height="10" fill="#c3a5bb"/>
    <path d="M80 48V146M160 48V146M240 48V146" stroke="#cbb6c8" stroke-width="3"/>
    ${P('M18 84H64V140Q64 147 57 147H25Q18 147 18 140Z', '#e7f1f2')}${P('M21 104Q41 98 61 104V140Q61 144 56 144H26Q21 144 21 140Z', '#f0dca6')}${R(12, i => `<circle cx="${27 + (i % 4) * 9.500}" cy="${111 + Math.floor(i / 4) * 12}" r="4.200" fill="${i % 3 ? '#fffdf8' : '#e5b844'}"/>`)}<rect x="15" y="76" width="52" height="11" rx="3" fill="#6a98bd"/><rect x="15" y="76" width="52" height="4" rx="2" fill="#93b8d5"/>
    ${P('M91 143L97 138H119L113 143Z', '#fff')}${P('M91 143H113V147H91Z', '#a9c3c9')}${P('M113 143L119 138V142L113 147Z', '#7ea3ac')}${P('M123 124L130 117H152L145 124Z', '#fff')}${P('M123 124H145V147H123Z', '#a9c3c9')}${P('M145 124L152 117V140L145 147Z', '#7ea3ac')}
    ${die(200, 136, 9, 11)}${P('M191 136C191 116 172 118 172 98V62H228V98C228 118 209 116 209 136Z', '#fbfdfb')}${P('M209 136C209 116 228 118 228 98V62H218V98C218 118 203 116 203 136Z', '#a9c3c9')}${arrow(176, 86, -90, 12, RED, 6)}${arrow(224, 86, 90, 12, RED, 6)}
    <path d="M272 122H284L290 147H266Z" fill="#5d6c75"/><circle cx="278" cy="96" r="28" fill="#5d6c75"/><circle cx="278" cy="96" r="24" fill="#dcebee"/>${R(4, i => `<path transform="rotate(${i * 90 + 20} 278 96)" d="M278 96C266 90 266 78 277 75C286 77 285 88 278 96Z" fill="#6a98bd"/>`)}<circle cx="278" cy="96" r="5" fill="#3a3f42"/>
    ${tag(160, 24, 'さけやすさを かえるもの', null, null, 13)}
    ${tag(41, 174, 'じゅし')}${tag(121, 174, 'あつさ')}${tag(200, 174, 'ブローひ')}${tag(277, 174, 'ひやしかた', null, null, 11.5)}
    ${T(160, 214, 'かならず たてに さける とは かぎらない', 12.5, WHITE)}`);

  // ---------- かどが あたると ----------
  add('pbag-corner', '320 246', 'こうみつどのレジぶくろは、きれめやかどのあるしょうひんがあたると、そこからさけることがある', `
    ${bg(246, '#cfe0e6')}<path d="M0 60H50V206H0ZM250 30H320V206H250Z" fill="#b9cfd7"/><path d="M12 76h12v16h-12ZM12 108h12v16h-12ZM264 48h14v18h-14ZM292 48h14v18h-14ZM292 84h14v18h-14Z" fill="#dcebee"/><rect y="204" width="320" height="42" fill="#a9a496"/><rect y="204" width="320" height="6" fill="#c4bfb1"/>
    ${shadow(142, 226, 62, 6)}
    ${P('M108 0H164V22Q164 34 152 34H120Q108 34 108 22Z', '#6a98bd')}
    ${P('M82 214Q76 146 88 96Q98 62 116 42H134Q128 72 130 92Q142 98 154 92Q154 70 150 42H166Q186 66 194 100Q202 146 198 214Q140 221 82 214Z', '#e9f1f1')}
    ${P('M134 102L206 120L188 192L116 174Z', '#b0835a')}${P('M134 102L206 120L202.500 134L130.500 116Z', '#d3ae82')}${P('M206 120L188 192L176 189L194 117Z', '#8a6449')}
    ${P('M82 214Q76 146 88 96Q98 62 116 42H134Q128 72 130 92Q142 98 154 92Q154 70 150 42H166Q186 66 194 100Q202 146 198 214Q140 221 82 214Z', '#fbfdfb', ' opacity=".55"')}${P('M166 42Q186 66 194 100Q202 146 198 214L184 216Q190 150 182 106Q174 72 157 42Z', '#c3d3d4', ' opacity=".6"')}
    ${line('M96 128Q92 160 96 196', '#fff', 4)}
    ${P('M178 113L206 120L199 148L193 164L189 184L184 164L188 146L182 130Z', '#a87545')}${P('M178 113L206 120L203 132L181 126Z', '#e0bb8d')}${P('M206 120L199 148L193 164L191 160L195 142L200 119Z', '#7a5a3c')}
    ${line('M197 116L186 108L178 113L182 130L188 146L184 164L189 184L193 164L199 150', RED, 2.6)}
    <rect x="110" y="24" width="60" height="24" rx="11" fill="${SK}"/><path d="M126 30V46M140 30V46M154 30V46" stroke="#e8b993" stroke-width="2" stroke-linecap="round"/>
    ${tag(262, 84, 'かどが あたると', 204, 120, 11.5)}`);

  // ---------- さけめを みる ----------
  add('pbag-look-tear', '320 240', 'やぶれたレジぶくろのさけめのむきをみる。うえしたかよこか、よそうしてからみる', `
    ${wood(240, '#c49a6c', '#b58a5c')}
    ${P('M102 28H226V212H102Z', '#6b4a35', ' opacity=".2"')}${bag(96, 20, 124, 184)}
    ${P('M156 88L151 112L157 134L152 158L158 182L164 160L161 134L166 112Z', '#a87c50')}${line('M156 88L151 112L157 134L152 158L158 182M156 88L166 112L161 134L164 160L158 182', RED, 2.6)}
    <g transform="rotate(-38 158 128)"><path d="M158 166V204" stroke="#6b4a35" stroke-width="9" stroke-linecap="round"/></g><circle cx="158" cy="128" r="35" fill="#dff0f5" opacity=".35"/><circle cx="158" cy="128" r="35" fill="none" stroke="#e5b844" stroke-width="5"/>${line('M134 118Q138 104 150 101', WHITE, 3)}
    ${hand(182, 162, 48, '#e5b844', 70)}
    ${arrow(44, 88, 0, 30, MD, 9)}${arrow(44, 152, 180, 30, MD, 9)}${tag(44, 176, 'たて？', null, null, 14)}
    ${arrow(240, 88, -90, 30, TD, 9)}${arrow(306, 88, 90, 30, TD, 9)}${tag(273, 58, 'よこ？', null, null, 14)}`);

  // ---------- もちては ちぎれない ----------
  add('pbag-look-handle', '320 256', 'おもいものをいれたレジぶくろのもちては、ほそくのびていてもちぎれていないことがおおい', `
    ${room(256, 214, '#dfe8d6', '#c9a27c')}
    ${shadow(116, 247, 56, 4)}
    ${P('M88 0H138V28Q138 44 122 44H104Q88 44 88 28Z', '#c9634e')}
    ${P('M70 134H92V120H88V112H104V120H100V134Q112 140 112 150V222H62V150Q62 140 70 134Z', '#6a98bd')}<rect x="62" y="162" width="50" height="28" fill="#fffdf8"/><circle cx="144" cy="192" r="27" fill="#c9634e"/><circle cx="136" cy="184" r="12" fill="#d98472"/><rect x="118" y="126" width="48" height="42" rx="3" fill="#e5b844"/><rect x="118" y="126" width="48" height="10" fill="#f2d57e"/>
    ${P('M48 228Q40 170 54 128Q78 118 90 92Q100 70 101 48H107Q109 76 101 104Q116 114 131 104Q121 76 119 48H125Q128 72 140 92Q152 118 178 128Q190 170 182 228Q116 238 48 228Z', '#fbfdfb', ' opacity=".74"')}${P('M178 128Q190 170 182 228L166 231Q172 170 162 128Q136 110 122 48H125Q128 72 140 92Q152 118 178 128Z', '#a9c3c9', ' opacity=".6"')}
    ${line('M64 146Q58 180 64 212', '#fff', 4)}
    <rect x="83" y="32" width="60" height="22" rx="10" fill="${SK}"/><path d="M98 38V52M113 38V52M128 38V52" stroke="#e8b993" stroke-width="2" stroke-linecap="round"/>
    ${arrow(200, 214, 180, 40, '#e09d62', 9)}
    ${shadow(262, 240, 26, 4)}${person(262, 238, 1.9, { top: '#5f9f7f', long: true, hair: '#6b4a35', bottom: '#4f6f8c' })}
    ${tag(196, 26, 'てで もつ', 138, 42)}${tag(238, 76, 'ほそく のびても', 128, 77)}${tag(238, 100, 'ちぎれない')}`);

  // ---------- ほかの ふくろも ----------
  add('pbag-look-other-film', '320 232', 'おかしのふくろのきりくちや、やぶれたゴミぶくろのさけめも、どちらむきにはしったかみてくらべる', `
    ${room(232, 150, '#f0dfc6', '#b7835c')}<path d="M0 184H320" stroke="#a9764f" stroke-width="2"/>
    ${shadow(92, 194, 52, 6)}
    ${P('M42 50Q92 58 142 50Q134 112 142 188Q92 198 42 188Q50 112 42 50Z', '#e5b844')}${P('M124 56L142 52Q134 112 142 188L122 190Q128 112 124 56Z', '#c9973a')}${P('M42 50Q92 58 142 50L141 62Q92 70 43 62ZM42 188Q92 198 142 188L141 176Q92 186 43 176Z', '#f2d57e')}
    <circle cx="80" cy="140" r="22" fill="#fbf1d9"/><circle cx="80" cy="140" r="14" fill="#c98f5c"/><circle cx="76" cy="136" r="2.200" fill="#6b4a35"/><circle cx="85" cy="142" r="2.200" fill="#6b4a35"/><circle cx="77" cy="146" r="2" fill="#6b4a35"/>
    ${P('M97 54L104 84L102 118L112 84L110 54Z', '#8a5a3a')}${line('M97 54L104 84L102 118L112 84L110 54', RED, 2.8)}
    ${shadow(238, 194, 60, 7)}
    ${P('M224 74Q214 58 222 46Q232 56 238 52Q246 44 256 50Q250 62 250 74Z', '#7ba3a0')}${P('M224 74H250Q296 92 296 144Q298 182 274 194H200Q178 184 180 144Q184 92 224 74Z', '#8fb8b4')}${P('M250 74Q296 92 296 144Q298 182 274 194H254Q280 172 274 134Q268 98 242 74Z', '#6f9995')}<path d="M223 74H251" stroke="#5f8783" stroke-width="5" stroke-linecap="round"/>${line('M200 118Q204 104 214 96M234 90Q236 98 234 106', '#c3dcd8', 4)}
    ${P('M200 142L222 136L244 141L264 137L246 151L222 148Z', '#4c6f6c')}${line('M200 142L222 136L244 141L264 137L246 151L222 148Z', RED, 2.8)}
    ${tag(160, 24, 'さけめの むきは？', null, null, 14)}
    ${tag(92, 212, 'おかしの ふくろ')}${tag(238, 212, 'ゴミぶくろ')}`);

  // ---------- ばんごうが おおきいほど おおきい ----------
  add('pbag-gou-two', '320 236', 'ごうすうはふくろのおおきさのばんごうで、すうじがおおきいほどふくろもおおきい', `
    ${bg(236, '#efd9c4')}<path d="M0 66H320M0 128H320" stroke="#e3c9b0" stroke-width="3"/><rect y="176" width="320" height="60" fill="#8a6f5c"/><rect y="170" width="320" height="12" fill="#b0835a"/><rect y="170" width="320" height="4" fill="#d3ae82"/>
    ${[[12, 34, 18, 40, '#6a98bd'], [20, 98, 21, 45, '#5f9f7f'], [30, 174, 26, 48, '#e09d62'], [45, 262, 31, 55, '#c9634e']].map(([n, x, w, h, c]) => { const W = w * 2.2, H = h * 2.2, l = f1(x - W / 2), t = f1(170 - H); return `${shadow(x, 172, W / 2 + 5, 3, 0.2)}${bag(l, t, f1(W), f1(H))}<rect x="${x - 25}" y="190" width="50" height="26" rx="5" fill="${c}"/>${T(x, 208, n + 'ごう', 14, '#fff', 'middle', 700)}`; }).join('')}
    ${tag(160, 24, 'ばんごうが おおきいほど おおきい', null, null, 13)}`);

  // ---------- ひがし：むかしの かみぶくろから ----------
  add('pbag-gou-east', '320 240', 'ひがしにほんでは、レジぶくろがひろまるまえのかくぞこのかみぶくろのすんぽうをもとにごうすうをきめた', `
    ${bg(240, '#d9b98c')}<path d="M0 0H160V178H0Z" fill="#b8895e"/><path d="M27 0V178M54 0V178M81 0V178M108 0V178M135 0V178" stroke="#a97b52" stroke-width="3"/><path d="M160 0H320V178H160Z" fill="#d5e4e6"/><path d="M160 60H320M160 120H320M213 0V178M266 0V178" stroke="#c4d6d9" stroke-width="2.500"/>
    <rect y="176" width="160" height="64" fill="#7a5a3c"/><rect y="172" width="160" height="8" fill="#96704c"/><rect x="160" y="176" width="160" height="64" fill="#8d9ca4"/><rect x="160" y="172" width="160" height="8" fill="#b7c3c8"/>
    ${shadow(80, 177, 44, 4, 0.25)}
    ${P('M52 78L56 74L60 78L64 74L68 78L72 74L76 78L80 74L84 78L88 74L92 78V176H52Z', '#d9a66f')}${P('M92 78L112 70V168L92 176Z', '#a87545')}${P('M92 78L102 82L112 70V168L102 160L92 176Z', '#8f6138')}${line('M58 154H86M58 96V148', '#c4905a', 2)}
    ${shadow(240, 177, 34, 4, 0.2)}${bag(212, 72, 50, 104)}
    ${arrow(186, 126, 90, 34, '#e5b844', 11)}
    <rect x="52" y="34" width="60" height="26" rx="5" fill="#fbf1d9"/>${big(82, 52, '12ごう', '#6b4a35', 14)}<rect x="207" y="34" width="60" height="26" rx="5" fill="#4f7fa8"/>${big(237, 52, '12ごう', '#fff', 14)}
    ${tag(80, 208, 'むかしの かみぶくろ')}${tag(237, 208, 'レジぶくろ')}${tag(160, 47, 'ひがし', null, null, 13)}`);

  // ---------- にし：よこはばの センチ ----------
  add('pbag-gou-west', '320 256', 'にしにほんは、レジぶくろのはばをもとにきめた。にしの40ごうは、よこのながさが390ミリで、ばんごうがほぼよこはばのセンチになっている', `
    ${wood(256, '#7f9fb5', '#7494ab')}
    ${P('M22 34H252V188H22Z', '#2a2924', ' opacity=".14"')}
    ${P('M16 176V28H48V62Q52 88 87 88T126 62V28H160V176Z', '#fbfdfb')}${P('M160 28H196V176H160Z', '#a9c6de')}${P('M196 28H236.500V176H196Z', '#86adcc')}<path d="M196 28V106M196 146V176" stroke="${MD}" stroke-width="2" stroke-dasharray="5 4"/><path d="M160 28V176" stroke="${MD}" stroke-width="2.500"/>${line('M40 104Q46 128 40 152M124 104Q120 124 126 146', '#dbe5e5', 3)}
    <path d="M10 184H314V216H10Z" fill="#f0d48f"/><path d="M10 212H314V216H10Z" fill="#c9a24e"/>${R(47, i => { const x = f1(16 + i * 5.654); return `<path d="M${x} 184v${i % 10 ? (i % 5 ? 5 : 8) : 12}" stroke="#6b4a35" stroke-width="1"/>`; })}${[10, 20, 30, 40].map(n => T(f1(16 + n * 5.654), 209, n, 11.5, '#6b4a35')).join('')}
    <path d="M236.500 172V197" stroke="${RED}" stroke-width="2.500"/>
    ${T(88, 128, 'しあがり 255', 13)}${T(198, 122, 'マチ', 13)}${T(198, 140, '135', 13)}
    <rect x="248" y="58" width="62" height="28" rx="5" fill="${RED}"/>${big(279, 77, '40ごう', '#fff', 15)}${tag(279, 106, 'にし')}
    ${tag(126, 236, 'よこ 390ミリ ＝ 39センチ', null, null, 13)}`);

  // ---------- サイズの ひょう ----------
  add('pbag-size-table', '320 262', 'Sはひがし12ごうにし30ごう、Mは20ごうと35ごう、Lは30ごうと40ごう、LLは45ごうと45ごう', `
    ${bg(262, '#cfb48c')}${R(4, i => `<rect x="0" y="${32 + i * 57}" width="320" height="52" fill="${i % 2 ? '#e3cda9' : '#ead8b8'}"/><rect x="0" y="${84 + i * 57}" width="320" height="5" fill="#a87c50"/>`)}
    ${big(66, 21, 'サイズ', '#5a4334', 14)}${big(190, 21, 'ひがし', '#a3432f', 14)}${big(276, 21, 'にし', '#2f5a7c', 14)}
    ${[['エス', 18, 40, 12, 30], ['エム', 21, 45, 20, 35], ['エル', 26, 48, 30, 40], ['エルエル', 31, 55, 45, 45]].map(([s, w, h, e, n], i) => { const y = 84 + i * 57, W = f1(w * 0.86), H = f1(h * 0.86); return `${bag(f1(36 - W / 2), f1(y - H), W, H, 1)}${T(66, y - 20, s, 14, '', 'start')}<rect x="158" y="${y - 40}" width="64" height="28" rx="6" fill="${i > 2 ? '#e09d62' : '#f3d6cb'}"/>${T(190, y - 21, e + 'ごう', 14)}<rect x="244" y="${y - 40}" width="64" height="28" rx="6" fill="${i > 2 ? '#e09d62' : '#cfe0ec'}"/>${T(276, y - 21, n + 'ごう', 14)}`; }).join('')}`);

  // ---------- 45ごうからは おなじ ----------
  add('pbag-gou-same', '320 256', '45ごうからうえはひがしとにしでおなじばんごう。ちゅうもんするときははば、マチ、ながさをミリでたしかめる', `
    ${bg(256, '#bcd3c4')}<path d="M0 44H320M0 112H320" stroke="#aec8b7" stroke-width="3"/><rect y="180" width="320" height="76" fill="#a87c50"/><rect y="174" width="320" height="10" fill="#d3ae82"/>
    ${shadow(84, 177, 46, 4, 0.2)}${bag(50, 48, 70, 126)}
    <rect x="14" y="216" width="60" height="28" rx="6" fill="#e09d62"/><rect x="96" y="216" width="60" height="28" rx="6" fill="#e09d62"/>${T(44, 235, '45ごう', 14)}${T(126, 235, '45ごう', 14)}${big(85, 236, '＝', WHITE, 16)}
    ${tag(44, 200, 'ひがし')}${tag(126, 200, 'にし')}
    ${P('M180 46H308V196H180Z', '#2a2924', ' opacity=".16"')}<rect x="174" y="38" width="132" height="152" rx="6" fill="#8a6449"/><rect x="182" y="50" width="116" height="132" fill="#fffdf8"/><path d="M290 50H298V182H284Z" fill="#ece4d2"/><rect x="216" y="30" width="48" height="16" rx="5" fill="#8d9ca4"/><rect x="216" y="30" width="48" height="5" rx="2.500" fill="#c3d0d5"/>
    ${big(238, 70, 'ちゅうもん', '#2f5a7c')}
    ${['はば', 'マチ', 'ながさ'].map((s, i) => `${T(192, 95 + i * 25, s, 13, '', 'start')}<path d="M240 ${98 + i * 25}H288" stroke="#a9b9c0" stroke-width="1.600"/>`).join('')}${T(212, 108, '×', 12)}${T(212, 133, '×', 12)}${T(238, 172, '（ミリ）', 13)}
    <g transform="translate(-10 0) rotate(20 292 168)"><rect x="287" y="118" width="11" height="50" rx="3" fill="#e5b844"/><rect x="294" y="118" width="4" height="50" fill="#c9973a"/><path d="M287 168H298L292.500 181Z" fill="#f3cfae"/><path d="M290.500 176.500H294.500L292.500 181Z" fill="${INK}"/></g>`);

  // ---------- うすさ ----------
  {
    const slab = (y, h) => `${P(`M128 ${y}L142 ${y - 12}H314L300 ${y}Z`, '#fff')}<rect x="128" y="${y}" width="172" height="${h}" fill="#c9dde1"/>${P(`M300 ${y}L314 ${y - 12}V${f1(y + h - 12)}L300 ${f1(y + h)}Z`, '#93b0b7')}<rect x="128" y="${y}" width="172" height="2" fill="#eef6f6"/>`;
    const lens = (x, y, tx, y1, y2) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#e5b844" stroke-width="3"/><path d="M${x + 8} ${y - 4}L${tx} ${y1}M${x + 8} ${y + 4}L${tx} ${y2}" stroke="#e5b844" stroke-width="2" stroke-dasharray="4 3"/>`;
    add('pbag-thickness', '320 248', 'レジぶくろはとてもうすい。あるメーカーのひょうでは、いちばんちいさいふくろで0.011ミリ、おおきい80ごうで0.025ミリ', `
    ${bg(248, '#86a9a0')}<path d="M0 0H320V38H0Z" fill="#779b92"/><rect y="142" width="320" height="8" fill="#a87c50"/><rect y="142" width="320" height="3" fill="#d3ae82"/><rect y="150" width="320" height="6" fill="#6f938a"/><rect y="206" width="320" height="42" fill="#a87c50"/><rect y="206" width="320" height="4" fill="#d3ae82"/>
    ${bag(22, 50, 60, 92)}${bag(38, 166, 20, 40)}
    ${slab(94, 40)}${slab(188, 17.6)}
    ${lens(78, 114, 126, 94, 134)}${lens(56, 194, 126, 188, 205)}
    ${tag(160, 20, 'うすさ（おおきく して かいた）', null, null, 13)}
    ${tag(214, 64, 'おおきい ふくろ 0.025ミリ', null, null, 12)}${tag(214, 163, 'ちいさい ふくろ 0.011ミリ', null, null, 12)}${T(160, 232, 'おおきい ふくろほど あつめ', 13, WHITE)}`);

    // ---------- コピーようしと くらべる ----------
    add('pbag-thin-compare', '320 244', 'にしの40ごうのレジぶくろは0.013ミリ。コピーようしの0.09ミリのやく7ぶんの1', `
    ${bg(244, '#d8c3a5')}<path d="M0 0H320V46H0Z" fill="#cbb492"/><rect y="104" width="320" height="140" fill="#9b7350"/><rect y="104" width="320" height="5" fill="#b98d61"/>
    ${P('M34 124H276L292 108V172L276 188H34Z', '#2a2924', ' opacity=".18" transform="translate(6 5)"')}
    ${P('M34 120L72 60H314L276 120Z', '#fffdf8')}<rect x="34" y="120" width="242" height="62.300" fill="#e6dcc6"/>${P('M276 120L314 60V122.300L276 182.300Z', '#c4b594')}${line('M42 134H120M150 142H262M60 156H200M46 170H110M170 172H266', '#d6c9ae', 2)}
    ${big(182, 86, 'コピーようし', '#5a4334', 14)}${big(155, 158, '0.09ミリ', '#5a4334', 17)}
    ${P('M34 206L46 194H288L276 206Z', '#fff')}<rect x="34" y="206" width="242" height="9" fill="#a9cbd3"/>${P('M276 206L288 194V203L276 215Z', '#7ea3ac')}
    ${tag(160, 24, 'やく 7ぶんの1（おおきく して かいた）', null, null, 12.5)}${tag(150, 230, 'レジぶくろ 0.013ミリ', null, null, 12.5)}`);
  }

  // ---------- 0.05ミリ いじょう ----------
  add('pbag-50um', '320 256', 'ただのままでよいのはあつさ0.05ミリいじょうのふくろ。0.013ミリのレジぶくろのやく4ばい', `
    ${bg(256, '#e6cfd0')}<path d="M0 0H320V40H0Z" fill="#d9bdbf"/><rect y="126" width="320" height="130" fill="#a87470"/><rect y="122" width="320" height="8" fill="#c9958f"/>
    ${shadow(86, 124, 40, 4, 0.2)}${P('M54 46H118V123H54Z', '#5f9f7f')}${P('M106 46H118V123H102Z', '#4c8368')}${P('M54 46H118V51H54Z', '#8fbf9f')}<rect x="72" y="58" width="26" height="10" rx="5" fill="#d9bdbf"/><circle cx="82" cy="94" r="13" fill="#8fbf9f"/>${P('M82 102C72 96 74 86 82 90C90 86 92 96 82 102Z', '#fffdf8')}
    ${shadow(234, 124, 34, 4, 0.2)}${bag(206, 44, 54, 79)}
    ${P('M26 140L38 131H158L146 140Z', '#a9d0b6')}<rect x="26" y="140" width="120" height="50" fill="#7db592"/>${P('M146 140L158 131V181L146 190Z', '#4c8368')}<path d="M26 153H146M26 166H146M26 179H146" stroke="#fffdf8" stroke-width="1.500" stroke-dasharray="5 4"/>
    ${P('M176 177L188 168H308L296 177Z', '#fff')}<rect x="176" y="177" width="120" height="13" fill="#dbe8ea"/>${P('M296 177L308 168V181L296 190Z', '#a9c3c9')}
    ${tag(160, 22, 'やく 4ばいの あつさ', null, null, 13)}
    ${tag(86, 204, '0.05ミリ いじょう')}${tag(236, 204, '0.013ミリ')}${T(236, 160, 'ふつうの レジぶくろ', 12.5, WHITE)}
    ${T(86, 230, 'ただで よい', 14, '#fff3c9', 'middle', 700)}${T(86, 247, 'くりかえし つかえる から', 12, WHITE)}`);

  // ---------- うすくて つよい・あつくて しっとり ----------
  add('pbag-hd-thin-ld-thick', '320 250', 'こうみつどのふくろはうすくてもつよく0.015から0.025ミリ。ていみつどでもちてをくりぬいたふくろは0.05ミリいじょうがおおい', `
    ${bg(250, '#c8cfe0')}<path d="M160 0H320V250H160Z" fill="#e8d3b8"/><rect y="192" width="160" height="58" fill="#8791ad"/><rect x="160" y="192" width="160" height="58" fill="#b58e62"/>
    <path d="M14 30H146M174 30H306" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><path d="M50 32v10M112 32v10M240 32V50" stroke="#5d6c75" stroke-width="4"/>
    ${bag(36, 40, 88, 130)}${line('M54 88l8 8M58 112l10 -5M94 96l8 8M100 126l-9 7M66 140l9 5', '#c3d3d4', 1.8)}
    ${P('M188 44H292V170H188Z', '#4c8a91')}${P('M184 40H288V166H184Z', '#83bcc0')}${P('M264 40H288V166H254Z', '#66a3a9')}${line('M196 74Q190 110 197 152', '#d3ebeb', 6)}<ellipse cx="236" cy="62" rx="21" ry="9.500" fill="#e8d3b8"/><path d="M215 62A21 9.500 0 0 0 257 62" stroke="#a9d6d8" stroke-width="2.500" fill="none"/><path d="M240 30V52" stroke="#5d6c75" stroke-width="4"/>
    <rect x="46" y="179" width="68" height="3.500" fill="#fbfdfb"/><rect x="202" y="177" width="68" height="9" fill="#83bcc0"/>
    ${tag(80, 210, 'こうみつど', null, null, 13)}${tag(238, 210, 'ていみつど', null, null, 13)}${T(80, 238, '0.015〜0.025ミリ', 13, WHITE)}${T(238, 238, '0.05ミリ いじょう', 13)}`);

  // ---------- サイドガゼット ----------
  add('pbag-side-gusset', '320 254', 'ふつうのレジぶくろは、ひだりみぎにマチがあるサイドガゼット', `
    ${bg(254, '#e9dcbf')}${R(3, i => `<rect x="0" y="${58 + i * 56}" width="320" height="6" fill="#cdb98f"/>`)}${R(8, i => `<rect x="${6 + i * 40}" y="${30 + (i % 2) * 6}" width="26" height="${28 - (i % 2) * 6}" rx="3" fill="${['#d9a79a', '#b5cbb0', '#e6cf96', '#a9c0d2'][i % 4]}"/><rect x="${2 + i * 41}" y="${88 + (i % 3) * 5}" width="24" height="${26 - (i % 3) * 5}" rx="3" fill="${['#a9c0d2', '#e6cf96', '#d9a79a'][i % 3]}"/>`)}
    <rect y="196" width="320" height="58" fill="#a87c50"/><rect y="190" width="320" height="9" fill="#d3ae82"/>
    ${shadow(160, 206, 92, 6, 0.2)}
    ${P('M124 88Q118 70 126 58Q132 70 138 54Q142 70 150 60Q152 74 146 112H126Z', '#5f9f7f')}${P('M168 62H188V112H168Z', '#fffdf8')}${P('M168 62L173 50H183L188 62Z', '#6a98bd')}${P('M148 70h14v40h-14Z', '#c98f5c')}
    ${P('M108 34L82 46L92 122L78 198L108 206Z', '#6a98bd')}${P('M82 46L92 122L78 198L64 192L68 60Z', '#4f7fa8')}${P('M212 34L238 46L228 122L242 198L212 206Z', '#5d8db4')}${P('M238 46L228 122L242 198L256 192L252 60Z', '#426f96')}
    ${P('M108 206V34H134V64Q136 100 160 100T186 64V34H212V206Z', '#fbfdfb')}${P('M202 34H212V206H196Z', '#c3d3d4')}${line('M126 122Q132 148 126 182M176 122Q172 142 178 172', '#dbe5e5', 3)}
    ${tag(34, 122, 'マチ', 86, 130, 14)}${tag(286, 122, 'マチ', 234, 130, 14)}${tag(160, 230, 'サイドガゼット', null, null, 14)}`);

  // ---------- ボトムガゼット ----------
  add('pbag-bottom-gusset', '320 246', 'そこにマチがあるボトムガゼットはたちやすく、おべんとうやケーキのはこをたいらにいれるのにむく', `
    ${bg(246, '#a8c4b0')}<path d="M0 0H320V26H0Z" fill="#c9634e"/>${R(8, i => `<path d="M${i * 40} 0H${i * 40 + 20}V26Q${i * 40 + 10} 38 ${i * 40} 26Z" fill="#c9634e"/><path d="M${i * 40 + 20} 0H${i * 40 + 40}V26Q${i * 40 + 30} 38 ${i * 40 + 20} 26Z" fill="#fbf1d9"/>`)}
    <rect y="184" width="320" height="62" fill="#a87c50"/><rect y="166" width="320" height="22" fill="#d3ae82"/>
    ${shadow(160, 190, 92, 6, 0.2)}
    ${shadow(278, 184, 28, 4)}${P('M254 150H296V183H254Z', '#fffdf8')}${P('M296 150L306 144V177L296 183Z', '#d9cbb0')}${P('M254 150L264 144H306L296 150Z', '#f3dcd6')}${P('M266 146Q268 134 280 134T294 146H289Q288 139 280 139T271 146Z', '#fffdf8')}<circle cx="275" cy="167" r="7" fill="#c9634e"/>
    ${P('M88 184L104 158H232L216 184Z', '#4f7fa8')}
    ${P('M104 158L112 60H224L232 158Z', '#dbe8ea')}
    ${P('M98 174L110 150H222L210 174Z', '#5a4334')}${P('M98 174L110 150H222L210 174Z', '#3a3833')}${P('M103 171L112 153H156L149 171Z', '#fffdf8')}${P('M154 171L161 153H216L207 171Z', '#5f9f7f')}<circle cx="131" cy="162" r="4" fill="#c9634e"/><ellipse cx="172" cy="162" rx="9" ry="6" fill="#c98f5c"/><ellipse cx="193" cy="162" rx="8" ry="5" fill="#e5b844"/>
    ${P('M98 174H210V182H98Z', '#c9634e')}
    ${P('M88 184L104 158L112 60L96 72Z', '#c3d3d4', ' opacity=".7"')}${P('M216 184L232 158L224 60L208 72Z', '#a9bfc4', ' opacity=".85"')}
    ${P('M88 184L96 72H132V84Q152 94 172 84V72H208L216 184Z', '#fbfdfb', ' opacity=".32"')}
    ${line('M88 184H216L232 158', MD, 5)}
    ${tag(48, 128, 'おべんとう', 128, 178)}${tag(160, 216, 'そこに マチ（ボトムガゼット）', 160, 184, 13)}`);
})();
