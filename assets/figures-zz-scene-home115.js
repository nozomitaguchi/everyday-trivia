// 場面の図：メラミンの コップ（れきし・ことば・ひょうじ）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, person, add } = window.AHA_SCENE;
  const S = { l: '#d3dadc', b: '#a9b4b8', d: '#7f8c91', k: '#59656a' };
  const PK = ['#e2979c', '#efbabb', '#c57078', '#a9565f'], YL = ['#e5b844', '#f1d27c', '#c2932c', '#9f7620'], GR = ['#6faa8b', '#9cc7ae', '#4f8a6c', '#3f7058'], BL = ['#7aa6c8', '#a9c8de', '#5583a6', '#43698a'], AL = ['#c5c8c4', '#ebedea', '#999e9c', '#767c7b'], WT = ['#f3efe4', '#fffdf8', '#d3cbb9', '#b5ab96'];
  const GL = '#c3e0ea', GOLD = '#e5b844', RD = '#b8503c';
  // 幅を自分で決める名札（数字が多いとき）。引き出し線は何本でも
  const tg = (cx, cy, s, w, pts = [], size = 12) => `<g class="lb">${pts.map(([x, y]) => `<path d="M${cx} ${cy}L${x} ${y}" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`).join('')}<rect x="${cx - w / 2}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, cy + 4.3, s, size)}</g>`;
  const heat = (x, y, s = 1, c = '#d9694c') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q-5 -6 0 -12q5 -6 0 -12" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const steam = (x, y, s = 1) => heat(x, y, s, '#fffdf8');
  // コップ・おわん（(x, y) は底のまんなか）
  const cup = (x, y, s, c = PK, deco = '', handle = true) => `<g transform="translate(${x} ${y}) scale(${s})">${handle ? `<path d="M19 -38C36 -42 36 -12 17 -13" stroke="${c[2]}" stroke-width="5" fill="none"/><path d="M19 -39C34 -42 34 -15 17 -15" stroke="${c[0]}" stroke-width="2.500" fill="none"/>` : ''}<path d="M-22 -48L-17 -3Q0 4 17 -3L22 -48Z" fill="${c[0]}"/><path d="M9 -44L7 0Q13 -1 17 -3L22 -48Z" fill="${c[2]}" opacity=".55"/><path d="M-17 -38L-13.500 -8" stroke="${c[1]}" stroke-width="3" stroke-linecap="round"/><ellipse cy="-48" rx="22" ry="6" fill="${c[1]}"/><ellipse cy="-47.500" rx="18.500" ry="4.200" fill="${c[3]}"/>${deco}</g>`;
  const bowl = (x, y, s, c = PK, soup = '', deco = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 -5H11L13 0Q0 3 -13 0Z" fill="${c[2]}"/><path d="M-32 -32C-31 -12 -18 -3 0 -3S31 -12 32 -32Z" fill="${c[0]}"/><path d="M14 -28C13 -14 8 -6 2 -3C19 -3 31 -12 32 -32Z" fill="${c[2]}" opacity=".5"/><path d="M-26 -23Q-23 -13 -15 -9" stroke="${c[1]}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cy="-32" rx="32" ry="8" fill="${c[1]}"/><ellipse cy="-31.500" rx="28" ry="6" fill="${soup || c[3]}"/>${deco}</g>`;
  const flower = (x, y, s = 1, c = GOLD) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -5V5M-4.800 -1.500L4.800 1.500M-3 4L3 -4M3 4L-3 -4" stroke="${c}" stroke-width="4.200" stroke-linecap="round"/><circle r="2.400" fill="#c9634e"/></g>`;
  const win = (x, y, w, h, c = '#bfdbe6') => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${WHITE}" stroke-width="3"/>`;
  const hand = (x, y, r, c = '#6a98bd', fx = 1, s = 1) => `<g transform="translate(${x} ${y}) scale(${fx * s} ${s}) rotate(${r})"><path d="M22 -9H90V11H22Z" fill="${c}"/><path d="M22 4H90V11H22Z" fill="#2a2924" opacity=".12"/><path d="M26 -8C14 -11 2 -9 -3 -5C-6 -2 -3 1 1 0L8 -1C3 3 0 6 2 8C5 11 14 10 26 9Z" fill="#f3cfae"/><path d="M8 -1L15 -2M4 8Q12 9 18 6" stroke="#dba883" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>`;
  const check = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f9272"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.38}l${r * 0.6} ${-r * 0.72}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // 分子：[元素, x, y]、むすびつきは番号の組（3つめが 2 なら二重）
  const EC = { C: '#47443f', N: '#4f7fa8', O: '#c9634e', H: '#fffdf8' }, ER = { C: 4.6, N: 4.8, O: 4.8, H: 3 };
  const mol = (x, y, s, at, bo) => { let b = '', d = ''; const f = n => +n.toFixed(1);
    bo.forEach(([i, j, k]) => { const [, a, c] = at[i], [, e, g] = at[j]; b += `M${f(a)} ${f(c)}L${f(e)} ${f(g)}`; if (k) d += `M${f(a)} ${f(c)}L${f(e)} ${f(g)}`; });
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${b}" stroke="#80776a" stroke-width="2.200"/>${d ? `<path d="${d}" stroke="#80776a" stroke-width="5"/><path d="${d}" stroke="#fbf1df" stroke-width="1.500"/>` : ''}${at.map(([e, a, c]) => `<circle cx="${f(a)}" cy="${f(c)}" r="${ER[e]}" fill="${EC[e]}"${e === 'H' ? ' stroke="#a89f90" stroke-width=".8"' : ''}/>`).join('')}</g>`; };
  const mela = (x, y, s, me) => { const at = [], bo = [], p = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
    for (let i = 0; i < 6; i++) { at.push([i % 2 ? 'N' : 'C', ...p(14, i * 60)]); bo.push([i, (i + 1) % 6, i % 2 ? 0 : 1]); }
    for (let i = 0; i < 3; i++) { const a = i * 120, n = at.length, [nx, ny] = p(27, a); at.push(['N', nx, ny]); bo.push([i * 2, n]);
      const h = t => { const [u, v] = p(9.5, a + t); at.push(['H', nx + u, ny + v]); bo.push([n, at.length - 1]); };
      h(-60); if (me && !i) { const k = at.length; at.push(['C', nx + 11, ny - 7], ['H', nx + 6, ny - 16], ['H', nx + 16, ny + 1.5], ['O', nx + 23, ny - 14], ['H', nx + 32, ny - 10]); bo.push([n, k], [k, k + 1], [k, k + 2], [k, k + 3], [k + 3, k + 4]); } else h(60); }
    return mol(x, y, s, at, bo); };
  const formal = (x, y, s = 1) => mol(x, y, s, [['C', 0, 0], ['O', 12, 0], ['H', -5, -8], ['H', -5, 8]], [[0, 1, 1], [0, 2], [0, 3]]);
  const man = (x, y, s, o, over = '') => `<g transform="translate(${x} ${y}) scale(${s})">${person(0, 0, 1, o)}${over}</g>`;
  const suit = (c, d, tie = '#8e4b45') => `<path d="M-3.500 -24L0 -16.500L3.500 -24Z" fill="${WHITE}"/><path d="M-.9 -22.800H.9L1.200 -17.500L0 -16L-1.200 -17.500Z" fill="${tie}"/><path d="M-3.500 -24L0 -16.500L-1.500 -15L-5.500 -23.500ZM3.500 -24L0 -16.500L1.500 -15L5.500 -23.500Z" fill="${d}"/><path d="M0 -16.500V-12" stroke="${d}" stroke-width=".7"/>`;
  const f1 = n => +n.toFixed(1);
  const cross = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9503c"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  // ねかせた おさら、立てた おさら
  const dish = (x, y, s, c = PK, deco = '') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="42" ry="11" fill="${c[2]}"/><ellipse cy="-3" rx="42" ry="11" fill="${c[0]}"/><ellipse cy="-2" rx="28" ry="6.500" fill="${c[1]}"/>${deco}</g>`;
  const stand = (x, y, r, c = PK, deco = '') => `<circle cx="${x + 2}" cy="${y + 1.5}" r="${r}" fill="${c[2]}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c[0]}"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.66)}" fill="${c[1]}"/>${deco}`;
  const pile = (x, y, w, h) => `<path d="M${x - w} ${y}Q${x - w * 0.4} ${y - h} ${x} ${y - h}T${x + w} ${y}Q${x} ${y + h * 0.18} ${x - w} ${y}Z" fill="${WHITE}"/><path d="M${x} ${y - h}Q${x + w * 0.4} ${y - h} ${x + w} ${y}Q${x + w * 0.6} ${y + h * 0.08} ${x + w * 0.3} ${y + h * 0.08}Q${x + w * 0.4} ${y - h * 0.5} ${x} ${y - h}Z" fill="#dfe3e2"/>`;
  // 白い スポンジ（(x, y) は手前の面の左上）
  const sponge = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L14 -13H92L78 0Z" fill="${WHITE}"/><path d="M0 0H78V30H0Z" fill="#eef0ea"/><path d="M78 0L92 -13V17L78 30Z" fill="#cfd5d0"/>${[[9, 8], [22, 20], [34, 7], [46, 17], [59, 8], [69, 21], [12, 23], [55, 24]].map(([a, b], i) => `<ellipse cx="${a}" cy="${b}" rx="${i % 2 ? 2.2 : 3}" ry="${i % 2 ? 1.7 : 2.2}" fill="#cdd4ce"/>`).join('')}${[[26, -6], [44, -8], [64, -5], [80, -9]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="2.600" ry="1.300" fill="#dfe3dc"/>`).join('')}</g>`;
  const lens = (x, y, r, id, c, inner) => `<circle cx="${x + 2}" cy="${y + 3}" r="${r + 4}" fill="#2a2924" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})"><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${inner}</g>`;
  // じゅしの あみのめ：メラミンの わ（青い六角）が 3ぼんの はしで つながる
  const net = (x, y, r, a = 20) => { let b = '', d = '', h = ''; const w = a * Math.sqrt(3), n = Math.ceil(r / a) + 1, k = a * 0.3, q = k * 0.866;
    const hex = (p, o) => { if (Math.hypot(p, o) < r + k) h += `M${f1(p)} ${f1(o - k)}l${f1(q)} ${f1(k / 2)}v${f1(k)}l${f1(-q)} ${f1(k / 2)}l${f1(-q)} ${f1(-k / 2)}v${f1(-k)}z`; };
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const p = i * w + (j & 1 ? w / 2 : 0), o = j * 1.5 * a - a / 2; if (Math.hypot(p, o) > r + a) continue; hex(p, o); hex(p, o + a);
      [[0, a], [w / 2, -a / 2], [-w / 2, -a / 2]].forEach(([u, v]) => { b += `M${f1(p)} ${f1(o)}l${f1(u)} ${f1(v)}`; d += `M${f1(p + u / 2)} ${f1(o + v / 2)}h0`; }); }
    return `<g transform="translate(${x} ${y})" stroke-linecap="round"><path d="${b}" stroke="#80776a" stroke-width="2"/><path d="${d}" stroke="#47443f" stroke-width="5"/><path d="${h}" fill="#dbe8f2" stroke="#4f7fa8" stroke-width="2.600"/></g>`; };
  const fedora = (c, d) => `<path d="M-8 -36.500Q-8 -45 -3 -44Q0 -42.500 3 -44Q8 -45 8 -36.500Z" fill="${c}"/><path d="M-8 -38.500H8V-35.500H-8Z" fill="${d}"/><path d="M-13 -35.500Q0 -39 13 -35.500Q0 -32.500 -13 -35.500Z" fill="${c}"/>`;
  // ひょうじの かみ
  const card = (x, y, w, h, body, c = '#fbf3e1') => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="6" fill="#2a2924" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}"/>${body}`;

  add('mc-h-melmac', '320 222', 'アメリカン・シアナミドしゃは1940ねん12がつ12にちから、メルマックというなまえをつかいはじめた', `
    ${bg(222, '#cfdde2')}${cloud(40, 34, 0.8)}<path d="M258 172L262 44H282L286 172Z" fill="#9a5c48"/><path d="M258 172L262 44H268L265 172Z" fill="#b5735c"/><path d="M272 38q6 -14 20 -9q14 -9 21 3q3 9 -8 9q-20 3 -33 -3z" fill="${WHITE}"/>
    <path d="M20 172V104L66 84V104L112 84V104L158 84V104L204 84V104L250 84V172Z" fill="#b5735c"/><path d="M66 84V104L20 104ZM112 84V104H66ZM158 84V104H112ZM204 84V104H158ZM250 84V104H204Z" fill="#8f5342"/><path d="M20 104H250V110H20Z" fill="#cf917a"/>
    ${[34, 72, 110, 148].map(x => `<rect x="${x}" y="122" width="26" height="24" fill="#f4dfa8"/><path d="M${x + 13} 122v24M${x} 134h26" stroke="#8f5342" stroke-width="2"/>`).join('')}<path d="M192 122H238V172H192Z" fill="#5f4a40"/><path d="M196 126H214V172H196ZM217 126H234V172H217Z" fill="#7a6152"/>
    <path d="M62 80V96M206 80V96" stroke="${S.k}" stroke-width="5"/><rect x="38" y="26" width="194" height="56" rx="5" fill="${S.k}"/><rect x="42" y="30" width="186" height="48" rx="3" fill="#fbf0d8"/>${T(135, 64, 'メルマック', 28, RD, 'middle', 700)}
    <rect y="170" width="320" height="52" fill="#cbb994"/><rect y="170" width="320" height="4" fill="#ddcfae"/>${shadow(292, 180, 18, 3)}${man(292, 180, 1.7, { top: '#5b6672', bottom: '#4a545f' }, suit('', '#454f5a') + fedora('#6b5a4c', '#463a31'))}
    ${T(146, 193, 'アメリカン・シアナミドしゃ', 13)}${T(146, 212, '1940ねん 12がつ 12にちから', 13)}`);

  {
    const cap = `<path d="M-8.800 -35Q0 -38 8.800 -35L9.500 -40.500Q0 -44.500 -9.500 -40.500Z" fill="${WHITE}"/><path d="M-8.800 -35Q0 -38 8.800 -35L9 -36.600Q0 -39.600 -9 -36.600Z" fill="#d3cbb9"/><path d="M-5 -24L0 -16L5 -24L3 -24.500L0 -20L-3 -24.500Z" fill="#39495c"/><path d="M-1.300 -18L-2 -12.500H2L1.300 -18Z" fill="#39495c"/>`;
    const hole = (x, y) => `<circle cx="${x}" cy="${y}" r="29" fill="${S.d}"/><circle cx="${x}" cy="${y}" r="25" fill="${S.l}"/><clipPath id="mc-h-navy-${x}"><circle cx="${x}" cy="${y}" r="20"/></clipPath><g clip-path="url(#mc-h-navy-${x})"><rect x="${x - 20}" y="${y - 20}" width="40" height="40" fill="#cfe6ee"/><path d="M${x - 24} ${y + 1}L${x + 24} ${y - 5}V${y + 24}H${x - 24}Z" fill="#5583a6"/><path d="M${x - 18} ${y + 9}l12 -2M${x} ${y + 14}l14 -2" stroke="#a9c8de" stroke-width="2"/></g>${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${f1(x + 27 * Math.cos(a * Math.PI / 180))}" cy="${f1(y + 27 * Math.sin(a * Math.PI / 180))}" r="1.500" fill="${S.k}"/>`).join('')}`;
    add('mc-h-navy', '320 226', 'だい2じせかいたいせんちゅう、アメリカかいぐんのいちぶのふねで、じょうぶなしょっきとしてつかわれた', `
      ${bg(226, '#aebdc3')}<path d="M0 0H320V8H0Z" fill="${S.d}"/><path d="M106 8V140M214 8V140" stroke="#95a5ac" stroke-width="3"/>${hole(50, 72)}${hole(270, 72)}
      ${man(118, 169, 2.3, { top: '#e4e7e4', hair: '#6b4a35', legs: false }, cap)}${man(202, 169, 2.3, { top: '#e4e7e4', skin: '#b98560', hair: '#33291f', legs: false }, cap)}
      <rect y="142" width="320" height="50" fill="#8b9aa0"/><rect y="142" width="320" height="6" fill="#ccd5d7"/><rect y="186" width="320" height="40" fill="#6f98ab"/><rect y="186" width="320" height="4" fill="#5b6a70"/>
      ${shadow(48, 174, 40, 5)}${[0, 1, 2, 3].map(i => dish(48, 170 - i * 7, 0.86, WT)).join('')}${shadow(160, 176, 32, 5)}${bowl(160, 174, 0.95, WT, '#b9824a')}${steam(154, 138, 0.6)}${steam(166, 138, 0.6)}${shadow(262, 176, 26, 5)}${cup(258, 174, 1, WT)}${check(301, 158, 11)}
      ${tag(160, 23, 'だい2じ せかいたいせんちゅう', null, null, 12)}${T(160, 213, 'アメリカ かいぐんの ふね：じょうぶな しょっき', 12)}`);
  }

  add('mc-h-wright', '320 244', 'デザイナーのラッセル・ライトが1953ねんにデザインしたしょっきは、ほうもんはんばいで1957ねんまでに400まんドルうれた。しせつようからかていへ', `
    ${bg(244, '#cfe3e6')}<path d="M0 132Q80 104 200 130V190H0Z" fill="#a4c493"/><path d="M196 66H320V184H196Z" fill="#f0dfb6"/><path d="M196 88H320M196 104H320M196 120H320M196 136H320M196 152H320M196 168H320" stroke="#dcc792" stroke-width="1.500"/><path d="M180 70L208 26H320V70Z" fill="#a8604e"/><path d="M180 70H320V63H184Z" fill="#8a4a3c"/>
    <path d="M222 86H278V184H222Z" fill="${WHITE}"/><path d="M227 91H273V184H227Z" fill="#c99a5c"/><path d="M273 91L298 97V190L273 184Z" fill="#4f8a6c"/><circle cx="293" cy="142" r="2.500" fill="${GOLD}"/>${person(250, 184, 2, { top: '#c9634e', bottom: '#c9634e', long: true, hair: '#7a4e33', mouth: 'M-2.200 -27.800Q0 -24.800 2.200 -27.800' })}<path d="M239 158H261L264 178H236Z" fill="#c9634e"/>
    <path d="M0 184H320V244H0Z" fill="#cdbd95"/><path d="M0 178H200V188H0Z" fill="#8db580"/><path d="M216 184H304V192H216Z" fill="#b9b5a8"/>
    ${shadow(156, 196, 24, 4)}${man(156, 195, 2, { top: '#5f7f86', bottom: '#47626a', arm: '<path d="M-6 -21.500L-14 -18M6 -21.500L8.600 -13.500" stroke="#5f7f86" stroke-width="3.600" stroke-linecap="round"/><circle cx="-15.500" cy="-17.500" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' }, suit('', '#47626a') + fedora('#8a6449', '#5a4334'))}
    <path d="M20 166L12 198M102 166L110 198" stroke="#7a5a3c" stroke-width="4"/><path d="M12 108Q12 102 18 102H104Q110 102 110 108V152H12Z" fill="#9f7a50"/><path d="M17 107H105V152H17Z" fill="#6c8f8a"/>${stand(36, 130, 17, GR)}${stand(84, 130, 17, PK)}${stand(60, 128, 19, YL)}<path d="M8 150H114V168Q114 172 110 172H12Q8 172 8 168Z" fill="#8a6449"/><path d="M8 150H114V155H8Z" fill="#b98d5f"/>${cup(28, 158, 0.55, PK)}${cup(58, 158, 0.55, YL)}${cup(88, 158, 0.55, GR)}
    ${tg(92, 20, '1953ねん レジデンシャル', 158, [[34, 120]])}${tag(130, 78, 'ほうもんはんばい')}
    ${T(160, 214, 'しょくどうなどの しせつから、いえへ', 13)}${T(160, 233, '1957ねんまでに 400まんドル', 13)}`);

  add('mc-h-decline', '320 230', '1950ねんだい、カラフルなメラミンのさらがだいどころのていばんになった。でもきずやしみがつきやすく、1970ねんだいにはにんきがさがった', `
    ${bg(230, '#f6e3b9')}<rect x="160" width="160" height="230" fill="#d9d3bd"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 20}" y="0" width="10" height="16" fill="#e2979c"/>`).join('')}<path d="M12 96H148V103H12Z" fill="#8f6a45"/>${stand(34, 74, 21, PK)}${stand(126, 74, 21, BL)}${stand(80, 72, 23, YL)}${stand(57, 78, 17, GR)}${stand(103, 78, 17, ['#a68bbd', '#c9b7d8', '#856a9c'])}
    <path d="M0 158H160V186H0Z" fill="#7fb0a5"/><path d="M0 152H160V160H0Z" fill="${WHITE}"/><path d="M160 158H320V186H160Z" fill="#a37c54"/><path d="M160 152H320V160H160Z" fill="#d6c7a4"/>
    ${bowl(36, 154, 0.8, YL)}${cup(84, 154, 0.8, PK)}${bowl(128, 154, 0.72, GR)}
    <path d="M172 58H308V64H172Z" fill="#7a5a3c"/>${cup(196, 58, 0.62, WT, '<path d="M-20 -30L20 -30" stroke="#5583a6" stroke-width="4"/>')}${bowl(238, 58, 0.62, WT, '', '<path d="M-29 -24Q-20 -18 0 -18T29 -24" stroke="#5583a6" stroke-width="3" fill="none"/>')}<path d="M268 28H294L291 58H271Z" fill="#c3e0ea"/><path d="M286 28H294L291 58H284Z" fill="#94c0d0"/><path d="M274 33L276 52" stroke="${WHITE}" stroke-width="2.500"/>
    ${shadow(240, 158, 40, 5)}<g transform="translate(0 -4)">${stand(240, 121, 37, ['#d9a59f', '#e4c2b4', '#a9565f'])}<path d="M220 108l22 9M224 128l16 -13M232 134l20 -5M246 104l12 15M222 118l12 3" stroke="#a9565f" stroke-width="1.500" stroke-linecap="round"/><path d="M250 128q7 -6 11 1q1 8 -6 8t-5 -9z" fill="#94683f" opacity=".75"/></g>
    ${tag(192, 92, 'きず', 226, 107)}${tag(292, 142, 'しみ', 257, 128)}${T(80, 206, '1950ねんだい', 13)}${T(80, 223, 'だいにんき', 13)}${T(240, 206, '1970ねんだい', 13)}${T(240, 223, 'にんきが さがる', 13)}${next(157, 100, '#a8602c')}`.replace('<path d="M0 158H160V186', '<rect y="186" width="320" height="44" fill="#d3bd92"/><path d="M0 158H160V186'));

  {
    const row = (i, c, yr, w, t, pic) => { const y = 6 + i * 62; return `<g transform="translate(6 ${y})"><rect width="308" height="58" rx="8" fill="#fbf3e1"/><path d="M8 0H92V58H8Q0 58 0 50V8Q0 0 8 0Z" fill="${c}"/><path d="M0 44H92V58H8Q0 58 0 50Z" fill="#b98d5f"/>${pic}<g class="lb"><rect x="102" y="7" width="${w}" height="20" rx="10" fill="#4f7fa8"/>${T(102 + w / 2, 21.6, yr, 13, '#fff', 'middle', 700)}</g>${T(104, 46, t, 13, '', 'start')}</g>${i < 4 ? `<path d="M${270} ${y + 56}h14l-7 8z" fill="#a8602c"/>` : ''}`; };
    add('mc-h-japan', '320 316', 'にほんでは1955ねんごろしょっきに、1964ねんメラミンのせいさん、1965〜1974ねんにえつけのぎじゅつ、1970〜80ねんだいにきゅうしょくへ、1990ねんだいからほかのそざいへ', `
      ${bg(316, '#cdb891')}
      ${row(0, '#e6dcc0', '1955ねんごろ', 98, 'しょっきに つかいはじめ', `${bowl(28, 50, 0.7, PK)}${cup(66, 50, 0.72, YL)}`)}
      ${row(1, '#cfe0e6', '1964ねん', 70, 'メラミンを にほんで つくる', `<path d="M10 46V24L22 17V24L34 17V24L46 17V46Z" fill="#7f9aa3"/><path d="M48 46V8H56V46Z" fill="#66808a"/><path d="M52 7q5 -6 12 -3q8 -2 9 4z" fill="${WHITE}"/><path d="M15 30h6v7h-6zM25 30h6v7h-6zM35 30h6v7h-6z" fill="#f4dfa8"/>${pile(72, 52, 16, 16)}`)}
      ${row(2, '#e3d3dc', '1965〜1974ねん', 116, 'えつけの ぎじゅつ', `<g transform="rotate(-8 26 34)"><rect x="10" y="18" width="30" height="30" rx="2" fill="${WHITE}"/>${flower(19, 27, 0.8)}${flower(31, 38, 0.8)}</g>${next(44, 34)}${cup(66, 52, 0.72, PK, flower(0, -23, 1.7))}`)}
      ${row(3, '#d3e2cd', '1970〜80ねんだい', 126, 'きゅうしょくに プラスチック', `${person(46, 58, 1.15, { top: '#6a98bd', legs: false })}<path d="M12 48H80L84 55H8Z" fill="#d8bd97"/><path d="M8 55H84V58H9Z" fill="#a9855c"/>${bowl(27, 52, 0.42, PK)}${dish(66, 51, 0.36, YL)}`)}
      ${row(4, '#dadfe6', '1990ねんだいから', 124, 'ほかの そざいへ', `${bowl(30, 51, 0.72, WT, '', '<path d="M-29 -24Q-20 -18 0 -18T29 -24" stroke="#5583a6" stroke-width="3" fill="none"/>')}<path d="M58 22H82L79 50H61Z" fill="#e2f1f5" opacity=".85"/><path d="M75 22H82L79 50H74Z" fill="#a9ccd8"/><ellipse cx="70" cy="22" rx="12" ry="3" fill="#bfdde7"/>`)}`);
  }

  {
    const tray = (x, c, d) => `<path d="M${x - 30} 116H${x + 30}L${x + 36} 134H${x - 36}Z" fill="${c}"/><path d="M${x - 36} 134H${x + 36}V138H${x - 36}Z" fill="${d}"/>`;
    const SV = ['#b6c1c7', '#f3f7f8', '#7d8a92', '#5f6b72'];
    add('mc-h-lunch', '320 238', 'きゅうしょくにメラミンがはいったねんだいは、しりょうでちがう。さっぽろしはアルマイト、ポリプロピレン、ステンレス、じきとうつり、メラミンをとおらなかった', `
      ${bg(238, '#e3e8d6')}<rect x="104" y="34" width="112" height="46" rx="3" fill="#8f6a45"/><rect x="108" y="38" width="104" height="38" fill="#4f6f63"/>${win(20, 38, 52, 38)}${win(248, 38, 52, 38)}
      ${person(80, 134, 1.75, { top: WHITE, legs: false, hair: '#3f3a36' })}<path transform="translate(80 134) scale(1.750)" d="M-9 -34Q-11 -43 0 -43T9 -34Q0 -37.500 -9 -34Z" fill="${WHITE}"/>${person(160, 134, 1.75, { top: '#c9634e', legs: false, long: true })}${person(240, 134, 1.75, { top: '#6a98bd', legs: false, hair: '#6b4a35' })}
      <rect y="112" width="320" height="34" fill="#cfa677"/><rect y="112" width="320" height="4" fill="#e3c197"/><path d="M0 142H320V190H0Z" fill="#dcc597"/>
      ${tray(40, '#b98d5f', '#94693f')}${tray(120, '#b98d5f', '#94693f')}${tray(200, '#b98d5f', '#94693f')}${tray(280, '#b98d5f', '#94693f')}
      ${cup(37, 131, 0.75, AL)}${bowl(120, 131, 0.85, ['#dfe6cf', '#f3f6e8', '#b3bfa0', '#94a180'])}${bowl(200, 131, 0.85, SV, '', '<path d="M-21 -25Q-18 -14 -10 -9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>')}${bowl(280, 131, 0.85, WT, '', '<path d="M-29 -24Q-20 -18 0 -18T29 -24" stroke="#5583a6" stroke-width="3" fill="none"/>')}
      ${[80, 160, 240].map(x => next(x - 3, 125)).join('')}${tag(160, 18, 'さっぽろしの れい', null, null, 13)}
      ${[[40, 1951, 'アルマイト'], [120, 1972, 'ポリプロピレン'], [200, 1977, 'ステンレス'], [280, 1999, 'じき']].map(([x, y, s]) => T(x, 161, y + 'ねん', 13, '', 'middle', 700) + T(x, 180, s, 11.5)).join('')}
      <rect y="190" width="320" height="48" fill="#c5ab79"/>${T(160, 209, 'メラミンを とおらない まちも ある', 13)}${T(160, 228, 'はいった ねんだいは しりょうで ちがう', 13)}`);
  }

  {
    const dots = (a, c) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join('');
    add('mc-h-concern', '320 214', '1980ねんだいにホルムアルデヒドがとけだすもんだい、1990ねんだいにビスフェノールAのもんだい。いまはきょうかじきなども', `
      ${bg(214, '#efdcc4')}<rect x="107" width="106" height="214" fill="#d8e3e6"/><rect x="213" width="107" height="214" fill="#dbe6d2"/>
      <rect y="128" width="320" height="86" fill="#cba878"/><rect y="128" width="320" height="5" fill="#e0c398"/>
      ${shadow(53, 146, 36, 5)}${bowl(53, 144, 1.1, PK, '#d9a35c')}${steam(42, 98, 0.8)}${steam(64, 98, 0.8)}${dots([[36, 108], [48, 111], [60, 107], [70, 110], [53, 105]], '#7d5aa0')}
      ${shadow(160, 146, 28, 5)}<path d="M130 86H190L182 143Q160 149 138 143Z" fill="#c3e0ea"/><path d="M133 106H187L182 143Q160 149 138 143Z" fill="#e4bd7c"/><path d="M176 86H190L182 143L172 145Z" fill="#2a2924" opacity=".12"/><path d="M137 92L143 136" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/><ellipse cx="160" cy="86" rx="30" ry="6" fill="#e6f4f8"/><ellipse cx="160" cy="106" rx="27" ry="4.500" fill="#f0d3a0"/>${dots([[146, 116], [156, 124], [168, 114], [174, 126], [152, 135], [166, 136]], '#4f8a6c')}
      ${shadow(267, 146, 36, 5)}${bowl(267, 144, 1.1, WT, '#d9a35c', '<path d="M-29 -24Q-20 -18 0 -18T29 -24" stroke="#5583a6" stroke-width="3" fill="none"/><path d="M-14 -13l4 4M0 -14v5M14 -13l-4 4" stroke="#5583a6" stroke-width="2"/>')}${steam(256, 98, 0.8)}${steam(278, 98, 0.8)}
      ${tg(53, 26, '1980ねんだい', 96, [], 13)}${tg(160, 26, '1990ねんだい', 96, [], 13)}${tg(267, 26, 'いま', 50, [], 13)}${next(105, 60, '#a8602c')}${next(211, 60, '#a8602c')}
      ${T(53, 170, 'ホルムアルデヒド', 12)}${T(53, 187, 'が とけだす', 12)}${T(53, 204, 'もんだい', 12)}${T(160, 170, 'ビスフェノールA', 12)}${T(160, 187, 'の もんだい', 12)}${T(267, 170, 'きょうかじき', 12)}${T(267, 187, 'など', 12)}`);
  }

  add('mc-look-lunch', '320 250', 'きゅうしょくのしゃしんやしょっきをみて、アルマイト、メラミン、じきのどれかよそうする。おうちのひとにこどものころのしょっきをきく', `
    ${bg(250, '#e9e0cc')}${win(132, 44, 56, 46)}
    ${person(74, 177, 2.5, { top: '#6faa8b', legs: false, long: true })}${person(246, 182, 2.9, { top: '#8d7aa3', legs: false, hair: '#5a4334', mouth: 'M-2.200 -27.600Q0 -25 2.200 -27.600' })}
    <g class="lb"><rect x="8" y="8" width="118" height="36" rx="14" fill="${WHITE}"/><path d="M62 42l8 12l4 -12z" fill="${WHITE}"/>${T(67, 31, 'むかしは なに？', 13)}</g>
    <g class="lb"><rect x="222" y="8" width="90" height="36" rx="14" fill="${WHITE}"/><path d="M244 42l3 8l8 -8z" fill="${WHITE}"/></g>${bowl(248, 37, 0.5, AL)}${T(284, 32, '…？', 14)}
    <rect y="146" width="320" height="104" fill="#cfa677"/><rect y="146" width="320" height="5" fill="#e3c197"/>
    ${[54, 160, 266].map(x => shadow(x, 190, 38, 6)).join('')}${bowl(54, 188, 1.15, AL, '', '<path d="M-23 -25Q-20 -13 -11 -8" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>')}${bowl(160, 188, 1.15, PK, '', '<path d="M-24 -26Q-22 -16 -15 -11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>' + flower(4, -14, 0.9))}${bowl(266, 188, 1.15, WT, '', '<path d="M-13 -5H13L15 1Q0 5 -15 1Z" fill="#d3cbb9"/>')}
    ${T(54, 212, 'ぎんいろ？', 13)}${T(160, 212, 'つやつや？', 13)}${T(266, 209, 'しろくて', 13)}${T(266, 224, 'おもそう？', 13)}${T(54, 241, 'アルマイト', 12, '#5e3f22')}${T(160, 241, 'メラミン', 12, '#5e3f22')}${T(266, 241, 'じき', 12, '#5e3f22')}`);

  add('mc-w-melam', '320 236', 'チオシアンさんアンモニウムをねっしたのこりをメラムとよぶ。アムはアンモニウムのしるし', `
    ${bg(236, '#d6dccb')}<path d="M0 172H320V236H0Z" fill="#a97d52"/><path d="M0 172H320V178H0Z" fill="#c99f70"/>
    ${shadow(78, 198, 52, 6)}<path d="M20 196H72V204H20Z" fill="${S.k}"/><path d="M32 66H38V198H32Z" fill="${S.d}"/><path d="M34 104H66V110H34Z" fill="${S.d}"/>
    <g transform="translate(90 112) rotate(26)"><path d="M-46 -13H34Q50 -13 50 0T34 13H-46Z" fill="#e1f0f3"/><path d="M-46 4H49Q46 13 34 13H-46Z" fill="#b7d6de"/><path d="M2 13Q14 -6 34 -4Q48 -2 46 7Q42 13 34 13Z" fill="${WHITE}"/><path d="M22 13Q34 6 46 7Q42 13 34 13Z" fill="#dfe3e2"/><path d="M-50 -15h7v30h-7z" fill="#f3fafb"/><path d="M-36 -8H24" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/><path d="M-30 -16h12v32h-12z" fill="${S.k}"/></g>
    ${steam(38, 80, 0.8)}${steam(28, 74, 0.7)}
    <path d="M104 198Q100 178 112 175H124Q136 178 132 198Z" fill="#8dbbd3"/><path d="M124 175Q136 178 132 198H122Z" fill="#6a98bd"/><rect x="113" y="168" width="10" height="8" fill="${GOLD}"/><path d="M118 144Q128 156 124 164Q118 172 112 164Q108 156 118 144Z" fill="#e8863f"/><path d="M118 154Q122 160 120 164Q118 167 116 164Q114 160 118 154Z" fill="#f8dc82"/>
    ${arrow(192, 132, 90, 22, '#e8863f', 8)}
    <g transform="rotate(3 250 122)"><path d="M200 74H306V172H200Z" fill="#8e5a4a"/><path d="M203 71H303V167H203Z" fill="#fbf3e1"/><path d="M212 146H294M212 156H280" stroke="#d3c6a8" stroke-width="2"/></g>${T(252, 108, 'メラム', 26, RD, 'middle', 700)}${mol(252, 132, 0.85, [['N', 0, 0], ['H', -8, -6], ['H', 8, -6], ['H', -7, 8], ['H', 7, 8]], [[0, 1], [0, 2], [0, 3], [0, 4]])}
    ${tag(166, 26, 'チオシアンさん アンモニウムを ねっする', null, null, 12)}${tag(140, 62, 'のこり', 125, 128)}
    ${T(160, 221, 'おわりの「am」は アンモニウムの しるし', 13)}`);

  add('mc-w-amine', '320 256', 'メラムとアミンをあわせてメラミン。アミンはアンモニアのなかまのてをもつもののよびな。メラミンにはそのてが3ぼん', `
    ${bg(256, '#d3dfe6')}<rect y="176" width="320" height="80" fill="#c79d6b"/><rect y="176" width="320" height="5" fill="#dfbd90"/>
    <ellipse cx="112" cy="182" rx="80" ry="7" fill="#2a2924" opacity=".14"/>${lens(112, 92, 80, 'mc-w-amine-c', '#f7f0df', [0, 120, 240].map(a => `<circle cx="${f1(112 + 52 * Math.sin(a * Math.PI / 180))}" cy="${f1(97 - 52 * Math.cos(a * Math.PI / 180))}" r="23" fill="#f2cf6b" opacity=".6"/>`).join('') + mela(112, 97, 1.85))}
    ${tag(258, 60, 'アミンの て', 116, 47, 13)}${T(258, 98, '3ぼん', 22, RD, 'middle', 700)}${T(258, 120, 'アンモニアの なかま', 11.5)}
    ${[[56, 'メラム', '#fbf3e1'], [152, 'アミン', '#f6dc92'], [258, 'メラミン', '#efbabb']].map(([x, s, c], i) => { const w = i === 2 ? 100 : 76; return `<rect x="${x - w / 2}" y="198" width="${w}" height="42" rx="6" fill="#8f6a45"/><rect x="${x - w / 2}" y="194" width="${w}" height="40" rx="6" fill="${c}"/>${T(x, 221, s, i === 2 ? 20 : 19, '', 'middle', 700)}`; }).join('')}${T(104, 222, '＋', 18, '', 'middle', 700)}${arrow(204, 215, 90, 9, RD, 7)}`);

  add('mc-w-label', '320 226', 'ひょうじでは「メラミンじゅし」とかく。おみせでは、メラミンしょっき、メラミンウェアともよぶ', `
    ${bg(226, '#ecdcc0')}<path d="M160 0H320V226H160Z" fill="#d5e2dc"/><path d="M0 178H320V226H0Z" fill="#c8a272"/><path d="M0 178H320V183H0Z" fill="#dfc096"/>
    <g transform="translate(74 94)"><path d="M56 -36Q92 -40 86 0T54 38" stroke="${PK[2]}" stroke-width="12" fill="none"/><path d="M58 -39Q88 -40 83 0T56 34" stroke="${PK[0]}" stroke-width="4" fill="none"/><circle cx="3" cy="5" r="69" fill="#2a2924" opacity=".12"/><circle r="68" fill="${PK[1]}"/><path d="M-42 54A68 68 0 0 0 54 -42Q58 18 18 46Q-12 64 -42 54Z" fill="${PK[2]}"/><circle r="58" fill="#f3cdd0"/><path d="M-60 -18Q-54 -42 -32 -54" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    ${T(74, 84, 'げんりょうじゅし', 12)}${T(74, 108, 'メラミンじゅし', 14, '#8f3a48', 'middle', 700)}<path d="M26 115H122" stroke="#8f3a48" stroke-width="2"/>
    <path d="M176 100H312V107H176ZM176 162H312V169H176Z" fill="#8f6a45"/><path d="M176 30V178M312 30V178" stroke="#a9855c" stroke-width="5"/><path d="M168 24H320V52H168Z" fill="${GR[2]}"/>${T(244, 43, 'メラミンしょっき', 14, '#fff', 'middle', 700)}
    ${stand(200, 81, 18, YL)}${stand(240, 81, 18, PK)}${stand(280, 81, 18, BL)}${bowl(204, 162, 0.72, GR)}${bowl(204, 146, 0.72, GR)}${cup(245, 162, 0.72, YL)}${cup(284, 162, 0.72, PK)}${card(192, 170, 104, 24, T(244, 187, 'メラミンウェア', 13))}
    ${T(80, 212, 'ひょうじの なまえ', 13)}${T(244, 213, 'おみせの よびかた', 13)}`);

  add('mc-w-melmac', '320 232', 'アメリカでは、かいしゃのなまえメルマックが、メラミンしょっきのよびなとしてひろまった', `
    ${bg(232, '#cfe0d6')}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${i * 32}" width="16" height="152" fill="#d9e7de"/>`).join('')}
    <rect x="9" y="50" width="86" height="72" rx="4" fill="#7a5a3c"/><rect x="14" y="55" width="76" height="62" fill="#c9dde4"/><path d="M14 104H90V117H14Z" fill="#a4b892"/><path d="M24 106V84L38 76V84L52 76V84L66 76V106Z" fill="#b5735c"/><path d="M70 106V66H78V106Z" fill="#9a5c48"/>
    ${person(160, 187, 2.5, { top: '#d0808a', legs: false, long: true, hair: '#7a4e33', mouth: 'M-1.500 -27.800Q0 -24.800 1.500 -27.800Z' })}${person(264, 188, 2.7, { top: '#6a98bd', legs: false, hair: '#5a4334', mouth: 'M-1.500 -27.800Q0 -24.800 1.500 -27.800Z' })}<path d="M257 123L264 134L271 123Z" fill="${WHITE}"/>
    <g class="lb"><rect x="128" y="10" width="176" height="42" rx="18" fill="${WHITE}"/><path d="M160 50l3 14l12 -14zM252 50l10 12l4 -12z" fill="${WHITE}"/>${T(216, 38, 'メルマック', 21, RD, 'middle', 700)}</g>
    <path d="M0 152H320V232H0Z" fill="#c9634e"/><path d="M0 152H320V158H0Z" fill="#e08d78"/><path d="M0 192H320V232H0Z" fill="#ddc99c"/>
    ${shadow(80, 182, 40, 5)}${[GR, BL, YL, PK].map((c, i) => dish(80, 178 - i * 8, 0.92, c)).join('')}${shadow(212, 184, 28, 5)}${bowl(212, 182, 0.85, YL)}${shadow(290, 184, 18, 4)}${cup(286, 182, 0.72, GR)}
    ${tag(63, 26, 'かいしゃの なまえ', 46, 92, 11.5)}${arrow(116, 88, 90, 14, '#e09d62', 7)}
    ${T(160, 217, 'なまえが メラミンしょっきの よびなに', 13)}`);

  add('mc-w-three', '320 236', 'メラミンとよばれるものは3つ。げんりょうのこな、コップのじゅし、あわにしたスポンジ', `
    ${bg(236, '#d8e0e4')}<rect x="107" width="106" height="236" fill="#f0dcc6"/><rect x="213" width="107" height="236" fill="#d3e4d6"/><rect y="150" width="320" height="86" fill="#bf9a6c"/><rect y="150" width="320" height="5" fill="#dab98c"/>
    ${lens(53, 58, 42, 'mc-w-three-a', '#f7f0df', mela(53, 62, 1))}${lens(160, 58, 42, 'mc-w-three-b', '#f7dfdd', net(160, 58, 42, 19))}
    ${lens(267, 58, 42, 'mc-w-three-c', '#a9c3b4', `<path d="M230 40L250 26L268 36L288 22L306 38M250 26V10M268 36L262 58L282 66L300 54L288 22M262 58L242 64L230 40M242 64L240 86L260 96L278 84L282 66M278 84L298 92M300 54L314 64M240 86L226 92M260 96V108M242 64L224 60" stroke="#c9cfc6" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M230 40L250 26L268 36L288 22L306 38M250 26V10M268 36L262 58L282 66L300 54L288 22M262 58L242 64L230 40M242 64L240 86L260 96L278 84L282 66M278 84L298 92M300 54L314 64M240 86L226 92M260 96V108M242 64L224 60" stroke="${WHITE}" stroke-width="4.500" fill="none" stroke-linejoin="round"/>`)}
    ${shadow(53, 176, 38, 5)}${pile(53, 170, 32, 38)}<path d="M16 168H90Q86 180 53 180T16 168Z" fill="#8fa3ad"/><path d="M16 168H90L89 171H17Z" fill="#c3d0d6"/>${shadow(160, 178, 28, 5)}${cup(156, 176, 1.1)}${shadow(268, 178, 42, 5)}${sponge(224, 146, 0.95)}
    ${T(53, 202, 'げんりょう', 14, '', 'middle', 700)}${T(53, 222, '1つずつの つぶ', 12.5)}${T(160, 202, 'じゅし', 14, '', 'middle', 700)}${T(160, 222, 'コップ', 12.5)}${T(267, 202, 'あわ', 14, '', 'middle', 700)}${T(267, 222, 'スポンジ', 12.5)}`);

  add('mc-w-monomer', '320 240', '2008ねんにもんだいになったのは、げんりょうの1つずつのメラミン。じゅしにするとき、げんりょうはほぼぜんぶはんのうしている', `
    ${bg(240, '#c8d5db')}<rect x="160" width="160" height="240" fill="#f1dfc8"/><path d="M0 138H160V240H0Z" fill="#a9b0a8"/><path d="M160 138H320V240H160Z" fill="#cfa677"/><path d="M0 138H160V143H0Z" fill="#c1c8c0"/><path d="M160 138H320V143H160Z" fill="#e3c197"/>
    <path d="M26 164Q18 130 32 106H92Q106 130 98 164Z" fill="#d9c39a"/><path d="M78 106H92Q106 130 98 164H80Q92 134 78 106Z" fill="#b99f70"/><path d="M30 108Q44 88 62 88T94 108Q62 116 30 108Z" fill="${WHITE}"/><path d="M66 88Q86 90 94 108Q86 111 76 111Q80 96 66 88Z" fill="#dfe3e2"/>
    ${mela(34, 38, 0.66)}${mela(82, 54, 0.66)}${mela(128, 34, 0.66)}${mela(130, 86, 0.66)}
    ${shadow(216, 160, 34, 5)}${cup(211, 158, 1.3)}${`<path d="M222 112L222 60L280 106Z" fill="${WHITE}" opacity=".6"/>`}${lens(262, 58, 46, 'mc-w-monomer-c', '#f7dfdd', net(262, 58, 46, 20))}
    <path d="M160 0V176" stroke="${WHITE}" stroke-width="3"/><circle cx="160" cy="128" r="17" fill="${RD}"/><path d="M151 124H169M151 132H169M166 117L154 139" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <rect y="176" width="320" height="64" fill="#dcc79a"/>${T(80, 194, 'げんりょうの メラミン', 12.5)}${T(80, 211, '2008ねんの もんだい', 12.5)}${T(240, 194, 'じゅし：ほぼ ぜんぶ', 12.5)}${T(240, 211, 'はんのう している', 12.5)}${T(160, 232, 'ぶっしつ そのものが べつ', 13.5, RD, 'middle', 700)}`);

  add('mc-w-basotect', '320 240', 'せかいではじめてのメラミンじゅしのあわは、ドイツのビーエーエスエフしゃのバソテクト。1984ねんに、たてもののぼうおんやだんねつのざいりょうとして', `
    ${bg(240, '#c4d8e2')}${cloud(46, 84, 0.7)}<path d="M0 160H128V200H0Z" fill="#8f9698"/><path d="M0 160H128V166H0Z" fill="#c9c6b8"/>
    <path d="M12 120Q12 112 20 112H40L52 126H78Q88 126 88 136V166H4V130Q4 122 12 120Z" fill="#c9634e"/><path d="M18 117H36L45 130H14Z" fill="#cfe6ee"/><path d="M4 150H88V166H4Z" fill="#a84c3b"/><circle cx="22" cy="168" r="10" fill="${S.k}"/><circle cx="70" cy="168" r="10" fill="${S.k}"/><circle cx="22" cy="168" r="4" fill="${S.l}"/><circle cx="70" cy="168" r="4" fill="${S.l}"/><circle cx="86" cy="140" r="3" fill="#f8dc82"/>
    <path d="M98 126Q106 140 98 154M108 118Q120 140 108 162" stroke="${RD}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M196 26H320V200H196Z" fill="#f4e4c4"/><path d="M120 12H320V28H120Z" fill="#8a4a3c"/><path d="M120 12H320V17H120Z" fill="#a8604e"/><path d="M128 28H140V200H128Z" fill="#b5735c"/><path d="M128 44H140M128 60H140M128 76H140M128 92H140M128 108H140M128 124H140M128 140H140M128 156H140M128 172H140M128 188H140" stroke="#cf917a" stroke-width="2"/>
    <path d="M140 28H186V200H140Z" fill="#f4f5f0"/><path d="M178 28H186V200H178Z" fill="#dce1dc"/>${Array.from({ length: 30 }, (_, i) => `<ellipse cx="${147 + (i % 3) * 13 + (i % 2) * 3}" cy="${37 + Math.floor(i / 3) * 17 + (i % 3) * 5}" rx="${i % 2 ? 2.4 : 3.2}" ry="${i % 2 ? 2 : 2.6}" fill="#c9d1cb"/>`).join('')}<path d="M186 28H196V200H186Z" fill="#d9b98a"/>
    <path d="M196 188H320V200H196Z" fill="#b98d5f"/><path d="M222 154Q222 132 244 132H286Q304 132 304 154V190H222Z" fill="${GR[0]}"/><path d="M214 158Q214 150 222 150T230 158V170H298V158Q298 150 306 150T314 158V190H214Z" fill="${GR[2]}"/>${person(264, 184, 1.9, { top: '#e5b844', legs: false })}<path d="M230 170H298V178H230Z" fill="${GR[1]}"/>
    ${tag(254, 48, 'バソテクト', 172, 62, 13)}${tg(254, 76, '1984ねん ドイツ', 118)}${tag(68, 46, 'かべの なかの あわ', 153, 66, 11.5)}
    <rect y="200" width="320" height="40" fill="#cdbb93"/>${T(160, 225, 'おとと ねつを ふせぐ・もえにくい', 14)}`);

  {
    const pack = (x, y, s = 1, c = BL) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 -36L-20 -40H20L24 -36V0H-24Z" fill="${c[1]}"/><path d="M-24 -36L-20 -40H20L24 -36V-26H-24Z" fill="${c[0]}"/><path d="M18 -26H24V0H18Z" fill="${c[2]}" opacity=".4"/><rect x="-18" y="-22" width="34" height="17" rx="2" fill="${WHITE}"/><path d="M-18 -8H16V-5H-18Z" fill="#d5dbd6"/><circle cx="-10" cy="-16" r="1.500" fill="#cdd4ce"/><circle cx="-1" cy="-12" r="1.800" fill="#cdd4ce"/><circle cx="8" cy="-17" r="1.500" fill="#cdd4ce"/><circle cy="-34" r="2" fill="${WHITE}"/></g>`;
    add('mc-w-sponge-jp', '320 226', 'にほんでは1999ねん11がつに、そうじようのしろいメラミンスポンジがうりだされた', `
      ${bg(226, '#dfe8e2')}<path d="M0 174H320V226H0Z" fill="#c9bfa6"/><path d="M12 20H204V182H12Z" fill="#b9c6c4"/><path d="M12 20H204V28H12Z" fill="#8aa8a2"/><path d="M12 80H204V87H12ZM12 142H204V149H12Z" fill="${WHITE}"/><path d="M12 87H204V90H12ZM12 149H204V152H12Z" fill="#8fa09d"/>
      ${[42, 94, 146].map(x => pack(x, 80, 0.95)).join('')}${pack(187, 80, 0.7, YL)}${[42, 94].map(x => pack(x, 142, 0.95)).join('')}${[0, 1, 2].map(i => `<path d="M${132 + i * 24} 142V116q0 -5 6 -6v-8h8v8q6 1 6 6v26z" fill="${[GR[0], PK[0], GR[0]][i]}"/>`).join('')}
      ${shadow(262, 200, 30, 5)}${person(262, 200, 2.5, { top: '#e5b844', bottom: '#4f6f8c', long: true, arm: '<path d="M-6 -21.500L-13 -17M6 -21.500L13 -17" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/>' })}${pack(262, 178, 0.86)}<circle cx="238" cy="162" r="5" fill="#f3cfae"/><circle cx="286" cy="162" r="5" fill="#f3cfae"/>
      ${shadow(86, 206, 60, 5)}${sponge(40, 174, 1.05)}
      <rect x="216" y="14" width="96" height="60" rx="4" fill="${WHITE}"/><path d="M216 18Q216 14 220 14H308Q312 14 312 18V28H216Z" fill="${RD}"/>${T(264, 48, '1999ねん', 16, '', 'middle', 700)}${T(264, 67, '11がつ', 15, '', 'middle', 700)}
      ${tag(188, 198, 'しろい スポンジ', 118, 188, 12)}`);
  }

  add('mc-w-sandpaper', '320 250', 'メラミンのあわはかたい。こするとあわのかべがこわれて、かたいこまかいつぶになり、めのこまかいかみやすりのようによごれをけずる', `
    ${bg(250, '#cfe0dd')}<path d="M0 154H320V200H0Z" fill="#f1ead8"/><path d="M0 172H320V200H0Z" fill="#dcd2b9"/><path d="M190 142Q210 138 230 142T270 141T320 142V156H188Q184 148 190 142Z" fill="#7a5a3c"/><path d="M194 143Q210 139 230 143T270 142T320 143" stroke="#9c7852" stroke-width="2.500" fill="none"/>
    <path d="M44 64H204V132L196 138L186 131L176 140L164 132L152 139L140 131L128 140L114 132L102 139L90 131L78 139L66 132L54 138L44 131Z" fill="#a9c3b4"/><path d="M44 64H204V132L196 138L186 131L176 140L164 132L152 139L140 131L128 140L114 132L102 139L90 131L78 139L66 132L54 138L44 131ZM54 84L64 74L76 80L78 94L66 100L54 96ZM86 82L100 72L114 80L112 96L98 100L86 94ZM122 78L136 72L148 82L144 96L130 98L120 92ZM156 82L170 72L184 78L186 92L174 100L158 96ZM60 108L74 104L84 112L82 124L68 126L58 120ZM92 108L108 106L116 114L110 126L96 126L90 118ZM124 106L140 104L148 112L144 124L130 126L122 118ZM156 106L172 106L180 114L176 126L162 126L154 118ZM188 104L198 98V122L188 118Z" fill="${WHITE}" fill-rule="evenodd"/>
    ${[[60, 147], [80, 149], [98, 145], [118, 149], [136, 146], [154, 149], [170, 145], [182, 150], [196, 141], [206, 137], [188, 143]].map(([x, y], i) => `<path transform="translate(${x} ${y}) rotate(${i * 37})" d="M-4 -2L1 -4L4 1L0 4L-4 2Z" fill="${WHITE}" stroke="#8fa39b" stroke-width="1"/>`).join('')}${[[212, 130, 10], [222, 124, 50], [230, 131, -20], [216, 116, 70]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-4 -1L3 -3L4 2L-2 3Z" fill="#7a5a3c"/>`).join('')}
    ${hand(120, 62, -14, '#c9634e', 1, 1.05)}${arrow(276, 96, 90, 38, '#e09d62', 9)}
    ${tag(82, 24, 'こすると かべが こわれる', 84, 70, 11.5)}${tag(70, 180, 'かたい こまかい つぶ', 98, 146, 11.5)}${tag(256, 180, 'よごれを けずる', 222, 149)}
    <rect y="200" width="320" height="50" fill="#b3c5ba"/><g transform="translate(20 208)"><path d="M0 4L52 0L58 30L6 34Z" fill="#b98d5f"/><path d="M52 0Q66 -2 62 12Q58 18 56 18Z" fill="#e3c79c"/>${[[10, 10], [20, 8], [32, 7], [44, 6], [12, 19], [24, 17], [36, 16], [47, 15], [14, 28], [26, 26], [38, 25], [50, 24]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.400" fill="#f1ddb4"/>`).join('')}</g>${T(198, 230, 'めの こまかい かみやすりと おなじ', 12.5)}`);

  add('mc-w-no-scrub', '320 250', 'メラミンしょっきは、たわし、クレンザー、スチールウール、メラミンスポンジでこすらない。きずがつき、きばみやよごれのもとになる', `
    ${bg(250, '#d6e4e2')}${[36, 72, 108].map(y => `<path d="M0 ${y}H320" stroke="#e7f0ee" stroke-width="2"/>`).join('')}${[40, 80, 120, 160, 200, 240, 280].map(x => `<path d="M${x} 0V130" stroke="#e7f0ee" stroke-width="2"/>`).join('')}<rect y="122" width="320" height="128" fill="#aebbc0"/><rect y="122" width="320" height="6" fill="#d8dfe1"/><rect y="212" width="320" height="38" fill="#97a7ad"/>
    ${shadow(164, 190, 46, 7)}${cup(156, 188, 2.1, PK, '<path d="M-14 -30l12 5M-11 -21l14 -7M-8 -13l11 3M-2 -36l9 6M4 -18l8 -5" stroke="#a9565f" stroke-width="1.100" stroke-linecap="round"/><path d="M-9 -26q7 -4 13 1t-1 11t-12 -3t0 -9z" fill="#c99a3c" opacity=".45"/>')}
    ${shadow(56, 88, 38, 5)}<path d="M20 70Q18 46 56 46T92 70Q90 88 56 88T20 70Z" fill="#8a6449"/><path d="M22 74l-7 4M28 82l-5 6M40 87l-3 7M54 88v7M68 87l3 7M82 82l6 6M90 74l7 4M26 56l-6 -5M38 49l-4 -6M54 46v-7M70 48l4 -6M84 55l6 -5" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/><path d="M34 62l10 8M50 56l8 9M66 58l10 8M44 74l9 6M62 72l9 6" stroke="#b0835a" stroke-width="2.200" stroke-linecap="round"/>
    <path d="M232 42H276V92H232Z" fill="#5583a6"/><path d="M264 42H276V92H264Z" fill="#43698a"/><path d="M234 34H274V42H234Z" fill="${GOLD}"/><path d="M232 56H276V78H232Z" fill="${WHITE}"/><path d="M280 88q8 -12 18 -10t14 12z" fill="${WHITE}"/>
    ${shadow(56, 178, 34, 5)}<path d="M24 162Q24 138 54 138T88 160Q88 178 56 178T24 162Z" fill="${S.d}"/><path d="M32 160q8 -16 22 -10t26 -2M30 168q14 -10 26 -4t28 -4M40 148q16 -8 34 2M36 172q18 4 40 -4M46 156q10 10 24 4" stroke="${S.l}" stroke-width="2" fill="none"/>
    ${shadow(268, 180, 40, 5)}${sponge(230, 152, 0.86)}
    ${cross(94, 46)}${cross(292, 44)}${cross(92, 138)}${cross(306, 134)}
    ${T(56, 114, 'たわし', 13)}${T(262, 114, 'クレンザー', 13)}${T(56, 201, 'スチールウール', 12.5)}${T(264, 201, 'メラミンスポンジ', 12)}${tag(160, 58, 'きず', 152, 118)}${T(160, 236, 'きずは きばみや よごれの もと', 14)}`);

  add('mc-look-words', '320 240', 'スポンジのふくろの「ざいしつ」と、しょっきの「げんりょうじゅし」をならべてよむ', `
    ${room(240, 118, '#efe2cd', '#c99f70')}${person(160, 150, 2.5, { top: '#6a98bd', legs: false, mouth: 'M-1.200 -27Q0 -26 1.200 -27' })}<rect y="118" width="320" height="122" fill="#c99f70"/><rect y="118" width="320" height="5" fill="#dfbd90"/>
    <path d="M10 60L18 50H132L140 60V188H10Z" fill="${BL[1]}"/><path d="M10 60L18 50H132L140 60V68H10Z" fill="${BL[0]}"/><path d="M130 68H140V188H130Z" fill="${BL[2]}" opacity=".4"/><circle cx="75" cy="59" r="4" fill="#efe2cd"/>${sponge(28, 90, 0.98)}<rect x="22" y="126" width="104" height="54" rx="4" fill="${WHITE}"/>${T(74, 146, 'ざいしつ', 13)}${T(74, 168, 'メラミンじゅし', 13.5, RD, 'middle', 700)}
    <g transform="translate(238 126)"><circle cx="3" cy="5" r="69" fill="#2a2924" opacity=".13"/><circle r="68" fill="${PK[1]}"/><path d="M-42 54A68 68 0 0 0 54 -42Q58 18 18 46Q-12 64 -42 54Z" fill="${PK[2]}"/><circle r="57" fill="#f3cdd0"/><path d="M-60 -18Q-54 -42 -32 -54" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/></g>${T(238, 120, 'げんりょうじゅし', 13)}${T(238, 143, 'メラミンじゅし', 13.5, RD, 'middle', 700)}
    ${tag(75, 208, 'スポンジの ふくろ')}${tag(238, 214, 'しょっきの うら')}${tag(160, 20, 'おなじ ことばが あるかな？')}`);

  add('mc-l-three', '320 236', 'コップ・おわん・おさら・べんとうばこは、げんりょうじゅし、たいねつおんど、とりあつかいじょうのちゅういの3つをかく', `
    ${bg(236, '#d9e5dc')}<path d="M8 96H142V103H8Z" fill="#8f6a45"/><path d="M0 178H320V236H0Z" fill="#cfa677"/><path d="M0 178H320V183H0Z" fill="#e3c197"/>
    ${cup(40, 96, 1.05)}${bowl(112, 96, 0.95, YL)}${stand(38, 158, 30, GR)}${shadow(108, 194, 38, 5)}<path d="M72 160V182Q72 194 84 194H136Q148 194 148 182V160Z" fill="${BL[0]}"/><path d="M134 160H148V182Q148 194 136 194H128Q134 190 134 182Z" fill="${BL[2]}"/><rect x="70" y="142" width="80" height="26" rx="12" fill="${BL[1]}"/><rect x="75" y="146" width="70" height="18" rx="9" fill="${BL[3]}"/><path d="M84 146H108V164H84Q75 164 75 155T84 146Z" fill="${WHITE}"/><circle cx="92" cy="155" r="4" fill="#c9503c"/><path d="M111 147h16v8h-16z" fill="#f2cf6b"/><path d="M111 156h16v7h-16z" fill="#a8602c"/><circle cx="136" cy="151" r="4.500" fill="#d9583c"/><path d="M129 158q7 -4 13 0q-4 6 -13 5z" fill="${GR[0]}"/>
    ${card(166, 16, 146, 176, `<path d="M166 22Q166 16 172 16H306Q312 16 312 22V30H166Z" fill="${PK[0]}"/>${num(182, 52, 1)}${num(182, 88, 2)}${num(182, 124, 3)}${T(198, 56.500, 'げんりょうじゅし', 13, '', 'start')}${T(198, 92.500, 'たいねつおんど', 13, '', 'start')}${T(198, 121, 'とりあつかいの', 13, '', 'start')}${T(198, 138, 'ちゅうい', 13, '', 'start')}<path d="M176 152H302" stroke="#d3c6a8" stroke-width="2" stroke-dasharray="4 4"/>${T(239, 174, '＋ かいしゃの なまえ', 12.5)}`)}
    ${T(160, 219, 'コップや おさらには 3つの ことを かく', 13)}`);

  add('mc-l-resin', '320 224', 'メラミンとホルムアルデヒドをおもにつないだじゅしなら、「メラミンじゅし」とかく', `
    ${bg(224, '#dcd6e4')}<path d="M0 134H320V224H0Z" fill="#a68fb4"/><path d="M0 134H320V139H0Z" fill="#c6b6d0"/>
    ${lens(52, 74, 42, 'mc-l-resin-a', '#f7f0df', mela(52, 78, 1))}${T(108, 81, '＋', 20, '', 'middle', 700)}${lens(148, 74, 28, 'mc-l-resin-b', '#f7f0df', formal(143, 74, 1.5))}${arrow(200, 76, 90, 12, '#e8863f', 8)}
    <g transform="translate(260 78)"><circle cx="3" cy="6" r="55" fill="#2a2924" opacity=".14"/><circle r="55" fill="${PK[1]}"/><path d="M-34 43A55 55 0 0 0 43 -34Q46 15 14 37Q-10 51 -34 43Z" fill="${PK[2]}"/><circle r="47" fill="#f3cdd0"/><path d="M-48 -14Q-43 -34 -26 -43" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>${T(260, 74, 'メラミン', 17, '#8f3a48', 'middle', 700)}${T(260, 96, 'じゅし', 17, '#8f3a48', 'middle', 700)}
    ${shadow(52, 166, 34, 4)}${pile(52, 164, 28, 24)}${shadow(148, 168, 20, 4)}<path d="M141 138H155V146L164 162Q165 168 160 168H136Q131 168 132 162L141 146Z" fill="#e1f0f3"/><path d="M137 154H159L164 162Q165 168 160 168H136Q131 168 132 162Z" fill="#a9d3e4"/>${shadow(260, 168, 34, 4)}${bowl(236, 167, 0.55, YL)}${cup(278, 167, 0.55, PK)}
    ${T(52, 192, 'メラミン', 13, '#fff')}${T(146, 192, 'ホルムアルデヒド', 12, '#fff')}${T(262, 192, 'ひょうじの ことば', 12, '#fff')}${T(160, 214, 'おもに この 2つを つないだ じゅし', 13, '#fff')}`);

  add('mc-l-micro', '320 224', 'でんしレンジでつかえないものは、「でんしレンジでつかえない」とかく', `
    ${bg(224, '#f1dfc0')}${[34, 68, 102, 136].map(y => `<path d="M0 ${y}H320" stroke="#f8ebd3" stroke-width="2"/>`).join('')}${[40, 80, 120, 160, 200, 240, 280].map(x => `<path d="M${x} 0V160" stroke="#f8ebd3" stroke-width="2"/>`).join('')}<path d="M0 156H320V224H0Z" fill="#b98d5f"/><path d="M0 156H320V162H0Z" fill="#d6b184"/>
    ${shadow(98, 168, 90, 6)}<path d="M24 160h14v8H24zM156 160h14v8h-14z" fill="${S.k}"/><rect x="10" y="48" width="176" height="114" rx="9" fill="#dfe3e2"/><path d="M174 48H177Q186 48 186 57V153Q186 162 177 162H174Z" fill="#b3bcbd"/><rect x="18" y="58" width="116" height="94" rx="6" fill="#4a5357"/><rect x="26" y="66" width="100" height="78" rx="4" fill="#7b8a8e"/><path d="M26 126H126V140Q126 144 122 144H30Q26 144 26 140Z" fill="#5f6d72"/><ellipse cx="76" cy="132" rx="38" ry="6" fill="#cfe0e4"/><path d="M34 74L58 70L42 110L34 112Z" fill="${WHITE}" opacity=".25"/><rect x="138" y="74" width="5" height="62" rx="2.500" fill="#99a4a6"/><rect x="149" y="62" width="24" height="12" rx="2" fill="#3f5a4c"/><circle cx="161" cy="94" r="9" fill="#99a4a6"/><path d="M161 94V87" stroke="${WHITE}" stroke-width="2.500"/><circle cx="161" cy="122" r="9" fill="#99a4a6"/><path d="M161 122l5 -5" stroke="${WHITE}" stroke-width="2.500"/>
    ${cross(76, 104, 21)}<path d="M226 96L212 122L252 122L266 96Z" fill="${WHITE}" opacity=".5"/>
    ${shadow(222, 198, 40, 6)}${cup(218, 196, 1.65)}
    ${card(198, 42, 114, 58, `${T(255, 67, 'でんしレンジ', 14)}${T(255, 88, 'つかえません', 14, RD, 'middle', 700)}`)}
    ${T(98, 200, 'つかえない ものは', 13)}${T(98, 217, 'そう かく', 13)}`);

  add('mc-l-jis', '320 230', 'たいねつおんどは、ジスのプラスチックしょっきのきかくのためしかたでしらべる', `
    ${bg(230, '#d3e0e2')}<path d="M0 176H320V230H0Z" fill="#a9b9b4"/><path d="M0 176H320V181H0Z" fill="#c9d5d1"/>
    ${shadow(70, 186, 54, 6)}<path d="M22 44H116Q122 44 122 50V178Q122 184 116 184H22Z" fill="#43698a"/><path d="M28 176H118V181H28Z" fill="${WHITE}"/><path d="M14 44H110Q116 44 116 50V170Q116 176 110 176H22Q16 176 16 180L14 176Z" fill="#6f9cbf"/><path d="M14 44H24V176H22Q22 184 28 184Q14 184 14 176Z" fill="#5583a6"/><rect x="32" y="60" width="76" height="70" rx="3" fill="#fbf3e1"/>${T(70, 82, 'ジス', 17, '', 'middle', 700)}${T(70, 103, 'プラスチック', 11.5)}${T(70, 120, 'しょっき', 12)}${cup(68, 166, 0.55, WT)}
    ${arrow(150, 112, 90, 14, '#e8863f', 8)}
    ${shadow(236, 186, 74, 6)}<rect x="162" y="36" width="148" height="148" rx="8" fill="#6f918b"/><path d="M296 36H302Q310 36 310 44V176Q310 184 302 184H296Z" fill="#54736e"/><rect x="172" y="62" width="112" height="112" rx="5" fill="#46403a"/><rect x="177" y="67" width="102" height="102" rx="3" fill="#f9d6a4"/><path d="M177 148H279" stroke="${S.d}" stroke-width="4"/>${[190, 268].map(x => heat(x, 132, 0.95)).join('')}<path d="M184 162h12l5 -6l8 9l8 -9l8 9l8 -9l8 9l8 -9l8 9l5 -3h12" stroke="#d9583c" stroke-width="3" fill="none"/>${cup(226, 147, 1.15)}
    <rect x="176" y="43" width="58" height="14" rx="3" fill="#dcebee"/>${`<path d="M182 50h22" stroke="#d9583c" stroke-width="4" stroke-linecap="round"/><path d="M206 50h22" stroke="#b9cbd0" stroke-width="4" stroke-linecap="round"/>`}<circle cx="252" cy="50" r="6" fill="${GOLD}"/><circle cx="272" cy="50" r="6" fill="${S.l}"/>
    ${T(70, 209, 'きかくの とおりに', 13)}${T(236, 209, 'あたためて ためす', 13)}${tag(160, 18, 'たいねつおんどの しらべかた', null, null, 12)}`);

  add('mc-l-steps', '320 236', '50どからはじめて、10どずつおんどをあげてためす', `
    ${bg(236, '#dfe6dc')}<rect y="198" width="320" height="38" fill="#c3b089"/>
    ${[50, 60, 70, 80, 90, 100, 110, 120, 130].map((d, i) => { const x = 16 + i * 32, c = ['#f3d08a', '#f1c47c', '#efb870', '#ecab66', '#e99d5d', '#e58e55', '#e07e4d', '#da6d46', '#c9503c'][i]; return `<rect x="${x}" y="${198 - d}" width="32" height="${d}" fill="${c}"/><rect x="${x}" y="${198 - d}" width="32" height="4" fill="#fff" opacity=".4"/><rect x="${x + 29}" y="${198 - d}" width="3" height="${d}" fill="#2a2924" opacity=".1"/>${T(x + 15.5, 190, d, 13, i > 5 ? '#fff' : '', 'middle', 700)}`; }).join('')}
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => cup(30 + i * 32, 149 - i * 10, 0.5)).join('')}${[[4, 1], [5, 1], [6, 2], [7, 2], [8, 2]].map(([i, n]) => n === 1 ? heat(30 + i * 32, 118 - i * 10, 0.5) : heat(25 + i * 32, 118 - i * 10, 0.5) + heat(35 + i * 32, 118 - i * 10, 0.5)).join('')}
    <path d="M22 104L124 72" stroke="#a8602c" stroke-width="4" stroke-linecap="round"/><path d="M136 68L122 65L126 78Z" fill="#a8602c"/>${tag(74, 46, '10どずつ あげる', null, null, 13)}
    ${tag(74, 22, '50どから はじめ', null, null, 13)}${T(160, 222, 'すこしずつ あつく して ためす（ど）', 13)}`);
})();
