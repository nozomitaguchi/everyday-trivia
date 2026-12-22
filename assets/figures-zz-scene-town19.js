// 場面の図 まちのなか その19（エレベーターで フワッ・ひじょうよう エレベーター）
(() => {
  const { INK, WHITE, T, tag, num, bg, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const cage = (x, y, w, h, p = '') => `<path d="M${x + w / 2 - 9} ${y}l5 -8h8l5 8z" fill="#3a4348"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c47f45"/><rect x="${x}" y="${y}" width="${w - 4}" height="${h - 4}" rx="4" fill="#d9995f"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 11}" fill="#fbeecb"/><path d="M${x + 5} ${y + h - 9}h${w - 10}v3h-${w - 10}z" fill="#b0835a"/>${p}`;
  const ng = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const ok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8f6b" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4}l${r * 0.6} ${-r * 0.75}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const STEEL = ['#bcc7cc', '#d3dbde', '#93a1a8'];
  const ent = (x, y, w, h, g, inn = '', o = {}) => {
    const { d = STEEL, shoe = '', mid = 0 } = o, l = x - w / 2, r = x + w / 2, p = (w - g) / 2;
    const leaf = (a, b, c, s) => `<rect x="${n1(a)}" y="${y - h}" width="${n1(b)}" height="${h}" fill="${c[0]}"/><rect x="${n1(a)}" y="${y - h}" width="${n1(b * 0.35)}" height="${h}" fill="${c[1]}"/><rect x="${n1(s > 0 ? a + b - 2.4 : a)}" y="${y - h}" width="2.400" height="${h}" fill="${c[2]}"/>`;
    const D = ['#d9995f', '#e7b482', '#b0713f'];
    return `<rect x="${l - 9}" y="${y - h - 9}" width="${w + 18}" height="${h + 9}" fill="#74848c"/><path d="M${l - 9} ${y}V${y - h - 9}H${r + 9}L${r + 4} ${y - h - 4}H${l - 4}V${y}Z" fill="#9aa8af"/><rect x="${l}" y="${y - h}" width="${w}" height="${h}" fill="#efd9a8"/><path d="M${l + 9} ${y - h + 8}H${r - 9}V${y - 13}H${l + 9}Z" fill="#fbeecb"/><path d="M${l} ${y}L${l + 9} ${y - 13}H${r - 9}L${r} ${y}Z" fill="#b0835a"/><path d="M${l + 9} ${y - h * 0.42}H${r - 9}" stroke="#c4a677" stroke-width="2.600"/>${inn}${mid ? leaf(l, p + mid, D, 1) + leaf(r - p - mid, p + mid, D, -1) : ''}${p > 0 ? leaf(l, p, d, 1) + leaf(r - p, p, d, -1) : ''}${shoe && `<path d="M${n1(l + p)} ${y - h}h4.500v${h}h-4.500zM${n1(r - p - 4.5)} ${y - h}h4.500v${h}h-4.500z" fill="${shoe}"/>`}<rect x="${l - 9}" y="${y}" width="${w + 18}" height="6" fill="#8d9ca4"/><path d="M${l} ${y + 3}H${r}" stroke="#48555c" stroke-width="1.600"/>`;
  };
  const btn = (x, y) => `<rect x="${x - 6}" y="${y - 13}" width="12" height="26" rx="3" fill="#8d9ca4"/><rect x="${x - 6}" y="${y - 13}" width="10" height="26" rx="3" fill="#c3cdd1"/><path d="M${x - 4} ${y - 3}l3 -5l3 5zM${x - 4} ${y + 3}l3 5l3 -5z" fill="#5d6c75"/>`;
  const at = (x, y, s, p) => `<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}">${p}</g>`;
  const clip = (id, x, y, w, h, p, rx = 0) => `<clipPath id="${id}"><rect width="${w}" height="${h}" rx="${rx}"/></clipPath><g transform="translate(${x} ${y})"><g clip-path="url(#${id})">${p}</g></g>`;
  const steel = (x, y, w, h) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="8" fill="${INK}" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#8d9ca4"/><rect x="${x}" y="${y}" width="${w - 3}" height="${h - 3}" rx="8" fill="#c3cdd1"/><path d="M${x + 5} ${y + h - 14}V${y + 12}q0 -7 7 -7h${w - 30}" stroke="#e2e9eb" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const cap = (x, y, r, on = 0) => `<circle cx="${x + r * 0.06}" cy="${y + r * 0.12}" r="${n1(r * 1.14)}" fill="#74848c"/><circle cx="${x}" cy="${y}" r="${r}" fill="${on ? '#d9a835' : '#dfe3de'}"/><circle cx="${n1(x - r * 0.04)}" cy="${n1(y - r * 0.06)}" r="${n1(r * 0.86)}" fill="${on ? '#f7d774' : WHITE}"/>`;
  const key = (x, y, r, n, on) => cap(x, y, r, on) + T(x, n1(y + r * 0.4), n, n1(Math.max(11.5, r * 1.15)), '', 'middle', 700);
  const hand = (x, y, rot, s, c = '#c9634e', d = '#a84c39') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-9 58H13L18 230H-14Z" fill="${c}"/><path d="M5 58H13L18 230H5Z" fill="${d}"/><path d="M-11 54H15V66H-11Z" fill="${WHITE}"/><path d="M-5 5Q-5 0 0 0T5 5V28H-5Z" fill="#f3cfae"/><path d="M-11 34Q-11 24 -5 24H10Q16 24 16 31V48Q15 57 9 57H-6Q-11 52 -11 34Z" fill="#f3cfae"/><path d="M5 27V40M10.500 27V40" stroke="#dba987" stroke-width="1.500" stroke-linecap="round"/><path d="M16 31V48Q15 57 9 57H3Q12 52 12 40V25Q16 26 16 31Z" fill="#dba987" opacity=".5"/><path d="M-9 47Q-3 36 6 42" stroke="#dba987" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-2.500 2.500Q0 .5 2.500 2.500V7H-2.500Z" fill="#fbe5d2"/></g>`;
  const armP = (l, r, c, skin = '#f3cfae') => [[l, -1], [r, 1]].map(([p]) => `<path d="${pl(p)}" stroke="${c}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${p[p.length - 1][0]}" cy="${p[p.length - 1][1]}" r="2" fill="${skin}"/>`).join('');
  const RED = '#c0452f', BLU = '#3f78a6', GOLD = '#f7d774';
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const shaft = (x, y, w, h) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="#566570"/><path d="M${x + 5} ${y}h${w - 10}v${h}h${10 - w}z" fill="#6f7e88"/><path d="M${x + 7} ${y}h4v${h}h-4zM${x + w - 11} ${y}h4v${h}h-4z" fill="#98a5ac"/>`;
  const rope = (x, y, h) => `<path d="M${x - 3} ${y}v${h}M${x} ${y}v${h}M${x + 3} ${y}v${h}" stroke="#2f3336" stroke-width="1.400"/>`;
  const O = 'M-.450 -26.800a.45 .55 0 1 0 .9 0a.45 .55 0 1 0 -.9 0';

  // ========== おなかが フワッ ==========
  add('stf-up', '320 250', 'エレベーターが うえへ はやく なりはじめると、ゆかが つよく おして、ろくじゅうはちキロの ひとが やく ななじゅうごキロに なる', `
    ${bg(250, '#ecdcc0')}<path d="M180 192H320V250H180Z" fill="#cfa97b"/><path d="M180 186H320V193H180Z" fill="#b98f63"/>${shaft(0, 0, 180, 250)}${rope(90, 0, 30)}
    ${cage(20, 34, 140, 160)}
    <path d="M56 183L64 174H116L124 183V187H56Z" fill="#c3cdd1"/><path d="M64 174H116L121 180H59Z" fill="${WHITE}"/>
    ${person(90, 178, 2.7, { top: '#6a98bd', bottom: '#5a4b3e', mouth: 'M-1.500 -27.200H1.500' })}
    ${going(43, 180, 43, 124, RED, 9)}${going(137, 180, 137, 124, RED, 9)}
    ${going(200, 180, 200, 56, '#e08a4a', 12)}
    ${B(264, 48, 'うえへ', '', 15)}${B(264, 68, 'うごきだす', '', 15)}
    <rect x="226" y="86" width="76" height="32" rx="6" fill="#8d9ca4"/><rect x="230" y="90" width="68" height="24" rx="3" fill="#26323a"/>${B(264, 107.500, '68キロ', '#dfe6e8', 15)}
    ${going(264, 122, 264, 138, RED, 5)}
    <rect x="221" y="142" width="86" height="38" rx="6" fill="#8d9ca4"/><rect x="225" y="146" width="78" height="30" rx="3" fill="#26323a"/>${B(264, 167.500, '75キロ', GOLD, 18)}
    ${band(250, 206, 'うごきだしは おもく なる')}`);

  add('stf-down', '320 252', 'したへ はやく なりはじめる ときと、うえへ いくのが とまりかける ときは、ゆかの おす ちからが よわく なって かるく なる。おなじ はやさの あいだは ふだんどおり', `
    ${shaft(0, 0, 106, 252)}${shaft(107, 0, 106, 252)}${shaft(214, 0, 106, 252)}
    ${[[53, 22, -1], [160, 50, 0], [267, 22, 1]].map(([c, L, m]) => `${rope(c + 10, 0, 52)}${cage(c - 26, 52, 72, 106)}${person(c, 149, 1.75, { top: ['#c9634e', '#6a98bd', '#5f9f7f'][m + 1], bottom: '#4f6f8c', long: m === 0, mouth: m ? O : undefined })}${going(c + 30, 148, c + 30, 148 - L, RED, m ? 6 : 8)}`).join('')}
    ${going(15, 78, 15, 136, '#8fd0ee', 7)}${going(122, 78, 122, 136, '#8fd0ee', 7)}${going(229, 136, 229, 80, '#8fd0ee', 7)}<path d="M221 74h16" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    ${tag(53, 22, 'さがり はじめ', null, null, 11.5)}${tag(160, 22, 'おなじ はやさ', null, null, 11.5)}${tag(265, 22, 'のぼって とまる', null, null, 11.5)}
    ${B(53, 184, 'かるい', GOLD, 18)}${B(160, 184, 'ふだん', WHITE, 18)}${B(267, 184, 'かるい', GOLD, 18)}
    <path d="M0 198H320V252H0Z" fill="#36424a"/><path d="M56 210V220" stroke="#e8705a" stroke-width="5"/><path d="M56 205l-7 8h14z" fill="#e8705a"/>${T(178, 217, 'あかい やじるし：ゆかの おす ちから', 12.5, WHITE)}${B(160, 241, 'うごきが かわる ときだけ', WHITE, 15)}`);

  add('stf-coaster', '320 246', 'からだと ざせきが いっしょに おちると、ざせきは からだを ささえられない', `
    ${bg(246, '#c5e1ea')}${cloud(150, 30, 0.8)}${cloud(286, 146, 0.8)}
    <circle cx="52" cy="176" r="38" fill="none" stroke="#a9c5cf" stroke-width="5"/><path d="M14 176H90M52 138V214M25 149L79 203M79 149L25 203" stroke="#a9c5cf" stroke-width="2.500"/>
    <path d="M0 190Q60 176 120 188T320 180V246H0Z" fill="#9cc09a"/>${tree(292, 196, 1)}${tree(262, 200, 0.7, '#79ad83')}
    <path d="M30 42V204M80 34V204M130 78V204M180 138V204" stroke="#d8e3e6" stroke-width="6"/><path d="M30 120L80 200M80 110L30 200M80 110L130 200" stroke="#d8e3e6" stroke-width="3"/>
    <path d="M-4 54C30 26 74 14 106 50L214 178Q232 198 262 198H324" stroke="#8a5a4a" stroke-width="5" fill="none"/><path d="M-4 47C30 19 76 6 111 46L219 173Q236 191 262 191H324" stroke="#c97a5e" stroke-width="5" fill="none"/>
    <g transform="translate(168 114) rotate(49.500)">
      <circle cx="-26" cy="-6" r="7" fill="#48555c"/><circle cx="26" cy="-6" r="7" fill="#48555c"/><circle cx="-26" cy="-6" r="2.500" fill="#c3cdd1"/><circle cx="26" cy="-6" r="2.500" fill="#c3cdd1"/>
      <path d="M-36 -62Q-36 -68 -30 -68H-24V-26H-36Z" fill="#3f6b92"/><path d="M-28 -25H18V-14H-28Z" fill="#3f6b92"/>
      ${kid(-6, -39, 1.5, { top: '#e0a83c', bottom: '#4f6f8c', legN: [[0, 0], [12, 0], [15, 11]], legF: [[0, 0], [11, 0], [14, 11]], armN: [[0, -13], [5, -7], [11, -7]] })}
      <path d="M-42 -20H18L26 -40H36L46 -18Q46 -8 38 -8H-34Q-42 -8 -42 -16Z" fill="#c9634e"/><path d="M27 -34Q20 -56 5 -48" stroke="#48555c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-42 -16Q-42 -8 -34 -8H38Q46 -8 46 -18L45 -20H-42Z" fill="#a84c39"/>
      ${going(24, -98, 66, -98, '#e08a4a', 7)}${going(56, -26, 102, -26, '#e08a4a', 7)}</g>
    ${tag(284, 116, 'からだ', 204, 86, 12.5)}${tag(84, 150, 'ざせき', 171, 91.500, 12.5)}${tag(232, 26, 'いっしょに おちる', null, null, 12.5)}
    ${band(246, 208, 'ざせきが ささえられない', '#4f7257')}`);

  add('stf-otolith', '320 246', 'みみの おくの じせききには、ちいさな おもい いしの つぶが のって いて、うえや したの うごきを しらせる', `
    ${bg(246, '#d9995f')}<path d="M0 0H320V206H0Z" fill="#f6e6c0"/><path d="M0 0H320V9H0Z" fill="#fff8e0"/><path d="M0 150H320" stroke="#dcc391" stroke-width="5"/>
    ${kid(84, 232, 6, { top: '#5f9f7f', hair: '#5a4334' })}
    <path d="M82 92L200 24M82 92L188 166" stroke="#7a6aa8" stroke-width="2" opacity=".6"/>
    <circle cx="228" cy="100" r="79" fill="#7a6aa8"/>${clip('stf-otolith-c', 154, 26, 148, 148, `<rect width="148" height="148" fill="#efeaf8"/><path d="M0 100H148V148H0Z" fill="#c9b6dc"/><path d="${[14, 38, 62, 86, 110, 134].map(x => `M${x - 9} 148V112Q${x - 9} 102 ${x} 102T${x + 9} 112V148Z`).join('')}" fill="#e6b7c0"/><path d="M14 126v0M38 126v0M62 126v0M86 126v0M110 126v0M134 126v0" stroke="#a8667c" stroke-width="8" stroke-linecap="round"/><path d="M-4 66Q74 56 152 66V94H-4Z" fill="#b8a6de" opacity=".8"/><path d="${[14, 38, 62, 86, 110, 134].map(x => `M${x - 4} 102Q${x - 3} 88 ${x + 2} 76M${x} 102Q${x + 1} 88 ${x + 6} 74M${x + 4} 102Q${x + 5} 90 ${x + 10} 78`).join('')}" stroke="#7a5a94" stroke-width="1.800" fill="none" stroke-linecap="round"/>${[[12, 57], [28, 54], [44, 53], [59, 51], [75, 51], [91, 52], [107, 53], [122, 55], [137, 58], [36, 42], [53, 40], [83, 40], [99, 42], [68, 38]].map(([x, y], i) => `<path transform="translate(${x} ${y}) rotate(${i * 37})" d="M-8 0L-4 -7H4L8 0L4 7H-4Z" fill="#9b9386"/><path transform="translate(${x - 1} ${y - 1.5}) rotate(${i * 37})" d="M-6 0L-3 -5H3L6 0L3 5H-3Z" fill="#dcd4c4"/>`).join('')}`, 74)}
    ${going(15, 74, 15, 30, '#d9753f', 6)}${going(15, 88, 15, 132, BLU, 6)}
    ${tag(228, 46, 'ちいさな いし', 237, 66, 12.5)}${tag(110, 178, 'みみの おく', 82, 92, 12.5)}${tag(250, 190, 'じせきき', 250, 110, 12.5)}
    <path d="M0 202H320V246H0Z" fill="#5b4f80"/>${T(160, 219, 'うえや したの うごきを しらせる', 12.5, WHITE)}${B(160, 238, 'みみの おくの いしの つぶ', GOLD, 14.5)}`);

  // からだの なかが みえる ふく
  const belly = (x, y, s, p) => at(x, y, s, `<path d="M-6 -20Q-6 -23 -3.500 -23H3.500Q6 -23 6 -20V-14.500Q0 -13 -6 -14.500Z" fill="#f8dfc8"/>${p}`);
  const stomach = '<path d="M-.6 -23.500Q.4 -21.600 .2 -20.800Q1.800 -22.600 3.600 -21.400Q5 -19.500 3.200 -17.700Q1.200 -16.500 -1.700 -17.600Q-2.500 -18 -2.300 -18.800Q-.6 -18.300 -.5 -19.600Q-1 -21.500 -1.500 -23.200Z" fill="#dd8f92"/><path d="M1.800 -21.200Q3.600 -21.600 3.600 -20" stroke="#f2bcb9" stroke-width=".6" fill="none" stroke-linecap="round"/>';
  add('stf-organs', '320 250', 'いや ちょうは からだの なかで ゆるく ぶらさがって いて、からだが したへ うごきだすと いっしゅん おくれて ついて くる', `
    ${bg(250, '#c47f45')}<path d="M0 0H320V216H0Z" fill="#fbeecb"/><path d="M0 0H320V8H0Z" fill="#fff8dc"/><path d="M0 0H16V216H0Z" fill="#e2c78f"/><path d="M304 0H320V216H304Z" fill="#e2c78f"/><path d="M16 128H304" stroke="#d8bd87" stroke-width="5"/>
    ${person(160, 268, 6.3, { top: '#6a98bd', bottom: '#4f6f8c', mouth: O })}
    ${belly(160, 268, 6.3, `<g transform="translate(0 1.600)" opacity=".55"><path d="M.2 -20.800Q1.800 -22.600 3.600 -21.400Q5 -19.500 3.200 -17.700Q1.200 -16.500 -1.700 -17.600Q-2.500 -18 -2.300 -18.800" stroke="#b86a6e" stroke-width=".35" stroke-dasharray=".9 .7" fill="none"/></g><path d="M-4.300 -17.200H3.900Q4.900 -16.400 3.900 -15.600H-3.700" stroke="#e9a98f" stroke-width="1.300" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4.300 -17.500H3.900" stroke="#f6cdb8" stroke-width=".4" stroke-linecap="round"/><g transform="translate(0 -.3)">${stomach}</g>`)}
    ${going(40, 66, 40, 180, BLU, 13)}
    ${tag(40, 46, 'からだ', null, null, 14)}${tag(262, 112, 'いぶくろ', 178, 141, 13)}${tag(70, 200, 'ちょう', 140, 165.500, 13)}
    ${band(250, 214, 'おなかの なかが おくれる？', '#7a4f2e')}`);

  add('stf-trunk', '320 250', 'みみの ほかに、どうたいにも おもさの むきを かんじる しくみが あるらしい。じんぞうや ちの うごきが かかわる', `
    ${bg(250, '#d5e2e4')}<path d="M0 0H320V8H0Z" fill="#f2f7f7"/><path d="M0 188H320V250H0Z" fill="#a9b9bd"/><path d="M0 182H320V190H0Z" fill="#8fa3a9"/>
    <path d="M24 30h54v44H24z" fill="${WHITE}"/><path d="M30 62l10 -14l9 8l8 -18l14 20" stroke="#6a98bd" stroke-width="2.500" fill="none" stroke-linejoin="round"/>
    ${shadow(152, 204, 76, 7)}<path d="M136 128L112 204H122L152 140L184 204H194L168 128Z" fill="#5d6c75"/>
    <g transform="rotate(16 152 130)"><rect x="98" y="18" width="112" height="178" rx="10" fill="#8a6449"/><rect x="98" y="18" width="107" height="173" rx="10" fill="#c79a6b"/><path d="M100 182H208V194H100Z" fill="#8a6449"/>
      <circle cx="115.500" cy="61" r="8" fill="#e8b993"/><circle cx="188.500" cy="61" r="8" fill="#e8b993"/>${person(152, 184, 4.05, { top: '#5f9f7f', bottom: '#4f6f8c' })}
      ${belly(152, 184, 4.05, '<path d="M-.7 -23V-14.200" stroke="#c9634e" stroke-width="1"/><path d="M.7 -23V-14.200" stroke="#6a98bd" stroke-width="1"/><path d="M-2.500 -18.500H-.7M.7 -18.500H2.500" stroke="#c9634e" stroke-width=".7"/><path d="M-3.400 -21Q-5.300 -20.800 -5.200 -18.500T-3.400 -16Q-2 -16.300 -2.500 -18.500Q-2 -20.700 -3.400 -21Z" fill="#a85a48"/><path d="M3.400 -21Q5.300 -20.800 5.200 -18.500T3.400 -16Q2 -16.300 2.500 -18.500Q2 -20.700 3.400 -21Z" fill="#a85a48"/><path d="M-4 -20.200Q-4.800 -19.500 -4.500 -18M2.900 -20.200" stroke="#d08a72" stroke-width=".7" fill="none" stroke-linecap="round"/>')}</g>
    ${going(290, 100, 290, 176, '#d9753f', 10)}
    ${tag(272, 40, 'みみ', 208, 73, 13)}${tag(50, 96, 'じんぞう', 139, 106, 13)}${tag(38, 136, 'ち', 151, 115, 13)}${tag(267, 88, 'おもさの むき', null, null, 12)}
    ${band(250, 212, 'どうたいでも かんじる', '#48555c')}`);

  const bub = (x, y, w, h, tx, ty, a, b, c) => `<path d="M${x - w / 2 + 8} ${y - 9}L${tx} ${ty}L${x - w / 2 + 8} ${y + 9}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14" fill="${WHITE}"/>${T(x, y - 5, a, 12.5)}${B(x, y + 16, b, c, 18)}`;
  add('stf-mismatch', '320 246', 'ないぞうの センサーと みみの いしでは、しらせの とどきかたが ちがい、くいちがう ことが ある', `
    ${bg(246, '#8fa7ae')}<path d="M0 26Q0 14 14 14H306Q320 14 320 26V120H0Z" fill="#c4e2ea"/><path d="M0 98Q50 72 110 92T230 86T320 94V122H0Z" fill="#9cc09a"/><path d="M0 118H320V204H0Z" fill="#6d8790"/><path d="M0 116H320V123H0Z" fill="#546c75"/><path d="M0 0H320V14H0Z" fill="#dfe6e4"/>
    <path d="M22 72Q22 52 42 52H138Q158 52 158 72V210H22Z" fill="#4f6f8c"/><path d="M30 76Q30 60 44 60H136Q150 60 150 76V210H30Z" fill="#6a8fae"/>
    <circle cx="51" cy="87" r="8" fill="#e8b993"/><circle cx="129" cy="87" r="8" fill="#e8b993"/>${person(90, 218, 4.4, { top: '#e0a83c', bottom: '#4f6f8c', mouth: 'M-2 -27Q-1 -28 0 -27T2 -27' })}
    <path d="M62 116L118 198" stroke="#48555c" stroke-width="7"/><path d="M58 196H122" stroke="#48555c" stroke-width="7"/>
    <g transform="translate(90 150)"><ellipse rx="19" ry="14" fill="#f8dfc8"/><path d="M-11 -5q5.500 -6 11 0t11 0M-11 4q5.500 -6 11 0t11 0" stroke="#dd8f92" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    ${bub(242, 62, 128, 54, 135, 87, 'みみ', 'した！', RED)}${bub(242, 154, 128, 54, 107, 150, 'おなか', 'まだ', BLU)}
    <path d="M246 93L234 107H246L236 123" stroke="${GOLD}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M0 194H320V246H0Z" fill="#3d525a"/>${B(160, 214, 'しらせが くいちがう', GOLD, 15)}${T(160, 235, 'よいや かんちがいの もと？', 13.5, WHITE)}`);

  add('stf-look', '320 262', 'エレベーターで、おりる ときの うごきだしと、のぼって とまる ときに フワッと するか くらべる', (() => {
    const hold = armP([[-6, -21.5], [-9.5, -16.5], [-2.5, -16]], [[6, -21.5], [9.500, -16.5], [2.5, -16]], '#c9634e');
    const cab = (x, y) => `${rope(x, 0, y)}<path d="M${x - 42} ${y}h84v12h-84z" fill="#d9995f"/><path d="M${x - 38} ${y + 12}h76v100h-76z" fill="#dff0f4"/><path d="M${x - 38} ${y + 82}h76" stroke="#a9c3cc" stroke-width="3"/>${shadow(x, y + 111, 20, 2.5)}${person(x, y + 111, 2.1, { top: '#c9634e', bottom: '#4f6f8c', long: true, arm: '<g/>' })}${at(x, y + 111, 2.1, hold)}<path d="M${x - 30} ${y + 60}l30 -46M${x - 30} ${y + 76}l12 -18" stroke="${WHITE}" stroke-width="5" opacity=".5"/><path d="M${x - 42} ${y + 112}h84v12h-84z" fill="#c47f45"/><path d="M${x - 42} ${y + 12}h5v100h-5zM${x + 37} ${y + 12}h5v100h-5z" fill="#d9995f"/>`;
    return `${bg(262, '#e9dcc6')}<path d="M0 66H320V74H0ZM0 176H320V184H0Z" fill="#c2ad8c"/><path d="M0 40H320M0 150H320" stroke="#b9a58a" stroke-width="2.500"/><path d="M8 40V66M150 40V66M170 40V66M312 40V66M8 150V176M150 150V176M170 150V176M312 150V176" stroke="#b9a58a" stroke-width="2.500"/>
    ${plant(160, 66)}${plant(160, 176)}<path d="M28 0H108V262H28ZM212 0H292V262H212Z" fill="#a9bcc4"/><path d="M34 0h5v262h-5zM97 0h5v262h-5zM218 0h5v262h-5zM281 0h5v262h-5z" fill="#d6e0e3"/>
    ${cab(68, 46)}${cab(252, 46)}
    ${going(134, 74, 134, 146, BLU, 10)}${going(186, 152, 186, 86, '#d9753f', 10)}<path d="M174 78h24" stroke="#d9753f" stroke-width="5" stroke-linecap="round"/>
    ${B(134, 58, '？', RED, 24)}${B(186, 58, '？', RED, 24)}
    ${tag(68, 196, 'おりる', null, null, 14)}${tag(252, 196, 'のぼって とまる', null, null, 13)}
    ${band(262, 218, 'どっちで フワッと する？', '#5b4636', 16)}`;
  })());

  // ========== ひじょうよう エレベーター ==========
  const ORG = '#dd8238', NAVY = '#39465a';
  // かぎスイッチ。rot は あなの むき（-45 で 切、45 で 入、0 は どちらでもない）
  const face = (x, y, r, rot) => { const z = n1(Math.max(11.5, r * 0.34)), k = n1(r * 0.48); return `<circle cx="${n1(x + r * 0.05)}" cy="${n1(y + r * 0.08)}" r="${n1(r * 1.1)}" fill="#6b7a82"/><circle cx="${x}" cy="${y}" r="${n1(r * 1.07)}" fill="#e6ecee"/><circle cx="${x}" cy="${y}" r="${r}" fill="#24292d"/>${B(n1(x - k), n1(y - k + z * 0.42), '切', WHITE, z)}${B(n1(x + k), n1(y - k + z * 0.42), '入', WHITE, z)}<circle cx="${x}" cy="${y}" r="${n1(r * 0.36)}" fill="#8d9ca4"/><circle cx="${n1(x - r * 0.02)}" cy="${n1(y - r * 0.03)}" r="${n1(r * 0.32)}" fill="#cfd8db"/><path transform="translate(${x} ${y}) rotate(${rot}) scale(${n1(r)})" d="M-.045 -.08A.1 .1 0 1 1 .045 -.08V.24H-.045Z" fill="#1c2023"/>`; };
  const nameT = (x, y, s, z = 12) => `<rect x="${n1(x - [...s].length * z / 2 - 6)}" y="${n1(y - z * 0.36 - 9)}" width="${n1([...s].length * z + 12)}" height="18" rx="3" fill="#24292d"/>${T(x, y, s, z, WHITE)}`;
  // さした かぎ。いたの むきは あなの むき、じくは てまえ（みぎした）へ
  const keyIn = (x, y, rot, s = 1, dx = 0.6, dy = 0.62) => { const a = rot * Math.PI / 180, u = [Math.sin(a), -Math.cos(a)].map(v => +v.toFixed(3)); const m = (ox, oy, p) => `<g transform="matrix(${n1(u[0] * 100 * s) / 100} ${n1(u[1] * 100 * s) / 100} ${n1(dx * 100 * s) / 100} ${n1(dy * 100 * s) / 100} ${n1(x + ox)} ${n1(y + oy)})">${p}</g>`; const b = 'M-4 0H4V22Q15 25 15 38A15 15 0 0 1 -15 38Q-15 25 -4 22ZM5 42A5 5 0 0 0 -5 42A5 5 0 0 0 5 42Z'; return m(1.6 * s, 2 * s, `<path d="${b}" fill="#a8792a" fill-rule="evenodd"/>`) + m(0, 0, `<path d="${b}" fill="#edc04a" fill-rule="evenodd"/><path d="M-1.500 3V22M-10 34Q-9 28 -4 26" stroke="#f9e6a4" stroke-width="2" fill="none" stroke-linecap="round"/>`); };
  // まわる やじるし。0 が うえ、とけいまわり
  const turn = (x, y, r, a1, a2, c = '#e8705a', w = 5) => { const p = (a, q = r) => [n1(x + q * Math.sin(a * Math.PI / 180)), n1(y - q * Math.cos(a * Math.PI / 180))], f = a2 > a1 ? 1 : -1, e = a2 - f * w * 1.7 * 57 / r; return `<path d="M${p(a1).join(' ')}A${r} ${r} 0 ${Math.abs(e - a1) > 180 ? 1 : 0} ${f > 0 ? 1 : 0} ${p(e).join(' ')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="M${p(a2).join(' ')}L${p(e, r + w * 1.4).join(' ')}L${p(e, r - w * 1.4).join(' ')}Z" fill="${c}"/>`; };
  // しょうぼうしさん
  const hat = `<path d="M-9.600 -33Q-9.800 -43.500 0 -43.500T9.600 -33Z" fill="#c9634e"/><path d="M-8 -36Q-6.500 -42 -1 -42.500" stroke="#e39583" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M-10.800 -33H10.800" stroke="#a84c39" stroke-width="2.400" stroke-linecap="round"/><path d="M0 -40l2 1.500v2.500l-2 1.500l-2 -1.500v-2.500z" fill="${GOLD}"/>`;
  const ff = (x, y, s, l = [[-6, -21.5], [-8.6, -13.5]], r = [[6, -21.5], [8.6, -13.5]], more = '') => `${shadow(x, y, 11 * s, 1.8 * s)}${person(x, y, s, { top: ORG, bottom: NAVY, arm: armP(l, r, ORG, '#e9e2d0') })}${at(x, y, s, `<path d="M-7.200 -16.800H7.200" stroke="#f3e6a8" stroke-width="1.700"/><path d="M0 -23.500V-12" stroke="#b5642a" stroke-width=".8"/>${hat}${more}`)}`;
  const ffs = (x, y, s, o = {}) => { const { flip = 1, head = 0 } = o; return `${shadow(x, y + 20.5 * s, 11 * s, 1.8 * s)}${kid(x, y, s, { top: ORG, bottom: NAVY, ...o })}<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) "><path d="M-5 -4.500H5.400" stroke="#f3e6a8" stroke-width="2"/><g transform="translate(1 -25) rotate(${head})"><path d="M-9.800 -2.500Q-9.500 -12.500 0 -12.500T9.600 -2.500Z" fill="#c9634e"/><path d="M-12 -1L-9 -3H12" stroke="#a84c39" stroke-width="2.400" stroke-linecap="round" fill="none"/><path d="M-6.500 -6Q-5 -10.500 0 -11" stroke="#e39583" stroke-width="1.600" fill="none" stroke-linecap="round"/></g></g>${o.armN ? '' : ''}`; };
  // かじの まど。おちついた オレンジ
  const glow = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2b25c"/><path transform="translate(${n1(x + w / 2)} ${y + h})" d="M-5.500 0Q-8 -6 -3 -9.500Q-2.500 -6.500 -1 -6Q-1 -11 2.500 -13Q2 -9 5 -6Q7 -3 5 0Z" fill="#dd6b3a"/><path transform="translate(${n1(x + w / 2)} ${y + h})" d="M-2.500 0Q-3 -4 .5 -6Q3.500 -3 2.500 0Z" fill="${GOLD}"/>`;
  const vdim = (x, y1, y2, c = INK) => `<path d="M${x} ${y1}V${y2}M${x - 6} ${y1}h12M${x - 6} ${y2}h12" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;

  add('fire-31m', '320 250', 'たかさが31メートルをこえるたてものには、ひじょうようエレベーターをつけるきまり', (() => {
    const bld = (x, y, w, h, c, c2, g) => { let d = ''; for (let i = y + 8; i < y + h - 10; i += 14) d += `M${x + 6} ${i + 3}H${x + w - 6}`; return `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/><path d="M${x + w - 9} ${y}h9v${h}h-9z" fill="${c2}"/><path d="${d}" stroke="#8fb6c8" stroke-width="7" stroke-dasharray="${g}"/>`; };
    return `${bg(250, '#cfe5ec')}${cloud(48, 34, 0.9)}${cloud(300, 24, 0.6)}<path d="M0 206V150h26v-20h22v30h30v-18h24v64zM250 206v-60h26v-16h20v26h24v50z" fill="#adc8d3"/>
    <path d="M0 202H320V250H0Z" fill="#8a9a78"/>
    ${bld(226, 130, 62, 76, '#e6cfa8', '#c9ab7c', '11 6')}${bld(122, 22, 84, 184, '#f0e4cc', '#cfb98f', '10 5')}<path d="M118 18h92v7h-92z" fill="#b99b76"/><path d="M222 126h70v6h-70z" fill="#b08a5c"/>
    ${shaft(160, 26, 34, 180)}${rope(177, 26, 104)}${cage(163, 138, 28, 34)}${ff(177, 166, 0.55)}
    ${tree(20, 208, 0.9)}${tree(304, 210, 0.8)}<path d="M0 206H320V212H0Z" fill="#a9b795"/>
    <path d="M98 78H314" stroke="${RED}" stroke-width="2.600" stroke-dasharray="7 5"/>${vdim(108, 78, 205, RED)}
    ${B(260, 70, '31メートル', RED, 16)}${T(54, 92, 'これより たかい', 12.5)}${T(54, 110, 'たてもの', 12.5)}${going(66, 62, 110, 44, '#d9753f', 5)}
    ${band(250, 214, 'ひじょうよう エレベーターを つける', '#4d5f48', 14.5)}`;
  })());

  add('fire-normal-vs-fire', '320 246', 'ふだんはだれでものれる。かじのときはしょうぼうしさんがつかう', `
    <path d="M0 0H160V206H0Z" fill="#f0dfba"/><path d="M160 0H320V206H160Z" fill="#e3d3cb"/><path d="M0 174H160V206H0Z" fill="#c49a6c"/><path d="M160 174H320V206H160Z" fill="#a58a80"/><path d="M0 168H160V175H0Z" fill="#d8bd87"/><path d="M160 168H320V175H160Z" fill="#c0a89d"/>
    ${ent(80, 174, 100, 124, 88)}${ent(240, 174, 100, 124, 88)}
    ${person(60, 172, 2, { top: '#6a98bd', bottom: '#5a5f70' })}${person(94, 172, 1.5, { top: '#e0a83c', bottom: '#c9634e', long: true, hair: '#6b4a35' })}
    ${ff(219, 172, 1.7)}${ff(261, 172, 1.7)}
    <circle cx="308" cy="98" r="7" fill="#a84c39"/><circle cx="307" cy="97" r="5.500" fill="#d0533f"/>
    ${tag(80, 22, 'ふだん', null, null, 14.5)}${tag(240, 22, 'かじの とき', null, null, 14.5)}
    <path d="M0 200H160V246H0Z" fill="#5d7a5f"/><path d="M160 200H320V246H160Z" fill="#a34a38"/><path d="M158.500 0h3v246h-3z" fill="${WHITE}"/>
    ${B(80, 229, 'だれでも のれる', WHITE, 15)}${B(240, 229, 'しょうぼうしさん', WHITE, 15)}`);

  add('fire-speed-30m', '320 246', 'かごのはやさはぷんそく60メートルいじょう。そとへのでぐちから30メートルいないにおく', `
    ${bg(246, '#cfe5ec')}${cloud(296, 26, 0.6)}<path d="M0 0H262V204H0Z" fill="#e6d2ad"/><path d="M96 0H256V72H96Z" fill="#f6ead0"/><path d="M96 84H256V188H96Z" fill="#f8efdc"/><path d="M96 72H262V84H96Z" fill="#c9a876"/><path d="M96 180H262V200H96Z" fill="#c49a6c"/><path d="M256 0h8v84h-8z" fill="#b99b76"/>
    <path d="M0 196H320V246H0Z" fill="#75685a"/><path d="M262 188H320V200H262Z" fill="#9a9a90"/>${tree(302, 189, 1.1)}
    ${shaft(6, 0, 90, 200)}${rope(51, 0, 84)}${cage(18, 92, 66, 92)}${ff(51, 175, 1.55)}
    ${going(112, 66, 112, 14, '#d9753f', 9)}${B(188, 36, 'ぷんそく', '', 14.5)}${B(188, 57, '60メートル〜', RED, 16)}
    <path d="M250 104h16v82h-16z" fill="#5d6c75"/><path d="M253 108h10v78h-10z" fill="#d7ecf2"/><path d="M234 104h16v82l-16 -7z" fill="#a9cfdd"/><path d="M237 109h10v70l-10 -4z" fill="#d7ecf2"/>
    ${plant(118, 181)}${tag(276, 88, 'でぐち', 258, 122, 13)}
    <path d="M100 156H248M100 149v14M248 149v14" stroke="${BLU}" stroke-width="3" stroke-linecap="round"/>${B(172, 124, '30メートル', BLU, 16)}${B(172, 144, 'いない', BLU, 14.5)}
    ${B(160, 227, 'はやくて、でぐちの ちかく', WHITE, 15)}`);

  // ビルの だんめん
  const bldg = (x, y, w, n, h, fire = -1) => { let p = `<path d="M${x} ${y}h${w}v${n * h}h${-w}z" fill="#d9c4a2"/>`; for (let i = 0; i < n; i++) p += `<path d="M${x + 5} ${y + i * h + 2}h${w - 5}v${h - 5}h${5 - w}z" fill="${i === fire ? '#f3cf96' : i % 2 ? '#f3e6d0' : '#f8efdc'}"/>`; return p + `<path d="M${x - 5} ${y - 7}h${w + 10}v8h${-w - 10}z" fill="#b99b76"/>`; };
  const truck = (x, y, s = 1, f = 1) => `${shadow(x, y, 32 * s, 3)}<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-32 -26H10V-5H-32Z" fill="#c9634e"/><path d="M10 -28H24Q29 -27 31 -16L32 -5H10Z" fill="#d6725c"/><path d="M14 -24H23Q26 -23 27 -15H14Z" fill="#cfe6ee"/><path d="M-32 -11H32V-5H-32Z" fill="#a84c39"/><path d="M-28 -23H4V-14H-28Z" fill="#e6ecee"/><path d="M-20 -23V-14M-12 -23V-14M-4 -23V-14" stroke="#9aa8af" stroke-width="1.500"/><path d="M-30 -30H8M-30 -33H8M-24 -33v3M-16 -33v3M-8 -33v3M0 -33v3" stroke="#8d9ca4" stroke-width="1.500"/><path d="M15 -31h8v3h-8z" fill="#e8705a"/><circle cx="-20" cy="-4" r="6" fill="#2f3336"/><circle cx="20" cy="-4" r="6" fill="#2f3336"/><circle cx="-20" cy="-4" r="2.500" fill="#b7bdbf"/><circle cx="20" cy="-4" r="2.500" fill="#b7bdbf"/></g>`;
  add('fire-elevator-what', '320 270', 'たかさ31メートルをこえるたてものには、ひじょうようエレベーターがある。かじのとき、しょうぼうしがじょうのかいへいくためにつかう', `
    ${bg(270, '#cbdfe6')}<path d="M170 232V176h22v-22h20v34h26v-20h24v20h22v-30h36v74z" fill="#adc6d0"/>
    ${bldg(16, 24, 122, 10, 21, 1)}${glow(32, 48, 24, 14)}
    ${[2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M30 ${31 + i * 21}h18v8h-18z" fill="#a9cbd8"/>`).join('')}<path d="M26 214h16v17h-16z" fill="#8a6449"/>
    ${shaft(74, 24, 56, 210)}${rope(102, 24, 104)}${cage(81, 136, 42, 58)}${ff(102, 185, 1)}${going(102, 122, 102, 52, '#f2a65e', 9)}
    <path d="M0 230H320V270H0Z" fill="#6f7a72"/>
    ${vdim(154, 66, 230, RED)}<path d="M8 66H306" stroke="${RED}" stroke-width="2.200" stroke-dasharray="6 5" opacity=".8"/>${B(236, 98, '31メートルを', RED, 15)}${T(236, 118, 'こえると ひつよう', 13.5)}
    ${B(236, 28, 'しょうぼうしが', '', 14.5)}${B(236, 48, 'うえの かいへ', '', 14.5)}
    ${truck(236, 238, 1.15, -1)}${band(270, 240, 'ひじょうよう エレベーター', '#4a544d', 14.5)}`);

  // ---------- ながれ ----------
  add('fire-elevator-flow', '320 320', 'よびもどしで1かいへ、いちじしょうぼうをいれる、いきさきボタンをおしつづける、ついたらひらくボタン、ドアがしまらないときはにじしょうぼう', (() => {
    const c = [['#dbe6ea', '#c3d4db'], ['#f0e2c2', '#e0cc9d'], ['#dbe6d6', '#c2d4bb'], ['#e6dfee', '#d1c6de'], ['#f4d3c4', '#e6b7a3']];
    const t = [['よびもどし', '1かいへ もどって まつ'], ['いちじしょうぼうを いれる', 'かごの なかでだけ うごく'], ['いきさきボタンを おしつづける', 'ドアが しまって うごく'], ['ついたら ひらくボタン', 'じどうでは ひらかない'], ['しまらない ときは にじしょうぼう', 'ひねって 3びょう おしつづける']];
    const op = (x, y, r) => cap(x, y, r) + `<path d="M${x} ${y - r * 0.5}v${r}" stroke="${INK}" stroke-width="2.500"/><path d="M${x - 4} ${y - 5}v10l-7 -5zM${x + 4} ${y - 5}v10l7 -5z" fill="${INK}"/>`;
    const ic = [`<path d="M36 5h52v54h-52z" fill="#b9a27c"/><path d="M36 21h52M36 39h52" stroke="#e6d6b8" stroke-width="2"/>${shaft(50, 5, 26, 54)}<path d="M53 42h20v15h-20z" fill="#d9995f"/><path d="M57 45h12v12h-12z" fill="#fbeecb"/>${going(63, 10, 63, 37, '#f2a65e', 5)}`,
      face(62, 94, 22, 45), `${cap(62, 146, 14, 1)}${B(62, 149, '5', '', 13)}`, op(62, 224, 19), face(62, 286, 22, 45)];
    return c.map((k, i) => `<path d="M0 ${i * 64}H320V${i * 64 + 64}H0Z" fill="${k[0]}"/><path d="M0 ${i * 64 + 60}H320V${i * 64 + 64}H0Z" fill="${k[1]}"/>${ic[i]}${num(18, i * 64 + 31, i + 1)}${B(204, i * 64 + 27, t[i][0], i === 4 ? '#96321f' : '', i === 4 ? 13 : 14)}${T(204, i * 64 + 48, t[i][1], 12.5)}`).join('') + clip('fire-elevator-flow-c', 36, 128, 60, 60, hand(28, 24, -8, 0.6, ORG, '#b5642a'));
  })());
  // ---------- 5つの てじゅん ----------
  const DK = '#b5642a';
  const grip = (x, y, rot, s, c = ORG, d = DK) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-10 48H13L18 230H-14Z" fill="${c}"/><path d="M5 48H13L18 230H5Z" fill="${d}"/><path d="M-12 44H15V56H-12Z" fill="#f3e6a8"/><path d="M-14 15Q-15 2 -5 1H8Q16 2 16 12V36Q14 47 5 47H-5Q-14 44 -14 30Z" fill="#f3cfae"/><path d="M-13 14H0M-13.500 24H0M-12.500 34H1" stroke="#dba987" stroke-width="1.600" stroke-linecap="round"/><path d="M15 34Q17 10 5 -4Q-1 -9 -5 -4Q-6 1 -1 7Q5 16 4 28Q6 38 15 34Z" fill="#f8dcc2"/><path d="M4 28Q5 16 -1 7" stroke="#dba987" stroke-width="1.500" fill="none"/></g>`;
  const openM = (x, y, r) => `<path d="M${x} ${n1(y - r * 0.5)}v${r}" stroke="${INK}" stroke-width="${n1(r * 0.13)}"/><path d="M${n1(x - r * 0.18)} ${n1(y - r * 0.32)}v${n1(r * 0.64)}l${n1(-r * 0.38)} ${n1(-r * 0.32)}zM${n1(x + r * 0.18)} ${n1(y - r * 0.32)}v${n1(r * 0.64)}l${n1(r * 0.38)} ${n1(-r * 0.32)}z" fill="${INK}"/>`;
  const inCar = (h, y) => `${bg(h, '#f3e3bf')}<path d="M0 0H320V9H0Z" fill="#fff8dc"/><path d="M0 ${y - 56}H320" stroke="#d8bd87" stroke-width="5"/><path d="M0 ${y}H320V${h}H0Z" fill="#a87c55"/><path d="M0 ${y - 5}H320V${y}H0Z" fill="#d8bd87"/>`;

  add('fire-step1-recall', '320 250', '1. よびもどしのボタンで、エレベーターは1かいへもどり、ドアをあけてまつ', `
    ${bg(250, '#cbdfe6')}<path d="M0 0H122V214H0Z" fill="#ead9b8"/><path d="M118 0H124V214H118Z" fill="#c9ab7c"/><path d="M0 206H320V250H0Z" fill="#6f7a72"/>
    ${steel(11, 48, 97, 104)}${nameT(58, 72, 'よびもどし', 12)}<circle cx="59" cy="116" r="24" fill="#6b7a82"/><circle cx="58" cy="114" r="21" fill="#a84c39"/><circle cx="57" cy="112" r="18" fill="#d9705c"/>${clip('fire-step1-recall-c', 0, 0, 118, 210, hand(61, 118, -14, 0.8, '#6a98bd', '#4f7fa8'))}
    ${bldg(142, 18, 164, 5, 38)}${shaft(192, 18, 64, 190)}${rope(224, 18, 118)}
    <rect x="199" y="26" width="50" height="50" rx="4" fill="none" stroke="#f2cf9c" stroke-width="2.500" stroke-dasharray="6 5"/>${going(224, 38, 224, 134, '#f2a65e', 9)}
    ${ent(224, 206, 46, 42, 34)}${[0, 1, 2, 3].map(i => `<path d="M154 ${28 + i * 38}h22v14h-22zM272 ${28 + i * 38}h22v14h-22z" fill="#a9cbd8"/>`).join('')}
    ${tag(284, 186, '1かい', null, null, 12)}${num(24, 24, 1)}
    ${band(250, 212, '1かいへ もどって ドアを あけて まつ', '#4a544d', 14)}`);

  add('fire-step2-primary', '320 250', '2. しょうぼうしさんがいちじしょうぼうをかぎでいれる。かごのなかでしかうごかせない', `
    ${inCar(250, 194)}<path d="M216 0H320V212H216Z" fill="#b9c9cc"/><path d="M216 188H320V212H216Z" fill="#8a9a9e"/><path d="M210 0H222V212H210Z" fill="#74848c"/><path d="M210 0H215V212H210Z" fill="#9aa8af"/>
    ${steel(122, 18, 80, 166)}${nameT(161, 48, 'いちじ', 13)}${face(161, 94, 30, 45)}${[['3', 144, 146], ['4', 178, 146], ['1', 144, 170], ['2', 178, 170]].map(([n, x, y]) => key(x, y, 9.5, n)).join('')}
    ${keyIn(161, 94, 45, 0.85, -0.4, 0.62)}
    ${ffs(80, 155, 2.2, { armN: [[0, -13], [13, -11], [29, -16]] })}
    ${steel(244, 40, 50, 84)}<path d="M268 53l11 17h-22zM268 111l11 -17h-22z" fill="#8d9ca4"/>${ng(268, 82, 21)}
    ${B(270, 150, 'のりばは', '', 13.5)}${B(270, 169, 'きかない', RED, 13.5)}${num(24, 24, 2)}
    ${band(250, 210, 'かごの なかでしか うごかせない', '#7a4f2e')}`);

  add('fire-step3-hold', '320 250', '3. いきたいかいのボタンをおしつづけると、ドアがしまってうごきだす', `
    <path d="M0 0H160V212H0Z" fill="#f3e3bf"/><path d="M160 0H320V212H160Z" fill="#cfdadb"/><path d="M160 184H320V212H160Z" fill="#8a9a9e"/>
    ${steel(44, 14, 96, 188)}${key(92, 44, 20, '7', 0)}<circle cx="92" cy="96" r="30" fill="${GOLD}" opacity=".55"/>${key(92, 96, 21, '', 1)}${B(92, 95, '6', '', 19)}${key(92, 148, 20, '5', 0)}
    ${clip('fire-step3-hold-c', 0, 0, 160, 212, hand(96, 101, -32, 1, ORG, DK))}
    ${ent(248, 184, 96, 128, 32, ff(248, 182, 1.8))}${going(206, 118, 228, 118, '#d9753f', 6)}${going(290, 118, 268, 118, '#d9753f', 6)}
    ${going(176, 100, 176, 46, '#d9753f', 9)}<path d="M158.500 0h3v212h-3z" fill="${WHITE}"/>
    ${tag(60, 190, 'おしつづける', null, null, 13)}${tag(248, 28, 'しまって うごく', null, null, 13)}${num(24, 24, 3)}
    ${band(250, 210, 'はなすと うごかない', '#48555c')}`);

  add('fire-step4-open', '320 250', '4. めあてのかいについたら、ひらくボタンでドアをあける。じどうではあかない', `
    ${inCar(250, 192)}<path d="M14 22H206V196H14Z" fill="#74848c"/><path d="M22 30H198V194H22Z" fill="#dfe6e0"/><path d="M22 160H198V194H22Z" fill="#9db09f"/><path d="M22 156H198V161H22Z" fill="${WHITE}"/><path d="M92 52h36v34H92z" fill="#48735d"/>${B(110, 77, '6', WHITE, 22)}${plant(134, 168)}
    ${[[22, 1], [150, -1]].map(([x, f]) => `<path d="M${x} 30h48v164h-48z" fill="#bcc7cc"/><path d="M${x} 30h16v164h-16z" fill="#d3dbde"/><path d="M${f > 0 ? x + 44 : x} 30h4v164h-4z" fill="#8d9ca4"/>`).join('')}
    ${going(64, 116, 30, 116, '#d9753f', 9)}${going(156, 116, 190, 116, '#d9753f', 9)}<path d="M14 194H206V200H14Z" fill="#8d9ca4"/>
    ${steel(222, 28, 80, 156)}${nameT(261, 52, 'ひらく', 14)}<circle cx="261" cy="96" r="35" fill="${GOLD}" opacity=".5"/>${cap(261, 96, 26, 1)}${openM(261, 92, 26)}
    ${hand(264, 106, -10, 0.95, ORG, DK)}${num(24, 20, 4)}
    ${band(250, 212, 'じどうでは ひらかない', '#7a4f2e')}`);

  add('fire-step5-secondary', '320 256', '5. ドアがしまらないときは、にじしょうぼうのかぎとボタンを3びょうおしつづける。ドアがあいたままうごく', `
    <path d="M0 0H182V216H0Z" fill="#f3e3bf"/>${shaft(182, 0, 138, 216)}
    ${steel(12, 44, 158, 138)}${nameT(56, 72, 'にじ', 13)}${face(56, 116, 30, 45)}${keyIn(56, 116, 45, 0.8, 0.3, 0.62)}
    <circle cx="128" cy="112" r="30" fill="${GOLD}" opacity=".55"/>${cap(128, 112, 21, 1)}${B(128, 111, '6', '', 18)}
    ${clip('fire-step5-secondary-c', 0, 0, 182, 216, grip(69, 141, 12, 0.85) + hand(131, 118, -8, 0.95, ORG, DK))}
    ${rope(248, 0, 62)}${cage(208, 62, 80, 122)}<path d="M213 67h11v111h-11zM272 67h11v111h-11z" fill="#bcc7cc"/><path d="M213 67h4v111h-4zM272 67h4v111h-4z" fill="#d3dbde"/>${ff(248, 176, 2)}${going(302, 160, 302, 72, '#f2a65e', 10)}
    <path d="M180.500 0h3v216h-3z" fill="${WHITE}"/>${tag(106, 24, '3びょう おしつづける', null, null, 12)}${num(20, 24, 5)}
    ${band(256, 214, 'ドアが あいた まま うごく', '#96412f')}`);

  // ---------- 2つの かぎあな ----------
  const plate = (h, y) => { let d = ''; for (let i = 8; i < y; i += 12) d += `M0 ${i}H320`; return `${bg(h, '#b4c0c5')}<path d="${d}" stroke="#c8d2d6" stroke-width="4"/><path d="M0 0H320V6H0Z" fill="#e2e9eb"/>`; };
  const hi = (x, y, r, f) => `<circle cx="${n1(x + f * r * 0.48)}" cy="${n1(y - r * 0.48)}" r="${n1(r * 0.27)}" fill="none" stroke="${GOLD}" stroke-width="3"/><path d="M${n1(x + f * r * 0.15)} ${n1(y - r * 0.15)}L${n1(x + f * r * 0.27)} ${n1(y - r * 0.27)}" stroke="${RED}" stroke-width="3.500" stroke-linecap="round"/>`;
  add('fire-key-diagonal', '320 244', 'いちじしょうぼうのかぎあなは、きりかいりのじをさすななめのむきでとまっている', `
    ${plate(244, 204)}${nameT(160, 28, 'いちじしょうぼう', 14)}
    ${face(84, 102, 50, -45)}${hi(84, 102, 50, -1)}${face(236, 102, 50, 45)}${hi(236, 102, 50, 1)}${B(160, 108, 'か', '', 18)}
    ${tag(84, 181, 'きりを さす', null, null, 13.5)}${tag(236, 181, 'いりを さす', null, null, 13.5)}
    ${band(244, 204, 'じを さして とまる', '#36424a', 16)}`);

  add('fire-key-neutral', '320 244', 'にじしょうぼうのかぎあなは、どちらのじもささないまっすぐのむきがいつものいち', `
    ${plate(244, 204)}${face(160, 100, 78, 0)}${T(160, 157, 'にじしょうぼう', 13, WHITE)}
    <path d="M160 72V32" stroke="${GOLD}" stroke-width="3.500" stroke-dasharray="7 6" stroke-linecap="round"/>
    ${tag(38, 40, 'きり', 106, 58, 13.5, '#e08a4a')}${tag(282, 40, 'いり', 214, 58, 13.5, '#e08a4a')}${tag(274, 172, 'まっすぐ', 160, 118, 13.5, '#e08a4a')}
    ${band(244, 204, 'どちらも ささない', '#36424a', 16)}`);

  add('fire-primary-mode', '320 250', 'いちじしょうぼうは、しょうぼうしさんがかつどうちゅうずっとつかうので、いれっぱなしにできる', `
    ${inCar(250, 190)}${ff(76, 200, 3, [[-6, -21.5], [-8.6, -13.5]], [[6, -21.5], [11, -20], [10, -27]], '<path d="M8 -31h4.500v7H8z" fill="#36424a"/><path d="M9 -31v-4" stroke="#36424a" stroke-width="1"/><path d="M9 -29.500h2.500" stroke="#c3cdd1" stroke-width="1"/>')}
    ${steel(160, 18, 140, 160)}${nameT(229, 42, 'いちじしょうぼう', 13.5)}${face(229, 106, 46, 45)}${hi(229, 106, 46, 1)}${tag(276, 168, 'いり', 256, 97.500, 13, '#e08a4a')}
    <path d="M0 206H320V250H0Z" fill="#7a4f2e"/>${T(160, 222, 'かつどうちゅう ずっと つかう', 12.5, WHITE)}${B(160, 242, 'いれっぱなしで よい', GOLD, 15.5)}`);

  add('fire-secondary-danger', '320 250', 'にじしょうぼうは、ドアをあけたままうごかすあぶないそうさなので、てをはなすとすぐもどる', `
    ${bg(250, '#e6d2ad')}<path d="M0 0H146V214H0Z" fill="#c9b08a"/>${shaft(12, 0, 122, 214)}${rope(66, 0, 48)}${cage(26, 48, 80, 128)}<path d="M31 53h11v117h-11zM90 53h11v117h-11z" fill="#bcc7cc"/><path d="M31 53h4v117h-4zM90 53h4v117h-4z" fill="#d3dbde"/>${ff(66, 168, 2)}${going(119, 160, 119, 70, '#f2a65e', 9)}
    <path d="M0 26H12V34H0ZM134 26H146V34H134ZM0 146H12V154H0ZM134 146H146V154H134Z" fill="#8a6449"/>
    ${steel(160, 14, 146, 144)}${nameT(232, 34, 'にじしょうぼう', 13)}${face(232, 98, 44, 0)}${turn(232, 98, 52, 52, 6, '#d0533f', 6)}
    ${clip('fire-secondary-danger-c', 146, 0, 174, 210, hand(134, 134, -38, 0.75, ORG, DK))}
    ${tag(66, 26, 'ドアが あいた まま', null, null, 11.5)}<path d="M174 160l13 23h-26z" fill="#edc04a" stroke="#edc04a" stroke-width="4" stroke-linejoin="round"/><path d="M174 167v7M174 179v0" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>${B(222, 182, 'あぶない', RED, 14)}
    ${band(250, 206, 'てを はなすと すぐ もどる', '#96412f')}`);

  add('fire-key-procedure', '320 330', 'いちじしょうぼうのかぎを「いり」にまわして、そのままかぎをぬく。いちじしょうぼうはいりのまま。ぬいたかぎをにじしょうぼうにさしてまわしているあいだだけうごく', `
    <path d="M0 0H320V36H0Z" fill="#36424a"/>${B(160, 23.500, 'かぎは 1ぽん。さしかえて つかう', WHITE, 14)}
    ${['#f0e2c2', '#dbe6d6', '#f4d3c4'].map((c, i) => `<path d="M0 ${36 + i * 98}H320V${134 + i * 98}H0Z" fill="${c}"/><path d="M0 ${130 + i * 98}H320V${134 + i * 98}H0Z" fill="${['#e0cc9d', '#c2d4bb', '#e6b7a3'][i]}"/>${steel(36, 44 + i * 98, 108, 80)}${num(18, 85 + i * 98, i + 1)}`).join('')}
    ${face(84, 84, 29, 45)}${turn(84, 84, 36, -40, 42, '#d9753f', 5)}${keyIn(84, 84, 45, 0.8)}
    ${face(76, 182, 29, 45)}${keyIn(100, 194, 45, 0.8)}${going(84, 211, 103, 220, '#d9753f', 5)}
    ${face(84, 280, 29, 45)}${turn(84, 280, 36, 60, 8, '#d0533f', 5)}${keyIn(84, 280, 45, 0.8)}
    ${B(232, 80, 'いちじしょうぼう', '', 15)}${T(232, 102, '「いり」に まわす', 13)}
    ${B(232, 178, 'かぎを ぬく', '', 15)}${T(232, 200, 'いりの まま のこる', 13)}
    ${B(232, 276, 'にじしょうぼうに さす', '#96321f', 14)}${T(232, 298, 'てを はなすと もどる', 13)}`);

  // ---------- とまる・もどる ----------
  add('spring-vs-stay', '320 290', 'つづけてつかうじょうたいは、そのいちでとまる。あぶないことやいちじてきなことは、てをはなすとばねでもどる', (() => {
    const ig = (x, y, rot) => `<circle cx="${x + 1}" cy="${y + 2}" r="21" fill="#2a3136"/><circle cx="${x}" cy="${y}" r="20" fill="#48555c"/><circle cx="${x}" cy="${y}" r="13" fill="#c3cdd1"/>${[-40, 0, 40, 75].map(a => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 -18.500V-15.500" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>`).join('')}<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-2.500 -11H2.500V11H-2.500Z" fill="#1c2023"/><path d="M-5 -15Q-5 -18 -2 -18H2Q5 -18 5 -15V15Q5 18 2 18H-2Q-5 18 -5 15Z" fill="#26323a"/><path d="M-3 -14V13" stroke="#6b7a82" stroke-width="2" stroke-linecap="round"/><path d="M0 -14v3" stroke="${GOLD}" stroke-width="2.500" stroke-linecap="round"/></g>`;
    const rows = [92, 164, 236];
    const tx = (x, i, a, b) => `${T(x, rows[i] - 3, a, 11.5, '', 'start', 700)}${T(x, rows[i] + 15, b, 11.5, '', 'start')}`;
    return `<path d="M0 0H160V290H0Z" fill="#d6e6d4"/><path d="M160 0H320V290H160Z" fill="#f4d6c8"/><path d="M0 0H160V54H0Z" fill="#4f7a5e"/><path d="M160 0H320V54H160Z" fill="#a34a38"/>
    <path d="M0 126H160M0 198H160" stroke="#b9d0b8" stroke-width="3"/><path d="M160 126H320M160 198H320" stroke="#e6b7a3" stroke-width="3"/><path d="M0 272H160V290H0Z" fill="#a9c4a8"/><path d="M160 272H320V290H160Z" fill="#dda590"/>
    ${B(80, 24, 'とまる', WHITE, 17)}${T(80, 44, '（つづけて つかう）', 12, WHITE)}${B(240, 24, 'もどる', WHITE, 17)}${T(240, 44, '（あぶない・いちじてき）', 12, WHITE)}
    ${face(28, 92, 21, 45)}${tx(54, 0, 'いちじしょうぼう', 'いり')}
    ${ig(28, 164, 40)}${tx(54, 1, 'くるまの かぎ', 'オン')}
    <rect x="15" y="213" width="34" height="48" rx="4" fill="${INK}" opacity=".15"/><rect x="13" y="211" width="34" height="48" rx="4" fill="${WHITE}"/><path d="M20 219h20v16h-20z" fill="#cfd8d4"/><path d="M20 235h20v16h-20z" fill="#e9eeea"/><path d="M20 219h20v3h-20z" fill="#a9b5b0"/><circle cx="30" cy="244" r="2" fill="#5fae7e"/>${tx(54, 2, 'でんきの スイッチ', 'いれる')}
    ${face(188, 94, 21, 45)}${turn(188, 94, 27, 60, 0, '#d0533f', 4)}${tx(216, 0, 'にじしょうぼう', 'おさえて うごかす')}
    ${ig(188, 166, 75)}${turn(188, 166, 27, 82, 34, '#d0533f', 4)}${tx(216, 1, 'くるまの かぎ', 'スタート')}
    <path d="M170 250h44v14h-44z" fill="#74848c"/><path d="M170 250h44v4h-44z" fill="#9aa8af"/><path d="M190 251L184 232" stroke="#48555c" stroke-width="5"/><path d="M174 233L194 227" stroke="#26323a" stroke-width="9" stroke-linecap="round"/>${going(207, 246, 207, 218, '#d0533f', 4)}${tx(216, 2, 'でんしゃの', 'デッドマン そうち')}
    <path d="M158.500 0h3v290h-3z" fill="${WHITE}"/>`;
  })());
})();
