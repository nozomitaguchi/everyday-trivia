// 場面の図 からだ09：からだの あぶら（どこへ いくの・あかちゃん）、かさぶた
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const C = '#4a4f52', O = '#c9634e', FAT = '#dab65e';
  const ball = (x, y, r, c, hi = WHITE, o = 0.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${(x - r * 0.3).toFixed(1)}" cy="${(y - r * 0.35).toFixed(1)}" r="${(r * 0.32).toFixed(1)}" fill="${hi}" opacity="${o}"/>`;
  const g = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''} scale(${s})">${inner}</g>`;
  const co2 = (x, y, s = 1, rot = 0) => g(x, y, s, ball(-10, 0, 6, O) + ball(10, 0, 6, O) + ball(0, 0, 7, C), rot);
  const o2 = (x, y, s = 1, rot = 0) => g(x, y, s, ball(-5, 0, 6, O) + ball(5, 0, 6, O), rot);
  const h2o = (x, y, s = 1, rot = 0) => g(x, y, s, `<circle cx="-8" cy="6" r="4.500" fill="#fffdf8"/><circle cx="8" cy="6" r="4.500" fill="#fffdf8"/><path d="M-11.500 8.500a4.500 4.500 0 0 0 7 0M4.500 8.500a4.500 4.500 0 0 0 7 0" stroke="#a9b9c0" stroke-width="1.500" fill="none"/>` + ball(0, 0, 7, O), rot);
  const fat = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b98f3c"/><circle cx="${(x - r * 0.07).toFixed(1)}" cy="${(y - r * 0.07).toFixed(1)}" r="${(r * 0.92).toFixed(1)}" fill="${FAT}"/><circle cx="${(x - r * 0.35).toFixed(1)}" cy="${(y - r * 0.38).toFixed(1)}" r="${(r * 0.22).toFixed(1)}" fill="#fff3c9"/>`;
  const heat = (x, y, h = 20, c = O, n = 3) => `<path d="${Array.from({ length: n }, (_, i) => `M${x + (i - (n - 1) / 2) * 11} ${y}q-6 ${-h / 4} 0 ${-h / 2}t0 ${-h / 2}`).join('')}" stroke="${c}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`;
  // 右むきの 顔。原点は あたまの まんなか、半径 42
  const side = (x, y, s, { top = '#6a98bd', hair = '#6b4a35', hi = '#8a6449', blow = true, sleep = false } = {}) => g(x, y, s, `<path d="M-40 100C-40 60 -24 44 -2 44S32 58 34 100Z" fill="${top}"/><path d="M-12 32H14V46Q2 56 -12 46Z" fill="#e8b993"/><path d="M0 -42C24 -42 39 -27 39 -8C39 -3 41 0 44 5C47 10 45 14 40 14C38 15 38 17 38 20C37 33 24 42 4 42C-22 42 -42 26 -42 0C-42 -26 -22 -42 0 -42Z" fill="#f3cfae"/>${blow ? '<path d="M39 17Q44 20 43 24Q43 28 36 28Q32 23 39 17Z" fill="#e39a8c"/><ellipse cx="40.500" cy="23" rx="2" ry="3" fill="#8e3b30"/>' : '<path d="M28 25Q33 28 37 24" stroke="#a8573f" stroke-width="2.200" fill="none" stroke-linecap="round"/>'}<circle cx="17" cy="17" r="7" fill="#eda9a0" opacity=".8"/>${sleep ? `<path d="M19 1Q23 5 28 1" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round"/>` : `<ellipse cx="24" cy="0" rx="3" ry="4" fill="${INK}"/>`}<path d="M18 -10Q23 -14 29 -11" stroke="${hair}" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M37 -16C30 -20 25 -24 22 -30C18 -22 8 -16 -4 -15C-4 -6 -8 -2 -10 4C-20 4 -18 22 -8 20C-10 30 -16 36 -24 35C-40 28 -47 14 -47 -4C-47 -32 -26 -49 2 -49C24 -49 37 -36 37 -16Z" fill="${hair}"/><path d="M-34 -18C-28 -32 -16 -40 0 -41" stroke="${hi}" stroke-width="3.500" fill="none" stroke-linecap="round"/><ellipse cx="-11" cy="11" rx="6.500" ry="8.500" fill="#f3cfae"/><path d="M-13 7Q-8 8 -10 14" stroke="#e8b993" stroke-width="2" fill="none" stroke-linecap="round"/>`);

  // ---------- つかった あぶらは どこへ ----------
  {
    const jar = (x, lid) => `${shadow(x, 176, 66, 7)}<path d="M${x - 50} 58H${x + 50}Q${x + 62} 64 ${x + 62} 78V162Q${x + 62} 176 ${x + 48} 176H${x - 48}Q${x - 62} 176 ${x - 62} 162V78Q${x - 62} 64 ${x - 50} 58Z" fill="#e9f3f4"/><path d="M${x + 44} 60Q${x + 62} 64 ${x + 62} 78V162Q${x + 62} 176 ${x + 48} 176H${x + 40}Q${x + 53} 170 ${x + 53} 158V80Q${x + 53} 66 ${x + 44} 60Z" fill="#b9d5dc"/><path d="M${x - 54} 82V150" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><rect x="${x - 52}" y="46" width="104" height="14" rx="4" fill="#8a9ba5"/><rect x="${x - 52}" y="46" width="104" height="5" rx="2.500" fill="#b7c4ca"/>`;
    const p = [[-20, 104], [2, 92], [18, 112], [-6, 122], [-26, 126]];
    add('bfg-atoms', '320 226', 'もえると ねつは でるが、げんし そのものは きえない。はんのうの まえと あとで おもさは かわらない', `
      ${bg(226, '#dfe9dc')}<rect y="152" width="320" height="74" fill="#c9a27c"/><rect y="152" width="320" height="5" fill="#dcbb95"/>
      ${jar(78)}${jar(242)}
      <path d="M44 118C40 92 64 76 84 78C106 80 108 104 104 122C100 142 78 146 62 142C50 140 46 132 44 118Z" fill="#c79f4a"/><path d="M46 116C43 93 65 78 83 80C101 82 103 103 99 119C95 137 78 141 63 137C52 135 48 128 46 116Z" fill="${FAT}"/><path d="M56 98Q62 87 74 86" stroke="#fff3c9" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${p.map(([a, b]) => ball(78 + a, b, 7, C)).join('')}
      ${o2(118, 84, 0.85, 30)}${o2(122, 118, 0.85, -40)}${o2(114, 156, 0.85, 10)}${o2(76, 160, 0.85, -15)}${o2(38, 158, 0.85, 30)}
      ${co2(212, 88, 0.98, 20)}${co2(262, 82, 0.98, -15)}${co2(240, 116, 0.98, 35)}${co2(210, 148, 0.98, -20)}${co2(270, 148, 0.98, 10)}
      ${arrow(177, 112, 90, 28, '#e09d62', 9)}${heat(160, 84, 24)}${T(160, 50, 'ねつ', 13)}
      ${tag(80, 26, 'まえ：くろい つぶ 5こ', null, null, 11.5)}${tag(240, 26, 'あと：くろい つぶ 5こ', null, null, 11.5)}
      ${T(160, 206, 'つぶの かずは かわらない', 14)}`);
  }
  add('bfg-meerman', '320 230', 'ミーアマンは 2013ねんに 15キロ やせて、その 15キロは どこへ いったのかを しりたく なった', `
      ${room(230, 178, '#d6e6e6', '#b9a68c')}
      <path d="M0 40H320M0 86H320M0 132H320M40 0V174M100 0V174M160 0V174M220 0V174M280 0V174" stroke="#e8f1f0" stroke-width="2"/>
      <rect x="196" y="116" width="96" height="60" rx="5" fill="#f6efe2"/><rect x="190" y="108" width="108" height="12" rx="5" fill="${WHITE}"/><path d="M244 108V92Q244 86 252 86H258" stroke="#8a9ba5" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M244 124V176" stroke="#dccdb4" stroke-width="2"/><circle cx="237" cy="148" r="2.500" fill="#b99b76"/><circle cx="251" cy="148" r="2.500" fill="#b99b76"/>
      ${plant(280, 108)}
      ${shadow(92, 214, 50, 6)}<path d="M48 202H136L142 212H42Z" fill="#8a9ba5"/><path d="M50 200H134L136 204H48Z" fill="#c9d6da"/><rect x="42" y="211" width="100" height="5" rx="2.500" fill="#6b7a83"/>
      <path d="M92 108C62 108 50 128 52 152C52 174 58 186 60 198H124C126 186 132 174 132 152C134 128 122 108 92 108Z" fill="#fffdf8" opacity=".6"/><path d="M92 108C62 108 50 128 52 152C52 174 58 186 60 198H124C126 186 132 174 132 152C134 128 122 108 92 108Z" fill="none" stroke="#7f9aa5" stroke-width="1.800" stroke-dasharray="4 4"/>
      ${person(92, 203, 3.1, { top: '#5f9f7f', bottom: '#4f6f8c', hair: '#8a6449', mouth: 'M-1.500 -27Q0 -27.800 1.500 -27', arm: '<path d="M-6 -21.500L-9 -13.500M6 -21.500L10.500 -18L7.500 -24.500" stroke="#4e8a6c" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-9.300" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="6.800" cy="-25" r="1.900" fill="#f3cfae"/>' })}
      <path d="M150 74L128 90L168 82Z" fill="${WHITE}"/><rect x="142" y="26" width="164" height="60" rx="26" fill="${WHITE}"/>${T(224, 51, '15キロは', 15)}${T(224, 72, 'どこへ いった？', 15)}
      ${tag(248, 202, '2013ねん', null, null, 13)}`);

  add('bfg-equation', '320 250', 'しぼう 1こに、さんそ 78こが くっついて、にさんかたんそ 55こと みず 52こに なる', `
      ${bg(250, '#f3d3c4')}<rect x="214" width="106" height="210" fill="#dcebee"/>
      <path d="M214 0C226 40 202 74 214 108S204 176 214 210" stroke="#e5b39f" stroke-width="10" fill="none"/>
      <circle cx="150" cy="104" r="56" fill="#e8b3a0"/><circle cx="148" cy="102" r="50" fill="#f0c4b2"/>
      <circle cx="150" cy="112" r="32" fill="#f2cf6b" opacity=".45"/><path d="M150 76C158 90 174 98 172 116C170 132 160 138 150 138S130 132 128 118C127 108 134 104 137 96C140 102 143 104 145 103C149 96 146 86 150 76Z" fill="#e09d62"/><path d="M151 100C155 108 163 112 162 122C161 131 156 134 150 134S139 130 139 122C139 116 143 113 145 109C148 112 151 108 151 100Z" fill="#f7dc8c"/>
      ${fat(46, 54, 23)}${T(46, 96, 'しぼう 1', 13)}${T(46, 120, '＋', 18, '', 'middle', 700)}
      ${o2(26, 140, 0.9, 20)}${o2(54, 136, 0.9, -30)}${o2(40, 157, 0.9, 5)}${o2(68, 156, 0.9, 50)}${T(48, 186, 'さんそ 78', 13)}
      ${arrow(104, 80, 112, 18, '#c97f3e', 7)}${arrow(100, 128, 74, 18, '#c97f3e', 7)}
      ${arrow(228, 70, 66, 22, '#c97f3e', 7)}${arrow(228, 142, 114, 22, '#c97f3e', 7)}
      ${heat(150, 60, 24)}${T(150, 26, '＋ねつ', 14)}
      ${co2(252, 34, 0.9, -15)}${co2(286, 46, 0.9, 25)}${co2(254, 62, 0.9, 10)}${T(264, 92, 'にさんかたんそ', 12)}${T(264, 108, '55', 15, '', 'middle', 700)}
      ${h2o(250, 134, 0.9, -10)}${h2o(284, 138, 0.9, 20)}${h2o(262, 158, 0.9, 5)}${T(268, 190, 'みず 52', 13)}
      <rect y="210" width="320" height="40" fill="#c9b390"/>
      ${ball(44, 230, 7, C)}${T(57, 234.500, 'たんそ', 12.5, '', 'start')}${ball(136, 230, 7, O)}${T(149, 234.500, 'さんそ', 12.5, '', 'start')}<circle cx="230" cy="230" r="5.500" fill="${WHITE}"/>${T(241, 234.500, 'すいそ', 12.5, '', 'start')}`);

  {
    const box = (x, y, h, c, d, l) => `<rect x="${x}" y="${y}" width="58" height="${h}" fill="${c}"/><rect x="${x + 50}" y="${y}" width="8" height="${h}" fill="${d}"/><rect x="${x}" y="${y}" width="58" height="3" fill="${l}"/>`;
    const pan = x => `<path d="M${x - 58} 136H${x + 58}Q${x + 42} 152 ${x} 152T${x - 58} 136Z" fill="#a98a4d"/><rect x="${x - 60}" y="133" width="120" height="6" rx="3" fill="#dcc07c"/><path d="M${x} 150V170" stroke="#a98a4d" stroke-width="7"/>`;
    add('bfg-balance', '320 250', 'しぼう 10キロと さんそ 29キロで 39キロ。にさんかたんそ 28キロと みず 11キロで 39キロ。おもさは おなじ', `
      ${room(250, 206, '#e4e0ee', '#b98d66')}
      <path d="M108 216H212L200 204H120Z" fill="#8b6b3c"/><path d="M154 206L156 168H164L166 206Z" fill="#a98a4d"/><rect x="70" y="166" width="180" height="8" rx="4" fill="#c9a55c"/><rect x="70" y="166" width="180" height="3" rx="1.500" fill="#e9d194"/><circle cx="160" cy="170" r="8" fill="#e9d194"/><circle cx="160" cy="170" r="3.500" fill="#8b6b3c"/>
      ${pan(80)}${pan(240)}
      ${box(51, 113, 20, FAT, '#b98f3c', '#f3dd9c')}${box(51, 55, 58, '#e9a08f', '#c9634e', '#f5c4b7')}
      ${box(211, 77, 56, '#9aa7ae', '#6f7f88', '#c3ccd1')}${box(211, 55, 22, '#a9d2e2', '#6a98bd', '#d9eef4')}
      ${fat(30, 124, 9)}${o2(26, 84, 0.8, -25)}${o2(36, 66, 0.8, 30)}${co2(290, 100, 0.8, -20)}${co2(292, 120, 0.8, 15)}${drop(290, 66, 7)}
      ${T(76, 127.500, '10', 14, INK, 'middle', 700)}${T(76, 90, '29', 16, INK, 'middle', 700)}${T(236, 111, '28', 16, INK, 'middle', 700)}${T(236, 71, '11', 14, INK, 'middle', 700)}
      ${T(134, 74, 'さんそ', 12)}${T(134, 128, 'しぼう', 12)}${T(188, 71, 'みず', 12)}<g class="lb">${T(184, 98, 'にさんか', 11.5)}${T(184, 113, 'たんそ', 11.5)}</g>
      ${tag(76, 28, 'まえ 39キロ', null, null, 13)}${tag(240, 28, 'あと 39キロ', null, null, 13)}${arrow(176, 28, 90, 24, '#e09d62', 7)}
      ${T(160, 239, 'おもさは おなじ', 14)}`);
  }

  add('bfg-84', '320 240', 'しぼう 10キロの うち 8.4キロは にさんかたんその いちぶに なって はから でて いき、1.6キロが みずの いちぶに なる', `
      ${bg(240, '#c4dbe4')}<path d="M0 150Q60 118 130 142T320 124V240H0Z" fill="#a9cbb0"/>${cloud(280, 30, 0.8)}
      <path d="M112 116C140 90 170 74 214 70C250 58 306 76 300 104C310 130 270 146 236 136C190 146 150 134 112 122Z" fill="${WHITE}" opacity=".75"/>
      ${side(66, 98, 1, { top: '#c9634e' })}
      ${co2(150, 114, 0.7, 20)}${co2(178, 98, 0.8, -20)}${co2(190, 126, 0.8, 15)}${co2(218, 92, 0.9, 25)}${co2(232, 120, 0.9, -25)}${co2(262, 96, 1, 10)}${co2(276, 122, 0.9, 35)}
      ${tag(208, 52, 'にさんかたんそに なって はく')}
      ${T(150, 26, 'しぼう 10キロの ゆくえ', 15)}
      <rect y="160" width="320" height="80" fill="#8fae93"/>
      <rect x="20" y="176" width="235" height="32" fill="#e2bf69"/><rect x="20" y="176" width="235" height="6" fill="#f3dd9c"/><rect x="20" y="202" width="235" height="6" fill="#b98f3c"/><rect x="255.2" y="176" width="44.800" height="32" fill="#8fc0dc"/><rect x="255.200" y="176" width="44.800" height="6" fill="#c5e1ec"/><rect x="255.200" y="202" width="44.800" height="6" fill="#6a98bd"/>
      ${T(137, 197.500, 'いきへ 8.4キロ', 15, INK, 'middle', 700)}${T(277.500, 197, '1.6', 14, INK, 'middle', 700)}${T(137, 227, 'はく いき', 12.5)}${T(276, 227, 'みず', 12.5)}`);

  add('bfg-water', '320 256', 'できた みずは、おしっこ、うんち、あせ、はく いき、なみだなど、からだの みずと いっしょに でて いく', `
      ${room(256, 196, '#d9e8e2', '#c6b89f')}<path d="M0 44H320M0 92H320M0 140H320M56 0V192M132 0V192M208 0V192M284 0V192" stroke="#eaf3ee" stroke-width="2"/>
      ${shadow(108, 218, 40, 5)}${shadow(250, 217, 48, 6)}
      <rect x="262" y="104" width="34" height="62" rx="5" fill="#eef1ef"/><rect x="288" y="104" width="8" height="62" rx="4" fill="#cbd5d6"/><rect x="258" y="98" width="42" height="9" rx="4" fill="${WHITE}"/>
      <path d="M208 164H292V180Q288 194 276 198L280 216H232L238 200Q210 194 208 164Z" fill="#f4f6f3"/><path d="M276 166H292V180Q288 194 276 198L280 216H266L264 198Q278 188 276 166Z" fill="#cbd5d6"/><rect x="203" y="158" width="92" height="9" rx="4.500" fill="${WHITE}"/><path d="M206 167H292" stroke="#b9c5c6" stroke-width="2"/>
      ${drop(224, 112, 7, 0, '#e5c250')}<path d="M238 122q-3 -6 4 -7q-2 -5 4 -6q1 -4 5 -6q0 5 2 6q5 2 3 6q6 1 4 7q-11 4 -22 0z" fill="#8a6449"/>
      ${arrow(225, 154, 180, 18, '#e09d62', 6)}${arrow(248, 154, 180, 18, '#e09d62', 6)}
      ${person(108, 218, 3.7, { top: '#e5b844', bottom: '#4f7fa8', hair: '#5a4334', mouth: 'M-1.200 -26.600a1.200 1.200 0 1 0 2.400 0a1.200 1.200 0 1 0 -2.400 0' })}
      ${h2o(108, 156, 1.1)}
      <path d="M116 120C128 116 136 122 140 116C152 110 166 120 160 128C160 138 144 138 140 132C132 134 124 126 116 122Z" fill="${WHITE}" opacity=".92"/>${drop(143, 124, 2.6, 0, '#8fc0dc')}${drop(152, 126, 2.6, 0, '#8fc0dc')}
      ${drop(80, 94, 4)}${drop(138, 92, 4)}${drop(74, 108, 3.2)}${drop(94, 115, 3.4, 0, '#5b93c4')}
      ${tag(34, 78, 'あせ', 80, 94)}${tag(34, 132, 'なみだ', 94, 116)}${tag(182, 146, 'いき', 156, 128)}
      ${tag(214, 72, 'おしっこ', 224, 108)}${tag(280, 72, 'うんち', 252, 112)}
      ${T(160, 28, 'もえて できた みず', 14)}${T(160, 243, 'からだの みずと いっしょに でる', 14)}`);

  {
    const xy = Array.from({ length: 100 }, (_, i) => { const r = 58 * Math.sqrt((i + 0.6) / 100), a = i * 2.39996; return [+(r * Math.cos(a)).toFixed(1), +(r * Math.sin(a)).toFixed(1)]; });
    const dots = (l, x, y) => `<g transform="translate(${x} ${y})" stroke-linecap="round" fill="none"><path d="${l.map(([a, b]) => `M${+(a - 2.8).toFixed(1)} ${b}h5.600`).join('')}" stroke="${O}" stroke-width="3.400"/><path d="${l.map(([a, b]) => `M${a} ${b}h0`).join('')}" stroke="${C}" stroke-width="4.200"/></g>`;
    const bub = (x, c) => `<circle cx="${x}" cy="96" r="70" fill="${WHITE}"/><circle cx="${x}" cy="96" r="65" fill="${c}"/>`;
    add('bfg-breath', '320 246', 'すう くうきの にさんかたんそは やく 0.04パーセント、はく いきには やく 4パーセント。やく 100ばい', `
      ${bg(246, '#a9cfe0')}<path d="M0 176Q80 158 160 172T320 166V246H0Z" fill="#9cc39c"/><path d="M0 206Q120 192 320 210V246H0Z" fill="#7fae88"/>${tree(298, 208, 1.2, '#4f8f72')}
      ${bub(78, '#dcebf2')}${bub(242, '#f3e3d2')}
      ${dots([[0, 0]], 78, 96)}${dots(xy, 242, 96)}
      ${person(160, 228, 1.65, { top: '#c9634e', mouth: 'M-1.200 -27a1.200 1.200 0 1 0 2.400 0a1.200 1.200 0 1 0 -2.400 0' })}
      ${arrow(144, 184, 128, 26, '#5b93c4', 7)}${arrow(200, 164, 52, 26, '#e09d62', 7)}
      ${tag(78, 17, 'すう くうき', null, null, 13)}${tag(242, 17, 'はく いき', null, null, 13)}
      ${tag(62, 174, 'やく 0.04%', null, null, 13)}${tag(246, 172, 'やく 4%', null, null, 13)}
      ${tag(160, 34, '×100', null, null, 14)}<g class="lb">${co2(108, 230, 0.7)}</g>${T(10, 234, 'にさんかたんそ', 11.5, '', 'start')}`);
  }
  {
    const puff = (x, y, on) => g(x, y, 0.68, `<path d="M-14 9C-20 9 -20 0 -14 -1C-14 -9 -4 -11 0 -6C5 -11 15 -7 14 0C20 1 20 9 14 9Z" fill="${on ? '#e09d62' : WHITE}"/>`);
    add('bfg-perbreath', '320 246', 'やすんで いる とき、1ぷんに 12かいの いきで やく 200ミリリットルの にさんかたんそを はく。1かいで やく 33ミリグラム、その うち たんそは やく 8.9ミリグラム', `
      ${room(246, 196, '#e6dcea', '#c9a27c')}
      <circle cx="42" cy="42" r="22" fill="#8a6449"/><circle cx="42" cy="42" r="18" fill="${WHITE}"/><path d="M42 42V29M42 42L50 46" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/>
      ${shadow(76, 224, 66, 7)}<rect x="22" y="112" width="112" height="84" rx="14" fill="#6f9c8c"/><rect x="28" y="116" width="100" height="40" rx="10" fill="#86b3a2"/><rect x="24" y="172" width="108" height="42" rx="8" fill="#5c8778"/><rect x="28" y="168" width="100" height="16" rx="7" fill="#94bfae"/>
      ${person(78, 206, 2.3, { legs: false, top: '#e5b844', hair: '#3f3a36' })}
      <path d="M68 178Q60 180 60 192V214M88 178Q96 180 96 192V214" stroke="#4f6f8c" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M54 220H64M92 220H102" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <rect x="10" y="146" width="22" height="70" rx="10" fill="#4f7a6b"/><rect x="124" y="146" width="22" height="70" rx="10" fill="#4f7a6b"/>
      ${Array.from({ length: 12 }, (_, i) => puff(150 + (i % 6) * 29, 62 + (i / 6 | 0) * 26, i === 0)).join('')}
      ${tag(222, 30, '1ぷんに 12かい', null, null, 13)}${T(222, 119, 'あわせて やく200ミリリットル', 11.5)}
      <path d="M150 130H314V190H150Z" fill="#f3d2ad"/>${puff(172, 146, true)}${T(192, 150, '1かいで', 12, '', 'start')}
      <g class="lb">${T(232, 166, 'やく33ミリグラム', 13, '', 'middle', 700)}${T(232, 183, 'たんそは やく8.9ミリグラム', 11.5)}</g>
      ${T(232, 230, 'やすんで いる とき', 13)}`);
  }
  add('bfg-day', '320 250', '8じかん ねて、8じかん やすんで、8じかん かるく うごく 1にちなら、はく にさんかたんそは やく 0.74キロ。ねむって いる あいだだけで やく 200グラム', `
      <rect width="107" height="150" fill="#5b628c"/><rect x="107" width="106" height="150" fill="#f3e6d6"/><rect x="213" width="107" height="150" fill="#bcdcea"/>
      <rect y="126" width="107" height="24" fill="#474c70"/><rect x="107" y="126" width="106" height="24" fill="#d8bd97"/><path d="M213 116Q260 104 320 114V150H213Z" fill="#8fbf95"/>
      <path d="M88 40a13 13 0 1 0 6 20a11 11 0 0 1 -6 -20z" fill="#f2dc8c"/><circle cx="20" cy="50" r="1.500" fill="#fff"/><circle cx="58" cy="44" r="1.500" fill="#fff"/>
      <rect x="8" y="82" width="7" height="56" rx="3" fill="#8a6449"/><rect x="10" y="112" width="90" height="16" rx="4" fill="#a97f5e"/><path d="M14 138V126M96 138V126" stroke="#8a6449" stroke-width="6"/><rect x="14" y="98" width="28" height="15" rx="7" fill="${WHITE}"/>
      <circle cx="32" cy="92" r="13" fill="#f3cfae"/><path d="M19 93C18 80 26 77 34 78C44 79 47 88 45 92C40 86 28 86 19 93Z" fill="#5a4334"/><path d="M25 94q3 2 5 0M35 94q3 2 5 0" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M42 102Q70 92 98 104V120H34Q34 108 42 102Z" fill="#6a98bd"/><path d="M42 102Q70 92 98 104V108Q68 97 40 107Z" fill="#a9cbe0"/>
      <rect x="126" y="76" width="68" height="52" rx="10" fill="#6f9c8c"/><rect x="122" y="108" width="76" height="28" rx="7" fill="#86b3a2"/>${person(160, 133, 1.3, { legs: false, top: '#6a98bd' })}<path d="M154 118V136M166 118V136" stroke="#5a5f70" stroke-width="7" stroke-linecap="round"/><path d="M152 141h5M163 141h5" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      ${tree(300, 116, 1.2)}${shadow(258, 138, 16, 3)}${person(258, 138, 1.45, { top: '#6a98bd', arm: '<path d="M-6 -21L-11 -16M6 -21L10 -14" stroke="#5887ab" stroke-width="3.600" stroke-linecap="round"/><circle cx="-11.800" cy="-15" r="1.800" fill="#f3cfae"/><circle cx="10.500" cy="-13" r="1.800" fill="#f3cfae"/>', legs: false })}<path d="M254 119L246 135M262 119L267 136" stroke="#5a5f70" stroke-width="7" stroke-linecap="round"/><path d="M244 137h6M266 138h6" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>
      ${tag(53, 18, 'ねる 8じかん', null, null, 11.5)}${tag(160, 18, 'やすむ 8じかん', null, null, 11.5)}${tag(266, 18, 'うごく 8じかん', null, null, 11.5)}
      <rect y="150" width="320" height="100" fill="#dcc6a3"/>
      <path d="M8 156V162H100V156" stroke="#5b628c" stroke-width="3" fill="none" stroke-linejoin="round"/>${T(54, 178, 'やく200グラム', 12.5, '', 'middle', 700)}
      <path d="M8 186V194H312V186" stroke="#a8573f" stroke-width="3" fill="none" stroke-linejoin="round"/>
      ${co2(40, 214, 0.9, -15)}${T(168, 219, '1にちで やく0.74キロ', 15, '', 'middle', 700)}${T(160, 240, 'たべた とうの ぶんも ふくむ', 12)}`);

  add('bfg-look', '320 236', 'さむい ひに まどガラスや かがみに いきを かけると、いきの なかの みえない すいじょうきが ひやされて みずの つぶに なり、しろく くもる', `
      ${bg(236, '#ecd9c0')}<rect x="144" y="14" width="164" height="172" rx="4" fill="#a97f5e"/><rect x="152" y="22" width="148" height="156" fill="#b5cfdd"/>
      <path d="M152 140Q190 122 230 136T300 128V178H152Z" fill="#f1f6f7"/><path d="M270 130l-13 0l7 -13h-4l8 -13l8 13h-4l7 13z" fill="#7da394"/>
      ${[[166, 38], [206, 32], [246, 46], [284, 34], [290, 74], [262, 80], [238, 118], [172, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#fff"/>`).join('')}
      <rect x="222" y="22" width="7" height="156" fill="#a97f5e"/><rect x="134" y="182" width="184" height="12" rx="3" fill="#c49a74"/><rect x="134" y="182" width="184" height="4" rx="2" fill="#dcbb95"/><rect y="194" width="320" height="42" fill="#d9bd98"/>
      <path d="M156 84C156 64 178 58 192 64C212 60 222 78 218 92C222 110 200 118 186 114C168 118 154 102 156 84Z" fill="#fff" opacity=".9"/>
      ${side(62, 104, 1.02, { top: '#5f9f7f' })}
      <path d="M112 122q8 -10 16 -4t16 -5M112 132q9 -7 17 -2t17 -4M114 113q7 -10 14 -6t14 -7" stroke="${WHITE}" stroke-width="3.600" fill="none" stroke-linecap="round"/>
      <path d="M200 98L236 82L240 116Z" fill="${WHITE}" opacity=".7"/><circle cx="264" cy="98" r="33" fill="${WHITE}"/><circle cx="264" cy="98" r="29" fill="#a9c9d8"/>${[[250, 88, 6], [266, 82, 5], [280, 92, 6.5], [256, 106, 6.5], [272, 108, 5], [263, 95, 3.5], [282, 106, 3.5], [262, 119, 4]].map(([x, y, r]) => ball(x, y, r, '#e6f3f8', '#fff', 1)).join('')}
      ${tag(190, 44, 'しろく くもる', 188, 80)}${tag(264, 152, 'みずの つぶ', 264, 119)}
      ${T(66, 32, 'はーっ', 18, '#5b7f95', 'middle', 700)}${T(160, 221, 'いきの すいじょうきが ひえて、みずに なる', 13)}`);

  // ---------- あかちゃんは なぜ ぷくぷく ----------
  // すわった あかちゃん。(x, y) は おしり、高さ 約 60*s。f=0 ほっそり、1 ぷくぷく
  const S = '#f3cfae', SD = '#e2ad88';
  const baby = (x, y, s, { f = 1, top = '#8fc0b0', td = '#6fa595', brain = '', back = '' } = {}) => {
    const w = 7 + 3.5 * f, two = fn => fn(-1) + fn(1);
    return g(x, y, s, `${two(k => `<path d="M${k * 8} -7L${k * 20} -5" stroke="${td}" stroke-width="${w + 3}" stroke-linecap="round"/><path d="M${k * 17} -5.500L${k * 24} -5" stroke="${S}" stroke-width="${w + 1.5}" stroke-linecap="round"/><ellipse cx="${k * 28}" cy="-7" rx="4" ry="${5 + f}" fill="${S}"/><path d="M${k * 23} ${-9 - f}q${k * 2} 4 0 ${7 + f}" stroke="${SD}" stroke-width="1.200" fill="none" stroke-linecap="round"/>`)}<ellipse cy="-15" rx="${12.5 + 3 * f}" ry="15" fill="${top}"/>${two(k => `<path d="M${k * 10} -24L${k * (17 + 2 * f)} -15" stroke="${td}" stroke-width="${w}" stroke-linecap="round"/><path d="M${k * (16 + 2 * f)} -16.500L${k * (18 + 3 * f)} -11" stroke="${S}" stroke-width="${w - 1}" stroke-linecap="round"/><circle cx="${k * (17 + 3 * f)}" cy="-7" r="${3.2 + 0.8 * f}" fill="${S}"/>${f ? `<path d="M${k * 16} -9q${k * 4} 2 ${k * 8} -.500" stroke="${SD}" stroke-width="1.200" fill="none" stroke-linecap="round"/>` : ''}`)}<circle cy="-42" r="16" fill="${S}"/>${two(k => `<circle cx="${k * 16}" cy="-41" r="3" fill="${S}"/>`)}${f ? `<ellipse cx="-9.500" cy="-36" rx="8" ry="7" fill="${S}"/><ellipse cx="9.500" cy="-36" rx="8" ry="7" fill="${S}"/>` : ''}${brain || '<path d="M-10 -54Q0 -62 10 -54Q4 -53 1 -50Q0 -54 -10 -54Z" fill="#8a6449"/>'}<circle cx="-5.500" cy="-41" r="1.500" fill="${INK}"/><circle cx="5.500" cy="-41" r="1.500" fill="${INK}"/><ellipse cx="-10" cy="-36" rx="3" ry="2.300" fill="#eda9a0"/><ellipse cx="10" cy="-36" rx="3" ry="2.300" fill="#eda9a0"/><path d="M-2.500 -35.500Q0 -33 2.500 -35.500" stroke="#a8573f" stroke-width="1.200" fill="none" stroke-linecap="round"/>`);
  };
  {
    const pod = (x, h, c, d, l) => `<rect x="${x - 33}" y="${200 - h}" width="66" height="${h}" fill="${c}"/><rect x="${x + 25}" y="${200 - h}" width="8" height="${h}" fill="${d}"/><rect x="${x - 33}" y="${200 - h}" width="66" height="4" fill="${l}"/>`;
    add('bfy-15', '320 246', 'うまれた ときの たいしぼうは、ひとが やく 15パーセントで いちばん おおい。モルモットは やく 11パーセント、タテゴトアザラシは やく 10パーセント、かちくの おおくは 1〜5パーセント', `
      ${bg(246, '#d3e5e4')}<rect y="196" width="320" height="50" fill="#d0b48c"/><rect y="196" width="320" height="4" fill="#e6d0ae"/>
      ${pod(44, 105, '#e09d62', '#c47f45', '#f0c39a')}${pod(121, 77, FAT, '#b98f3c', '#f0dc9f')}${pod(198, 70, FAT, '#b98f3c', '#f0dc9f')}
      <rect x="242" y="165" width="66" height="28" fill="#aab6bb" opacity=".55"/><path d="M242 165H308M242 172H308M242 179H308M242 186H308" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="4 3"/><rect x="242" y="193" width="66" height="7" fill="#8a9ba5"/>
      ${baby(44, 95, 0.98, { top: '#c9634e', td: '#b1503c' })}
      <path d="M94 122C92 104 106 96 122 98C130 88 148 92 150 106C153 114 148 122 142 122Z" fill="#b98058"/><path d="M110 99Q122 95 128 99Q130 112 124 122H106Q104 108 110 99Z" fill="#fbf1e2"/><path d="M140 95Q147 98 150 106Q152 114 146 116Q138 112 140 95Z" fill="#fbf1e2"/><path d="M130 97Q124 92 127 88Q134 88 136 95Z" fill="#8a5c3c"/><circle cx="138" cy="104" r="2.200" fill="${INK}"/><circle cx="150.500" cy="108" r="1.600" fill="#c98a80"/><path d="M103 122h7M133 122h7" stroke="#e3aa94" stroke-width="3.500" stroke-linecap="round"/>
      <path d="M168 128C164 118 180 108 200 106C204 96 222 94 226 106C230 118 224 129 214 129H176Q166 132 162 126Q160 118 168 124Z" fill="#f4f2ea"/><path d="M168 128C180 124 200 128 222 124Q220 129 214 129H176Q166 132 162 126Z" fill="#cfd3cf"/><path d="M203 120Q200 128 208 131Q212 128 210 120Z" fill="#dde0dc"/><circle cx="211" cy="107" r="2.400" fill="${INK}"/><circle cx="222" cy="107" r="2.400" fill="${INK}"/><ellipse cx="217" cy="112" rx="2.600" ry="1.900" fill="${INK}"/><path d="M212 116l-6 1M222 116l6 1" stroke="#a5aaa6" stroke-width="1"/>
      <path d="M255 164V150M264 164V150M285 164V150M293 164V150" stroke="#d6938d" stroke-width="5.500"/><path d="M249 142Q242 142 244 136Q248 133 249 138" stroke="#d6938d" stroke-width="2" fill="none"/><ellipse cx="273" cy="143" rx="25" ry="13" fill="#ecb3ab"/><circle cx="295" cy="136" r="12" fill="#ecb3ab"/><path d="M285 128L286 118L294 125Z" fill="#d6938d"/><rect x="302" y="133" width="7" height="9" rx="3" fill="#d6938d"/><circle cx="297" cy="133" r="1.800" fill="${INK}"/>
      ${T(41, 154, '15%', 17, INK, 'middle', 700)}${T(118, 168, '11%', 16, INK, 'middle', 700)}${T(195, 171, '10%', 16, INK, 'middle', 700)}${T(275, 183, '1〜5%', 15, INK, 'middle', 700)}
      ${T(44, 217, 'ひと', 13)}${T(121, 217, 'モルモット', 12.5)}${T(198, 217, 'アザラシ', 12.5)}${T(275, 217, 'かちくなど', 12.5)}
      ${tag(206, 24, 'うまれた ときの しぼう', null, null, 13)}${T(160, 238, 'ひとが いちばん おおい', 13)}`);
  }

  add('bfy-peak', '320 246', 'うまれた あとも しぼうは ふえて、せいご 4〜9かげつごろに やく 25パーセントで いちばん おおく なり、その あと ゆっくり へる', `
      ${bg(246, '#e9dcec')}<rect x="226" y="14" width="66" height="50" rx="4" fill="#cfe3ec"/><path d="M259 14V64M226 39H292" stroke="${WHITE}" stroke-width="3"/>
      <path d="M0 145.500H34C64 145 78 105 112 105C160 105 210 137 270 138.400H320V210H0Z" fill="${FAT}"/><path d="M0 145.500H34C64 145 78 105 112 105C160 105 210 137 270 138.400H320" stroke="#f3dd9c" stroke-width="5" fill="none"/>
      <path d="M82 114Q96 105 112 105Q134 105 154 111V210H82Z" fill="#e8a75f" opacity=".7"/>
      <ellipse cx="38" cy="140" rx="30" ry="7" fill="#a9cbe0"/><path d="M24 126Q50 120 66 134Q64 143 46 143H26Z" fill="#f4f6f3"/><path d="M36 126Q52 128 60 142" stroke="#cbd5d6" stroke-width="2" fill="none"/><circle cx="22" cy="130" r="11" fill="${S}"/><path d="M13 124Q18 116 27 120Q20 121 13 124Z" fill="#8a6449"/><path d="M17 131q2 2 4 0M25 131q2 2 4 0" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/><circle cx="27" cy="135" r="2" fill="#eda9a0"/>
      ${baby(116, 107, 1.22)}
      ${person(270, 139, 1.75, { top: '#6a98bd', bottom: '#5a5f70' })}
      ${T(36, 176, 'やく15%', 13.5, '', 'middle', 700)}${T(118, 162, 'やく25%', 16, '', 'middle', 700)}${T(118, 182, 'いちばん おおい', 11.5)}${T(270, 176, 'やく16%', 13.5, '', 'middle', 700)}
      ${arrow(222, 150, 97, 34, '#a8742c', 6)}${T(200, 194, 'ゆっくり へる', 11.5)}
      <rect y="206" width="320" height="40" fill="#b99b86"/>${T(45, 231, 'うまれた とき', 11.5)}${T(130, 231, '4〜9かげつ', 13)}${T(252, 231, 'ししゅんきの まえ', 12.5)}
      ${tag(64, 22, 'しぼうの わりあい', null, null, 11.5)}`);

  add('bfy-brain', '320 246', 'あかちゃんの のうは、からだが つかう エネルギーの 50〜60パーセントを つかうと みつもられ、しぼうは のうを まもる たくわえに なると かんがえられて いる', `
      ${room(246, 190, '#cfe0d6', '#d8bd97')}<ellipse cx="96" cy="212" rx="88" ry="18" fill="#c9634e"/><ellipse cx="96" cy="209" rx="78" ry="14" fill="#d98472"/>
      ${baby(96, 212, 2.55, { top: '#f0dfb4', td: '#dcc48e', brain: '<path d="M-13 -46C-15 -52 -10 -57 -5 -56C-2 -59 3 -59 5 -56C11 -57 15 -52 13 -46C9 -44 4 -45 0 -45S-9 -44 -13 -46Z" fill="#e59aa4"/><path d="M0 -57V-46M-9 -53q4 -1 4 3M-4 -50q-3 1 -3 4M9 -53q-4 -1 -4 3M4 -50q3 1 3 4" stroke="#c4707e" stroke-width="1.100" fill="none" stroke-linecap="round"/>' })}
      ${fat(82, 184, 9)}${fat(101, 190, 10)}${fat(114, 175, 7)}${fat(95, 172, 7)}
      ${arrow(146, 94, 2, 44, '#e09d62', 8)}
      <path d="M233 48H265V40Q265 34 257 33Q255 20 249 20T241 33Q233 34 233 40Z" fill="#e2ad88"/><rect x="224" y="46" width="50" height="14" rx="4" fill="#6a98bd"/>
      <path d="M222 60H276Q286 66 286 78V178Q286 188 276 188H222Q212 188 212 178V78Q212 66 222 60Z" fill="#fbf7ea"/><path d="M212 122.500H286V178Q286 188 276 188H222Q212 188 212 178Z" fill="#e59aa4"/><path d="M212 111H286V122.500H212Z" fill="#efc0c5"/><path d="M212 111H286M212 122.500H286" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="4 3"/><path d="M278 61Q286 66 286 78V178Q286 188 276 188H270Q278 186 278 176Z" fill="#5a4334" opacity=".12"/>
      ${T(247, 94, 'ほか', 14)}${T(247, 148, 'のう', 16, '', 'middle', 700)}${T(247, 168, '50〜60%', 13.5, '', 'middle', 700)}
      ${tag(180, 26, 'のう', 124, 74)}${T(249, 209, 'つかう エネルギー', 13)}${tag(44, 142, 'たくわえ', 82, 184)}${T(160, 240, 'たくわえが のうを まもる', 13)}`);

  add('bfy-rebound', '320 236', 'こどもの BMIは、あかちゃんの ころに あがった あと、ようじきに さがり、6さい ぜんごで また あがりはじめる', `
      ${bg(236, '#c6dfea')}${cloud(196, 62, 0.9)}
      <path d="M0 176C20 116 44 112 66 114C110 118 130 166 176 167C226 167 268 128 320 98V236H0Z" fill="#8fbf95"/><path d="M0 176C20 116 44 112 66 114C110 118 130 166 176 167C226 167 268 128 320 98" stroke="#5b8fc0" stroke-width="6" fill="none"/>
      <path d="M0 212Q160 196 320 206V236H0Z" fill="#74a681"/>
      ${baby(64, 113, 0.92, { top: '#e5b844', td: '#cf9f30' })}${person(176, 165, 1.35, { top: '#c9634e', long: true, hair: '#6b4a35' })}${person(286, 118, 1.7, { top: '#c9634e', long: true, hair: '#6b4a35', bottom: '#4f6f8c' })}
      <circle cx="176" cy="167" r="5.500" fill="#c9634e" stroke="${WHITE}" stroke-width="2"/>
      ${arrow(120, 122, 127, 26, '#e09d62', 7)}${arrow(238, 124, 57, 28, '#e09d62', 7)}
      ${tag(176, 188, '6さい ぜんご', null, null, 12.5)}${T(226, 96, 'また', 12.5)}${T(226, 111, 'あがる', 12.5)}${T(130, 98, 'さがる', 12.5)}
      ${tag(118, 20, 'たいかくの かず（ビーエムアイ）')}${T(160, 226, 'ねんれい', 13)}${arrow(214, 221.500, 90, 18, '#fffdf8', 6)}`);

  // しぼうの さいぼう
  const white = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e3cf9c"/><circle cx="${x}" cy="${y}" r="${(r * 0.95).toFixed(1)}" fill="#fff3d2"/>${fat(+(x - r * 0.05).toFixed(1), y, +(r * 0.82).toFixed(1))}<ellipse cx="${(x + r * 0.84).toFixed(1)}" cy="${(y + r * 0.2).toFixed(1)}" rx="${(r * 0.08).toFixed(1)}" ry="${(r * 0.24).toFixed(1)}" fill="#8f82c0" transform="rotate(14 ${(x + r * 0.84).toFixed(1)} ${(y + r * 0.2).toFixed(1)})"/>`;
  const mito = (x, y, rot, s = 1) => g(x, y, s, `<ellipse rx="8" ry="4.600" fill="#a8402f"/><ellipse rx="6.800" ry="3.500" fill="#d9705c"/><path d="M-5 0l2 -2l2 4l2 -4l2 4l2 -3" stroke="#f3c4b6" stroke-width="1" fill="none"/>`, rot);
  {
    const bed = (c, d, x0) => [[0, 20], [48, 6], [98, 10], [150, 24], [4, 84], [154, 86], [0, 150], [50, 176], [106, 178], [156, 152]].map(([x, y]) => `<circle cx="${x0 + x}" cy="${y}" r="25" fill="${c}" stroke="${d}" stroke-width="2"/>`).join('');
    add('bfy-cells', '320 250', 'しろい しぼうさいぼうは おおきな あぶらの つぶ 1つ。ちゃいろい しぼうさいぼうは ちいさな あぶらの つぶを たくさん もち、ミトコンドリアと けっかんが おおい', `
      <defs><clipPath id="f-bfy-cells-x"><rect width="158" height="250"/></clipPath><clipPath id="f-bfy-cells-y"><rect x="162" width="158" height="250"/></clipPath></defs>
      <rect width="160" height="250" fill="#f0dca8"/><rect x="160" width="160" height="250" fill="#a87350"/>
      <g clip-path="url(#f-bfy-cells-x)">${bed('#ecd08a', '#f8eac4', 0)}</g><g clip-path="url(#f-bfy-cells-y)">${bed('#b98460', '#c99a78', 163)}</g>
      <path d="M162 34C200 10 262 14 320 38M320 56C306 40 296 34 284 26" stroke="#b1503c" stroke-width="8" fill="none"/><path d="M162 33C200 9 262 13 320 37" stroke="#db8571" stroke-width="2.500" fill="none"/><path d="M162 160C178 186 262 192 320 154" stroke="#b1503c" stroke-width="8" fill="none"/><path d="M162 158C178 184 262 190 320 152" stroke="#db8571" stroke-width="2.500" fill="none"/>
      ${white(78, 100, 58)}
      <circle cx="242" cy="100" r="58" fill="#6b4530"/><circle cx="241" cy="99" r="55" fill="#8f6145"/>
      ${[[216, 78, 12], [262, 70, 10], [210, 110, 10], [264, 122, 13], [240, 96, 9], [232, 132, 8], [280, 94, 8], [238, 62, 8], [196, 92, 6]].map(a => fat(...a)).join('')}
      ${[[222, 97, 20], [252, 84, -30], [246, 116, 15], [216, 126, 50], [268, 104, -10], [276, 76, 40], [226, 112, -30], [247, 142, 0], [200, 76, -50], [252, 53, 20], [286, 110, 80]].map(a => mito(...a, 0.88)).join('')}<circle cx="234" cy="79" r="6" fill="#8f82c0"/>
      <rect y="194" width="160" height="56" fill="#d9b96e"/><rect x="160" y="194" width="160" height="56" fill="#c99a78"/>
      ${T(80, 216, 'しろい しぼう', 14, '', 'middle', 700)}${T(80, 236, 'おおきな つぶ 1つ', 12.5)}${T(240, 216, 'ちゃいろい しぼう', 14, '', 'middle', 700)}${T(240, 236, 'ちいさな つぶ たくさん', 12.5)}
      ${tag(268, 182, 'ミトコンドリア', 247, 142, 11.5)}${tag(196, 34, 'けっかん', 212, 18.500, 11.5)}`);
  }

  {
    const dots = l => l.map(([x, y]) => ball(x, y, 4, '#f2cf6b', '#fff', 0.8)).join('');
    const mem = (a, b) => `<path d="M${a} 104H${b}" stroke="#8e3f31" stroke-width="16"/><path d="M${a} 99H${b}M${a} 109H${b}" stroke="#e79b88" stroke-width="5" stroke-dasharray="5 2"/>`;
    add('bfy-ucp1', '320 246', 'ちゃいろい しぼうの ミトコンドリアに ある ユーシーピーワンが、エネルギーを ためる ながれを わざと もらして、その ぶんを ねつに する。ふるえずに ねつを つくる', `
      ${bg(246, '#8f6145')}${fat(22, 22, 20)}${fat(300, 24, 24)}${fat(12, 196, 17)}${fat(306, 190, 20)}
      <rect x="10" y="18" width="300" height="186" rx="84" fill="#a8402f"/><rect x="18" y="26" width="284" height="170" rx="76" fill="#e8a493"/><path d="M18 104H302V120Q302 196 226 196H94Q18 196 18 120Z" fill="#f3c9bb"/>
      <path d="M198 112H256L266 188Q246 194 226 194H188Z" fill="#f2cf6b" opacity=".5"/>
      ${mem(18, 82)}${mem(110, 208)}${mem(246, 302)}
      ${dots([[60, 78], [82, 62], [98, 78], [120, 66], [142, 80], [160, 64], [182, 78], [204, 64], [222, 74], [236, 60], [252, 80], [96, 96], [222, 92], [232, 104], [221, 116], [234, 126]])}
      <path d="M80 88H90V120H80ZM102 88H112V120H102Z" fill="#4f7fa8"/><path d="M80 88H84V120H80ZM102 88H106V120H102Z" fill="#8dbbd3"/>
      <path d="M204 86H214Q218 104 214 122H204ZM250 86H240Q236 104 240 122H250Z" fill="#4e8a6c"/><path d="M204 86H208V122H204ZM240 86Q236 104 240 122H243V86Z" fill="#8cc3a4"/>
      ${arrow(96, 137, 180, 16, '#4f7fa8', 6)}<rect x="76" y="140" width="40" height="22" rx="4" fill="#4f7fa8"/><rect x="116" y="146" width="4" height="10" rx="1.500" fill="#4f7fa8"/><rect x="80" y="144" width="32" height="14" rx="2" fill="#dcebee"/><rect x="81.500" y="145.500" width="12" height="11" fill="#f2cf6b"/>
      ${heat(214, 164, 26, '#c9493a', 2)}${heat(247, 164, 26, '#c9493a', 2)}
      ${tag(97, 178, 'ためる', null, null, 13)}${tag(230, 180, 'もらす ＝ ねつ', null, null, 13)}
      ${tag(150, 44, 'ユーシーピーワン', 209, 92)}
      <rect y="206" width="320" height="40" fill="#6b4530"/>${T(160, 223, 'ユーシーピーワンが ねつに かえる', 13, '#fff6e6')}${T(160, 239, '（ミトコンドリアの なか）', 12, '#fff6e6')}`);
  }

  {
    const B = '#a0673f', B2 = '#c08a5c';
    const pad = (x, y, rx, ry, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="${rx + 4}" ry="${ry + 4}" fill="#f2cf6b" opacity=".55"/><ellipse rx="${rx}" ry="${ry}" fill="${B}"/><ellipse cx="${-rx * 0.15}" cy="${-ry * 0.25}" rx="${rx * 0.65}" ry="${ry * 0.45}" fill="${B2}"/></g>`;
    add('bfy-where', '320 256', 'ひとの あかちゃんの ちゃいろい しぼうは、くび、わきの した、けんこうこつの あいだ、せぼねの そば、じんぞうの まわりに ある', `
      ${room(256, 206, '#f0dcc8', '#c9ab84')}<ellipse cx="100" cy="228" rx="94" ry="18" fill="#6a98bd"/><ellipse cx="100" cy="225" rx="84" ry="14" fill="#8dbbd3"/>
      <path d="M72 212L34 222M128 212L166 222" stroke="#9cc4b4" stroke-width="29" stroke-linecap="round"/><ellipse cx="22" cy="224" rx="9" ry="12" fill="${S}"/><ellipse cx="178" cy="224" rx="9" ry="12" fill="${S}"/>
      <path d="M62 112Q40 124 34 156M138 112Q160 124 166 156" stroke="#9cc4b4" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="32" cy="170" r="10" fill="${S}"/><circle cx="168" cy="170" r="10" fill="${S}"/>
      <path d="M82 96H118C142 98 150 116 150 150C154 190 154 230 100 230S46 190 50 150C50 116 58 98 82 96Z" fill="#b5d8ca"/><path d="M128 99C144 106 150 122 150 150C154 190 154 230 100 230C140 220 142 180 138 150C138 126 136 110 128 99Z" fill="#9cc4b4"/>
      <circle cx="57" cy="60" r="8" fill="${SD}"/><circle cx="143" cy="60" r="8" fill="${SD}"/><path d="M84 82H116V100Q100 106 84 100Z" fill="${SD}"/><circle cx="100" cy="55" r="42" fill="${S}"/><path d="M58 58C54 28 74 11 100 11S146 28 142 58C140 78 122 84 100 84S60 78 58 58Z" fill="#8a6449"/><path d="M100 24q9 4 5 11q-6 6 -11 -1M72 34Q78 24 88 21" stroke="#a97f5e" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      <path d="M100 100V212" stroke="#f7f1e2" stroke-width="7" stroke-dasharray="6 2.500" /><path d="M68 116L86 122L78 150Q68 140 68 116ZM132 116L114 122L122 150Q132 140 132 116Z" fill="#f7f1e2" opacity=".85"/>
      ${pad(100, 93, 19, 6)}${pad(100, 126, 11, 14)}${pad(57, 133, 5, 9, 12)}${pad(143, 133, 5, 9, -12)}${pad(91, 160, 3.4, 11)}${pad(109, 160, 3.4, 11)}
      ${pad(78, 186, 10, 14, 10)}${pad(122, 186, 10, 14, -10)}<path d="M76 177q-7 8 0 17q6 2 5 -4q-3 -4 0 -8q2 -6 -5 -5zM124 177q7 8 0 17q-6 2 -5 -4q3 -4 0 -8q-2 -6 5 -5z" fill="#c9634e"/>
      ${tag(200, 58, 'くび', 115, 93)}${tag(242, 88, 'けんこうこつの あいだ', 107, 122, 11.5)}${tag(238, 118, 'わきの した', 145, 132, 11.5)}${tag(246, 148, 'せぼねの そば', 110, 160, 11.5)}${tag(250, 178, 'じんぞうの まわり', 129, 192, 11.5)}
      ${tag(238, 24, 'せなかから みた ところ', null, null, 11.5)}${T(252, 248, 'ちゃいろい しぼう', 12.5)}${pad(190, 243, 7, 5)}`);
  }

  add('bfy-gessner', '320 236', '1551ねん、ゲスナーが マーモットの けんこうこつの あいだに、ふつうと ちがう しぼうが あると かいた', `
      ${bg(236, '#bfdbe6')}<path d="M0 118L52 48L84 88L130 30L186 100L230 58L320 124V160H0Z" fill="#8fa9b8"/><path d="M130 30L112 53L124 60L132 52L144 62L153 58ZM52 48L38 67L50 72L60 66L68 68ZM230 58L215 73L228 80L240 74L248 72Z" fill="#f4f8f8"/>
      <path d="M0 134Q100 108 200 130T320 122V236H0Z" fill="#8fbf83"/><path d="M0 196Q160 178 320 196V236H0Z" fill="#76a873"/>
      <ellipse cx="50" cy="170" rx="34" ry="13" fill="#a98a63"/><ellipse cx="50" cy="172" rx="23" ry="9" fill="#5a4334"/>
      ${shadow(124, 200, 74, 7)}<path d="M66 174Q42 170 32 184Q36 196 66 192Z" fill="#6b4530"/><path d="M92 176L88 198M142 178V198" stroke="#7a5238" stroke-width="13" stroke-linecap="round"/>
      <path d="M58 180C56 140 92 122 128 122C140 108 170 106 180 122C188 130 198 134 196 142C194 152 180 154 172 154C166 172 160 190 134 192H76Q60 192 58 180Z" fill="#a3714c"/><path d="M58 180C74 188 120 188 160 172Q152 190 134 192H76Q60 192 58 180Z" fill="#c79a6d"/><path d="M80 178Q94 172 98 186L96 198M152 170L156 196" stroke="#8f6145" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M90 200h14M150 200h14M82 200h8M138 200h8" stroke="#4a3628" stroke-width="5" stroke-linecap="round"/>
      <circle cx="148" cy="116" r="7" fill="#8f6145"/><circle cx="148.500" cy="117" r="3.800" fill="#d9a88a"/><circle cx="172" cy="126" r="3.200" fill="${INK}"/><circle cx="171" cy="125" r="1" fill="#fff"/><ellipse cx="194" cy="137" rx="4" ry="3.200" fill="${INK}"/><path d="M186 146q-5 2 -9 0" stroke="#5a3a28" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M186 147h5v5h-5z" fill="#fff8e6"/><path d="M178 141l-10 1M178 144l-9 4" stroke="#5a3a28" stroke-width="1"/>
      <g transform="translate(117 134) rotate(-12)"><ellipse rx="19" ry="9" fill="#f2cf6b"/><ellipse rx="15" ry="6" fill="#d98f4e"/><ellipse cx="-3" cy="-1.500" rx="8" ry="2.500" fill="#edb87c"/></g>
      ${person(262, 208, 2.15, { top: '#4a4f6b', bottom: '#3f3a4a', hair: '#7d6f60', arm: '<path d="M-6 -21L-9 -15L-3 -14M6 -21L9 -15L4 -13" stroke="#3b3f58" stroke-width="3.800" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
      <path d="M249 142C248 158 254 166 262 168S276 158 275 142C271 148 267 147 262 147S253 148 249 142Z" fill="#8a7a69"/><path d="M258 149Q262 152 266 149" stroke="#a8573f" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M240 128Q242 112 262 112T284 128Q262 120 240 128Z" fill="#2f3346"/>
      <path d="M238 172L258 176L280 170V190L258 196L238 191Z" fill="#fbf1d9"/><path d="M258 176V196" stroke="#cdb48a" stroke-width="1.500"/><path d="M242 179l12 2.500M242 184l12 2.500M262 181l13 -3.500M262 186l10 -2.500" stroke="#a98a63" stroke-width="1.300"/><circle cx="244" cy="188" r="3.600" fill="${S}"/><circle cx="276" cy="181" r="3.600" fill="${S}"/><path d="M276 181L286 160Q292 166 279 180Z" fill="${WHITE}"/>
      ${tag(264, 88, '1551ねん', null, null, 14)}<g class="lb"><path d="M84 68L116 133" stroke="${INK}" stroke-width="1.300"/><circle cx="116" cy="133" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag(84, 60, 'せなかの ちゃいろい しぼう', null, null, 11.5)}
      ${T(114, 226, 'マーモット', 14)}${T(262, 226, 'ゲスナー', 14)}`);

  {
    const mini = (n, on, cols, x, y) => { const p = (a, b, c) => { let s = '', h = ''; for (let i = a; i < b; i++) { const X = +(x + (i % cols) * 14.6).toFixed(1), Y = y + (i / cols | 0) * 21; h += `M${X} ${Y}h0`; s += `M${X} ${Y + 7.5}v3`; } return `<path d="${h}" stroke-width="7"/><path d="${s}" stroke-width="8.500"/>`.replace(/^/, `<g stroke="${c}" stroke-linecap="round">`) + '</g>'; }; return p(0, on, '#d9813c') + p(on, n, '#a9b4b8'); };
    add('bfy-pet', '320 256', '2009ねん、にほんの さいとう まさゆきたちは、19どの へやで 2じかん すごして もらい しらべた。わかい ひとは 32にんちゅう 17にん、としうえの ひとは 24にんちゅう 2にんで ちゃいろい しぼうが はたらいて いた。ふゆの ほうが かっぱつ', `
      ${bg(256, '#f0e2cc')}<rect width="126" height="216" fill="#cfe3ec"/><rect y="160" width="126" height="56" fill="#a9bcc4"/><rect y="156" width="126" height="5" fill="${WHITE}"/>
      <rect x="14" y="40" width="42" height="42" rx="3" fill="#8fb4c8"/><path d="M14 72Q34 62 56 70V82H14Z" fill="#f4f8f8"/><path d="M35 40V82M14 61H56" stroke="${WHITE}" stroke-width="3"/><circle cx="24" cy="50" r="1.700" fill="#fff"/><circle cx="46" cy="54" r="1.700" fill="#fff"/><circle cx="42" cy="46" r="1.500" fill="#fff"/>
      <circle cx="98" cy="60" r="17" fill="#6f8a98"/><circle cx="98" cy="60" r="13.500" fill="${WHITE}"/><path d="M98 60V50M98 60L105 64" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <rect x="12" y="156" width="104" height="10" rx="4" fill="#b0835a"/><path d="M20 166V196M108 166V196" stroke="#8a6449" stroke-width="6"/>
      ${person(40, 178, 1.55, { legs: false, top: '#8fc0dc' })}${person(88, 178, 1.55, { legs: false, top: '#e3aab2', hair: '#b5b2aa' })}<path d="M35 160V192M45 160V192M83 160V192M93 160V192" stroke="#5a5f70" stroke-width="7.500" stroke-linecap="round"/><path d="M33 197h4M43 197h4M81 197h4M91 197h4" stroke="${INK}" stroke-width="5.500" stroke-linecap="round"/>
      ${tag(63, 20, '19どで 2じかん', null, null, 12.5)}
      ${T(140, 25, 'わかい ひと', 12.5, '', 'start')}${T(312, 25, '32にんの 17にん', 11.5, '', 'end')}${mini(32, 17, 12, 145, 39)}
      ${T(140, 120, 'としうえの ひと', 12.5, '', 'start')}${T(312, 138, '24にんの 2にん', 11.5, '', 'end')}${mini(24, 2, 12, 145, 150)}
      <g stroke="#d9813c" stroke-linecap="round"><path d="M146 195h0" stroke-width="7"/><path d="M146 202.500v2" stroke-width="8"/></g>${T(158, 197, '＝ちゃいろい しぼうが', 11.5, '', 'start')}${T(170, 211, 'はたらく', 11.5, '', 'start')}
      <rect y="216" width="320" height="40" fill="#8fb4c8"/>${T(160, 241, 'なつより ふゆが かっぱつ（2009ねん）', 13)}`);
  }

  add('bfy-beige', '320 236', 'しろい しぼうの なかに、さむさなどで ねつを つくるように なる さいぼうも ある。ベージュしぼうさいぼうと よばれる', `
      ${bg(236, '#a9c6d8')}${[[20, 14], [62, 26], [110, 12], [206, 14], [252, 28], [298, 12]].map(([x, y]) => `<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="1.800" stroke-linecap="round"><path d="M0 -6V6M-5 -3L5 3M-5 3L5 -3"/></g>`).join('')}
      <path d="M0 46Q40 40 80 46T160 46T240 46T320 46V74H0Z" fill="#f0d2ba"/><path d="M0 60Q40 55 80 60T160 60T240 60T320 60V84H0Z" fill="#e2b492"/><rect y="76" width="320" height="160" fill="#f0dca8"/>
      ${[[10, 102], [56, 102], [112, 102], [160, 103], [208, 102], [262, 102], [312, 104], [6, 144], [160, 176], [316, 146], [18, 190], [62, 206], [112, 204], [206, 206], [262, 204], [306, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="23" fill="#ecd08a" stroke="#fff3d2" stroke-width="3"/>`).join('')}<rect y="70" width="320" height="8" fill="#e2b492"/>
      ${white(84, 138, 44)}
      <circle cx="236" cy="138" r="55" fill="#e8a75f" opacity=".4"/><circle cx="236" cy="138" r="44" fill="#b8834f"/><circle cx="235" cy="137" r="41.500" fill="#dcb488"/>${[[218, 122, 11], [246, 118, 9], [256, 140, 10], [222, 150, 10], [240, 162, 7], [208, 138, 5]].map(a => fat(...a)).join('')}${[[233, 134, 20], [234, 108, -10], [262, 124, 60], [256, 158, -30], [208, 154, 40]].map(a => mito(...a, 0.85)).join('')}<circle cx="241" cy="146" r="5.500" fill="#8f82c0"/>
      ${arrow(184, 138, 90, 42, '#5b93c4', 10)}${tag(159, 114, 'さむい', null, null, 13)}
      ${heat(294, 140, 28, '#c9493a', 2)}${tag(292, 158, 'ねつ', null, null, 13)}
      ${tag(84, 200, 'しろ', null, null, 14)}${tag(236, 200, 'ベージュ', null, null, 14)}`);

  add('bfy-look', '320 246', 'うまれた ばかりの ころと、はんとしごろの しゃしんで、ほっぺや てくび・ももの「わ」の くびれを くらべる', `
      ${bg(246, '#b98d66')}<path d="M0 62H320M0 126H320M0 190H320" stroke="#a87c56" stroke-width="2"/>
      <rect x="10" y="38" width="300" height="200" rx="8" fill="#5a4334" opacity=".25"/><rect x="8" y="34" width="302" height="200" rx="8" fill="#6f9c8c"/><rect x="14" y="40" width="144" height="188" rx="3" fill="#f3e6cb"/><rect x="160" y="40" width="144" height="188" rx="3" fill="#f3e6cb"/><path d="M146 40H158V228H146Z" fill="#dccba6"/><rect x="156" y="40" width="5" height="188" fill="#bfa980"/>
      <g transform="rotate(-2 84 122)"><rect x="24" y="52" width="122" height="142" fill="#cdb891"/><rect x="22" y="50" width="122" height="142" fill="${WHITE}"/><rect x="29" y="57" width="108" height="128" fill="#cfe0ea"/><path d="M29 84Q80 70 137 88V185H29Z" fill="#eef3f4"/><path d="M29 84Q80 70 137 88V96Q80 78 29 92Z" fill="#fffdf8"/>${[[42, 104], [40, 138], [46, 174], [124, 108], [126, 142], [120, 176], [108, 94], [56, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#a9c3d6"/>`).join('')}<ellipse cx="83" cy="124" rx="34" ry="21" fill="#c3d8e4"/>${baby(83, 172, 1.18, { f: 0, top: '#e5c878', td: '#cfae58' })}</g>
      <g transform="rotate(2 236 122)"><rect x="176" y="52" width="122" height="142" fill="#cdb891"/><rect x="174" y="50" width="122" height="142" fill="${WHITE}"/><rect x="181" y="57" width="108" height="128" fill="#cfe3cf"/><rect x="181" y="158" width="108" height="27" fill="#c9634e"/>${baby(235, 176, 1.72, { top: '#e5c878', td: '#cfae58' })}</g>
      ${T(83, 215, 'うまれた ころ', 13)}${T(236, 215, 'はんとし ごろ', 13)}${tag(160, 19, 'どっちが ぷくぷく？', null, null, 14)}`);

  // ---------- かさぶた ----------
  {
    // きずの だんめん。x は まんなか
    const skin = (x, w = 100) => `<rect x="${x - w / 2}" y="106" width="${w}" height="80" fill="#e2b492"/><rect x="${x - w / 2}" y="98" width="${w}" height="16" fill="#f0d2ba"/><rect x="${x - w / 2}" y="112.500" width="${w}" height="2.500" fill="#d99b75"/><path d="M${x - w / 2} 168Q${x - w / 4} 162 ${x} 168T${x + w / 2} 168V190H${x - w / 2}Z" fill="#ead9a4"/><path d="M${x - w / 2} 152Q${x} 142 ${x + w / 2} 152" stroke="#d6776a" stroke-width="4" fill="none"/>`;
    add('sc-b-clot-to-scab', '320 230', 'ちが でる、その ばで ぷるんと かたまる、かわいて かたい かさぶたに なる', `
      ${bg(230, '#d3e5ea')}
      ${skin(53, 107)}${skin(160, 107)}${skin(267, 107)}
      <path d="M26 98H80Q74 126 53 126T26 98ZM133 98H187Q181 126 160 126T133 98ZM240 98H294Q288 126 267 126T240 98Z" fill="#d9958a"/>
      <path d="M29 102H77Q70 122 53 122T29 102Z" fill="#c9483f"/><path d="M29 103Q32 92 42 95Q52 86 62 94Q74 92 77 103Q53 110 29 103Z" fill="#d8635a"/>${drop(44, 84, 4, 0, '#d8635a')}${drop(60, 80, 4.6, 0, '#d8635a')}
      <path d="M53 146V126" stroke="#d6776a" stroke-width="4"/>
      <path d="M132 101C134 82 148 78 160 78S186 82 188 101C186 116 176 123 160 123S134 116 132 101Z" fill="#a83238"/><path d="M135 99C138 84 150 81 160 81S180 84 183 97C176 104 146 106 135 99Z" fill="#c4474a"/><path d="M144 92Q149 86 157 86" stroke="#f3b9b2" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M126 86q-4 5 0 10M194 86q4 5 0 10" stroke="#a83238" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M234 98L246 90L256 91L266 85L278 90L288 89L300 98Q288 116 267 118T234 98Z" fill="#7b3d2b"/><path d="M234 98L246 90L256 91L266 85L278 90L288 89L300 98Q284 103 267 101T234 98Z" fill="#a65b42"/><path d="M254 97l4 6l-3 5M274 98l-3 6l5 5" stroke="#5a2a1d" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M106.500 98V190M213.500 98V190" stroke="#fffdf8" stroke-width="4"/>${next(104, 134)}${next(211, 134)}
      ${tag(53, 54, 'ちが でる', null, null, 12.5)}<g class="lb"><rect x="116" y="32" width="88" height="38" rx="12" fill="${WHITE}"/>${T(160, 48, 'ぷるんと', 12.5)}${T(160, 64, 'かたまる', 12.5)}</g>
      <g class="lb"><rect x="223" y="32" width="88" height="38" rx="12" fill="${WHITE}"/>${T(267, 48, 'かわいて', 12.5)}${T(267, 64, 'かたく なる', 12.5)}</g>
      <rect y="186" width="320" height="44" fill="#d9c48c"/>${T(160, 213, 'かさぶた ＝ かわいた ちの かたまり', 14)}`);
  }

  add('sc-b-definition', '320 240', 'かさぶたは、ちだけで なく、しみでた みず（しょうえき）や うみが かわいて かたまった もの', `
      ${bg(240, '#a9cbb0')}<path d="M0 0H320V34H0Z" fill="#6a98bd"/><path d="M0 30H320V42Q160 54 0 42Z" fill="#4f7fa8"/>
      <path d="M26 46Q160 58 294 46C300 100 290 150 296 206H24C30 150 20 100 26 46Z" fill="#f0cba9"/><path d="M294 46C300 100 290 150 296 206H262C268 150 272 100 262 50Z" fill="#dfae88"/>
      <path d="M84 192Q160 212 236 192" stroke="#dfae88" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="160" cy="154" rx="66" ry="33" fill="#eba99a"/>
      <path d="M104 152L112 136L128 135L140 126L160 129L178 125L192 134L208 138L216 154L206 168L190 172L176 181L156 178L138 180L126 171L110 168Z" fill="#7b3d2b"/><path d="M107 150L114 138L129 137L141 129L160 132L178 128L191 137L206 141L212 152L202 162L188 165L174 173L156 170L138 172L128 164L112 161Z" fill="#a65b42"/><path d="M124 142Q142 134 158 138L150 146Q136 144 128 150Z" fill="#d9a24e"/><path d="M178 158Q192 152 200 156Q194 164 182 164Z" fill="#e0cf96"/><path d="M144 152l10 6l-4 8M180 138l-6 9l8 5" stroke="#5a2a1d" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      ${drop(66, 76, 14, 0, '#c9483f')}${drop(160, 74, 14, 0, '#ecc95c')}${drop(254, 76, 14, 0, '#e9e3bd')}<path d="M60 78q0 5 4 7M154 76q0 5 4 7M248 78q0 5 4 7" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".8"/>
      ${arrow(108, 124, 130, 26, '#c97f3e', 7)}${arrow(160, 122, 180, 16, '#c97f3e', 7)}${arrow(212, 124, 230, 26, '#c97f3e', 7)}
      ${tag(66, 40, 'ち', null, null, 13)}${tag(160, 38, 'しょうえき', null, null, 13)}${tag(254, 40, 'うみ', null, null, 13)}
      <rect y="204" width="320" height="36" fill="#8fae83"/>${T(160, 227, 'ぜんぶ かわいて かたまる', 14)}`);

  {
    const rbc = (x, y, r = 0, s = 1) => g(x, y, s, '<ellipse rx="14" ry="11" fill="#b83a34"/><ellipse cx="-1" cy="-1" rx="12.500" ry="9.500" fill="#d8584d"/><ellipse rx="6.500" ry="4.500" fill="#b83a34"/><ellipse cx=".5" cy="1" rx="5.500" ry="3.400" fill="#c9483f"/>', r);
    const plt = (x, y, r = 0) => g(x, y, 1, '<path d="M-8 0L-5 -4L-1 -7L2 -4L8 -4L6 0L8 4L2 4L-1 7L-4 3Z" fill="#7a6bb0"/><circle cx="-1" cy="-1" r="3" fill="#a99bd6"/>', r);
    add('sc-b-contents', '320 256', 'かさぶたの なか。けっしょうばんが くっつきあい、フィブリンの いとが しばり、せっけっきゅうが ひっかかり、はっけっきゅうが ばいきんと たたかう', `
      <defs><clipPath id="f-sc-b-contents-x"><circle cx="160" cy="122" r="94"/></clipPath></defs>
      ${bg(256, '#f0cba9')}<path d="M0 190Q160 214 320 184V256H0Z" fill="#dfae88"/>
      <path d="M8 214L16 200L30 199L42 192L58 198L72 199L80 212L70 226L54 229L40 236L22 230Z" fill="#7b3d2b"/><path d="M12 212L20 202L32 202L43 195L57 201L69 202L75 211L66 219L52 222L39 228L24 223Z" fill="#a65b42"/>
      <path d="M58 206L74 164L108 200Z" fill="${WHITE}" opacity=".7"/>
      <circle cx="160" cy="122" r="101" fill="#6f7f88"/><circle cx="160" cy="122" r="94" fill="#f1c0a6"/>
      <g clip-path="url(#f-sc-b-contents-x)"><path d="M60 60Q160 10 262 70V28H60Z" fill="#dc9a82" opacity=".5"/><path d="M60 180Q160 240 262 170V220H60Z" fill="#dc9a82" opacity=".5"/>
      <path d="M60 90Q140 40 262 96M58 150Q150 110 264 150M90 214Q130 130 214 30M100 34Q140 120 236 206M150 20Q170 110 130 220M62 118Q160 180 262 118" stroke="#d3a02f" stroke-width="4" fill="none"/>
      ${rbc(104, 84, -20, 1.1)}${rbc(206, 76, 25, 1.1)}${rbc(96, 146, 30, 1.1)}${rbc(130, 184, -15, 1.1)}${rbc(158, 52, 5, 1.1)}${rbc(234, 112, -40, 1)}
      <path d="M60 86Q140 36 262 92M94 206Q134 126 210 36" stroke="#f0cd6e" stroke-width="2.200" fill="none"/><path d="M96 146Q110 136 122 133M190 80Q206 78 224 82M144 57Q160 53 176 56" stroke="#e0b64c" stroke-width="3" fill="none"/>
      ${plt(150, 112)}${plt(164, 108, 40)}${plt(156, 124, 80)}${plt(171, 121, 15)}${plt(142, 123, -30)}${plt(164, 135, 50)}${plt(149, 136, 10)}
      <path d="M184 164C182 146 200 140 210 146C226 142 236 158 230 168L236 176Q230 180 226 178C218 190 200 190 192 180C186 178 184 172 184 164Z" fill="#fbf7f2"/><path d="M190 176C202 184 220 182 230 168Q230 190 208 187Q196 186 190 176Z" fill="#d9d3e6"/><circle cx="202" cy="162" r="7" fill="#8f82c0"/><circle cx="212" cy="167" r="7.500" fill="#8f82c0"/><circle cx="210" cy="158" r="5" fill="#a99bd6"/>
      <g fill="#6f9b57"><rect x="231" y="144" width="15" height="8" rx="4" transform="rotate(-35 238 148)"/><rect x="209" y="130" width="15" height="8" rx="4" transform="rotate(20 216 134)"/><rect x="186" y="131" width="15" height="8" rx="4" transform="rotate(-25 193 135)"/></g></g>
      <path d="M86 70Q104 40 134 34" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>
      ${tag(54, 18, 'けっしょうばん', 150, 112, 11.5)}${tag(276, 26, 'フィブリン', 187, 63.500, 11.5)}${tag(50, 176, 'せっけっきゅう', 92, 149, 11.5)}${tag(262, 214, 'はっけっきゅう', 212, 176, 11.5)}${tag(286, 166, 'ばいきん', 239, 148, 11.5)}
      ${T(160, 246, 'かさぶたの なか', 14)}`);
  }
})();
