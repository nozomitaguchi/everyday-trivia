// 場面の図：からだ（むしばの しくみ・はの れきし）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, drop, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', GERM = '#cf9760', GERMD = '#a8713f', ACID = '#8f83bf', SPIT = '#8fc0dc', GUM = '#e79a98', GUMD = '#d98280', HOLE = '#5f4433';
  const g = (x, y, s, body, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s === 1 ? '' : ` scale(${s})`}">${body}</g>`;
  const cap = (x, y, s, size = 13) => tag(x, y, s, null, null, size);
  const molar = 'M-62 -34C-64 -56 -44 -66 -26 -58C-14 -52 -10 -52 0 -56C12 -64 24 -62 32 -58C52 -66 66 -52 62 -32C60 -12 54 2 52 22C50 44 46 76 34 78C22 78 24 44 12 32C4 26 -6 26 -14 32C-26 44 -24 78 -36 78C-48 76 -50 44 -52 22C-54 2 -60 -12 -62 -34Z';
  const face = m => `<circle cx="-17" cy="-10" r="4" fill="${INK}"/><circle cx="17" cy="-10" r="4" fill="${INK}"/><circle cx="-30" cy="0" r="5.500" fill="#eda9a0" opacity=".7"/><circle cx="30" cy="0" r="5.500" fill="#eda9a0" opacity=".7"/><path d="${m === 'sad' ? 'M-8 6q4 -6 8 0t8 0' : 'M-9 1Q0 11 9 1'}" stroke="${INK}" stroke-width="2.800" fill="none" stroke-linecap="round"/>`;
  const pit = `<path d="M-28 -57C-34 -50 -30 -40 -20 -36C-14 -26 12 -26 18 -36C30 -40 34 -50 30 -58C22 -61 10 -62 0 -56C-10 -52 -16 -53 -28 -57Z" fill="#c9a26e"/><path d="M-19 -55C-24 -48 -16 -42 -11 -38C-6 -31 8 -31 11 -39C20 -43 24 -52 19 -59C12 -61 6 -59 0 -56C-8 -52 -12 -53 -19 -55Z" fill="${HOLE}"/>`;
  // そとから みた おくば
  const tooth = (x, y, s, m = '', extra = '') => g(x, y, s, `<path d="${molar}" fill="#fffdf4"/><path d="M40 -61C56 -64 66 -50 62 -32C60 -12 54 2 52 22C50 44 46 76 34 78C26 78 26 62 22 48C44 24 50 -20 40 -61Z" fill="#dfd6c2"/><path d="M-50 -32C-50 -42 -45 -48 -38 -50" stroke="#dcebee" stroke-width="7" fill="none" stroke-linecap="round"/>${extra}${m ? face(m) : ''}`);
  // だんめんの おくば
  const cut = (x, y, s, hole = '') => g(x, y, s, `<path d="${molar}" fill="#f1ddb0"/><path d="M50 -30C49 -12 43 2 41 22C40 44 40 66 34 78C46 76 50 44 52 22C54 2 58 -12 58 -34Z" fill="#dfc692"/><path d="M-24 -14C-14 -22 -8 -12 0 -12S14 -22 24 -14C30 -4 28 8 30 22C32 40 35 54 34 66C28 54 26 34 16 20C6 10 -8 10 -18 20C-28 34 -29 54 -35 66C-36 54 -33 40 -31 22C-29 8 -31 -4 -24 -14Z" fill="#e58f86"/><path d="M-33 50C-31 20 -24 4 -14 -4M33 50C31 20 24 4 14 -4" stroke="#f2cf6b" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-55 4C-58 -12 -61 -20 -62 -34C-64 -56 -44 -66 -26 -58C-14 -52 -10 -52 0 -56C12 -64 24 -62 32 -58C52 -66 66 -52 62 -32C61 -20 58 -10 55 4C52 -12 49 -20 49 -32C48 -46 42 -48 32 -44C22 -48 12 -46 0 -41C-10 -38 -14 -40 -26 -44C-40 -48 -49 -44 -49 -32C-49 -20 -52 -10 -55 4Z" fill="#fffdf4"/><path d="M42 -61C57 -63 66 -50 62 -32C61 -20 58 -10 55 4C52 -12 49 -20 49 -32C49 -42 47 -53 42 -61Z" fill="#dcebee"/>${hole}`);
  const holeA = `<path d="M-13 -53C-9 -46 8 -46 13 -61C8 -60 4 -58 0 -56C-6 -53 -9 -52 -13 -53Z" fill="#e3c68f"/>`;
  const holeB = `<path d="M-15 -54C-14 -42 -9 -33 1 -32C11 -33 15 -44 15 -62C8 -60 4 -58 0 -56C-6 -53 -9 -52 -15 -54Z" fill="#a8713f"/><path d="M-10 -54C-9 -43 -6 -38 1 -37C8 -38 10 -46 10 -61C6 -59 4 -58 0 -56C-4 -54 -6 -53 -10 -54Z" fill="${HOLE}"/>`;
  const holeC = `<path d="M-19 -56C-19 -40 -12 -10 1 -5C14 -10 20 -42 20 -61C10 -61 4 -58 0 -56C-6 -53 -9 -52 -19 -56Z" fill="#a8713f"/><path d="M-13 -54C-13 -38 -8 -14 1 -9C10 -14 14 -40 14 -61C8 -60 4 -58 0 -56C-4 -54 -6 -53 -13 -54Z" fill="${HOLE}"/>`;
  const germ = (x, y, s = 1, r = 0, c = GERM, d = GERMD) => g(x, y, s, `<path d="M-13 1C-13 -8 -6 -9 0 -9S13 -9 13 0S7 9 0 9S-13 9 -13 1Z" fill="${c}"/><path d="M-12 4C-6 8 8 7 13 0C13 8 7 9 0 9C-6 9 -11 8 -12 4Z" fill="${d}"/><circle cx="-4" cy="-2" r="1.700" fill="${INK}"/><circle cx="4" cy="-2" r="1.700" fill="${INK}"/><path d="M-2.500 2Q0 4.500 2.500 2" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/>`, r);
  const acid = (x, y, r = 5) => `${drop(x, y, r, 0, ACID)}<circle cx="${x - r * 0.3}" cy="${y + r * 0.7}" r="${(r * 0.28).toFixed(1)}" fill="#cfc7ea"/>`;
  const sugar = (x, y, s = 1) => g(x, y, s, `<path d="M0 -13L13 -7L0 -1L-13 -7Z" fill="#fffdf8"/><path d="M-13 -7L0 -1V13L-13 7Z" fill="#ece7dc"/><path d="M13 -7L0 -1V13L13 7Z" fill="#cfc8ba"/>`);
  const worm = (x, y, s = 1, o = '') => g(x, y, s, `<path d="M-24 8Q-14 -10 -5 4Q3 15 11 0Q15 -9 22 -7" stroke="#b0835a" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-24 7Q-14 -11 -5 3Q3 13 11 -1Q15 -10 22 -8" stroke="#e3c08f" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-17 -5l4 5M-7 -3l-4 5M-1 5l3 -5M9 8l-5 -4" stroke="#b0835a" stroke-width="1.500"/><circle cx="21" cy="-10" r="1.500" fill="${INK}"/><circle cx="26" cy="-9" r="1.500" fill="${INK}"/>${o}`);
  const cross = (x, y, r) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="#c9634e" stroke-width="6" stroke-linecap="round"/>`;
  const gum = (y, h, c = GUM, d = GUMD) => `<path d="M0 ${y + 6}Q40 ${y - 10} 80 ${y + 2}Q120 ${y - 12} 160 ${y}Q200 ${y - 12} 240 ${y + 2}Q284 ${y - 10} 320 ${y + 6}V${h}H0Z" fill="${c}"/><path d="M0 ${y + 34}Q160 ${y + 18} 320 ${y + 34}V${h}H0Z" fill="${d}"/>`;
  const mouth = h => `${bg(h, '#b86f68')}<path d="M0 0H320V46Q160 78 0 46Z" fill="#9c544e"/><path d="M0 0H320V14Q160 38 0 14Z" fill="#e08f8a"/>`;
  const bubble = (x, y, w, h, px, py, c = WHITE) => `<path d="M${x + w * .3} ${y + h * .5}L${px} ${py}L${x + w * .55} ${y + h * .5}Z" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c}"/>`;
  const brush = (x, y, s, r, c = '#6a98bd', d = '#4f7b9e') => g(x, y, s, `<rect x="-4.500" y="20" width="9" height="78" rx="4.500" fill="${c}"/><rect x="1" y="22" width="3.500" height="74" rx="1.800" fill="${d}"/><rect x="-7" y="-14" width="14" height="38" rx="6" fill="${c}"/>${[0, 1, 2, 3, 4].map(i => `<rect x="-20" y="${-11 + i * 6.4}" width="14" height="5" rx="1.500" fill="${i % 2 ? '#dcebee' : WHITE}"/>`).join('')}`, r);
  // けっしょう
  const cr = (x, y, r = 0, o = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}"${o < 1 ? ` opacity="${o}"` : ''}><path d="M-9 -15L-4 -18H7L9 -15V16H-9Z" fill="#f8fcfb"/><path d="M4 -14L9 -15V16H4Z" fill="#c3dbe1"/><path d="M-9 -15L-4 -18H7L9 -15L4 -13H-6Z" fill="#fff"/></g>`;
  const wall = (y, skip) => { let a = '', b = '', c = ''; for (let r = 0; r < 4; r++) for (let i = 0; i < 17; i++) if (!skip(r, i)) { const x = i * 20 + (r % 2 ? 10 : 0), Y = y + r * 35; a += `M${x - 9} ${Y - 15}h18v31h-18z`; b += `M${x + 4} ${Y - 13}l5 -2v31h-5z`; c += `M${x - 9} ${Y - 15}l5 -3h11l2 3l-5 2h-10z`; } return `<path d="${a}" fill="#f8fcfb"/><path d="${b}" fill="#c3dbe1"/><path d="${c}" fill="#fff"/>`; };

  // ================= むしばの しくみ =================
  add('tc-three', '320 264', 'むしばの もとは みっつ。はの しつ、さいきん、さとう。みっつが かさなると むしばが できやすい', `
    ${mouth(264)}${gum(196, 264)}
    <circle cx="112" cy="86" r="73" fill="#dcebee" opacity=".82"/><circle cx="208" cy="86" r="73" fill="#f7d9a8" opacity=".78"/><circle cx="160" cy="160" r="73" fill="#ddd2f2" opacity=".78"/>
    ${tooth(78, 92, .42)}${germ(236, 72, 1.15, -8)}${germ(260, 98, .95, 14)}${germ(230, 104, 1, 6)}
    ${sugar(136, 206, 1)}${sugar(162, 212, 1.15)}${sugar(186, 204, 1)}
    <circle cx="160" cy="110" r="25" fill="#fff2c9"/>${tooth(160, 109, .27, '', pit)}
    ${cap(78, 40, 'はの しつ')}${cap(242, 40, 'さいきん')}${cap(160, 178, 'さとう')}${cap(160, 148, 'むしば', 13)}
    ${cap(160, 248, 'みっつが そろうと できやすい', 13)}`);

  add('tc-demineral', '320 232', 'エナメルしつの けっしょうの つぶが、さんで ばらばらに とけだす。これが だっかい', `
    ${bg(232, '#c98880')}<path d="M0 0H320V30Q160 58 0 30Z" fill="#b06a64"/><rect y="104" width="320" height="128" fill="#a9c9d2"/>
    ${wall(122, (r, i) => r === 0 && i > 5 && i < 11 || r === 1 && i > 6 && i < 9)}
    ${cr(130, 124, -24)}${cr(196, 126, 28)}${cr(150, 92, -48, .85)}${cr(178, 80, 34, .7)}${cr(210, 88, 70, .55)}
    ${[[140, 140], [166, 132], [160, 108], [186, 108], [122, 84], [192, 58], [226, 70], [164, 60]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="${5 - i % 2}" height="${6 - i % 3}" rx="1" fill="#f8fcfb" transform="rotate(${i * 23} ${x} ${y})"/>`).join('')}
    ${germ(72, 34, 1.15, -6)}${germ(112, 26, 1, 8)}${acid(86, 64, 7)}${acid(116, 58, 7)}${acid(102, 88, 7)}${acid(140, 66, 7)}${acid(170, 150, 6)}
    ${tag(40, 72, 'さん', 80, 68, 13)}${tag(254, 32, 'けっしょうの つぶ', 181, 76, 12)}${cap(258, 160, 'エナメルしつ', 12.5)}
    ${cap(160, 212, 'さんで とける＝だっかい', 14)}`);

  add('tc-ph55', '320 236', 'くちの なかの すっぱさの めもり。7が まんなか。5.5より すっぱく なると、はが とけはじめる', `
    ${bg(236, '#cfe5e8')}<path d="M0 118H320V236H0Z" fill="#d9cdea"/><path d="M0 206Q160 192 320 206V236H0Z" fill="#bfb0d8"/>
    <rect x="28" y="18" width="34" height="184" rx="17" fill="${WHITE}"/><path d="M34 35A11 11 0 0 1 56 35V118H34Z" fill="#8fc0dc"/><path d="M34 118H56V185A11 11 0 0 1 34 185Z" fill="${ACID}"/><path d="M50 32V188" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>
    ${[50, 72.7, 95.3, 140.6, 163.3].map(y => `<path d="M62 ${y}h7" stroke="#6f7f88" stroke-width="2"/>`).join('')}
    <path d="M22 118H312" stroke="#c9634e" stroke-width="3" stroke-dasharray="7 5"/>
    ${T(84, 57, '7', 20, INK, 'middle', 700)}${T(98, 55, 'まんなか', 13, '', 'start')}
    ${T(90, 109, '5.5', 20, '#b8503c', 'middle', 700)}
    ${tooth(238, 66, .5, 'smile')}<path d="M190 30l2 6l6 2l-6 2l-2 6l-2 -6l-6 -2l6 -2zM284 52l1.500 5l5 1.500l-5 1.500l-1.500 5l-1.500 -5l-5 -1.500l5 -1.500z" fill="#fff"/>
    ${tooth(238, 176, .5, 'sad', `<path d="M-34 -62C-30 -44 -22 -46 -18 -36C-12 -24 -2 -30 4 -36C12 -28 22 -34 24 -46C30 -50 34 -54 36 -64Z" fill="#d9cdea"/><path d="M-18 -36C-12 -24 -2 -30 4 -36C12 -28 22 -34 24 -46" stroke="#c9b78e" stroke-width="4" fill="none" stroke-linecap="round"/>`)}
    ${acid(226, 136, 5)}${acid(246, 131, 5)}${acid(262, 141, 4)}
    ${T(74, 142, 'ここより すっぱいと', 12.5, '', 'start')}${T(74, 159, 'とける', 12.5, '', 'start')}${T(74, 192, 'すっぱい', 13, '#5f4f96', 'start', 700)}
    ${cap(112, 219, 'すっぱさの めもり', 13)}`);

  add('tc-saliva', '320 232', 'つばが さんを よわめ、つばの なかの カルシウムが とけた ところを うめて なおす。これが さいせっかいか', `
    ${bg(232, '#d79c94')}<path d="M0 0H320V22Q160 46 0 22Z" fill="#b9756e"/><path d="M0 48Q40 38 80 46T160 46T240 46T320 46V120H0Z" fill="#a9d3e6"/><path d="M0 48Q40 38 80 46T160 46T240 46T320 46V54Q280 46 240 54T160 54T80 54T0 56Z" fill="#d7edf5"/><rect y="112" width="320" height="120" fill="#a9c9d2"/>
    <path d="M118 104H202V144H180V176H140V144H118Z" fill="#a9d3e6"/>${wall(130, (r, i) => r === 0 && i > 5 && i < 11 || r === 1 && i > 6 && i < 9)}
    ${[[150, 158], [170, 160], [160, 146], [128, 134], [146, 134], [174, 136], [192, 133]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.500" fill="#d9b25f"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="4.500" fill="#f6e2a4"/>`).join('')}
    ${[[134, 84], [186, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.500" fill="#d9b25f"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="4.500" fill="#f6e2a4"/>${arrow(x, y + 30, 180, 17, '#e09d62', 6)}`).join('')}
    ${drop(116, 24, 7, 0, '#6aaed0')}${drop(160, 30, 8, 0, '#6aaed0')}${drop(206, 24, 7, 0, '#6aaed0')}
    ${acid(272, 78, 8)}<circle cx="272" cy="79" r="16" fill="#d7edf5" opacity=".62"/><circle cx="272" cy="79" r="19" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>
    ${tag(56, 24, 'つば', 112, 27, 13)}${tag(50, 86, 'カルシウム', 128, 84, 12)}${cap(264, 109, 'さんを よわめる', 11.5)}
    ${cap(160, 212, 'つばが なおす＝さいせっかいか', 13)}`);

  {
    const pull = (x, y, dir, c, d, m) => g(x, y, 1, `<path d="M0 -44C6 -30 21 -20 21 -4A21 21 0 0 1 -21 -4C-21 -20 -6 -30 0 -44Z" fill="${c}" transform="rotate(${-dir * 16})"/><path d="M${dir * 14} -24Q${dir * 22} 4 ${dir * -2} 16" stroke="${d}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/><path d="M${-dir * 4} 12L${dir * 18} 30M${-dir * 12} 10L${dir * 2} 30" stroke="${d}" stroke-width="6" stroke-linecap="round"/><path d="M${dir * 6} -4L${dir * 30} 2M${dir * 2} 4L${dir * 22} 6" stroke="${d}" stroke-width="6" stroke-linecap="round"/><circle cx="${dir * 2 - 6}" cy="-12" r="2.300" fill="${INK}"/><circle cx="${dir * 2 + 6}" cy="-12" r="2.300" fill="${INK}"/><path d="${m}" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/>`);
    add('tc-tug', '320 226', 'つなひき。ひだりは さん（とかす）、みぎは つば（なおす）。とかす ほうが かちつづけると むしば', `
      ${mouth(226)}${tooth(160, 117, .82, 'sad')}${gum(156, 226)}
      ${shadow(100, 172, 24, 4)}${shadow(50, 174, 24, 4)}${shadow(220, 172, 24, 4)}${shadow(270, 174, 24, 4)}
      ${pull(46, 142, 1, ACID, '#6f629f', 'M-3 -3Q2 0 7 -3')}${pull(98, 140, 1, '#a196cd', '#6f629f', 'M-3 -3Q2 0 7 -3')}${pull(274, 142, -1, '#7fb9d9', '#4f8db2', 'M-7 -3Q-2 0 3 -3')}${pull(222, 140, -1, SPIT, '#4f8db2', 'M-7 -3Q-2 0 3 -3')}
      <path d="M22 148Q160 140 298 148" stroke="#8a6040" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M22 147Q160 139 298 147" stroke="#d8b98a" stroke-width="3" fill="none" stroke-dasharray="6 3"/>
      <path d="M156 142H164V162L160 158L156 162Z" fill="#c9634e"/>
      ${[70, 122, 198, 250].map(x => `<circle cx="${x}" cy="145" r="4.500" fill="${x < 160 ? '#6f629f' : '#4f8db2'}"/>`).join('')}
      ${cap(55, 70, 'さん：とかす', 13)}${cap(265, 70, 'つば：なおす', 13)}
      ${arrow(24, 188, -90, 22, ACID, 8)}${arrow(296, 188, 90, 22, '#4f8db2', 8)}
      ${cap(160, 208, 'とける と なおる の つなひき', 13.5)}`);
  }

  {
    const oni = (x, y) => g(x, y, 1, `<path d="M0 -11Q4 -11 7 -5L12 5Q13 10 8 10H-8Q-13 10 -12 5L-7 -5Q-4 -11 0 -11Z" fill="#fffdf8"/><path d="M4 -10Q6 -8 7 -5L12 5Q13 10 8 10H4Z" fill="#e2ddd0"/><path d="M-5 2H5V10H-5Z" fill="#3f4a45"/>`);
    const cook = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#a8713f"/><circle cx="${x - 1}" cy="${y - 1}" r="8" fill="#d8a566"/><path d="M${x - 4} ${y - 3}h.1M${x + 3} ${y - 4}h.1M${x + 1} ${y + 3}h.1M${x - 5} ${y + 3}h.1" stroke="#6b4634" stroke-width="3" stroke-linecap="round"/>`;
    const candy = (x, y, c = '#d98a95') => `<path d="M${x - 4} ${y}l-7 -5v10zM${x + 4} ${y}l7 -5v10z" fill="${c}"/><circle cx="${x}" cy="${y}" r="5.500" fill="${c}"/><circle cx="${x - 1.6}" cy="${y - 1.8}" r="1.600" fill="#fff" opacity=".7"/>`;
    const dip = x => `L${x} 0L${x + 6} 40Q${x + 26} 34 ${x + 42} 0`;
    const card = (y, line, c) => `<rect x="10" y="${y}" width="304" height="92" rx="8" fill="#fffaf0"/><path d="M22 ${y + 60}H272V${y + 84}H22Z" fill="#e3daf2"/><path d="M22 ${y + 60}H280" stroke="#c9634e" stroke-width="2" stroke-dasharray="6 4"/><path d="M22 ${y + 34}V${y + 84}H272" stroke="#8d969c" stroke-width="2" fill="none"/><path d="${line}" transform="translate(0 ${y + 39})" stroke="${c}" stroke-width="3.500" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${T(295, y + 64, '5.5', 12, '#b8503c', 'middle', 700)}`;
    add('tc-snacking', '320 262', 'いちにちの グラフ。たべる たびに すっぱい じかんが くる。だらだら たべると、なおす じかんが なくなる', `
      ${bg(262, '#cfa97c')}<path d="M0 60H320M0 130H320M0 200H320" stroke="#bd9669" stroke-width="2"/>
      ${card(30, `M24 0${dip(46)}${dip(128)}${dip(210)}L276 0`, '#4f8db2')}${card(136, 'M24 0L40 0L46 40Q54 38 60 30L66 41Q74 38 80 31L88 42Q96 38 104 32L112 42Q120 38 130 32L138 42Q148 38 156 32L164 42Q172 38 182 32L190 42Q200 38 208 32L216 42Q226 38 234 32L242 41Q258 38 276 26', '#7566ad')}
      ${oni(46, 50)}${oni(128, 50)}${cook(210, 50)}
      ${[42, 66, 88, 112, 138, 164, 190, 216, 242].map((x, i) => i % 3 === 1 ? g(x, 156, .8, cook(0, 0)) : candy(x, 156, i % 2 ? '#7fb08f' : '#d98a95')).join('')}
      ${cap(160, 16, 'ごはんと おやつを きめる', 12.5)}${T(293, 113, 'じかん', 11.5)}${T(293, 219, 'じかん', 11.5)}
      ${tag(102, 102, 'なおす', 71, 96, 11.5)}
      ${cap(160, 245, 'だらだら だと なおす ひまが ない', 13)}`);

    add('tc-sticky', '320 224', 'あめ・キャラメル・ジュースは、さとうが おおくて くちに のこりやすい', `
      ${room(224, 112, '#dfe9dc', '#c99d6c')}<path d="M0 112H320V120H0Z" fill="#deb888"/>
      ${shadow(52, 152, 30, 5)}<path d="M36 128l-20 -12v26zM68 128l20 -12v26z" fill="#d98a95"/><path d="M68 128l20 0v14z" fill="#c06d7b"/><circle cx="52" cy="128" r="20" fill="#c9707f"/><circle cx="50" cy="126" r="17.500" fill="#e8a2ac"/><path d="M38 122Q42 112 52 112" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
      ${shadow(132, 156, 34, 5)}<path d="M108 128L130 118L158 126L136 138Z" fill="#d9a468"/><path d="M108 128L136 138V156L108 145Z" fill="#b97f45"/><path d="M136 138L158 126V143L136 156Z" fill="#94602f"/><path d="M98 154L112 148L124 155L110 161Z" fill="#d9a468"/><path d="M98 154L110 161V168L98 161ZM110 161L124 155V162L110 168Z" fill="#a56d38"/>
      ${shadow(206, 156, 24, 5)}<path d="M208 88L198 52L186 47" stroke="#6a98bd" stroke-width="5" fill="none"/><path d="M186 76H226L221 156H191Z" fill="#eef6f7" opacity=".9"/><path d="M187 90H225L221 153H191Z" fill="#e8a154"/><path d="M214 90H225L221 153H211Z" fill="#cc8238"/><ellipse cx="206" cy="90" rx="19" ry="3.500" fill="#f4bd7c"/>
      <circle cx="264" cy="66" r="50" fill="${WHITE}"/><circle cx="264" cy="66" r="46" fill="#b86f68"/><path d="M220 80Q242 72 264 78T308 80A46 46 0 0 1 220 80Z" fill="${GUM}"/>
      ${tooth(264, 66, .5, '', `<path d="M-46 -60C-30 -70 30 -72 46 -60C52 -46 36 -44 32 -34C28 -26 22 -30 20 -40C10 -48 0 -44 -8 -38C-10 -24 -22 -24 -22 -38C-34 -42 -50 -48 -46 -60Z" fill="#c78a4c"/><path d="M-34 -58Q0 -66 32 -58" stroke="#e8bd84" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="8" cy="-60" r="9" fill="#e8a2ac"/>`)}<path d="M226 84Q246 76 264 88Q282 76 302 84Q296 106 264 112Q232 106 226 84Z" fill="${GUM}"/>
      ${cap(52, 182, 'あめ', 13)}${cap(124, 182, 'キャラメル', 13)}${cap(214, 182, 'ジュース', 13)}
      ${cap(160, 208, 'くちに のこりやすい', 13.5)}`);
  }

  // うえから みた おくば
  const top = (x, y, s, o = '#8b6a48', w = 5) => g(x, y, s, `<path d="M-38 -10C-40 -34 -22 -38 -6 -33C10 -40 40 -36 39 -10C42 10 40 34 14 35C4 32 -4 36 -16 35C-40 34 -40 12 -38 -10Z" fill="#fffdf4"/><path d="M39 -10C42 10 40 34 14 35C4 32 -4 36 -16 35C-28 34 -34 30 -37 22C-20 30 20 32 28 14C34 0 32 -20 26 -33C36 -30 39 -22 39 -10Z" fill="#dfd6c2"/><path d="M-25 -2Q-12 5 0 0T25 -2M-4 -23Q2 -10 0 0Q-6 12 -2 25M-19 -17L-10 -5M18 -17L12 -5M20 18L10 6M-19 18L-10 6" stroke="${o}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="M-30 -14Q-28 -26 -18 -28" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  add('tc-groove', '320 232', 'うえから みた おくば。かむ めんに ほそい みぞが あり、はブラシの けさきが とどきにくい', `
    ${bg(232, '#d98280')}<path d="M0 18Q80 2 160 18T320 18V196Q240 212 160 196T0 196Z" fill="#e79a98"/>
    ${top(2, 112, 1.15)}${top(98, 112, 1.35)}
    ${brush(92, 84, .8, 38)}
    <circle cx="236" cy="104" r="76" fill="${WHITE}"/><circle cx="236" cy="104" r="71" fill="#f2c9c2"/>
    <path d="M167 122C172 96 196 92 216 104C226 112 229 130 231 146Q236 152 241 146C243 130 246 112 256 104C276 92 300 96 305 122A71 71 0 0 1 167 122Z" fill="#fffdf4"/><path d="M256 104C276 92 300 96 305 122A71 71 0 0 1 280 160C290 140 282 112 256 104Z" fill="#dfd6c2"/>
    ${germ(236, 138, .42)}${germ(235, 127, .42, 12)}${germ(237, 116, .5, -8)}
    <path d="M196 40H276V54H196Z" fill="#6a98bd"/><path d="M196 49H276V54H196Z" fill="#4f7b9e"/>
    ${[[202, 94], [214, 97], [226, 101], [238, 101], [250, 98], [262, 95], [272, 94]].map(([x, y], i) => `<path d="M${x - 4.500} 54H${x + 4.500}V${y - 4}Q${x} ${y + 2} ${x - 4.500} ${y - 4}Z" fill="${i % 2 ? '#dcebee' : WHITE}"/><path d="M${x + 1.500} 54H${x + 4.500}V${y - 4}L${x + 1.500} ${y - 1}Z" fill="#b9d3da"/>`).join('')}
    ${tag(44, 186, 'みぞ', 97, 133, 13)}${tag(290, 24, 'けさき', 262, 89, 12.5)}${tag(262, 188, 'みぞの なか', 239, 143, 12)}
    ${cap(130, 214, 'こどもの むしばは みぞから', 13.5)}`);

  add('tc-stages', '320 220', 'むしばの すすみかた。ひょうめんだけなら つばで もどる ことが ある。あなが あくと もう じぶんでは もどらない', `
    ${mouth(220)}${gum(116, 220)}
    ${cut(56, 104, .66, holeA)}${cut(160, 104, .66, holeB)}${cut(264, 104, .66, holeC)}
    ${drop(34, 46, 6, 0, SPIT)}${drop(56, 40, 6, 0, SPIT)}${drop(78, 46, 6, 0, SPIT)}
    ${arrow(118, 84, 90, 18, '#f0b27a', 8)}${arrow(222, 84, 90, 18, '#f0b27a', 8)}
    ${cap(56, 173, 'もどる ことも', 12)}${cap(160, 173, 'あなが あく', 12)}${cap(264, 173, 'ふかく なる', 12)}
    ${cap(160, 202, 'あなは じぶんでは もどらない', 13.5)}`);

  add('tc-deep', '320 256', 'はの だんめん。むしばが エナメルしつ、ぞうげしつと すすみ、なかの しんけいまで とどく', `
    ${mouth(256)}${gum(124, 256)}<path d="M0 176Q60 168 110 176L160 170L230 176Q280 168 320 176V256H0Z" fill="#e9d3ae"/>${[[14, 194], [30, 216], [48, 196], [196, 214], [216, 194], [288, 196], [306, 216], [264, 214], [120, 196], [22, 240], [300, 240]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#d3b98d"/>`).join('')}
    ${cut(122, 124, 1.28, holeC)}
    ${arrow(123, 48, 180, 24, '#f0b27a', 8)}
    ${tag(258, 58, 'エナメルしつ', 191, 78, 12.5)}${tag(262, 100, 'ぞうげしつ', 174, 112, 12.5)}${tag(262, 142, 'しんけい', 150, 128, 12.5)}
    ${tag(50, 26, 'むしば', 114, 72, 12.5)}
    ${cap(160, 238, 'しんけいまで すすむと たいへん', 13.5)}`);

  {
    add('tc-prevent', '320 232', 'むしばを ふせぐ みっつの ほうほう。フッかぶつと みぞを うめる シーラント、はみがき、あまい ものを たべる かいすうを へらす', `
      <rect width="107" height="232" fill="#cfe5e8"/><rect x="107" width="106" height="232" fill="#f6dfb8"/><rect x="213" width="107" height="232" fill="#d5e3c8"/><rect y="166" width="320" height="66" fill="#c9ad86"/><rect y="162" width="320" height="5" fill="${WHITE}"/>
      ${top(54, 82, .98, '#9fd0df', 8)}<g transform="translate(80 58) rotate(38)"><path d="M-2.500 -4L0 5L2.500 -4Z" fill="#8d969c"/><rect x="-6" y="-32" width="12" height="28" rx="4" fill="#7fb9d9"/><rect x="1" y="-32" width="5" height="28" rx="2.500" fill="#4f8db2"/></g>
      ${shadow(54, 160, 28, 4)}<path d="M30 158L32 128H76L78 158Z" fill="#fffdf8"/><path d="M66 128H76L78 158H67Z" fill="#dcd6c8"/><rect x="28" y="156" width="52" height="7" rx="3" fill="#4f8db2"/>${T(52, 149, 'フッ', 14, '#4f7b9e', 'middle', 700)}
      ${shadow(160, 172, 26, 4)}${person(160, 172, 2.7, { top: '#c9634e', bottom: '#5a5f70', mouth: 'M-2 -27Q0 -25 2 -27', arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21L13 -20L9 -25" stroke="#b3523f" stroke-width="3.600" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SK}"/>` })}<path d="M158 100L190 104" stroke="#4f7b9e" stroke-width="4.500" stroke-linecap="round"/><path d="M152 95h13v7h-13z" fill="${WHITE}"/><circle cx="185" cy="104" r="5.500" fill="${SK}"/><path d="M150 104a4 4 0 0 1 7 -2a4 4 0 0 1 7 2a4 4 0 0 1 -6 4a5 5 0 0 1 -8 -4z" fill="#fff"/>
      <circle cx="266" cy="72" r="31" fill="#8a6040"/><circle cx="266" cy="72" r="26" fill="#fffaf0"/><path d="M266 50v4M266 90v4M244 72h4M284 72h4" stroke="#8d969c" stroke-width="3" stroke-linecap="round"/><path d="M266 72L278 60M266 72V55" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><circle cx="266" cy="72" r="3" fill="#c9634e"/>
      ${shadow(266, 160, 36, 4)}<ellipse cx="266" cy="154" rx="36" ry="8" fill="#b9c9ce"/><ellipse cx="266" cy="152" rx="34" ry="7" fill="${WHITE}"/><path d="M250 126H278V150H250Z" fill="#f2cf8b"/><path d="M250 136H278V141H250Z" fill="#d98a95"/><path d="M278 126L290 122V146L278 150Z" fill="#d2a75f"/><path d="M250 126L262 122H290L278 126Z" fill="#fffdf8"/><circle cx="270" cy="119" r="6" fill="#c9634e"/>
      ${num(16, 18, 1)}${num(122, 18, 2)}${num(229, 18, 3)}
      ${T(54, 185, 'フッかぶつ', 12.5)}${T(54, 201, 'シーラント', 12.5)}${T(160, 193, 'はみがき', 13)}${T(266, 185, 'かいすうを', 12.5)}${T(266, 201, 'へらす', 12.5)}
      ${cap(160, 218, 'ふせぐ ほうほうも みっつ', 12.5)}`);
  }

  add('tc-look', '320 236', 'かがみで くちの なかを のぞいて、まえばと おくばの かむ めんを くらべる。おくばには みぞが ある', `
    ${bg(236, '#bcd8d6')}<path d="M0 40H320M0 90H320M0 140H320M50 0V170M130 0V170M210 0V170M290 0V170" stroke="#a9cac8" stroke-width="2"/><rect y="170" width="320" height="66" fill="#d8bd97"/><rect y="164" width="320" height="8" fill="${WHITE}"/>
    <rect x="12" y="12" width="160" height="146" rx="16" fill="#a57a50"/><rect x="19" y="19" width="146" height="132" rx="11" fill="#e4f0f2"/><path d="M19 90L90 19H122L19 122Z" fill="#fff" opacity=".45"/>
    <path d="M40 151C42 136 56 132 72 130H112C128 132 142 136 144 151Z" fill="#6a98bd"/><path d="M74 118H110V134Q92 144 74 134Z" fill="#e6b58e"/><circle cx="44" cy="80" r="9" fill="#e6b58e"/><circle cx="140" cy="80" r="9" fill="#e6b58e"/><path d="M92 26C124 26 140 48 140 76C140 110 118 130 92 130S44 110 44 76C44 48 60 26 92 26Z" fill="${SK}"/><path d="M42 74C36 38 60 22 92 22S148 38 142 74C136 54 124 46 104 46C84 48 52 46 42 74Z" fill="#6b4a35"/>
    <circle cx="74" cy="68" r="4" fill="${INK}"/><circle cx="110" cy="68" r="4" fill="${INK}"/><circle cx="58" cy="84" r="7" fill="#eda9a0" opacity=".7"/><circle cx="126" cy="84" r="7" fill="#eda9a0" opacity=".7"/>
    <path d="M66 90Q92 82 118 90C120 112 108 124 92 124S64 112 66 90Z" fill="#8e4a45"/><path d="M76 118Q92 104 108 118Q100 124 92 124T76 118Z" fill="#e58f86"/><path d="M71 89.500Q92 83 113 89.500V95Q92 91 71 95Z" fill="#fffdf4"/><path d="M78 88v6M85 87v6M92 86.500v6M99 87v6M106 88v6" stroke="#d6ccb6" stroke-width="1"/>${[[72, 106], [112, 106]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" rx="3" fill="#fffdf4"/><path d="M${x - 2} ${y}h4M${x} ${y - 2}v4" stroke="#8b6a48" stroke-width="1"/>`).join('')}
    <circle cx="216" cy="62" r="34" fill="${WHITE}"/><circle cx="216" cy="62" r="30" fill="#f2c9c2"/><path d="M202 42Q216 36 230 42L228 74Q228 82 216 82T204 74Z" fill="#fffdf4"/><path d="M224 40L230 42L228 74Q228 82 216 82Q224 72 224 40Z" fill="#dfd6c2"/><path d="M188 51A30 30 0 0 1 244 51Q231 43 216 49Q201 43 188 51Z" fill="#e79a98"/>
    <circle cx="276" cy="112" r="38" fill="${WHITE}"/><circle cx="276" cy="112" r="34" fill="#f2c9c2"/>${top(276, 112, .72)}
    ${tag(206, 111, 'まえば', 208, 60, 12.5)}${cap(276, 162, 'おくば', 12.5)}${tag(284, 56, 'みぞ', 276, 112, 12.5)}
    <path d="M44 172H140L128 206H56Z" fill="${WHITE}"/><path d="M116 172H140L128 206H108Z" fill="#dcd6c8"/><rect x="36" y="168" width="112" height="9" rx="4" fill="#fffdf8"/><path d="M92 170V160H104" stroke="#8d969c" stroke-width="5" fill="none"/>
    ${cap(222, 212, 'かむ ところを くらべる', 13)}`);

  // ================= はの れきし =================
  {
    const wedge = (x, y, r) => `<path transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}" d="M-4 -3H4L1 2L.6 9H-.6L-1 2Z"/>`;
    const tablet = (x, y, w, h, c, d, l, n) => { let s = ''; const rows = Math.floor((h - 18) / 15); for (let r = 0; r < rows; r++) for (let i = 0; i * 12 < w - 24; i++) if ((r * 5 + i * 3 + n) % 7) s += wedge(x + 14 + i * 12, y + 14 + r * 15, [0, -90, 0, 40][(r + i * 2 + n) % 4]); return `<path d="M${x + 10} ${y + 4}Q${x + w / 2} ${y - 4} ${x + w - 8} ${y + 4}Q${x + w + 6} ${y + h / 2} ${x + w - 4} ${y + h - 6}Q${x + w / 2} ${y + h + 6} ${x + 8} ${y + h}Q${x - 2} ${y + h / 2} ${x + 10} ${y + 4}Z" fill="${d}"/><path d="M${x + 8} ${y + 2}Q${x + w / 2} ${y - 6} ${x + w - 10} ${y + 2}Q${x + w} ${y + h / 2} ${x + w - 9} ${y + h - 8}Q${x + w / 2} ${y + h} ${x + 6} ${y + h - 5}Q${x - 4} ${y + h / 2} ${x + 8} ${y + 2}Z" fill="${c}"/><g fill="${l}">${s}</g>`; };
    add('th-tablet', '320 252', 'メソポタミアの「はの むし」の じゅもん。いちばん ふるい うつしは ユーフラテスがわの マリで みつかった フルリごの もの（きげんぜん 2せんねんきの はじめ ごろの ことば）。バビロニアごの はんの おおくは きげんぜん 1せんねんきの ぜんはん', `
      ${bg(252, '#f6dfb8')}<path d="M0 62Q80 50 160 60T320 56V90H0Z" fill="#dfc08a"/><path d="M212 58V44H226V34H240V24H262V34H276V44H290V58Z" fill="#c79a63"/><path d="M262 24V34H276V44H290V58H270V44H258V34H250V24Z" fill="#a87d4c"/><path d="M28 58V40H52V32H72V40H92V58Z" fill="#d2a872"/><path d="M52 58V48H62V58Z" fill="#8a6040"/>
      <path d="M0 74Q90 62 180 74T320 72V90Q240 98 160 88T0 92Z" fill="#7fb1cc"/><path d="M20 78q14 -4 28 0M130 80q14 -4 28 0M240 82q14 -4 28 0" stroke="#d7edf5" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M0 90Q90 84 180 88T320 90V252H0Z" fill="#d9b582"/><path d="M0 172H320V252H0Z" fill="#c69c66"/>
      ${shadow(78, 176, 42, 6)}${tablet(44, 98, 68, 76, '#c99a66', '#9b6f42', '#7d5531', 1)}${shadow(242, 176, 48, 6)}${tablet(202, 96, 80, 78, '#e0bd8c', '#b38c58', '#8f6a40', 4)}
      ${next(156, 136)}
      ${T(80, 194, 'いちばん ふるい うつし', 12.5, '', 'middle', 700)}${T(80, 210, 'マリ・フルリご', 12)}${T(80, 226, 'きげんぜん 2せんねんき', 11.5)}${T(80, 241, 'の はじめ ごろ', 11.5)}
      ${T(242, 194, 'バビロニアごの はん', 12.5, '', 'middle', 700)}${T(242, 210, 'おおくは', 12)}${T(242, 226, 'きげんぜん 1せんねんき', 11.5)}${T(242, 241, 'の ぜんはん', 11.5)}
      ${cap(160, 16, 'ねんどばんの じゅもん', 12.5)}`);
  }

  add('th-worm', '320 246', 'じゅもんの なかで、むしは たいようの かみ シャマシュの まえで ないて「はと はぐきの あいだに すませて」「はの ちを すいたい」と たのむ', `
    ${bg(246, '#f7d9a8')}${Array.from({ length: 12 }, (_, i) => `<path transform="translate(74 86) rotate(${i * 30})" d="M-7 -46L0 -${i % 2 ? 62 : 72}L7 -46Z" fill="#efb75a"/>`).join('')}
    <circle cx="74" cy="86" r="45" fill="#e5a83e"/><circle cx="72" cy="84" r="42" fill="#f5cf6c"/><path d="M52 76Q58 71 64 76M84 76Q90 71 96 76" stroke="#8a5f2a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="58" cy="82" r="3" fill="${INK}"/><circle cx="90" cy="82" r="3" fill="${INK}"/><path d="M66 98Q74 104 82 98" stroke="#8a5f2a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="94" r="6" fill="#ec9f6a" opacity=".7"/><circle cx="98" cy="94" r="6" fill="#ec9f6a" opacity=".7"/>
    <path d="M0 172L26 128L54 150L74 138L98 152L124 130L160 172Z" fill="#c08f5c"/><path d="M124 130L160 172H122ZM26 128L54 150L44 172Z" fill="#a37446"/><path d="M0 166Q160 154 320 166V246H0Z" fill="#dcb57c"/><path d="M0 214Q160 202 320 214V246H0Z" fill="#c69c66"/>
    ${bubble(142, 16, 170, 84, 196, 152)}${T(227, 37, '「はと はぐきの', 13)}${T(227, 54, 'あいだに すませて」', 13)}${T(227, 82, '「はの ちを すいたい」', 13)}
    ${shadow(168, 192, 44, 5)}${worm(168, 180, '-1.5 1.5')}${drop(128, 178, 4)}${drop(140, 184, 4)}${drop(124, 192, 3.500)}
    ${tooth(272, 162, .56)}<path d="M224 184Q236 166 248 178Q258 184 272 176Q288 184 298 176Q310 168 316 186V212H224Z" fill="${GUM}"/><path d="M224 200Q270 190 316 200V212H224Z" fill="${GUMD}"/>
    ${cap(60, 190, 'たいようの かみ', 12)}${cap(60, 212, 'シャマシュ', 12.5)}${cap(170, 228, 'ないて たのむ むし', 13)}`);

  add('th-eel', '320 244', 'イングランドでは、はの むしは ウナギの ような かたちだと かんがえられた。18せいきごろ いしゃたちは めいしんと したが、「むしが かじるから はが いたむ」と いう かんがえは 20せいきまで のこった', `
    ${bg(244, '#e9dcc4')}<path d="M126 0H320V120H126Z" fill="#d3e0dc"/><path d="M126 104H320V120H126Z" fill="#b28a60"/><path d="M126 120H320V244H126Z" fill="#cdd9e2"/><path d="M286 162h28v52h-28z" fill="#b9705c"/><path d="M280 164L300 146L320 160V164Z" fill="#6f7b82"/><rect x="293" y="174" width="12" height="14" fill="#f2dda0"/><path d="M126 212H320V244H126Z" fill="#a9a394"/>
    <rect width="126" height="244" fill="#c98880"/><path d="M0 0H126V22Q63 40 0 22Z" fill="#b06a64"/>
    ${g(63, 108, .92, `<path d="${molar}" fill="#fffdf4"/><path d="M40 -61C56 -64 66 -50 62 -32C60 -12 54 2 52 22C50 44 46 76 34 78C26 78 26 62 22 48C44 24 50 -20 40 -61Z" fill="#dfd6c2"/><path d="M-40 -28C-42 -42 -20 -42 0 -40S44 -42 42 -24S30 10 14 14C0 18 -30 18 -36 4C-40 -6 -38 -18 -40 -28Z" fill="#c9a26e"/><path d="M-36 -26C-38 -38 -18 -38 0 -36S40 -38 38 -22S26 7 12 11C0 14 -28 14 -32 2C-36 -8 -34 -18 -36 -26Z" fill="${HOLE}"/><path d="M-30 -2Q-20 12 -10 -4T10 -8T28 -22" stroke="#4f6f5f" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-30 -3Q-20 10 -10 -6T10 -10T27 -24" stroke="#7d9f86" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-22 -4Q-14 -16 -4 -14" stroke="#4f6f5f" stroke-width="3" fill="none"/><circle cx="27" cy="-26" r="2" fill="${INK}"/><path d="M27 -18Q31 -17 33 -21" stroke="${INK}" stroke-width="1.300" fill="none"/>`)}
    <path d="M0 146Q22 126 40 142Q63 128 84 142Q106 126 126 146V244H0Z" fill="${GUM}"/><path d="M0 190Q63 176 126 190V244H0Z" fill="${GUMD}"/>
    ${cap(63, 208, 'ウナギの ような', 12.5)}${cap(63, 230, 'むし？', 12.5)}
    ${person(160, 114, 1.85, { top: '#4f6f8c', bottom: '#7a6a58', hair: '#e6e2d8', long: true })}<path d="M157 76h6l-3 13z" fill="${WHITE}"/>
    ${bubble(196, 48, 116, 32, 178, 62)}${T(254, 69, '「めいしんだ」', 13.5)}${tag(240, 26, '18せいきごろの いしゃ', null, null, 11.5)}
    ${shadow(160, 224, 20, 3)}${person(160, 224, 1.85, { top: '#b0835a', bottom: '#5a5f70', hair: '#5a4334', mouth: 'M-1.800 -26.500Q0 -28 1.800 -26.500', arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21L12 -19L8.500 -25" stroke="#94693f" stroke-width="3.600" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SK}"/><circle cx="7.500" cy="-26.500" r="2" fill="#e6b58e"/>` })}
    ${bubble(196, 158, 88, 46, 178, 176)}${T(240, 177, '「むしが', 13)}${T(240, 194, 'かじるから」', 13)}${tag(230, 132, 'まちの ひと 20せいきまで', null, null, 11.5)}`);

  add('th-kanji', '320 244', 'ちゅうごくの むしばを あらわす じ「う」は、こうこつもじでは「は」と「むし」を くみあわせた かたち。にっぽんごの「むしば」は 1686ねんの『こうしょく ごにん おんな』に つかわれて いる', `
    ${bg(244, '#b98f63')}<path d="M0 46H320M0 98H320" stroke="#a87e54" stroke-width="2"/><rect y="146" width="320" height="98" fill="#93ab8c"/><path d="M0 146H320V152H0Z" fill="#7d9676"/>
    ${shadow(46, 98, 28, 5)}${tooth(44, 66, .42)}${T(88, 74, '＋', 22, WHITE, 'middle', 700)}${shadow(128, 86, 30, 4)}${worm(128, 72, 1)}${T(172, 74, '＝', 22, WHITE, 'middle', 700)}
    ${cap(44, 116, 'は', 13)}${cap(128, 116, 'むし', 13)}
    <path d="M208 14Q250 2 296 14Q312 56 298 104Q252 118 206 104Q190 58 208 14Z" fill="#c9b184"/><path d="M208 11Q250 -1 294 11Q308 54 295 100Q252 113 207 100Q193 56 208 11Z" fill="#f1e2bd"/><path d="M250 5V108M200 52Q250 60 302 52" stroke="#d9c494" stroke-width="2" fill="none"/>
    <path d="M214 38V88H262V38M214 54H262" stroke="#6b4634" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M224 54V66H232V54M243 54V66H251V54M224 88V76H232V88M243 88V76H251V88" stroke="#6b4634" stroke-width="2.800" fill="none" stroke-linejoin="round"/><path d="M276 34L269 43L276 50L283 43ZM276 50Q266 62 276 70T280 88" stroke="#6b4634" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${cap(250, 128, 'むしばの じ（う）', 12.5)}
    ${shadow(72, 226, 48, 5)}<path d="M26 164L118 158L124 218L32 226Z" fill="#dcd0b2"/><path d="M24 162L116 156L122 214L30 221Z" fill="#4f6f8c"/><path d="M26 162L30 221M33 162L37 220" stroke="#e9e2cf" stroke-width="1.300"/><path d="M88 164L108 163L111 206L91 207Z" fill="#fbf1d9"/><path d="M99 170q-4 4 1 6t-1 7t2 6t-1 8" stroke="${INK}" stroke-width="2.200" fill="none"/>
    ${bubble(146, 176, 150, 46, 118, 190, '#fbf1d9')}${T(221, 196, '1686ねんの ほんに', 13)}${T(221, 214, '「むしば」', 14, '#b8503c', 'middle', 700)}`);

  // よこむきの かお（みぎむき）。原点は あたまの まんなか
  const prof = (x, y, s, hair, back, coat, coatD, body = '') => g(x, y, s, `<path d="M-32 78C-32 50 -18 36 0 36S30 50 32 78Z" fill="${coat}"/><path d="M-32 78C-32 50 -18 36 -8 36C-20 48 -22 62 -22 78Z" fill="${coatD}"/>${back}<path d="M-10 18H12V38Q2 46 -10 38Z" fill="#e6b58e"/><path d="M0 -32C19 -32 28 -20 28 -6C28 -2 30 1 33 5C35 8 34 11 30 11C29 14 29 16 28 19C26 27 16 30 4 30C-18 30 -31 18 -31 0C-31 -20 -17 -32 0 -32Z" fill="${SK}"/><circle cx="9" cy="13" r="5" fill="#eda9a0" opacity=".7"/>${hair}${body}`);
  {
    const bug = (x, y, r, t) => `<g transform="translate(${x} ${y}) rotate(${r})">${t === 0 ? '<rect x="-10" y="-4" width="20" height="8" rx="4" fill="#7f9f6f"/><rect x="-8" y="-3" width="12" height="3" rx="1.500" fill="#b2cba3"/>' : t === 1 ? '<circle cx="-4" r="5" fill="#b8894f"/><circle cx="5" r="5" fill="#cda268"/><circle cx="4" cy="-1.500" r="2" fill="#ecd2a5"/>' : '<path d="M-14 0q3.500 -8 7 0t7 0t7 0t7 0" stroke="#7566ad" stroke-width="3.200" fill="none" stroke-linecap="round"/>'}</g>`;
    add('th-leeuwenhoek', '320 236', '1683ねん、レーウェンフックは けんびきょうで じぶんの はの あいだの しろい よごれを みて、ちいさな いきものが たくさん うごいて いるのを みつけた', `
      ${bg(236, '#dccaa6')}<rect x="8" y="12" width="58" height="82" fill="#8a6040"/><rect x="13" y="17" width="48" height="72" fill="#d3e9ee"/><path d="M37 17V89M13 41H61M13 65H61" stroke="#8a6040" stroke-width="3"/><path d="M61 20L150 90V170L61 90Z" fill="#fff6d8" opacity=".5"/>
      <rect y="190" width="320" height="46" fill="#8a6040"/><rect y="190" width="320" height="5" fill="#a87c55"/>
      ${prof(54, 116, .95, `<path d="M20 -28C10 -40 -14 -42 -26 -30C-42 -20 -44 0 -42 14C-46 30 -40 46 -26 46C-12 46 -8 32 -12 20C-6 10 -8 0 -4 -8C8 -10 18 -16 20 -28Z" fill="#6b4a35"/><path d="M-32 -14q-6 10 0 18q-6 10 2 20q0 8 8 12M-20 -20q-6 10 0 18q-6 8 0 18" stroke="#8d6a4c" stroke-width="3" fill="none" stroke-linecap="round"/>`, '', '#7a4f45', '#5f3b34', `<path d="M14 -4L22 -1M14 -11L23 -10" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/><path d="M20 20Q24 21 27 19" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-2 40L18 40L10 58Z" fill="${WHITE}"/>`)}
      <path d="M56 176L98 168L92 134" stroke="#8a5a4f" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M83 92H93V130H83Z" fill="#b98a3a"/><path d="M83 92H88V130H83Z" fill="#e0b95c"/><circle cx="88" cy="114" r="3.200" fill="#d3e9ee"/><path d="M99 142V115L93 114" stroke="#7d6230" stroke-width="2.200" fill="none"/><circle cx="93" cy="114" r="2.300" fill="#fff"/><circle cx="92" cy="133" r="7" fill="${SK}"/>
      <path d="M97 114L150 52V166Z" fill="#fffdf8" opacity=".55"/>
      <circle cx="220" cy="98" r="82" fill="#7d6230"/><circle cx="220" cy="98" r="77" fill="#f4efda"/><path d="M160 66q22 -22 44 -4q20 -12 26 8q-14 22 -36 12q-28 10 -34 -16zM210 128q24 -14 46 0q18 14 -2 26q-30 8 -44 -26z" fill="#e2d8b6"/>
      ${bug(182, 60, 20, 0)}${bug(222, 46, -30, 2)}${bug(258, 72, 10, 1)}${bug(168, 98, -60, 1)}${bug(206, 88, 40, 0)}${bug(240, 104, 70, 0)}${bug(276, 108, -20, 2)}${bug(188, 128, 10, 2)}${bug(228, 138, -30, 1)}${bug(260, 138, 30, 0)}
      ${['M196 50q6 -4 10 -1', 'M222 82q6 4 5 10', 'M250 90q6 2 8 8', 'M206 142q6 4 12 0', 'M174 82q-4 -6 0 -10', 'M272 88q6 -4 6 -9'].map(d => `<path d="${d}" stroke="#a89a6c" stroke-width="1.800" fill="none" stroke-linecap="round" stroke-dasharray="3 3"/>`).join('')}
      ${tag(110, 18, 'けんびきょう', 89, 98, 12)}${cap(56, 212, '1683ねん', 14)}${cap(214, 190, 'はの よごれの なかに', 13)}${cap(214, 213, 'ちいさな いきもの', 13)}`);
  }

  const book = (x, y, w, h, c, d, inner) => `<path d="M${x + w} ${y + 5}L${x + w + 9} ${y + 1}V${y + h - 5}L${x + w} ${y + h}Z" fill="#e9dfc6"/><path d="M${x + w} ${y + 5}L${x + w + 9} ${y + 1}V${y}L${x + 9} ${y - 4}L${x} ${y}Z" fill="${d}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x}" y="${y}" width="8" height="${h}" fill="${d}"/><rect x="${x + 13}" y="${y + 7}" width="${w - 19}" height="${h - 14}" fill="#fbf1d9"/>${inner}`;
  const wig = c => `<path d="M-8.500 -33C-11.500 -30 -11.500 -22 -9.500 -20C-7.500 -19 -7 -22 -7.600 -25ZM8.500 -33C11.500 -30 11.500 -22 9.500 -20C7.500 -19 7 -22 7.600 -25Z" fill="${c}"/>`;
  add('th-fauchard', '320 236', 'フォシャールは 1728ねん パリで『げか しかい』を だした。はの むしの せつを しりぞけ、さとうは はにも はぐきにも わるいと かいた', `
    ${bg(236, '#cbd8cf')}<rect x="8" y="8" width="60" height="66" fill="${WHITE}"/><rect x="13" y="13" width="50" height="56" fill="#dcebee"/><path d="M18 69V44H30V34H46V44H58V69Z" fill="#d6c3a0"/><path d="M28 34L32 24H44L48 34Z" fill="#6f7b82"/><path d="M38 13V69" stroke="${WHITE}" stroke-width="3"/>
    ${person(138, 214, 3, { top: '#5f7a94', bottom: '#5a5f70', hair: '#ece8de' })}${g(138, 214, 3, wig('#ece8de') + `<path d="M-3 -23.500H3L1.500 -16H-1.500Z" fill="${WHITE}"/>`)}
    <rect y="184" width="320" height="52" fill="#9b6f48"/><rect y="180" width="320" height="8" fill="#b98a5e"/>
    ${book(6, 84, 98, 98, '#8a4f42', '#6b3a30', `${T(58, 114, 'げか しかい', 12.5, '', 'middle', 700)}${T(58, 136, '1728ねん', 13)}${T(58, 156, 'パリ', 13)}`)}
    ${bubble(188, 12, 124, 74, 164, 112)}${worm(220, 50, .95)}${cross(220, 48, 20)}${T(278, 44, 'むし？', 14, '', 'middle', 700)}${T(278, 65, 'ちがう', 14, '#b8503c')}
    ${bubble(188, 98, 124, 72, 166, 126)}${sugar(208, 126, .9)}${sugar(230, 130, 1)}${T(278, 128, 'さとうは', 13, '', 'middle', 700)}${T(278, 146, 'わるい', 13, '#b8503c')}${T(250, 163, 'はにも はぐきにも', 11.5)}
    ${cap(148, 212, 'フォシャール', 13.5)}`);

  {
    const EN = '#fffdf4', RT = '#ecd9ae', RD = '#d3bb88';
    const spec = (x, y, crown, root, rd) => g(x, y, 1, `<ellipse cx="0" cy="33" rx="22" ry="4" fill="#2a2924" opacity=".18"/><path d="${root}" fill="${RT}"/><path d="${rd}" fill="${RD}"/><path d="${crown}" fill="${EN}"/>`);
    add('th-hunter', '320 244', '1771ねん、ジョン・ハンターは『ひとの はの はくぶつし』で、はの しゅるいを インサイザー・カスピッド・バイカスピッド・モーラーの なまえで よびわけた', `
      ${bg(244, '#c7d3da')}<rect y="196" width="320" height="48" fill="#8a6040"/><rect y="192" width="320" height="7" fill="#a87c55"/>
      <rect x="112" y="12" width="202" height="184" rx="4" fill="#7d5538"/><rect x="118" y="18" width="190" height="84" fill="#5f7f78"/><rect x="118" y="108" width="190" height="84" fill="#5f7f78"/><path d="M118 18H308V24H118ZM118 108H308V114H118Z" fill="#4a665f"/><path d="M213 18V102M213 108V192" stroke="#7d5538" stroke-width="5"/>
      ${spec(165, 44, 'M-11 -20Q0 -23 11 -20L8 2Q0 -4 -8 2Z', 'M-8 -2H8Q7 20 1 33H-1Q-7 20 -8 -2Z', 'M4 -2H8Q7 20 1 33Q4 16 4 -2Z')}
      ${spec(261, 44, 'M0 -24Q5 -16 11 -11Q11 -2 8 3Q0 -3 -8 3Q-11 -2 -11 -11Q-5 -16 0 -24Z', 'M-8 -2H8Q8 22 1 33H-1Q-8 22 -8 -2Z', 'M4 -2H8Q8 22 1 33Q5 16 4 -2Z')}
      ${spec(165, 134, 'M-7 -21Q-3 -15 0 -14Q3 -15 7 -21Q14 -14 13 -6Q12 0 9 4Q0 -2 -9 4Q-12 0 -13 -6Q-14 -14 -7 -21Z', 'M-9 -1H9Q7 22 1 33H-1Q-7 22 -9 -1Z', 'M4 -1H9Q7 22 1 33Q5 16 4 -1Z')}
      ${g(261, 134, 1, `<ellipse cx="0" cy="33" rx="24" ry="4" fill="#2a2924" opacity=".18"/><path d="M-17 -2H17Q18 20 10 33Q5 32 5 20Q3 10 0 10T-5 20Q-5 32 -10 33Q-18 20 -17 -2Z" fill="${RT}"/><path d="M12 -2H17Q18 20 10 33Q12 16 12 -2Z" fill="${RD}"/><path d="M-19 -16Q-15 -22 -9 -17Q-5 -21 0 -17Q5 -21 9 -17Q15 -22 19 -16Q22 -4 17 4Q0 -2 -17 4Q-22 -4 -19 -16Z" fill="${EN}"/>`)}
      ${cap(165, 91, 'インサイザー', 11.5)}${cap(261, 91, 'カスピッド', 11.5)}${cap(165, 181, 'バイカスピッド', 11.5)}${cap(261, 181, 'モーラー', 11.5)}
      ${person(56, 128, 2.5, { top: '#8a5a4f', bottom: '#5a5f70', hair: '#b9a68c' })}<path d="M51 70h10l-5 22z" fill="${WHITE}"/>
      ${book(6, 104, 92, 90, '#4f6f8c', '#3a566f', `${T(56, 130, 'ひとの はの', 11.5)}${T(56, 148, 'はくぶつし', 11.5)}${T(56, 172, '1771ねん', 13, '', 'middle', 700)}`)}
      ${cap(56, 218, 'ハンター', 13)}${cap(210, 218, 'はの しゅるいに なまえ', 13)}`);
  }

  add('th-miller', '320 236', 'しかい ミラーは ベルリンで、よると しゅうまつに ロベルト・コッホの けんきゅうしつに かよい、むしばの もとに なる ばいきんを さがした', `
    ${bg(236, '#5d6f86')}<rect x="10" y="14" width="84" height="88" fill="#8a7a69"/><rect x="16" y="20" width="72" height="76" fill="#26374f"/><path d="M62 32a13 13 0 1 0 12 20a11 11 0 1 1 -12 -20z" fill="#f6e2a4"/><path d="M28 32h.1M36 52h.1M80 28h.1M30 70h.1" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><path d="M16 96V78H28V70L34 64L40 70V82H54V74H72V84H88V96Z" fill="#3a4d68"/><path d="M52 20V96M16 58H88" stroke="#8a7a69" stroke-width="3"/>
    <path d="M176 52L118 184H256L196 52Z" fill="#f6e2a4" opacity=".28"/><path d="M186 0V34" stroke="#3a3833" stroke-width="2"/><path d="M166 54Q168 34 186 32Q204 34 206 54Z" fill="#5f9f7f"/><path d="M190 32Q204 34 206 54H196Q198 40 190 32Z" fill="#47805f"/><ellipse cx="186" cy="54" rx="13" ry="4" fill="#fff6d8"/>
    ${g(0, 0, 1, prof(118, 112, .88, `<path d="M24 -20C16 -40 -14 -42 -28 -24C-38 -10 -34 10 -24 18C-22 8 -14 4 -10 -2C-6 -8 -8 -14 0 -16C10 -16 20 -14 24 -20Z" fill="#5a4334"/><path d="M12 21Q20 17 29 19Q28 27 20 26Z" fill="#5a4334"/>`, '', '#ece8de', '#cfc9ba', `<path d="M14 -3Q19 -7 24 -3" stroke="${INK}" stroke-width="2.400" fill="none" stroke-linecap="round"/><ellipse cx="-14" cy="6" rx="5" ry="7" fill="#e6b58e"/>`), 0)}
    <rect y="180" width="320" height="56" fill="#7d5538"/><rect y="176" width="320" height="7" fill="#a87c55"/>
    <path d="M150 176Q150 168 160 168H196Q204 168 204 176Z" fill="#6f5a2c"/><path d="M192 170C206 152 200 128 184 122" stroke="#b98a3a" stroke-width="8" fill="none"/><rect x="162" y="152" width="34" height="5" fill="#6f5a2c"/><path d="M147 103L157 97L184 140L174 146Z" fill="#e0b95c"/><path d="M152 100L157 97L184 140L179 143Z" fill="#b98a3a"/><path d="M143 100L156 92L160 98L147 106Z" fill="#6f5a2c"/><path d="M174 146L184 140L186 148L180 151Z" fill="#6f5a2c"/>
    <path d="M112 172L148 168L170 160" stroke="#dcd6c8" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="174" cy="159" r="7" fill="${SK}"/>
    ${[0, 1, 2].map(i => `<ellipse cx="${236 + i * 28}" cy="173" rx="12" ry="4" fill="#dcebee"/><ellipse cx="${236 + i * 28}" cy="171.500" rx="9" ry="2" fill="#d9b25f"/>`).join('')}
    <circle cx="262" cy="92" r="42" fill="${WHITE}"/><circle cx="262" cy="92" r="38" fill="#fbeec4"/><circle cx="212" cy="122" r="4" fill="${WHITE}"/><circle cx="203" cy="134" r="3" fill="${WHITE}"/>${germ(248, 78, .85, -10)}${germ(276, 88, .85, 12)}${germ(254, 104, .9, 6)}
    ${tag(259, 149, 'ばいきんを さがす', null, null, 11.5)}${cap(250, 20, 'よると しゅうまつ', 13)}
    ${cap(56, 122, 'ミラー', 13)}${cap(160, 212, 'ベルリン・コッホの けんきゅうしつ', 13)}`);

  add('th-acid', '320 226', 'ミラーは、はの まわりの さとうや でんぷんを くちの ばいきんが はっこうさせて さんを つくり、その さんが はを とかすと かんがえた', `
    ${mouth(226)}${gum(126, 226)}
    ${sugar(24, 92, .95)}${sugar(48, 98, .95)}<path d="M18 66Q14 54 28 52H48Q60 54 56 66V80H18Z" fill="#b97f45"/><path d="M21 66Q18 56 28 55H46Q56 56 53 66V77H21Z" fill="#f6e2b8"/>
    ${arrow(86, 82, 90, 16, '#f0b27a', 7)}${germ(112, 70, 1.15, -8)}${germ(128, 92, 1.15, 8)}${germ(102, 98, .95, 4)}
    ${arrow(166, 82, 90, 16, '#f0b27a', 7)}${acid(182, 74, 8)}${acid(200, 90, 8)}${acid(182, 100, 6)}
    ${arrow(230, 82, 90, 16, '#f0b27a', 7)}${tooth(276, 95, .62, 'sad', pit)}${acid(264, 44, 5)}${acid(284, 40, 5)}
    <path d="M226 138Q240 116 256 130Q276 120 294 130Q310 116 320 132V146H226Z" fill="${GUM}"/>
    ${T(38, 134, 'さとう・', 12.5)}${T(38, 150, 'でんぷん', 12.5)}${T(114, 142, 'ばいきん', 13)}${T(192, 142, 'さん', 13)}${T(276, 152, 'とける', 13)}
    <path d="M14 180Q26 172 40 180Q54 172 66 180V206Q54 198 40 206Q26 198 14 206Z" fill="#fbf1d9"/><path d="M40 180V206" stroke="#b39a6a" stroke-width="2"/><path d="M20 186q8 -4 15 0M20 192q8 -4 15 0M45 186q8 -4 15 0M45 192q8 -4 15 0" stroke="#b39a6a" stroke-width="1.500" fill="none"/>
    ${cap(196, 194, '1889・1890ねん ミラーの ほん', 12.5)}`);

  add('th-stephan', '320 240', 'しこうに さとうが ふれると、pH が きゅうに さがって すっぱく なり、ゆっくり もとに もどる（ステファン・カーブ）', `
    ${bg(240, '#a97e56')}<path d="M0 50H320M0 120H320M0 190H320" stroke="#986f49" stroke-width="2"/><path d="M12 14L312 10L314 232L10 230Z" fill="#8a6040" opacity=".45"/><rect x="8" y="8" width="302" height="218" fill="#fbf6e6"/>
    <path d="M84 36H298V186H84Z" fill="#e3eff0"/><path d="M84 120H298V186H84Z" fill="#e6dcf2"/>${[66, 96, 126, 156].map(y => `<path d="M84 ${y}H298" stroke="#fff" stroke-width="1.500"/>`).join('')}${[120, 156, 192, 228, 264].map(x => `<path d="M${x} 36V186" stroke="#fff" stroke-width="1.500"/>`).join('')}
    <path d="M84 70H124L140 158Q160 164 200 122Q240 78 298 72V186H84Z" fill="${ACID}" opacity=".28"/><path d="M84 70H124L140 154Q160 166 200 122Q240 78 296 72" stroke="#7566ad" stroke-width="4.500" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M84 34V186H300" stroke="#6f7f88" stroke-width="2.500" fill="none"/>
    ${sugar(124, 42, .75)}${T(140, 47, 'さとう', 13, '', 'start')}<path d="M124 54V64" stroke="#c97f3e" stroke-width="3"/><circle cx="124" cy="70" r="5" fill="#c97f3e" stroke="#fff" stroke-width="1.500"/>
    ${arrow(118, 146, 180, 40, '#c97f3e', 7)}${arrow(272, 88, 66, 38, '#5f9f7f', 7)}
    ${tooth(44, 62, .32, 'smile')}${T(44, 102, 'ふつう', 13)}${tooth(44, 142, .32, 'sad')}${T(44, 182, 'すっぱい', 13)}
    ${T(150, 180, 'きゅうに さがる', 12.5, '#a5622a')}${T(244, 138, 'ゆっくり もどる', 12.5, '#3f7a5c')}
    ${T(272, 202, 'じかん →', 12.5)}${T(130, 214, 'ステファン・カーブ', 14, '#5f4f96', 'middle', 700)}`);

  {
    // みぎむきの ハムスター。原点は はらの した
    const ham = (x, y, f, c, d, l) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-36 -10l-6 -3" stroke="#e6b5a8" stroke-width="5" stroke-linecap="round"/><path d="M-38 -16C-40 -40 -18 -50 2 -46C8 -56 34 -56 40 -38C46 -30 46 -18 34 -14C30 -4 20 0 6 0H-18C-32 0 -37 -6 -38 -16Z" fill="${c}"/><path d="M-38 -16C-37 -6 -32 0 -18 0H6C20 0 30 -4 34 -14C20 -8 -26 -2 -38 -16Z" fill="${l}"/><path d="M-36 -26C-32 -40 -20 -46 -8 -46C-22 -38 -26 -24 -26 -8C-34 -10 -38 -18 -36 -26Z" fill="${d}" opacity=".6"/><circle cx="8" cy="-50" r="8" fill="${d}"/><circle cx="9" cy="-49" r="5" fill="#e9b3aa"/><circle cx="29" cy="-35" r="3" fill="${INK}"/><circle cx="30" cy="-36" r="1" fill="#fff"/><circle cx="25" cy="-24" r="4.500" fill="#eda9a0" opacity=".7"/><path d="M43 -31a2.500 2.500 0 1 0 .1 0z" fill="#d98a86"/><path d="M36 -20Q40 -19 43 -24" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M16 -8V0M24 -10V-1M-18 -3V0M-26 -4V-1" stroke="#e6b5a8" stroke-width="6" stroke-linecap="round"/></g>`;
    const bub = (x, y, px, py) => `<circle cx="${px}" cy="${py}" r="3" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="21" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="18.500" fill="#d98280"/>${tooth(x, y, .22, '', pit)}`;
    add('th-hamster', '320 252', '1960ねん キースの じっけん。さとうの おおい えさでも むしばに ならない しろい ハムスターを、むしばに なる きんいろの ハムスターと いっしょに かうと、どちらも むしばに なった。むしばは ばいきんが うつって おきる', `
      ${room(252, 184, '#cfdde0', '#b98a5e')}<rect x="24" y="38" width="272" height="150" rx="8" fill="#f3ead6"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${40 + i * 20} 40V160" stroke="#a9b5ba" stroke-width="2.500"/>`).join('')}<path d="M24 160Q80 150 140 160T296 158V188H24Z" fill="#e5c88c"/><path d="M40 176l14 -6M70 180l12 4M150 178l14 -5M250 180l14 -4M190 184l12 -5" stroke="#c9a45c" stroke-width="3" stroke-linecap="round"/>
      ${shadow(92, 172, 40, 5)}${ham(92, 170, 1, '#fdfaf2', '#ddd6c6', '#eee8da')}${shadow(230, 172, 40, 5)}${ham(230, 170, -1, '#dda35a', '#b97f3c', '#f3dcb4')}
      <path d="M144 176H178L172 188H150Z" fill="#6a98bd"/><path d="M168 176H178L172 188H166Z" fill="#4f7b9e"/>${sugar(154, 172, .45)}${sugar(167, 172, .45)}
      ${germ(182, 104, .85, -8)}${germ(160, 96, .85, 6)}${arrow(116, 106, -68, 26, '#c97f3e', 8)}
      ${bub(62, 74, 86, 104)}${bub(262, 74, 236, 104)}
      <rect x="20" y="32" width="280" height="9" rx="4" fill="#8d9ca4"/><rect x="20" y="184" width="280" height="10" rx="4" fill="#5f9f7f"/>
      ${cap(160, 16, '1960ねん いっしょに かうと…', 13)}${tag(162, 66, 'ばいきん', 161, 90, 12)}
      ${cap(80, 209, 'しろ', 13)}${cap(240, 209, 'きんいろ', 13)}${cap(160, 235, 'どちらも むしばに → うつる', 13.5)}`);
  }

  add('th-today', '320 222', 'いまの こたえ。むしばは、ばいきんが さとうから つくる さんが はを とかして おきる', `
    ${bg(222, '#9c544e')}${tooth(246, 104, 1, 'sad', pit)}${gum(150, 222)}<path d="M178 166Q192 136 214 140Q246 114 278 140Q302 134 314 166Z" fill="${GUM}"/>
    <rect width="112" height="222" fill="#dcc79c"/><path d="M112 0H118V222H112Z" fill="${WHITE}"/><rect y="150" width="112" height="72" fill="#c4a771"/>
    ${shadow(56, 112, 38, 5)}${worm(56, 90, 1.4)}${cross(56, 86, 32)}${cap(56, 146, 'むし', 14)}
    ${next(128, 110, '#f0b27a')}
    ${sugar(142, 44, .8)}${germ(182, 50, 1, -8)}${germ(210, 38, .95, 6)}${acid(230, 62, 6)}${acid(247, 52, 6)}${acid(264, 62, 6)}
    ${tag(282, 22, 'さん', 250, 52, 13)}${tag(151, 84, 'ばいきん', 176, 56, 11.5)}${tag(146, 18, 'さとう', 142, 38, 12)}
    ${cap(216, 180, 'ばいきんの さん', 14)}${cap(216, 205, 'いまの こたえ', 13)}`);
})();
