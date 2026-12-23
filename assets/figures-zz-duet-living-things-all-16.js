// いきものの説明図 その16（ミミズの話・クラゲの話・たんぽぽの話・はちの話）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, person, add } = window.AHA_SCENE;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const dots = (c, l) => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const P = (c, d) => `<path d="${d}" fill="${c}"/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})">${svg}</g>`;
  const put = (x, y, s, svg, cx, cy, r = 0, f = 1) => at(x, y, s, `<g transform="translate(${-cx} ${-cy})">${svg}</g>`, r, f);
  const paint = (svg, l) => l.reduce((a, [p, q]) => a.replaceAll(p, q), svg);
  const f1 = n => +n.toFixed(1);
  const poly = (n, off, l) => Array.from({ length: n }, (_, i) => { const a = (off + 360 / n * i) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return l.map(([k, ...p]) => k + p.map(([x, y]) => `${f1(x * c - y * s)} ${f1(x * s + y * c)}`).join(' ')).join('') + 'Z'; }).join('');
  const text = s => `<g class="lb">${s}</g>`;

  // ---------- ミミズ ----------
  const worm = (d, w = 26) => `${line(d, '#b86a6a', w)}<g transform="translate(${f1(-w * .05)} ${f1(-w * .1)})">${line(d, '#d98f8c', f1(w * .78))}</g><path d="${d}" stroke="#b86a6a" stroke-width="${f1(w * .9)}" fill="none" stroke-dasharray="2.200 ${f1(w * .32)}"/><g transform="translate(${f1(-w * .08)} ${f1(-w * .2)})">${line(d, '#f2bfb8', f1(w * .13), ' opacity=".7"')}</g>`;
  add('earthworm-history', '320 270', 'しんかろんの ダーウィンが さいごに だした かがくの ほんは、ミミズの ほん', `${room(270, 214, '#d9e0cf', '#b98856')}<path d="M206 18H304V104H206Z" fill="${WHITE}"/><path d="M212 24H252V98H212ZM258 24H298V98H258Z" fill="#a9d4e2"/><path d="M212 98V78Q232 66 252 76V98ZM258 98V74Q280 64 298 78V98Z" fill="#8fb870"/>
    ${P('#4a4a55', 'M14 220C14 168 40 146 88 146S162 168 162 220Z')}${P('#393943', 'M128 154C150 164 162 184 162 220H112Q134 190 128 154Z')}${P(WHITE, 'M70 148L88 172L106 148Z')}
    ${P('#f3cfae', 'M88 26C122 26 134 52 132 84C130 116 112 134 88 134S46 116 44 84C42 52 54 26 88 26Z')}${P('#e6b58e', 'M112 34C128 44 134 62 132 84C130 116 112 134 88 134C120 116 124 70 112 34Z')}${line('M62 46Q70 36 84 34', '#fbe3cb', 6)}
    ${P('#dcdcd6', 'M44 70C34 76 34 98 42 108L52 96Q50 80 52 68ZM132 70C142 76 142 98 134 108L124 96Q126 80 124 68Z')}${P('#f4f1e8', 'M42 98C52 104 62 102 70 100Q88 92 106 100C114 102 124 104 134 98C140 140 118 184 88 188C58 184 36 140 42 98Z')}${P('#dcdcd6', 'M134 98C140 140 118 184 88 188C116 168 126 134 122 102Q130 102 134 98Z')}${line('M66 128Q66 150 76 166M88 130V172M110 128Q110 150 100 166', '#d3d2ca', 3)}${line('M78 112Q88 118 98 112', '#b9695c', 4)}
    ${P('#eec09a', 'M80 88Q88 76 96 88Q98 98 88 98T80 88Z')}${line('M58 68Q66 62 76 67M100 67Q110 62 118 68', '#f4f1e8', 6)}<circle cx="68" cy="82" r="4.600" fill="${INK}"/><circle cx="108" cy="82" r="4.600" fill="${INK}"/><circle cx="66.600" cy="80.400" r="1.600" fill="${WHITE}"/><circle cx="106.600" cy="80.400" r="1.600" fill="${WHITE}"/><circle cx="57" cy="94" r="6" fill="#e3aab2" opacity=".7"/><circle cx="119" cy="94" r="6" fill="#e3aab2" opacity=".6"/>
    <path d="M0 212H320V270H0Z" fill="#a87848"/><path d="M0 212H320V220H0Z" fill="#cf9f6c"/>${shadow(240, 224, 66, 7, .25)}
    ${P('#e9dfc6', 'M282 82L296 90V222L282 224Z')}${line('M286 90V220M291 92V220', '#c9bb9a', 1.600)}${P('#4f8a6c', 'M186 80H284V224H186Z')}${P('#3a6b52', 'M186 80H200V224H186ZM284 216V224H186V216Z')}${line('M210 92H274V208H210Z', '#e5c67a', 2)}${text(T(242, 122, 'ミミズ', 20, '#fffdf8', 'middle', 700))}
    ${worm('M218 188C222 164 240 168 242 180S258 194 266 166V150', 14)}${line('M264 146Q267 149 270 146', '#8e4a4c', 2)}
    ${tag(88, 244, 'ダーウィン', null, null, 14)}${tag(236, 244, 'さいごの かがくの ほん', null, null, 13)}`);

  add('earthworm-words', '320 250', '「ミミズ」は「めみえず」から かわった なまえと いわれる', `${bg(250, '#cfe3c4')}<path d="M0 124Q80 112 160 120T320 114V250H0Z" fill="#8b6549"/><path d="M0 124Q80 112 160 120T320 114V128Q200 136 0 140Z" fill="#7fae5e"/><path d="M0 222Q90 214 180 222T320 216V250H0Z" fill="#735039"/>${dots('#ab8565', [[22, 160, 6], [128, 150, 5], [300, 150, 5], [204, 238, 6], [60, 234, 5], [306, 212, 6]])}${line('M18 126q4 -20 -4 -32M32 124q-2 -16 8 -26M300 116q-4 -18 4 -30M286 116q0 -12 -8 -20', '#5f974f', 5)}
    <g transform="translate(4 8)" opacity=".35">${line('M-10 206C40 226 80 212 108 194S172 164 226 176', '#4f3525', 46)}</g>${worm('M-10 206C40 226 80 212 108 194S172 164 226 176', 46)}${line('M112 189C130 178 142 173 154 171', '#ecc0ab', 42)}<ellipse cx="232" cy="176" rx="27" ry="23" fill="#d98f8c"/>${line('M222 160Q232 156 242 161', '#f2bfb8', 5)}${line('M240 189Q249 192 254 184', '#8e4a4c', 3.400)}<circle cx="246" cy="177" r="5" fill="#e3aab2"/>
    <circle cx="227" cy="172" r="9" fill="none" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="4 3.500"/>
    ${P(WHITE, 'M28 22H120Q134 22 134 36V68Q134 82 120 82H28Q14 82 14 68V36Q14 22 28 22ZM200 22H292Q306 22 306 36V68Q306 82 292 82H200Q186 82 186 68V36Q186 22 200 22Z')}${text(T(74, 60, 'め みえず', 22, '#8a5a44', 'middle', 700) + T(246, 61, 'ミミズ', 26, '#b3545a', 'middle', 700))}${arrow(178, 52, 90, 30, '#e09d62', 13)}
    ${tag(270, 138, 'めが ない', 233, 165, 13)}`);

  // ---------- クラゲ ----------
  const JEL = '<path d="M-72 20Q-80 56 -70 92M-54 26Q-60 64 -52 104M54 26Q62 64 52 104M72 20Q82 56 70 92M-36 28Q-40 74 -34 112M36 28Q42 74 34 112" stroke="#d6e9f0" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-26 22C-44 50 -14 66 -30 94C-34 104 -28 112 -24 116C-10 104 -18 92 -10 78C-2 60 -16 44 -8 22ZM8 22C-4 46 20 64 6 90C2 102 8 112 14 118C24 106 18 92 26 78C36 58 20 42 28 22Z" fill="#eaf4f6" opacity=".92"/><path d="M-10 78C-2 60 -16 44 -8 22H-14C-20 46 -8 60 -18 80C-24 94 -20 104 -24 116C-10 104 -18 92 -10 78ZM26 78C36 58 20 42 28 22H22C16 44 30 58 20 78C12 94 18 104 14 118C24 106 18 92 26 78Z" fill="#b3cfdf"/><path d="M-88 12C-88 -40 -48 -72 0 -72S88 -40 88 12Q77 32 63 18Q50 38 33 22Q16 40 0 24Q-16 40 -33 22Q-50 38 -63 18Q-77 32 -88 12Z" fill="#d3e7ee"/><path d="M52 -57C74 -42 88 -18 88 12Q77 32 63 18Q50 38 33 22Q16 40 0 24C44 20 68 -18 52 -57Z" fill="#a9c9da"/><path d="M-70 -14Q-60 -44 -30 -56" stroke="#fffdf8" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="-24" cy="-28" rx="15" ry="8" fill="#c5b4d8" stroke="#fffdf8" stroke-width="5"/><ellipse cx="24" cy="-28" rx="15" ry="8" fill="#c5b4d8" stroke="#fffdf8" stroke-width="5"/><ellipse cx="-28" cy="-3" rx="18" ry="10" fill="#c5b4d8" stroke="#fffdf8" stroke-width="5"/><ellipse cx="28" cy="-3" rx="18" ry="10" fill="#c5b4d8" stroke="#fffdf8" stroke-width="5"/>';
  const bub = l => `<g fill="none" stroke="#cde2e8" stroke-width="2">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  // かさなる おさら（ふちが 8つに わかれる）
  const dish = (x, y, w, r = 0, on = 1) => { const k = [...Array(8)].map((_, i) => { const a = (i * 45 + 22.5) * Math.PI / 180; return [Math.cos(a) * w * .8, Math.sin(a) * w * .24]; }); const lobe = (c, d, m) => `<g fill="${c}">${k.map(([a, b]) => `<ellipse cx="${f1(a)}" cy="${f1(b + d)}" rx="${f1(w * .25 * m)}" ry="${f1(w * .13 * m)}"/>`).join('')}</g>`; return `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}">${P('#c77f72', `M${-w * .8} 2C${f1(-w * .5)} ${f1(w * .5)} ${f1(w * .5)} ${f1(w * .5)} ${f1(w * .8)} 2Z`)}${lobe('#d1897a', 4, 1)}${lobe('#efb7a6', 0, 1)}<ellipse rx="${f1(w * .72)}" ry="${f1(w * .22)}" fill="#f3c6b6"/>${on ? `<ellipse cy="1" rx="${f1(w * .42)}" ry="${f1(w * .12)}" fill="#e39f8f"/><ellipse cy="0" rx="${f1(w * .16)}" ry="${f1(w * .05)}" fill="${WHITE}"/>` : ''}${line(`M${f1(-w * .86)} ${f1(-w * .06)}Q${f1(-w * .7)} ${f1(-w * .2)} ${f1(-w * .44)} ${f1(-w * .26)}`, '#fde6dc', 3)}</g>`; };
  add('moon-jelly-growth', '320 280', 'クラゲの あかちゃんは どんな かたち？ かさなる おさら', `${bg(280, '#4d7fa6')}<path d="M0 0H320V70Q240 92 160 76T0 88Z" fill="#6598ba"/><path d="M40 0L0 200V280H60L96 0ZM210 0L236 280H300L256 0Z" fill="#83b0cb" opacity=".35"/>${bub([[30, 120, 5], [42, 98, 3], [290, 150, 5], [300, 128, 3], [198, 30, 3.500]])}
    <path d="M0 244Q60 222 122 228T236 238T320 230V280H0Z" fill="#6b6f78"/><path d="M0 262Q80 250 160 258T320 252V280H0Z" fill="#565a63"/><path d="M40 238Q70 228 100 230" stroke="#8d929b" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${P('#dfa293', 'M104 194H140L134 236H110Z')}${P('#c77f72', 'M126 194H140L134 236H122Z')}
    ${dish(122, 194, 46, 0, 0)}${dish(122, 176, 53, 0, 0)}${dish(122, 157, 60, 0, 0)}${dish(122, 137, 67, 0, 0)}${dish(122, 116, 74)}
    ${dish(222, 62, 66, -14)}${line('M150 96C158 88 164 82 172 78', WHITE, 3, ' stroke-dasharray="1 8"')}${arrow(222, 10, 0, 22, '#f2cf6b', 11)}
    ${tag(82, 30, 'どんな かたち？', null, null, 14)}${tag(248, 184, 'かさなる おさら', 174, 160, 14)}${tag(254, 112, 'ふわり', 232, 72, 13)}`);

  add('jellyfish-sting', '320 270', 'クラゲの しょくしゅに、めに みえない ほど ちいさな しほうが びっしり ならんで いる', `${bg(270, '#3f6f96')}<path d="M0 0H320V56Q240 78 160 62T0 74Z" fill="#5284aa"/><path d="M50 0L10 270H64L98 0Z" fill="#6a98bd" opacity=".35"/>${bub([[22, 190, 5], [34, 172, 3], [160, 22, 4]])}
    ${at(74, 88, .74, JEL)}
    <path d="M118 142L170 60L176 206L118 166Z" fill="${WHITE}" opacity=".28"/><circle cx="118" cy="154" r="14" fill="none" stroke="${WHITE}" stroke-width="3.500"/>
    <circle cx="232" cy="130" r="84" fill="${WHITE}"/><circle cx="232" cy="130" r="79" fill="#7fb0cc"/>
    ${P('#d6e4ee', 'M196 60C222 100 192 150 208 205Q232 214 256 205C240 150 270 100 244 52Q220 48 196 60Z')}${P('#a9c4da', 'M228 51Q238 50 244 52C270 100 240 150 256 205Q248 208 240 209C226 150 254 100 228 51Z')}
    ${[[203, 76, -70], [210, 100, -84], [207, 124, -96], [202, 148, -96], [201, 172, -90], [254, 74, 74], [257, 98, 88], [252, 122, 100], [248, 146, 98], [250, 170, 86], [229, 84, 0], [232, 116, 0], [226, 148, 0], [228, 180, 0]].map(([x, y, r]) => `<use href="#jellyfish-sting-n" transform="translate(${x} ${y}) rotate(${r})"/>`).join('')}
    <defs><g id="jellyfish-sting-n"><path d="M0 -13C9 -13 11 -4 10 3S5 13 0 13S-9 10 -10 3S-9 -13 0 -13Z" fill="${WHITE}"/><path d="M0 -10C6 -10 8 -3 7.500 2S4 10 0 10S-7 7 -7.500 2S-6 -10 0 -10Z" fill="#f0c27b"/><path d="M0 -10V-3Q6 -2 3 1T-4 3T3 6" stroke="#b3545a" stroke-width="2" fill="none" stroke-linecap="round"/></g></defs>
    ${tag(60, 214, 'しょくしゅ', 114, 156, 13)}${tag(160, 250, 'しょくしゅに ならぶ ちいさな はり', null, null, 14)}`);

  add('jellyfish-history', '320 260', 'くらい うみで、かさの ふちが みどりに ひかる オワンクラゲ', `<defs><radialGradient id="jellyfish-history-g"><stop offset="0" stop-color="#8df0b4" stop-opacity=".9"/><stop offset="1" stop-color="#4fc58a" stop-opacity="0"/></radialGradient></defs>${bg(260, '#1f3a57')}<path d="M0 0H320V64Q240 84 160 68T0 82Z" fill="#294a6b"/><path d="M0 214Q80 200 170 210T320 202V260H0Z" fill="#182e47"/>
    <ellipse cx="160" cy="128" rx="156" ry="64" fill="url(#jellyfish-history-g)" opacity=".42"/>
    ${line([-92, -78, -62, -46, -30, -14, 2, 18, 34, 50, 66, 82, 94].map((x, i) => `M${160 + x} ${f1(130 + 20 * Math.sqrt(Math.max(0, 1 - (x / 100) ** 2)))}q${i % 2 ? 8 : -8} 24 0 ${44 + (i * 7) % 20}t${i % 2 ? -4 : 4} 26`).join(''), '#a9cfd8', 1.800, ' opacity=".75"')}
    ${P('#7fa9c2', 'M58 128C58 70 100 34 160 34S262 70 262 128C250 158 70 158 58 128Z')}${P('#a4c8d8', 'M58 128C58 70 100 34 160 34C206 34 236 58 246 92C216 128 110 140 58 128Z')}
    <ellipse cx="160" cy="130" rx="101" ry="22" fill="#4a7896"/><ellipse cx="160" cy="126" rx="34" ry="9" fill="#cfe3ea"/>${line([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6 + .2; return `M${f1(160 + 34 * Math.cos(a))} ${f1(126 + 9 * Math.sin(a))}L${f1(160 + 98 * Math.cos(a))} ${f1(130 + 20 * Math.sin(a))}`; }).join(''), '#9cc3d3', 1.800)}
    ${line('M84 84Q104 52 140 46', WHITE, 8, ' opacity=".8"')}${line('M59 130A101 22 0 1 0 261 130A101 22 0 1 0 59 130', '#4fc58a', 4)}
    ${[...Array(20)].map((_, i) => { const a = i * Math.PI / 10; const x = f1(160 + 101 * Math.cos(a)), y = f1(130 + 22 * Math.sin(a)); return `<circle cx="${x}" cy="${y}" r="13" fill="url(#jellyfish-history-g)"/><circle cx="${x}" cy="${y}" r="4.200" fill="#c9ffdc"/>`; }).join('')}
    ${dots('#5f8aa6', [[24, 40, 2], [292, 30, 2.500], [40, 184, 2], [300, 170, 2], [280, 70, 1.600], [18, 112, 1.800]])}
    ${tag(262, 32, 'オワンクラゲ', 210, 62, 13)}${tag(160, 240, 'ひかる クラゲの ひみつ', null, null, 14)}`);

  add('jellyfish-words', '320 270', 'よるの うみに つきが うつって、そのそばに まるい クラゲが うかぶ。「うみの つき」', `${bg(270, '#2f4468')}<path d="M0 60Q160 30 320 60V120H0Z" fill="#3d5580"/>${dots('#e9e3c8', [[26, 26, 1.800], [60, 52, 1.500], [120, 22, 1.800], [168, 44, 1.500], [284, 24, 1.800], [300, 70, 1.500], [24, 80, 1.400], [206, 20, 1.500]])}
    <circle cx="88" cy="56" r="42" fill="#f7e9a8" opacity=".2"/><circle cx="88" cy="56" r="30" fill="#f7e9a8"/><path d="M106 32A30 30 0 1 1 66 76A34 34 0 0 0 106 32Z" fill="#e6d284"/>
    <path d="M0 112H320V270H0Z" fill="#2c5578"/><path d="M0 112H320V118H0Z" fill="#6f96b3"/><path d="M0 176Q80 166 160 174T320 168V270H0Z" fill="#244865"/>
    ${P('#f7e9a8', 'M58 128H118Q124 128 124 132T118 136H58Q52 136 52 132T58 128ZM48 142H110Q117 142 117 147T110 152H48Q41 152 41 147T48 142ZM62 158H132Q138 158 138 163T132 168H62Q56 168 56 163T62 158ZM52 175H112Q118 175 118 180T112 185H52Q46 185 46 180T52 175ZM70 192H112Q117 192 117 196T112 200H70Q65 200 65 196T70 192Z')}
    ${line('M8 134H34M146 128H176M290 130H312M12 162H36M284 152H308M10 196H40', '#5f8aa9', 3)}
    <circle cx="226" cy="166" r="66" fill="#cfe4ee" opacity=".14"/>${at(226, 168, .72, paint(JEL, [['#d3e7ee', '#eef0dc'], ['#a9c9da', '#cdd6c4'], ['#c5b4d8', '#d9c9e2']]))}
    ${tag(224, 78, 'うみに うつった つき', 123, 132, 13)}${tag(160, 250, 'うみの つきの ような いきもの', null, null, 14)}`);

  // ---------- たんぽぽ ----------
  const pet = (n, off, r, w, c) => P(c, poly(n, off, [['M', [-w * .6, -r * .35]], ['L', [-w, -r]], ['L', [0, -r * .94]], ['L', [w, -r]], ['L', [w * .6, -r * .35]]]));
  const FL = `${pet(24, 0, 50, 5.5, '#dda22c')}${pet(22, 7, 43, 5, '#eebb3c')}${pet(18, 3, 33, 4.6, '#f6cd55')}${pet(12, 0, 21, 4, '#eebb3c')}<circle r="8" fill="#dda22c"/>`;
  const leaf = (x, y, s, r = 0, f = 1, c = '#5f974f') => at(x, y, s, P(c, 'M0 0L18 -10L16 -20L34 -20L34 -32L52 -28L54 -40L78 -42L92 -34L84 -24L66 -18L62 -10L46 -10L40 0L24 -2Z'), r, f);
  const leaves = (x, y, s) => leaf(x, y, s, 0, 1) + leaf(x, y, s, 0, -1, '#528a45') + leaf(x, y, s, 24, 1, '#6ba55a') + leaf(x, y, s, -24, -1);
  // わたげ（たねは した）
  const SEED = `${line('M0 20V-14', '#cdbf9a', 1.800)}<path d="M-2.600 20Q-3 30 0 36Q3 30 2.600 20Q0 16 -2.600 20Z" fill="#8a6246"/>${line('M0 -14L-19 -24M0 -14L-14 -31M0 -14L-7 -35M0 -14V-37M0 -14L7 -35M0 -14L14 -31M0 -14L19 -24', WHITE, 2)}<ellipse cy="-29" rx="19" ry="8" fill="${WHITE}" opacity=".45"/>`;
  add('dandelion-seed-flight', '320 270', 'ふうっと ふくと、たんぽぽの わたげが ひとつずつ はなれて、かぜに のって ふわふわ とんでいく', `<defs><g id="dandelion-seed-flight-s">${SEED}</g></defs>${bg(270, '#94c3d6')}${cloud(150, 26, 1.100)}<path d="M0 196Q90 180 180 190T320 180V270H0Z" fill="#a3c77f"/><path d="M0 232Q90 222 190 228T320 222V270H0Z" fill="#86b065"/>
    ${P('#c9634e', 'M-10 270C-6 214 16 190 50 190S104 216 108 270Z')}${P('#a84c3a', 'M78 198C98 210 106 236 108 270H74Q90 236 78 198Z')}${P('#e6b58e', 'M34 168H66V196Q50 206 34 196Z')}
    ${P('#f3cfae', 'M50 66C82 66 100 88 100 112Q108 122 108 127Q106 131 100 131Q99 138 105 142Q106 150 98 152Q94 176 58 178C24 178 6 156 6 122S22 66 50 66Z')}${P('#e6b58e', 'M96 154Q90 176 58 178C24 178 6 156 6 122C22 164 62 170 96 154Z')}${P('#5a4334', 'M50 58C84 56 100 78 100 100C84 104 66 98 56 86C52 104 44 116 34 124C30 142 20 150 8 146C-6 96 12 60 50 58Z')}${line('M22 88Q32 72 52 70', '#7d604c', 6)}<ellipse cx="32" cy="130" rx="8" ry="10" fill="#e6b58e"/>${line('M76 116Q83 122 90 117', INK, 3.400)}<circle cx="76" cy="138" r="9" fill="#e3aab2"/><ellipse cx="104" cy="143" rx="4.500" ry="5" fill="#c9705f"/>
    ${line('M116 138q14 -4 24 -2M116 146h22M116 154q12 4 22 4', WHITE, 3.500)}
    ${line('M178 146C180 190 174 226 166 262', '#7fa565', 7)}${line('M96 236Q130 238 168 228', '#c9634e', 20)}<circle cx="171" cy="227" r="10" fill="#f3cfae"/>
    ${[-150, -128, -106, -84, -62, -40, -18, 4, 170, 192].map(r => `<use href="#dandelion-seed-flight-s" transform="translate(${f1(178 + 32 * Math.sin(r * Math.PI / 180))} ${f1(144 - 32 * Math.cos(r * Math.PI / 180))}) rotate(${r}) scale(.8)"/>`).join('')}<circle cx="178" cy="144" r="9" fill="#b99a6a"/>
    ${[[238, 146, 26, .85], [216, 88, 30, .8], [262, 96, 14, .9], [254, 48, 26, .75], [298, 60, 10, .8], [292, 134, 20, .8]].map(([x, y, r, s]) => `<use href="#dandelion-seed-flight-s" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`).join('')}
    ${line('M214 172Q246 184 270 166T312 164', WHITE, 4)}${tag(48, 32, 'ふうっ', null, null, 16)}${tag(268, 192, 'かぜ', 262, 171, 13)}${tag(236, 250, 'ふわふわ とんでいく', null, null, 14)}`);

  const ERA = [['#f5e6c8', '#c99a35'], ['#e2ecdc', '#5f9f7f'], ['#dcebee', '#6a98bd'], ['#ebe5f2', '#8f83bf']];
  const wd = t => [...t].reduce((n, c) => n + (c === ' ' ? .35 : 1), 0) > 13.9 ? 11.7 : 12.5;
  const hist = (name, alt, rows) => add(name, `320 ${rows.length * 45 + 8}`, alt, `${bg(rows.length * 45 + 8, '#f5e6c8')}${rows.map((r, i) => `<rect y="${4 + i * 45}" width="320" height="${i === rows.length - 1 ? 49 : 45.5}" fill="${ERA[r[4]][0]}"/>`).join('')}<path d="M110 26V${26 + 45 * (rows.length - 1)}" stroke="${WHITE}" stroke-width="5"/>${rows.map(([y, a, b, ic, e], i) => { const cy = 27 + i * 45, long = y.length > 4; return `<circle cx="110" cy="${cy}" r="20.500" fill="${ERA[e][1]}"/><circle cx="110" cy="${cy}" r="18" fill="#ebe3d0"/><g transform="translate(110 ${cy})">${ic}</g><g class="lb">${T(83, cy + 5, y, long ? 11.5 : 15, '', 'end', long ? '' : 700)}${b ? T(138, cy - 3, a, wd(a), '', 'start') + T(138, cy + 13, b, wd(b), '', 'start') : T(138, cy + 5, a, wd(a), '', 'start')}</g>`; }).join('')}`);
  const mf = (x, y, s, c = '#eebb3c', d = '#c98d24') => at(x, y, s, `${pet(11, 0, 9, 2.2, c)}<circle r="4" fill="${d}"/>`);
  hist('dandelion-history', 'たんぽぽの れきし。918ねんごろ ほんぞうわみょうに タナ、1684ねん いけばなの ほん、めいじに セイヨウタンポポ、1903ねん ラウンキエルの じっけん、1904ねん まきのが さっぽろで やせいかを ほうこく、1960ねんだいに ひろがる、1973ねん ほったの ちょうさ、1985ねん もりたが ざっしゅを はっけん、2001ねん ぜんこく ちょうさで 85%が ざっしゅ', [
    ['918ごろ', '『ほんぞうわみょう』に「タナ」', '', `${P('#e9dfc6', 'M-10 -11H10V12H-10Z')}${P('#4f7fa8', 'M-12 -12H8V11H-12Z')}${P(WHITE, 'M-8 -8H-2V5H-8Z')}${line('M5 -12V11', '#e5c67a', 1.600)}`, 0],
    ['1684', 'いけばなの ほんに たんぽぽ', '', `${line('M0 4V-4M0 2L-7 -3', '#5f974f', 2)}${mf(1, -7, .85)}${mf(-8, -4, .5)}${P('#6a98bd', 'M-6 2H6L8 9Q8 14 0 14T-8 9Z')}${P('#4f7fa8', 'M2 2H6L8 9Q8 14 0 14Q5 9 2 2Z')}`, 0],
    ['めいじ', 'セイヨウタンポポが くる', '（たべる・えさ）', `${P('#7fb4c9', 'M-18 5Q-9 2 0 5T18 5A18 18 0 0 1 -18 5Z')}${P('#8a5a40', 'M-13 0H13L9 8H-9Z')}${line('M-3 0V-14', '#6b4a35', 2)}${P(WHITE, 'M-1 -13Q9 -8 8 -2H-1Z')}${mf(-8, -4, .6)}`, 1],
    ['1903', 'ラウンキエル：つぼみを', 'きっても たね', `${line('M-5 14Q-3 6 -4 0', '#5f974f', 3)}${P('#7fae5e', 'M-10 -1C-10 -8 2 -8 2 -1C2 5 -10 5 -10 -1Z')}<ellipse cx="-4" cy="-3" rx="6" ry="2.500" fill="#f4d778"/>${line('M16 -10L-2 -8M16 -4L0 -9', '#8d9aa3', 2.600)}<circle cx="13" cy="-13" r="3" fill="none" stroke="#c9634e" stroke-width="2"/><circle cx="14" cy="0" r="3" fill="none" stroke="#c9634e" stroke-width="2"/>`, 2],
    ['1904', 'まきの：さっぽろで やせいか', '', `${P('#a9c18a', 'M-17 5L-6 -9L1 -1L8 -7L17 5Z')}${P(WHITE, 'M-6 -9L-10 -4L-6 -5L-2 -4Z')}${P('#7fae5e', 'M-17.600 4H17.600A18 18 0 0 1 -17.600 4Z')}${mf(-8, 7, .6)}${mf(1, 10, .6)}${mf(9, 6, .6)}`, 2],
    ['1960ねんだい', 'まちの かいはつと ともに', 'ひろがる', `${P('#9fb0bb', 'M-12 -10H-2V5H-12Z')}${P('#c98a6c', 'M0 -5H11V5H0Z')}${P(WHITE, 'M-10 -7h2.500v3h-2.500zM-6 -7h2.500v3h-2.500zM-10 -2h2.500v3h-2.500zM-6 -2h2.500v3h-2.500zM2.500 -2h2.500v3h-2.500zM6.500 -2h2.500v3h-2.500z')}${P('#8fb870', 'M-17.600 4H17.600A18 18 0 0 1 -17.600 4Z')}${mf(-9, 8, .5)}${mf(0, 11, .5)}${mf(9, 8, .5)}`, 3],
    ['1973', 'ほった：たんぽぽ ちょうさ', '', `${P('#b0835a', 'M-10 -11H10V13H-10Z')}${P(WHITE, 'M-8 -8H8V11H-8Z')}${P('#8d9aa3', 'M-4 -13H4V-8H-4Z')}${mf(-3, -2, .5)}${line('M3 -2H6M-5 5H6M-5 8H3', '#8d857a', 1.500)}`, 3],
    ['1985', 'もりた：ざっしゅを はっけん', '', `${mf(-9, -7, .7, '#f4d778')}${mf(9, -7, .7, '#dd9a2c')}${line('M-7 0L-2 4M7 0L2 4', '#6d6a63', 1.800)}${mf(0, 9, .8)}`, 3],
    ['2001', 'ぜんこく ちょうさ：85%が', 'ざっしゅ', `<circle r="14" fill="#eebb3c"/><path d="M0 0V-14A14 14 0 0 0 -11.300 -8.200Z" fill="#7fae5e"/><path d="M0 -14V0L-11.300 -8.200" stroke="${WHITE}" stroke-width="1.600" fill="none"/>`, 1],
  ]);

  add('dandelion-words', '320 250', 'たんぽぽの なまえは、つづみと いう ちいさな たいこの おと「たん・ぽぽ」から きたと いう せつが ゆうりょく', `<defs><g id="dandelion-words-f">${FL}</g></defs>${bg(250, '#e9dcc0')}<path d="M0 186Q90 172 180 180T320 172V250H0Z" fill="#a3c77f"/><path d="M0 218Q90 210 190 214T320 208V250H0Z" fill="#86b065"/>
    ${shadow(92, 196, 66, 7, .2)}<g transform="translate(92 116) rotate(-10)">
      ${P('#8a4636', 'M-52 -46C-30 -34 -18 -20 0 -20S30 -34 52 -46V46C30 34 18 20 0 20S-30 34 -52 46Z')}${P('#69332a', 'M-52 46C-30 34 -18 20 0 20S30 34 52 46V16C30 10 18 6 0 6S-30 10 -52 16Z')}${line('M-36 -26Q-20 -12 -6 -12', '#b8705c', 5)}
      ${line('M-54 -58L54 -34M-54 -34L54 -58M-54 -10L54 12M-54 12L54 -10M-54 34L54 58M-54 58L54 34', '#e07a4c', 5)}${line('M-4 -46Q-12 0 -4 46M6 -46Q-2 0 6 46', '#e8935f', 5)}
      <ellipse cx="-54" rx="15" ry="66" fill="#5a4030"/><ellipse cx="-57" rx="13" ry="62" fill="#e6d2a6"/><ellipse cx="54" rx="15" ry="66" fill="#5a4030"/><ellipse cx="57" rx="14" ry="62" fill="#f6ead0"/><ellipse cx="59" rx="8" ry="38" fill="#e6d2a6"/></g>
    ${line('M172 78Q184 98 178 122M186 66Q202 98 194 134', '#e09d62', 5)}
    ${line('M262 170Q264 200 260 222', '#7fa565', 8)}${leaves(260, 226, .6)}<use href="#dandelion-words-f" transform="translate(262 158) scale(.92)"/>
    ${text(T(208, 48, 'たん', 30, '#b3545a', 'middle', 700) + T(252, 72, 'ぽ', 30, '#b3545a', 'middle', 700) + T(290, 90, 'ぽ', 30, '#b3545a', 'middle', 700))}
    ${tag(92, 228, 'つづみ', null, null, 15)}`);

  // よこから みた はな。k=1 そとの へんが そりかえる
  const side = (x, y, k) => `<g transform="translate(${x} ${y})">${line('M0 34C2 70 -2 100 0 134', '#8db36f', 13)}${line('M4 40C6 70 3 100 4 134', '#6f9a56', 4)}
    ${[-78, -65, -52, -39, -26, -13, 0, 13, 26, 39, 52, 65, 78].map(r => `<path d="M-6 0L-9.500 -70L-4 -66L0 -71L4 -66L9.500 -70L6 0Z" fill="#dda22c" transform="translate(0 -4) rotate(${r})"/>`).join('')}${[-60, -45, -30, -15, 0, 15, 30, 45, 60].map(r => `<path d="M-5 0L-8.500 -56L-3 -52L0 -57L3 -52L8.500 -56L5 0Z" fill="${r > 20 ? '#eebb3c' : '#f6cd55'}" transform="translate(0 -4) rotate(${r})"/>`).join('')}
    ${P('#79aa5c', 'M-25 -12C-30 18 -20 42 0 46C20 42 30 18 25 -12Q0 -2 -25 -12Z')}${P('#5b8c45', 'M10 -8Q18 -9 25 -12C30 18 20 42 0 46C14 34 16 12 10 -8Z')}${line('M-13 -4Q-15 18 -7 34M0 -3V36M13 -4Q15 18 7 34', '#a6cc8a', 2)}
    ${k ? [[-1, '#8fc46c'], [1, '#6fa351']].map(([f, c]) => `<g transform="scale(${f} 1)">${P(c, 'M4 32C16 28 32 30 40 42C48 54 46 70 38 80C38 66 34 54 24 48C16 44 8 44 2 44Z')}${P(c, 'M2 36C10 38 20 46 22 58C24 70 18 80 12 86C14 74 12 62 4 54Z')}</g>`).join('') : [[-1, '#8fc46c'], [1, '#6fa351']].map(([f, c]) => `<g transform="scale(${f} 1)">${P(c, 'M2 45C18 44 32 28 33 0C22 6 12 24 2 45Z')}${P(c, 'M0 46C10 38 15 22 11 4C2 14 -2 30 0 46Z')}</g>`).join('')}</g>`;
  add('dandelion-native-vs-alien', '320 280', 'はなの したの みどりの へんが うえむきなのが にほんの たんぽぽ、したに そりかえるのが せいようの たんぽぽ', `<path d="M0 0H160V280H0Z" fill="#b9dbe2"/><path d="M160 0H320V280H160Z" fill="#f0dcc0"/><path d="M0 226Q80 214 160 220V280H0Z" fill="#a3c77f"/><path d="M160 220Q240 226 320 214V280H160Z" fill="#94b96f"/>${leaves(80, 256, .7)}${leaves(240, 256, .7)}
    ${side(80, 122, 0)}${side(240, 122, 1)}
    ${arrow(28, 122, 0, 28, '#5f93b8', 10)}${arrow(132, 122, 0, 28, '#5f93b8', 10)}${arrow(188, 204, 200, 26, '#c9634e', 10)}${arrow(292, 204, 160, 26, '#c9634e', 10)}<path d="M158.500 0H161.500V280H158.500Z" fill="${WHITE}"/>
    ${tag(80, 24, 'にほんの', null, null, 15)}${tag(240, 24, 'せいようの', null, null, 15)}${tag(80, 262, 'うえむき', null, null, 14)}${tag(240, 262, 'そりかえる', null, null, 14)}`);

  // ---------- ハチ ----------
  const TB = `${line('M-6 -4L-15 -10M-7 0L-17 2M-6 4L-14 12M6 -4L15 -10M7 0L17 2M6 4L14 12M-3 -17L-8 -25M3 -17L8 -25', '#4a3a30', 1.800)}${P('#edb944', 'M0 4C10 4 12 14 10 22Q6 32 0 34Q-6 32 -10 22C-12 14 -10 4 0 4Z')}${P('#4a3a30', 'M-11 13H11V17.500H-11ZM-10 22H10L8 26.500H-8ZM-5 30H5L0 36Z')}<circle r="8.500" fill="#c98f45"/><circle cx="-2" cy="-2" r="5" fill="#dfab66"/><ellipse cy="-13" rx="7" ry="5.500" fill="#4a3a30"/><path d="M-3 0C-18 4 -24 20 -16 26C-8 26 -2 12 -1 2ZM3 0C18 4 24 20 16 26C8 26 2 12 1 2Z" fill="${WHITE}" opacity=".85"/>`;
  const hex = (x, y) => `M${x} ${y - 18}l15.600 9v18l-15.600 9l-15.600 -9v-18z`;
  add('bee-dance', '320 280', 'みつを みつけて かえった ミツバチは、すの うえで 8のじを かくように おどり、なかまに はなの ばしょを おしえる', `<defs><g id="x-bee-dance-b">${TB}</g></defs>${bg(280, '#d9a548')}<path d="${[...Array(11)].map((_, r) => [...Array(12)].map((_, i) => hex(f1(i * 31.2 - (r % 2) * 15.6), r * 27)).join('')).join('')}" fill="#edcf86" stroke="#d3a04a" stroke-width="3.500"/>
    ${line('M150 84C96 34 30 96 44 146C56 196 116 212 150 192M150 84C204 34 270 96 256 146C244 196 184 212 150 192', WHITE, 6, ' stroke-dasharray="1 11"')}${line('M150 192l-9 -8l18 -9l-18 -9l18 -9l-18 -9l18 -9l-18 -9l18 -9l-18 -9l18 -9l-9 -9', '#c9634e', 4.500)}
    ${arrow(43, 150, 184, 16, '#c9634e', 11)}${arrow(257, 150, 176, 16, '#c9634e', 11)}
    <g transform="translate(150 130) scale(1.500)">${shadow(2, 12, 17, 20, .2)}<use href="#x-bee-dance-b"/></g>
    ${[[84, 140, 80], [216, 140, -80], [24, 212, 50], [286, 214, -50], [22, 62, 120]].map(([x, y, r]) => `<use href="#x-bee-dance-b" transform="translate(${x} ${y}) rotate(${r}) scale(.95)"/>`).join('')}
    ${P(WHITE, 'M236 10H300Q312 10 312 22V70Q312 82 300 82H236L206 98L224 76V22Q224 10 236 10Z')}${line('M268 50V76M268 70Q256 70 252 62', '#7fa565', 4)}${at(268, 38, 1, `${P('#e8a0b0', poly(6, 0, [['M', [-3, -3]], ['C', [-13, -12], [-9, -25], [0, -24]], ['C', [9, -25], [13, -12], [3, -3]]]))}<circle r="7" fill="#eebb3c"/>`)}
    ${tag(160, 256, '8のじに おどって ばしょを つたえる', null, null, 13.5)}`);
})();
