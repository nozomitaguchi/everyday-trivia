// 場面の図：おうちのなか その6（きほんの図）
(() => {
  const { INK, WHITE, T, tag, arrow, room, shadow, sun, plant, person, add } = window.AHA_SCENE;
  // ---------- とけい ----------
  {
    const cx = 160, cy = 102, P = (a, r) => [cx + Math.sin(a * Math.PI / 180) * r, cy - Math.cos(a * Math.PI / 180) * r].map(v => v.toFixed(1)).join(' ');
    let t1 = '', t5 = '', nums = '';
    for (let i = 0; i < 60; i++) { const d = `M${P(i * 6, 74)}L${P(i * 6, i % 5 ? 70 : 66)}`; if (i % 5) t1 += d; else t5 += d; }
    for (let i = 1; i <= 12; i++) { const [x, y] = P(i * 30, 55).split(' ').map(Number); nums += T(x, (y + 5.4).toFixed(1), i, 15.5, '', 'middle', 700); }
    add('clock-basics', '320 252', 'とけいは、じこくを しり、じかんを はかる どうぐ。もじばんには 12までの すうじが ならぶ', `
      ${room(252, 214, '#cfe0d3')}
      <rect x="6" y="34" width="54" height="76" rx="4" fill="${WHITE}"/><rect x="11" y="39" width="44" height="66" fill="#a9d3e6"/>${sun(40, 58, 8)}<path d="M11 92Q30 80 55 90V105H11Z" fill="#79a975"/><path d="M33 39V105M11 72H55" stroke="${WHITE}" stroke-width="3"/>
      <circle cx="166" cy="110" r="88" fill="#2a2924" opacity=".13"/>
      <circle cx="${cx}" cy="${cy}" r="88" fill="#a87c52"/><path d="M${P(-100, 84)}A84 84 0 0 1 ${P(20, 84)}" stroke="#d3a878" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${P(80, 84)}A84 84 0 0 1 ${P(200, 84)}" stroke="#865e3a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="79" fill="#e3dccb"/><circle cx="161" cy="104" r="77" fill="${WHITE}"/>
      <path d="${t1}" stroke="#8a857a" stroke-width="1.400" stroke-linecap="round"/><path d="${t5}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${nums}
      <g transform="translate(2 3)" opacity=".16" stroke="#2a2924" stroke-linecap="round"><path d="M${cx} ${cy}L${P(303.7, 38)}" stroke-width="7"/><path d="M${cx} ${cy}L${P(44.8, 62)}" stroke-width="5"/></g>
      <path d="M${P(123.7, 9)}L${P(303.7, 38)}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M${P(224.8, 11)}L${P(44.8, 62)}" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/><path d="M${P(348, 16)}L${P(168, 66)}" stroke="#c9634e" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="#c9634e"/><circle cx="${cx - 1}" cy="${cy - 1}" r="1.800" fill="#e9a598"/>
      <rect x="8" y="196" width="94" height="8" rx="2" fill="#b98d61"/><path d="M14 204H22V240H14ZM88 204H96V240H88Z" fill="#94694a"/>${plant(30, 196)}<rect x="48" y="172" width="8" height="24" fill="#c9634e"/><rect x="56" y="176" width="7" height="20" fill="#6a98bd"/><rect x="63" y="170" width="9" height="26" fill="#e5b844"/><path d="M75 196L82 174L88 176L82 196Z" fill="#5f9f7f"/>
      ${shadow(276, 244, 24, 4)}${person(276, 244, 1.75, { long: true, hair: '#6b4a35', top: '#e5b844', bottom: '#6a98bd', arm: '<path d="M6 -21.500L8.600 -13.500M-6 -21.500L-15 -28" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M-16 -28.800L-19 -31" stroke="#f3cfae" stroke-width="2.600" stroke-linecap="round"/>' })}`);
  }

  // ---------- かんでんち ----------
  {
    const B = 172;
    const cell = (x, w, h) => {
      const l = x - w / 2, t = B - h, nw = w * 0.36, band = h * 0.24, id = `battery-basics-${w}`;
      return `<ellipse cx="${x + 4}" cy="${B + 1}" rx="${w / 2 + 5}" ry="4" fill="#2a2924" opacity=".2"/><path d="M${x - nw / 2} ${t - 4}Q${x - nw / 2} ${t - 7} ${x - nw / 2 + 2} ${t - 7}H${x + nw / 2 - 2}Q${x + nw / 2} ${t - 7} ${x + nw / 2} ${t - 4}V${t + 2}H${x - nw / 2}Z" fill="#cfd9dc"/><path d="M${x + nw * 0.15} ${t - 7}H${x + nw / 2 - 2}Q${x + nw / 2} ${t - 7} ${x + nw / 2} ${t - 4}V${t + 2}H${x + nw * 0.15}Z" fill="#93a1a7"/>
      <clipPath id="${id}"><rect x="${l}" y="${t}" width="${w}" height="${h}" rx="4"/></clipPath><g clip-path="url(#${id})"><rect x="${l}" y="${t}" width="${w}" height="${h}" fill="#4f9478"/><rect x="${l}" y="${t}" width="${w}" height="${band}" fill="#e5b844"/><rect x="${l}" y="${t + band}" width="${w}" height="2" fill="${WHITE}"/><rect x="${l}" y="${B - 5}" width="${w}" height="5" fill="#cfd9dc"/><rect x="${l + w * 0.72}" y="${t}" width="${w * 0.28}" height="${h}" fill="#2a2924" opacity=".2"/><rect x="${l + w * 0.14}" y="${t}" width="${w * 0.14}" height="${h}" fill="#fff" opacity=".35"/></g>
      <path d="M${x - Math.min(6, w * 0.2)} ${t + band / 2}H${x + Math.min(6, w * 0.2)}M${x} ${t + band / 2 - Math.min(6, w * 0.2)}V${t + band / 2 + Math.min(6, w * 0.2)}" stroke="${INK}" stroke-width="${w > 30 ? 3 : 2}" stroke-linecap="round"/>`;
    };
    const C = [[42, 54.7, 98.4, 'たんいち'], [109, 41.9, 80, 'たんに'], [168, 23.2, 80.8, 'たんさん'], [229, 16.8, 71.2, 'たんよん'], [287, 19.2, 48.3, 'たんご']];
    add('battery-basics', '320 240', 'かんでんちの なかま。ふとい たんいちから ほそい たんごまで ならんで いる。どれも 1.5ボルト', `
      <rect width="320" height="240" fill="#f3e6d6"/><rect y="0" width="320" height="8" fill="#94694a"/><rect y="50" width="320" height="8" fill="#c49a6c"/><rect y="58" width="320" height="5" fill="#94694a"/><path d="M0 63H320V72Q160 78 0 72Z" fill="#dcc9b0"/>
      <path d="M0 8H320V14H0Z" fill="#dcc9b0"/>
      <rect x="20" y="22" width="14" height="28" rx="3" fill="#4a4f52" transform="rotate(0)"/><circle cx="27" cy="28" r="2.200" fill="#c9634e"/>${[34, 39, 44].map(y => `<circle cx="24" cy="${y}" r="1.400" fill="#cfd9dc"/><circle cx="30" cy="${y}" r="1.400" fill="#cfd9dc"/>`).join('')}
      <path d="M62 50L65 46M94 50L91 46" stroke="#865e3a" stroke-width="3.500" stroke-linecap="round"/><circle cx="78" cy="33" r="16" fill="#6a98bd"/><circle cx="78" cy="33" r="12.500" fill="${WHITE}"/><path d="M78 25V33L84 36" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M212 44V37Q212 33 217 33L225 24H246L254 33Q263 34 263 40V44Z" fill="#c9634e"/><path d="M212 40H263V44H212Z" fill="#a84c39"/><path d="M222 33L227 27H234V33ZM237 27H245L250 33H237Z" fill="#cde2e8"/><circle cx="224" cy="44" r="6" fill="#3a3f42"/><circle cx="251" cy="44" r="6" fill="#3a3f42"/><circle cx="224" cy="44" r="2.200" fill="#cfd9dc"/><circle cx="251" cy="44" r="2.200" fill="#cfd9dc"/>
      <path d="M0 ${B - 6}H320V${B + 12}H0Z" fill="#d8b588"/><rect y="${B + 12}" width="320" height="60" fill="#b98d61"/><rect y="${B + 12}" width="320" height="4" fill="#94694a"/>
      ${C.map(([x, w, h]) => cell(x, w, h)).join('')}
      ${C.map(([x, , , s]) => T(x, 203, s, 12.5, WHITE)).join('')}
      ${tag(160, 223, 'どれも 1.5ボルト', null, null, 13)}`);
  }

  // ---------- ストロー ----------
  {
    // まっすぐな くだ。(0,0) が下の口、上へ l
    const tube = (id, x, y, rot, l, c, li, d, stripe) => {
      let st = ''; if (stripe) for (let i = -1; i < l / 22 + 1; i++) st += `<path d="M-11 ${-i * 22}L11 ${-i * 22 - 14}V${-i * 22 - 23}L-11 ${-i * 22 - 9}Z" fill="${stripe}"/>`;
      return `<g transform="translate(${x} ${y}) rotate(${rot})"><clipPath id="${id}"><path d="M-10 0V${-l}H10V0A10 3.500 0 0 1 -10 0Z"/></clipPath><g clip-path="url(#${id})"><rect x="-11" y="${-l}" width="22" height="${l + 5}" fill="${c}"/>${st}<rect x="-7" y="${-l}" width="4" height="${l + 5}" fill="${li}" opacity=".75"/><rect x="4" y="${-l}" width="7" height="${l + 5}" fill="${d}" opacity=".5"/></g><ellipse cy="${-l}" rx="10" ry="4.800" fill="${li}"/><ellipse cy="${-l}" rx="7.600" ry="3.300" fill="#5b4636"/><path d="M-7 ${-l + 1}Q0 ${-l + 5} 7 ${-l + 1}Q0 ${-l + 2} -7 ${-l + 1}Z" fill="${d}"/></g>`;
    };
    const glass = (x, juice, dk, inner) => `${shadow(x + 6, 212, 44, 6)}<path d="M${x - 38} 112H${x + 38}L${x + 30} 208Q${x + 29} 213 ${x + 24} 213H${x - 24}Q${x - 29} 213 ${x - 30} 208Z" fill="#eef7f8" opacity=".75"/>${inner}<path d="M${x - 35.5} 136H${x + 35.5}L${x + 29} 205Q${x + 28.5} 209 ${x + 24} 209H${x - 24}Q${x - 28.5} 209 ${x - 29} 205Z" fill="${juice}" opacity=".78"/><ellipse cx="${x}" cy="136" rx="35.500" ry="5" fill="${dk}" opacity=".55"/><path d="M${x + 22} 142H${x + 35}L${x + 29} 205Q${x + 28.5} 209 ${x + 24} 209H${x + 16}Z" fill="${dk}" opacity=".35"/><ellipse cx="${x}" cy="112" rx="38" ry="5.500" fill="none" stroke="#fffdf8" stroke-width="2.500"/><path d="M${x - 29} 124L${x - 23} 196" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`;
    add('straw-basics', '320 244', 'ストローは なかが からっぽの ほそい くだ。プラスチックの ストローと、かみの ストローが ある', `
      <rect width="320" height="244" fill="#bfe0dc"/><path d="M0 0H320V26q-16 14 -32 0q-16 14 -32 0q-16 14 -32 0q-16 14 -32 0q-16 14 -32 0q-16 14 -32 0q-16 14 -32 0q-16 14 -32 0q-16 14 -32 0q-16 14 -32 0Z" fill="#fffaf0"/>${[0, 2, 4, 6, 8].map(i => `<path d="M${i * 32} 0H${i * 32 + 32}V26q-16 14 -32 0Z" fill="#e58f86"/>`).join('')}
      <rect y="176" width="320" height="68" fill="#d8b588"/><rect y="176" width="320" height="4" fill="#ecd3ae"/><path d="M0 220H320" stroke="#c49a6c" stroke-width="2"/>
      ${glass(84, '#f0a552', '#c97f3e', tube('straw-basics-a', 72, 205, 14, 146, '#e8899a', '#fbdde2', '#b95a6d'))}
      ${glass(228, '#a9c96b', '#6f9a3c', tube('straw-basics-b', 240, 205, -14, 146, '#fffaf0', '#ffffff', '#b9ae98', '#6a98bd'))}
      ${tag(160, 48, 'なかは からっぽ', null, null, 13)}<g class="lb"><path d="M134 57L110 62.500M182 57L203 62.500" stroke="${INK}" stroke-width="1.300"/><circle cx="108" cy="63.300" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="205" cy="63.300" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
      ${tag(46, 90, 'プラスチック', 93, 100)}${tag(272, 90, 'かみ', 219, 100)}`);
  }

  // ---------- こおり ----------
  {
    const mol = (x, y, k = 1) => `<use href="#ice-basics-m" transform="translate(${x} ${y})${k === 1 ? '' : ` scale(${k})`}"/>`;
    const W = [[47, 53, 20], [80, 40, -60], [107, 63, 140], [41, 84, 200], [71, 76, 80], [98, 94, -20], [60, 108, 160], [84, 117, 30], [118, 88, 260]];
    // はちの巣のように 6つずつ つながる
    const a = 21, pts = [], hx = a * Math.sqrt(3), O = [238, 78];
    for (let i = -3; i < 4; i++) for (let j = -3; j < 4; j++) for (const o of [0, a]) { const x = O[0] + hx * (i + j / 2), y = O[1] + 1.5 * a * j + o - a / 2; if (Math.hypot(x - 238, y - 78) < 64) pts.push([+x.toFixed(1), +y.toFixed(1)]); }
    let bond = ''; pts.forEach((p, i) => pts.forEach((q, j) => { if (j > i && Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1]) - a) < 1) bond += `M${p.map(Math.round)}L${q.map(Math.round)}`; }));
    const lens = (x, y) => `<circle cx="${x + 3}" cy="${y + 4}" r="58" fill="#2a2924" opacity=".12"/>`;
    add('ice-basics', '320 256', 'みずを ひやすと、ばらばらに うごいて いた みずの つぶが ゆっくりに なり、0どで てを つないで ならぶ。これが こおり', `
      <defs><g id="ice-basics-m"><circle r="8" fill="#4f7fa8"/><circle cx="-1" cy="-1.100" r="6.700" fill="#6a98bd"/><circle cx="-2.800" cy="-3.400" r="2.200" fill="#cde2e8"/><circle cx="-2.400" cy=".8" r="1" fill="#3a3833"/><circle cx="2.400" cy=".8" r="1" fill="#3a3833"/></g><path id="ice-basics-v" d="M-11 -4Q-15 0 -11 4M-15 -5.500Q-20 0 -15 5.500" stroke="#e09d62" stroke-width="1.800" fill="none" stroke-linecap="round"/><clipPath id="ice-basics-b"><circle cx="238" cy="78" r="56"/></clipPath></defs>
      <rect width="320" height="256" fill="#f3e6d6"/><path d="M160 0H320V256H160Z" fill="#d6e6ee"/><rect y="212" width="160" height="44" fill="#d8b588"/><rect y="212" width="160" height="4" fill="#ecd3ae"/><rect x="160" y="212" width="160" height="44" fill="#a9c4d2"/><rect x="160" y="212" width="160" height="4" fill="#eef7fa"/>
      ${[[176, 30], [304, 22], [306, 150], [178, 158], [300, 190]].map(([x, y]) => `<path d="M${x - 5} ${y}h10M${x - 2.5} ${y - 4.3}l5 8.600M${x + 2.5} ${y - 4.3}l-5 8.600" stroke="#fff" stroke-width="1.600" stroke-linecap="round"/>`).join('')}
      ${shadow(80, 230, 32, 5)}<path d="M52 166H108L102 224Q101 230 96 230H64Q59 230 58 224Z" fill="#eef7f8"/><path d="M54 180H106L101.500 222Q101 226.500 96 226.500H64Q59 226.500 58.500 222Z" fill="#8dc3dc"/><path d="M96 180H106L101.500 222Q101 226.500 96 226.500H88Z" fill="#6aa9c8"/><ellipse cx="80" cy="180" rx="26" ry="4" fill="#bfe0ec"/><ellipse cx="80" cy="166" rx="28" ry="4" fill="none" stroke="#fff" stroke-width="2"/><path d="M61 188L64 218" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      ${shadow(240, 230, 38, 5)}<path d="M208 188L240 176L274 188L242 201Z" fill="#f3fbfd"/><path d="M208 188L242 201V232L210 219Z" fill="#c3e2ee"/><path d="M274 188L242 201V232L272 219Z" fill="#93c3d8"/><path d="M216 196L226 200V212" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M226 187L240 182" stroke="#d3ebf3" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 118L78 202L112 118Z" fill="#fffdf8" opacity=".55"/><path d="M204 118L238 200L272 118Z" fill="#fffdf8" opacity=".6"/>
      ${lens(78, 78)}<circle cx="78" cy="78" r="58" fill="${WHITE}"/><circle cx="78" cy="78" r="54" fill="#cfe8f1"/>
      ${W.map(([x, y, r]) => `<use href="#ice-basics-v" transform="translate(${x} ${y}) rotate(${r})"/>${mol(x, y)}`).join('')}
      ${lens(238, 78)}<circle cx="238" cy="78" r="58" fill="${WHITE}"/><circle cx="238" cy="78" r="54" fill="#eaf5f9"/>
      <g clip-path="url(#ice-basics-b)"><path d="${bond}" stroke="#8dbbd3" stroke-width="5" stroke-linecap="round"/>${pts.map(p => mol(p[0], p[1], 0.9)).join('')}</g><circle cx="238" cy="78" r="56" fill="none" stroke="${WHITE}" stroke-width="4"/>
      ${arrow(175, 84, 90, 24, '#4f7fa8', 9)}${tag(158, 62, '0ど', null, null, 14)}
      ${tag(78, 150, 'ばらばら')}${tag(238, 150, 'てを つなぐ')}${T(78, 248, 'みず', 14)}${T(240, 248, 'こおり', 14)}`);
  }

  // ---------- きゅうばん ----------
  {
    const P = '#e58f9b', PL = '#f6c3ca', PD = '#bd6473';
    const lab = (x, y, s) => tag(x, y, s, null, null, 12);
    add('suction-cup-basics', '320 280', 'いろいろな きゅうばん。おふろの フック、すいそうの キスゴム、ガラスを はこぶ どうぐ、こうじょうの ロボットの て。どれも なかの くうきを うすく して くっつく', `
      <defs>${[[0, 0], [162, 0], [0, 142], [162, 142]].map(([x, y], i) => `<clipPath id="suction-cup-basics-${i}"><rect x="${x}" y="${y}" width="158" height="138"/></clipPath>`).join('')}</defs>
      <rect width="320" height="280" fill="${WHITE}"/>
      <g clip-path="url(#suction-cup-basics-0)"><rect width="158" height="138" fill="#dff0ee"/><rect width="40" height="138" fill="#9fc6cf"/><path d="M0 30H40M0 76H40M0 122H40" stroke="#c9e2e6" stroke-width="3"/><rect x="36" width="4" height="138" fill="#e9f5f6"/>
        <path d="M88 50Q104 50 104 62Q104 74 92 74Q84 74 84 66" stroke="#8d9ca4" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M82 72Q92 76 104 71L122 112H72Z" fill="#e5b844"/><path d="M96 74L104 71L122 112H106Z" fill="#c99a2f"/><path d="M75 102H118" stroke="${WHITE}" stroke-width="4"/>
        <rect x="58" y="42" width="24" height="14" fill="${PD}"/><circle cx="87" cy="49" r="11" fill="${P}"/><circle cx="84" cy="45" r="4" fill="${PL}"/><path d="M40 16Q48 18 56 30Q68 38 68 49T56 68Q48 80 40 82Z" fill="${P}"/><path d="M40 16Q48 18 56 30Q62 34 65 40Q52 36 40 28Z" fill="${PL}"/><path d="M40 27Q56 34 56 49T40 71Z" fill="#fff6f2"/><path d="M40 27Q56 34 56 49T40 71" stroke="${PD}" stroke-width="1.500" fill="none"/><circle cx="46" cy="43" r="1.500" fill="#6a98bd"/><circle cx="48" cy="57" r="1.500" fill="#6a98bd"/></g>
      <g clip-path="url(#suction-cup-basics-1)"><rect x="162" width="158" height="138" fill="#e9dcc4"/><rect x="172" y="10" width="138" height="104" rx="4" fill="#dcebee"/><rect x="176" y="22" width="130" height="88" fill="#8cc4d8"/><path d="M176 22q16 5 32 0t32 0t32 0t34 0V28H176Z" fill="#c3e4ee"/><path d="M176 98Q220 90 306 98V110H176Z" fill="#dcc494"/>
        <path d="M286 98q-8 -14 0 -26q8 -12 0 -24M294 98q6 -12 0 -22" stroke="#5f9f7f" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M205 30V8" stroke="#4a4f52" stroke-width="2.500"/><rect x="198" y="30" width="14" height="62" rx="6" fill="#4a4f52"/><rect x="201" y="36" width="4" height="50" rx="2" fill="#7a858a"/><path d="M196 48H214V54H196ZM196 74H214V80H196Z" fill="${PD}"/>
        ${[51, 77].map(y => `<circle cx="222" cy="${y}" r="10" fill="${P}"/><circle cx="222" cy="${y}" r="7" fill="${PL}"/><circle cx="222" cy="${y}" r="3.400" fill="${PD}"/>`).join('')}
        <path d="M268 58L280 50V68Z" fill="#c97f3e"/><path d="M242 59Q254 46 272 58Q256 72 242 59Z" fill="#e8934a"/><path d="M252 52Q262 50 268 56Q256 56 248 57Z" fill="#f6bd85"/><circle cx="248.500" cy="58" r="1.600" fill="${INK}"/><circle cx="238" cy="46" r="2.200" fill="#e6f4f8"/><circle cx="242" cy="38" r="1.600" fill="#e6f4f8"/>
        <path d="M180 30V92" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/><rect x="172" y="8" width="138" height="5" rx="2" fill="#6f7f88"/></g>
      <g clip-path="url(#suction-cup-basics-2)"><rect y="142" width="158" height="138" fill="#c9dcea"/><path d="M0 166H28V244H0ZM130 156H158V244H130Z" fill="#a9c1d2"/><path d="M6 176h7v8h-7zM17 176h7v8h-7zM6 194h7v8h-7zM136 170h7v8h-7zM147 170h7v8h-7zM136 190h7v8h-7zM147 190h7v8h-7z" fill="#e3eef5"/><rect y="244" width="158" height="36" fill="#b9b3a4"/>
        ${person(79, 254, 2.4, { top: '#4f6f8c', bottom: '#5a5f70', arm: '<path d="M-6 -21.500L-13 -17.500L-11 -14.500M6 -21.500L13 -17.500L11 -14.500" stroke="#4f6f8c" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}<path d="M58 165Q58 150 79 150T100 165Z" fill="#e5b844"/><rect x="54" y="162" width="50" height="5" rx="2.500" fill="#c99a2f"/>
        ${[53, 105].map(x => `<rect x="${x - 4}" y="203" width="8" height="33" rx="4" fill="#4a4f52"/><circle cx="${x}" cy="219" r="5.500" fill="#f3cfae"/>`).join('')}
        <path d="M20 192H138V248H20Z" fill="#d9f0f5" opacity=".62"/><path d="M20 192H138V248H20Z" fill="none" stroke="#7fb2c6" stroke-width="2.500"/><path d="M30 240L62 198M40 242L58 218" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
        ${[53, 105].map(x => [206, 232].map(y => `<circle cx="${x}" cy="${y}" r="10.500" fill="${PD}"/><circle cx="${x}" cy="${y}" r="9.500" fill="${P}"/><path d="M${x - 7} ${y}A7 7 0 0 1 ${x + 2} ${y - 6.7}" stroke="${PL}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="5" fill="#fff6f2"/><circle cx="${x + 1}" cy="${y + 1}" r="1.200" fill="#6a98bd"/>`).join('')).join('')}</g>
      <g clip-path="url(#suction-cup-basics-3)"><rect x="162" y="142" width="158" height="138" fill="#ece2d0"/><rect x="162" y="246" width="158" height="34" fill="#6f7f88"/><rect x="162" y="246" width="158" height="6" fill="#4a4f52"/>${[176, 204, 232, 260, 288, 316].map(x => `<circle cx="${x}" cy="262" r="6" fill="#93a1a7"/>`).join('')}
        <path d="M306 246V176" stroke="#c97f3e" stroke-width="20"/><path d="M301 246V178" stroke="#e8a765" stroke-width="7"/><path d="M306 172L238 160" stroke="#c97f3e" stroke-width="17" stroke-linecap="round"/><path d="M304 168L238 156" stroke="#e8a765" stroke-width="7" stroke-linecap="round"/><circle cx="306" cy="172" r="11" fill="#4a4f52"/><circle cx="306" cy="172" r="4.500" fill="#cfd9dc"/>
        <rect x="231" y="160" width="14" height="24" fill="#8d9ca4"/><rect x="231" y="160" width="5" height="24" fill="#cfd9dc"/><circle cx="238" cy="160" r="9" fill="#4a4f52"/><circle cx="238" cy="160" r="3.500" fill="#cfd9dc"/>
        <path d="M229 183H247L264 203H212Z" fill="${P}"/><path d="M229 183H235L222 203H212Z" fill="${PL}"/><path d="M247 183L264 203H254L242 183Z" fill="${PD}"/><path d="M221 203Q238 189 255 203Z" fill="#fff6f2"/><circle cx="233" cy="199.500" r="1.400" fill="#6a98bd"/><circle cx="243" cy="199.500" r="1.400" fill="#6a98bd"/>
        <rect x="204" y="203" width="68" height="34" fill="#cfa06c"/><rect x="204" y="203" width="68" height="5" fill="#e6c193"/><rect x="260" y="203" width="12" height="34" fill="#b0835a"/><rect x="232" y="203" width="12" height="34" fill="#e6d3b3"/>${arrow(190, 206, 0, 24, '#6a98bd', 7)}</g>
      ${lab(84, 126, 'おふろの フック')}${lab(241, 126, 'すいそうの キスゴム')}${lab(79, 268, 'ガラスを はこぶ')}${lab(241, 268, 'こうじょうの ロボット')}`);
  }

  // ---------- セロハンテープ ----------
  add('tape-basics', '320 264', 'セロハンテープは、きのパルプからつくったすきとおったおびに、ゴムのきのねばねばをぬって、かみのしんにまいたもの', `
      <rect width="320" height="264" fill="#cfe6ea"/><path d="M0 74Q70 56 150 72T320 66V190H0Z" fill="#a5c99c"/><path d="M0 104Q90 92 180 102T320 98V190H0Z" fill="#8bb884"/>
      <path d="M0 176H320V264H0Z" fill="#d8b588"/><path d="M0 176H320V180H0Z" fill="#ecd3ae"/><path d="M0 214H320" stroke="#c49a6c" stroke-width="2"/>
      <path d="M36 122L39 70H49L52 122Z" fill="#8a6449"/><path d="M45 70H49L52 122H45Z" fill="#6f4c35"/><path d="M44 8L70 50H60L76 82H12L28 50H18Z" fill="#4f8f68"/><path d="M44 8L18 50H28L12 82H38Q42 40 44 8Z" fill="#68a880"/>
      <path d="M110 122Q114 96 111 62H127Q125 96 130 122Z" fill="#a98a72"/><path d="M121 62H127Q125 96 130 122H121Z" fill="#866a55"/><path d="M119 12C98 6 88 28 96 40C88 56 106 70 119 64C134 70 150 56 143 40C150 24 138 6 119 12Z" fill="#5f9f5f"/><path d="M119 12C98 6 88 28 96 40C90 52 100 62 108 62C100 40 108 22 119 12Z" fill="#7cb878"/>
      <path d="M112 88L125 96" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/><path d="M124 96V104" stroke="#fffdf8" stroke-width="2.500" stroke-linecap="round"/><path d="M117 105H132L130 116H119Z" fill="#4a4f52"/><ellipse cx="124.500" cy="105" rx="7.500" ry="2.200" fill="#fffdf8"/>
      ${shadow(206, 216, 76, 7)}
      <circle cx="212" cy="146" r="68" fill="#b9a878" opacity=".45"/>
      <path d="M137.500 146a68 68 0 1 0 136 0a68 68 0 1 0 -136 0ZM165.500 146a40 40 0 1 1 80 0a40 40 0 1 1 -80 0Z" fill="#ecdca6" fill-rule="evenodd"/>
      <path d="M205.500 78A68 68 0 0 1 251 197L232 176A40 40 0 0 0 205.500 106Z" fill="#dcc786" opacity=".7"/><g fill="none" stroke="#cdb673" stroke-width="1.200" opacity=".8"><circle cx="205.500" cy="146" r="63"/><circle cx="205.500" cy="146" r="57"/><circle cx="205.500" cy="146" r="51"/><circle cx="205.500" cy="146" r="46"/></g>
      <path d="M146 128A62 62 0 0 1 184 88" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/><path d="M262 172A62 62 0 0 1 244 194" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M165.500 146a40 40 0 1 0 80 0a40 40 0 1 0 -80 0ZM174.500 146a31 31 0 1 1 62 0a31 31 0 1 1 -62 0Z" fill="#c79a6a" fill-rule="evenodd"/><path d="M170 146A35.500 35.500 0 0 1 206 110.500" stroke="#e3c096" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M200 213.800Q250 216 306 226L304 231L309 236L305 241Q246 226 196 213.500Z" fill="#f3e6b4" opacity=".92"/><path d="M212 215Q258 219 302 229" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".9"/>
      ${[[226, 217.500], [244, 219.500], [262, 222], [280, 225.500], [293, 229]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.800" fill="#c99a2f"/>`).join('')}
      <path d="M44 146Q46 164 112 162" stroke="#e09d62" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M106 146Q104 162 112 162" stroke="#e09d62" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M129 162L116 153V171Z" fill="#e09d62" stroke="#e09d62" stroke-width="2" stroke-linejoin="round"/>
      ${tag(44, 134, 'き')}${tag(102, 134, 'ゴムのき')}${tag(250, 40, 'すきとおった おび', 234, 91)}${tag(296, 150, 'しん', 241, 150)}${tag(278, 192, 'ねばねば', 262, 222)}
      ${tag(160, 249, 'ほとんどが しょくぶつから')}`);

  // ---------- ファスナー ----------
  {
    const X = 124, Y0 = 134, off = y => (y >= Y0 ? 0 : (Y0 - y) * 0.42 - 5 * (1 - Math.exp(-(Y0 - y) / 12)));
    const path = (s, k) => { let d = ''; for (const y of [256, 134, 128, 120, 108, 90, -8]) d += `${d ? 'L' : 'M'}${(X + s * (off(y) + k)).toFixed(1)} ${y}`; return d; };
    const side = (s, k) => `${path(s, k)}L${s < 0 ? -10 : 330} -8V256Z`;
    let teeth = '';
    for (let i = 0; i < 38; i++) { const s = i % 2 ? 1 : -1, y = 246 - i * 6.6; if (y < 2) break; const a = (y < Y0 ? s * 22 : 0), x = X + s * (off(y) + 0); teeth += `<use href="#zipper-basics-t" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})${a ? ` rotate(${a})` : ''}${s < 0 ? ' scale(-1 1)' : ''}"/>`; }
    add('zipper-basics', '320 248', 'ファスナーの 3つの ぶひん。ぬのの テープ、テープの ふちに ならんだ は（エレメント）、ひきての ついた スライダー', `
      <defs><g id="zipper-basics-t"><path d="M-3.500 -2.700H9V2.700H-3.500Q-5.500 0 -3.500 -2.700Z" fill="#dcae45"/><path d="M-3.500 -2.700H9V-.8H-4.500Z" fill="#f6dc8e"/><path d="M6 -2.700H9V2.700H6Z" fill="#a97f22"/></g></defs><rect width="320" height="248" fill="#f4ead6"/><path d="M60 0H190V140H60Z" fill="#fffaf0"/><path d="M60 22H190M60 46H190M60 70H190M60 94H190M60 118H190" stroke="#a9c7dd" stroke-width="7"/>
      <path d="${side(-1, -2)}" fill="#2a2924" opacity=".18"/><path d="${side(1, -2)}" fill="#2a2924" opacity=".18"/>
      <path d="${side(-1, 26)}" fill="#4f7fa8"/><path d="${side(1, 26)}" fill="#457299"/>
      <path d="M0 176Q34 168 70 176V248H0Z" fill="#456f95"/><path d="M0 176Q34 168 70 176" stroke="#86aecb" stroke-width="3" fill="none"/>
      <path d="${path(-1, 17)}" stroke="#8a6f4a" stroke-width="22" fill="none" opacity=".25"/>
      <path d="${path(-1, 15)}" stroke="#e8d6a4" stroke-width="22" fill="none"/><path d="${path(1, 15)}" stroke="#dcc78e" stroke-width="22" fill="none"/>
      <path d="${path(-1, 20)}${path(1, 20)}" stroke="#b99f62" stroke-width="1.600" stroke-dasharray="5 4" fill="none"/><path d="${path(-1, 5)}${path(1, 5)}" stroke="#c4ad74" stroke-width="3" fill="none"/>
      <path d="${path(-1, 29)}${path(1, 29)}" stroke="#86aecb" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
      ${teeth}
      <path d="M94 112Q94 106 100 106L112 109Q124 122 136 109L148 106Q154 106 154 112L147 152Q146 158 140 158H108Q102 158 101 152Z" fill="#2a2924" opacity=".22" transform="translate(3 5)"/>
      <path d="M94 110Q94 104 100 104L112 107Q124 120 136 107L148 104Q154 104 154 110L147 150Q146 156 140 156H108Q102 156 101 150Z" fill="#a9b4b9"/><path d="M94 110Q94 104 100 104L112 107Q118 113 124 113V156H108Q102 156 101 150Z" fill="#c9d2d6"/><path d="M99 110L105 148" stroke="#f3f6f7" stroke-width="3.500" stroke-linecap="round"/><path d="M145 126L141 156H108Q102 156 101 150L100.500 147H140Z" fill="#7d8a90" opacity=".4"/>
      <path d="M117 126Q117 120 124 120T131 126V140H117Z" fill="#6f7f88"/>
      <path d="M113 142Q113 134 124 134T135 142L139 198Q139 208 124 208T109 198Z" fill="#2a2924" opacity=".22" transform="translate(3 4)"/><path fill-rule="evenodd" d="M113 140Q113 132 124 132T135 140L139 196Q139 206 124 206T109 196ZM118 142Q118 138 124 138T130 142V148H118ZM118 178V192Q118 197 124 197T130 192V178Q130 173 124 173T118 178Z" fill="#c9634e"/><path d="M113 140Q113 132 124 132L124 138Q118 138 118 142L115 196Q115 202 124 206Q109 206 109 196Z" fill="#e08a76"/>
      ${tag(258, 34, 'テープ', 186, 40)}${tag(252, 82, 'は（エレメント）', 147, 77)}${tag(252, 132, 'スライダー', 144, 128)}${tag(238, 182, 'ひきて', 133, 184)}`);
  }
})();
