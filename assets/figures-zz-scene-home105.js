// 場面の図：ティッシュ（トイレットペーパーとの ちがい、しっとり ティッシュ、れきし）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, drop, person, add } = window.AHA_SCENE;
  const GR = ['#a5d0c0', '#7fb8a5', '#5b9582', '#3f6b5e'], PU = ['#cfc0e3', '#ab98c9', '#8674a8', '#62548a'];
  const P = '#fffdf8', PS = '#dfe3e0';
  const L = (d, c, w = 2, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  // 箱から出ている紙。(x, y) は下のまんなか
  const tuft = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0C-20 -17 -14 -25 -18 -37C-8 -33 -2 -41 4 -45C8 -35 16 -35 22 -33C12 -21 20 -11 16 0Q0 4 -16 0Z" fill="${P}"/><path d="M4 -45C8 -35 16 -35 22 -33C12 -21 20 -11 16 0Q12 2 8 2Q14 -21 4 -45Z" fill="${PS}"/></g>`;
  // ティッシュの箱。(x, y) は正面の左上、w h は正面、d は奥ゆき
  const box = (x, y, w, h, d, C, t = 1) => `<path d="M${x} ${y}l${d} ${-d * 0.8}h${w}l${-d} ${d * 0.8}Z" fill="${C[0]}"/><path d="M${x} ${y}h${w}v${h}h${-w}Z" fill="${C[1]}"/><path d="M${x + w} ${y}l${d} ${-d * 0.8}v${h}l${-d} ${d * 0.8}Z" fill="${C[2]}"/><ellipse cx="${x + (w + d) / 2}" cy="${y - d * 0.4}" rx="${w * 0.32}" ry="${d * 0.2}" fill="${C[3]}"/>${t ? tuft(x + (w + d) / 2, y - d * 0.38, t) : ''}`;
  // トイレットペーパー（立てて置く）。(x, y) は下のまんなか
  const roll = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -46V-4Q0 10 26 -4V-46Z" fill="${P}"/><path d="M12 -46V1Q22 0 26 -4V-46Z" fill="${PS}"/><ellipse cy="-46" rx="26" ry="9" fill="#eef0ec"/><ellipse cy="-46" rx="18" ry="6" fill="none" stroke="#d5dcda" stroke-width="1.4"/><ellipse cy="-46" rx="9" ry="3.200" fill="#b0835a"/><ellipse cy="-45.400" rx="6" ry="1.900" fill="#6b4a35"/></g>`;
  // 手。ゆびさきが (x, y)、うでは右下へ。m=-1 で左下へ
  const hand = (x, y, s = 1, m = 1, c = '#6a98bd', d = '#4f7fa8') => `<g transform="translate(${x} ${y}) scale(${s * m} ${s})"><path d="M20 34L62 62L48 92L4 58Z" fill="${c}"/><path d="M12 46L4 58L48 92L53 81Z" fill="${d}"/><path d="M-5 3Q-7 -5 1 -6L20 8Q30 6 36 16L42 34L26 54L10 44Q2 38 4 28Z" fill="#f3cfae"/><path d="M4 28Q2 38 10 44L26 54L32 46L18 36Q10 32 4 28Z" fill="#e3b38c"/><path d="M11 17Q18 22 18 30M20 14Q27 20 26 29" stroke="#e3b38c" stroke-width="1.800" fill="none" stroke-linecap="round"/></g>`;
  // 大きな顔。(x, y) は顔のまんなか、半径 30
  const head = (x, y, s, o = {}) => {
    const { hair = '#5a4334', top = '#6a98bd', dk = '#4f7fa8', long = false, eyes = 'dot', mouth = 'M-6 15Q0 20 6 15', skin = '#f3cfae' } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${long ? `<path d="M-33 -4C-38 18 -36 34 -28 40H28C36 34 38 18 33 -4Z" fill="${hair}"/>` : ''}<path d="M-44 90C-46 52 -24 42 0 42S46 52 44 90Z" fill="${top}"/><path d="M22 46Q46 54 44 90H26Q32 64 22 46Z" fill="${dk}"/><path d="M-10 24H10V44Q0 52 -10 44Z" fill="#e3b38c"/><circle cx="-30" cy="3" r="6" fill="${skin}"/><circle cx="30" cy="3" r="6" fill="#e8bd98"/><circle r="31" fill="${skin}"/><path d="M-32 2C-36 -26 -20 -38 0 -38S36 -26 32 2C28 -12 18 -18 4 -17C-10 -16 -24 -14 -32 2Z" fill="${hair}"/>${eyes === 'dot' ? `<circle cx="-11" cy="0" r="3" fill="${INK}"/><circle cx="11" cy="0" r="3" fill="${INK}"/>` : L('M-15 0q4 4 8 0M7 0q4 4 8 0', INK, 2.2)}<circle cx="-19" cy="10" r="5" fill="#e9a99f" opacity=".7"/><circle cx="19" cy="10" r="5" fill="#e9a99f" opacity=".7"/>${mouth ? L(mouth, INK, 2) : ''}<path d="M-2 7q2 2 4 0" stroke="#d99f78" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  };
  // ほぐれた紙
  const bits = (cx, cy, rx, ry, n, s = 1) => { let r = ''; for (let i = 0; i < n; i++) { const a = i * 2.4, q = Math.sqrt((i + 0.5) / n); r += `<path transform="translate(${(cx + rx * q * Math.cos(a)).toFixed(1)} ${(cy + ry * q * Math.sin(a)).toFixed(1)}) rotate(${i * 47 % 180}) scale(${(s * (0.7 + (i % 3) * 0.2)).toFixed(2)})" d="M-5 -2L-1 -4L5 -2L4 3L-3 3Z" fill="${i % 3 ? P : '#e6edec'}"/>`; } return r; };
  const cross = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>${L(`M${x - r * 0.45} ${y - r * 0.45}l${r * 0.9} ${r * 0.9}m0 ${-r * 0.9}l${-r * 0.9} ${r * 0.9}`, '#c9634e', r * 0.3)}`;
  const ring = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r * 0.56}" fill="none" stroke="#2e8a63" stroke-width="${r * 0.3}"/>`;
  const year = (x, y, s, w = 54) => `<g class="lb"><rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="#f0e2b0"/>${T(x + w / 2, y + 17.2, s, 14, INK, 'middle', 700)}</g>`;
  const tiles = (h, c = '#d3e4e2', d = '#c0d6d3') => `${bg(h, c)}<path d="M0 40H320M0 80H320M0 120H320M0 160H320M40 0V${h}M80 0V${h}M120 0V${h}M160 0V${h}M200 0V${h}M240 0V${h}M280 0V${h}" stroke="${d}" stroke-width="2"/>`;
  const table = (y, h, c = '#b98a5e', e = '#dcb98f') => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="6" fill="${e}"/>`;
  const windows = [14, 92, 170, 248].map(x => `<rect x="${x}" y="26" width="58" height="34" rx="2" fill="#eaf3f5"/><path d="M${x + 29} 26v34" stroke="#c3d0cf" stroke-width="2"/>`).join('');
  // しわの ある 紙わたの まき。よこから 見た まる
  const wad = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e2ddcf"/><circle cx="${x - 1}" cy="${y - 1}" r="${r - 2}" fill="#fbf8ee"/>${[0.8, 0.6, 0.4].map(q => { let d = ''; for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2, z = r * q + (i % 2 ? r * 0.035 : -r * 0.035); d += `${i ? 'L' : 'M'}${(x + z * Math.cos(a)).toFixed(1)} ${(y + z * Math.sin(a)).toFixed(1)}`; } return L(d, '#d3ccb9', 1.5); }).join('')}<circle cx="${x}" cy="${y}" r="${r * 0.18}" fill="#8a6449"/>`;
  // しわの ある 紙わたの シート（かどが (x, y)）
  const crepe = (x, y, w, h) => { let r = `<path d="M${x} ${y}h${w}l8 ${h}h${-w - 4}Z" fill="#fbf8ee"/>`; for (let j = 1; j * 8 < h; j++) { let d = `M${x + 4} ${y + j * 8}`; for (let i = 0; i < (w - 8) / 12; i++) d += 'q3 -4 6 0t6 0'; r += L(d, '#d3ccb9', 1.5); } return r; };

  // ================= トイレットペーパーとの ちがい =================
  add('tst-same', '320 232', 'ティッシュも トイレットペーパーも おなじ パルプで できて いる。ちがうのは しあげの かこう', `
    ${bg(232, '#d6e0de')}${windows}${table(170, 232, '#a8a493', '#c8c4b4')}
    <path d="M128 96L118 172H128L138 96ZM182 96L192 172H202L192 96Z" fill="#7d8d96"/><path d="M124 140H196" stroke="#7d8d96" stroke-width="5"/>
    <path d="M112 54H208V92Q208 106 194 106H126Q112 106 112 92Z" fill="#6a98bd"/><path d="M188 54H208V92Q208 106 194 106H180Q188 100 188 92Z" fill="#4f7fa8"/><ellipse cx="160" cy="54" rx="48" ry="11" fill="#8fb8d4"/>
    <path d="M118 54Q122 42 134 44Q142 32 156 38Q170 30 180 42Q196 40 202 54Q160 68 118 54Z" fill="${P}"/>${L('M132 52q8 -6 16 0t16 0t16 -2', '#dcdcd0', 2)}
    ${L('M104 84Q76 86 72 100', '#e09d62', 7)}<path d="M61 98H83L72 112Z" fill="#e09d62"/>${L('M216 84Q244 86 248 100', '#e09d62', 7)}<path d="M237 98H259L248 112Z" fill="#e09d62"/>
    ${shadow(74, 180, 52, 5)}${box(22, 144, 84, 34, 18, GR, 0.6)}
    ${shadow(250, 184, 34, 5)}${roll(250, 180, 1.1)}
    ${tag(160, 84, 'パルプ', null, null, 14)}
    ${T(66, 202, 'ティッシュ', 13)}${T(250, 202, 'トイレットペーパー', 13)}${T(160, 223, 'しあげが ちがう', 15)}`);

  {
    // せんい：格子の点を なめらかに とおる
    const N = (i, j) => [58 + i * 42 + ((j * 7 + i * 5) % 9 - 4) * 2, 10 + j * 42 + ((i * 11 + j * 3) % 9 - 4) * 2];
    const curve = p => { let d = `M${p[0].map(v => v.toFixed(1)).join(' ')}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c; d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(v => v.toFixed(1)).join(' ')}`; } return d; };
    const R = [0, 1, 2, 3, 4];
    const f = [...R.map(j => curve(R.map(i => N(i, j)))), ...R.map(i => curve(R.map(j => N(i, j))))];
    const dots = R.flatMap(i => R.map(j => N(i, j))).filter(p => Math.hypot(p[0] - 142, p[1] - 94) < 70);
    add('tst-agent', '320 226', 'ティッシュには、ぬれても やぶれにくく する くすりが はいって いて、せんいどうしが ほどけにくい', `
      ${bg(226, '#c99f74')}<path d="M0 60H320M0 130H320" stroke="#b98d60" stroke-width="2"/>
      <path d="M22 26L286 10L304 184L34 196Z" fill="#2a2924" opacity=".14"/><path d="M18 20L282 6L300 178L30 190Z" fill="${P}"/>
      <path d="M208 60Q250 44 288 66L298 160Q262 178 220 166Q196 110 208 60Z" fill="#d3e6ee"/>${drop(262, 98, 7)}${drop(282, 124, 5)}${drop(248, 136, 5)}
      <path d="M196 148L252 204" stroke="#6b4a35" stroke-width="17" stroke-linecap="round"/><path d="M198 146L250 198" stroke="#8a6449" stroke-width="8" stroke-linecap="round"/>
      <circle cx="142" cy="94" r="84" fill="#5d6c75"/><circle cx="142" cy="94" r="77" fill="#cfe4ed"/>
      <clipPath id="tst-agent-c"><circle cx="142" cy="94" r="77"/></clipPath><g clip-path="url(#tst-agent-c)">${f.map(d => L(d, '#b0835a', 10) + L(d, '#e6c79c', 6)).join('')}</g>
      ${dots.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="8" fill="#2e8a63"/><circle cx="${(p[0] - 1.6).toFixed(1)}" cy="${(p[1] - 1.8).toFixed(1)}" r="2.400" fill="#8fd0b0"/>`).join('')}
      ${tag(268, 32, 'つなぐ くすり', N(3, 1)[0].toFixed(1), N(3, 1)[1].toFixed(1))}${tag(44, 172, 'せんい', ((N(1, 2)[0] + N(1, 3)[0]) / 2).toFixed(1), ((N(1, 2)[1] + N(1, 3)[1]) / 2).toFixed(1))}
      ${T(140, 214, 'ぬれても ほどけにくい', 15)}`);
  }

  add('tst-jis', '320 236', 'トイレットペーパーは、みずの なかで ほぐれやすい ことが たいせつ。ほぐれないと トイレが つまる', `
    ${tiles(236)}${table(188, 236, '#a9b8bd', '#dfe9ea')}
    <rect x="20" y="44" width="92" height="7" rx="3" fill="#8d9ca4"/><rect x="22" y="44" width="7" height="24" rx="3" fill="#8d9ca4"/><rect x="103" y="44" width="7" height="24" rx="3" fill="#8d9ca4"/>
    <path d="M38 40H92Q102 40 102 68T92 96H38Q48 90 48 68T38 40Z" fill="${P}"/><ellipse cx="39" cy="68" rx="11" ry="28" fill="#e6e9e6"/><ellipse cx="39" cy="68" rx="4.500" ry="11" fill="#b0835a"/>
    <path d="M58 72H102V128Q94 124 86 128T72 128T58 128Z" fill="#f7f6ee"/><path d="M60 102H100" stroke="#cdd6d6" stroke-width="1.600" stroke-dasharray="3 3"/>
    ${L('M110 104Q128 60 172 60', '#e09d62', 7)}<path d="M171 48L190 62L170 72Z" fill="#e09d62"/>
    <rect x="262" y="22" width="44" height="80" rx="6" fill="#fdfdf8"/><rect x="292" y="22" width="14" height="80" rx="6" fill="#d3dcdc"/><rect x="258" y="16" width="52" height="9" rx="4" fill="${P}"/>
    ${shadow(222, 200, 74, 7)}
    <path d="M142 86H306V104Q300 150 262 164L268 200H184L186 166Q146 150 142 86Z" fill="#fdfdf8"/><path d="M288 86H306V104Q300 150 262 164L268 200H246L240 160Q286 146 288 86Z" fill="#d3dcdc"/>
    <path d="M154 94H280Q276 140 236 152H200Q158 142 154 94Z" fill="#e3eaea"/><path d="M155 104Q186 98 217 104T279 102Q274 142 236 152H200Q160 142 155 104Z" fill="#8dc3dc"/><path d="M155 104Q186 98 217 104T279 102" stroke="#cfe8f2" stroke-width="3" fill="none"/>
    <path d="M196 96L222 92L226 112L214 116L208 112L200 118Z" fill="${P}"/>${bits(218, 126, 42, 17, 20)}
    ${T(160, 223, 'みずで ほぐれる ことが だいじ', 15)}`);

  add('tst-test', '320 238', 'ほぐれやすさの しけん。みず 300ミリリットルの ビーカーで、そこの かいてんしを 1ぷんに 600かい まわし、かみが ほぐれるまでの じかんを はかる', `
    ${bg(238, '#dbe6e4')}<rect y="0" width="320" height="34" fill="#c5d3d1"/><rect x="0" y="34" width="320" height="4" fill="#b3c2c0"/>${table(190, 238, '#93a7b1', '#c3d0d5')}
    ${shadow(104, 198, 74, 7)}<path d="M44 162H164L172 198H36Z" fill="#6f7f88"/><path d="M44 162H164L166 170H42Z" fill="#a9b9c0"/><circle cx="66" cy="184" r="7" fill="#dfe6e8"/><path d="M66 184l3 -5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><rect x="118" y="178" width="38" height="12" rx="3" fill="#2f3f46"/><path d="M124 184h26" stroke="#8fd0b0" stroke-width="3" stroke-dasharray="4 3"/>
    <path d="M56 58H152V150Q152 160 142 160H66Q56 160 56 150Z" fill="#eaf4f6"/>
    <path d="M60 86Q82 84 94 100Q104 116 114 100Q126 84 148 86V148Q148 156 140 156H68Q60 156 60 148Z" fill="#8dc3dc"/><path d="M60 86Q82 84 94 100Q104 116 114 100Q126 84 148 86" stroke="#d9eff6" stroke-width="3" fill="none"/>
    ${bits(104, 128, 38, 16, 18)}
    ${L('M70 108A35 9 0 0 0 138 108', '#4f7fa8', 3)}<path d="M130 109L141 98L145 112Z" fill="#4f7fa8"/>
    <rect x="86" y="147" width="36" height="8" rx="4" fill="${WHITE}"/><rect x="99" y="147" width="10" height="8" fill="#c9634e"/>
    <path d="M52 58H156" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M62 66V146" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/><path d="M140 100h8M136 116h12M140 132h8" stroke="#fff" stroke-width="2"/>
    ${shadow(250, 198, 32, 5)}<rect x="244" y="116" width="12" height="12" fill="#7d8d96"/><rect x="240" y="110" width="20" height="8" rx="3" fill="#5d6c75"/><circle cx="250" cy="162" r="36" fill="#5d6c75"/><circle cx="250" cy="162" r="30" fill="${WHITE}"/><path d="M250 162V136A26 26 0 0 1 272.500 175Z" fill="#f0b27a" opacity=".6"/><path d="M250 135v5M250 184v5M223 162h5M272 162h5" stroke="${INK}" stroke-width="2"/><path d="M250 162L269 173" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/><circle cx="250" cy="162" r="3.500" fill="${INK}"/>
    ${tag(232, 58, 'みず 300ミリリットル', 144, 92)}${tag(232, 88, '1ぷんに 600かい', 118, 151)}
    ${T(160, 225, 'ほぐれるまでの じかんを はかる', 15)}`);

  add('tst-pipe', '320 246', 'トイレの はいすいかんの まがった ところで、ほぐれない かみが たまって つまる', `
    ${tiles(98)}<rect y="96" width="320" height="150" fill="#c2a37b"/><rect y="94" width="320" height="10" fill="#dfe9ea"/><rect y="104" width="320" height="7" fill="#a9b8bd"/>
    <ellipse cx="292" cy="124" rx="8" ry="4" fill="#a98a63"/><ellipse cx="22" cy="204" rx="8" ry="4" fill="#a98a63"/><ellipse cx="20" cy="140" rx="7" ry="3" fill="#a98a63"/>
    <rect x="26" y="14" width="34" height="50" rx="5" fill="#fdfdf8"/><rect x="50" y="14" width="10" height="50" rx="4" fill="#d3dcdc"/><rect x="22" y="9" width="42" height="8" rx="3" fill="${P}"/>
    <path d="M40 48H150Q148 78 112 82V96H64V80Q42 74 40 48Z" fill="#fdfdf8"/><path d="M136 48H150Q148 78 112 82V96H98V80Q134 74 136 48Z" fill="#d3dcdc"/><path d="M58 53H138Q132 70 104 72H86Q62 70 58 53Z" fill="#8dc3dc"/><rect x="38" y="44" width="114" height="8" rx="4" fill="#eef2f0"/>
    <path d="M88 88V146Q88 180 122 180H320" stroke="#7d8d96" stroke-width="42" fill="none"/><path d="M88 74V146Q88 180 122 180H320" stroke="#e8f1f3" stroke-width="32" fill="none"/>
    <path d="M88 66V146Q88 180 118 180" stroke="#8dc3dc" stroke-width="32" fill="none"/><path d="M118 192H320" stroke="#8dc3dc" stroke-width="6"/>
    <g fill="${P}"><path d="M74 128L98 122L104 146L80 152Z"/><path d="M78 146L104 140L112 168L88 172Z" fill="#e9eceb"/><path d="M92 158L120 150L128 176L102 186Z"/><path d="M106 166L136 164L138 190L112 194Z" fill="#eef0ec"/><path d="M124 166L148 168L144 192L122 190Z"/></g>${L('M80 134l16 -4M96 164l20 -6M114 178l18 -2M128 176l12 2', '#c9d1cf', 1.8)}
    ${cross(146, 134, 15)}
    ${tag(236, 34, 'トイレ', 144, 56)}${tag(252, 134, 'はいすいかん', 236, 160)}${tag(60, 224, 'ほぐれない かみ', 100, 174)}
    ${T(214, 230, 'ほぐれないと つまる', 15)}`);

  add('tst-only', '320 250', 'トイレに ながして よいのは、トイレットペーパーと、ながせるように つくった ものだけ。いちどに たくさん ながさない', `
    ${bg(250, '#b9c9cd')}<path d="M0 50H320M0 110H320M0 170H320M54 0V250M214 0V250M268 0V250M108 0V250" stroke="#aabbc0" stroke-width="2"/>
    <g transform="translate(36 0) scale(.88 .98)"><ellipse cx="166" cy="118" rx="58" ry="78" fill="#2a2924" opacity=".13"/>
    <rect x="112" y="0" width="100" height="42" rx="8" fill="#fdfdf8"/><rect x="112" y="30" width="100" height="12" rx="6" fill="#d3dcdc"/><rect x="152" y="8" width="20" height="10" rx="5" fill="#a9b9c0"/>
    <ellipse cx="162" cy="112" rx="56" ry="76" fill="#d3dcdc"/><ellipse cx="160" cy="110" rx="55" ry="75" fill="#fdfdf8"/><ellipse cx="160" cy="114" rx="37" ry="55" fill="#c9d6d8"/><ellipse cx="160" cy="120" rx="31" ry="44" fill="#8dc3dc"/><ellipse cx="160" cy="132" rx="16" ry="22" fill="#6a98bd"/>
    <path d="M142 104L170 98L176 124L150 128Z" fill="${P}"/>${L('M147 110l22 -4M150 119l20 -4', '#d5dcda', 1.6)}</g>
    ${shadow(52, 97, 32, 5)}${roll(52, 92, .95)}${shadow(48, 188, 36, 5)}<g transform="translate(0 5)">
    <path d="M14 150H82L88 180H8Z" fill="#8fb8d4"/><path d="M14 150L22 138H74L82 150Z" fill="#c6dcea"/><path d="M34 146H62L58 128Q50 134 46 126Q42 130 38 128Z" fill="${P}"/><path d="M18 166q8 -8 16 0t16 0t16 0t12 0" stroke="#dcecf4" stroke-width="3" fill="none"/></g>
    ${L('M86 72Q104 56 126 66', '#2e8a63', 6)}<path d="M122 54L139 72L118 77Z" fill="#2e8a63"/>${ring(52, 20, 15)}
    ${shadow(272, 154, 40, 5)}${box(236, 112, 58, 38, 16, GR, 0.66)}${cross(272, 40, 16)}
    ${tag(65, 109, 'トイレットペーパー', null, null, 11.5)}${tag(48, 204, 'ながせる もの')}${tag(270, 170, 'ティッシュ')}
    <rect y="218" width="320" height="32" fill="#93a9b0"/>${T(160, 239, 'ながせる ものだけを すこしずつ', 15)}`);

  {
    const cup = (x, fill) => `${shadow(x + 6, 172, 48, 6)}<path d="M${x - 44} 70H${x + 44}L${x + 34} 168Q${x} 178 ${x - 34} 168Z" fill="#eef7f8" opacity=".85"/><path d="M${x - 41} 94H${x + 41}L${x + 32} 164Q${x} 172 ${x - 32} 164Z" fill="#a9d3e4"/><ellipse cx="${x}" cy="94" rx="41" ry="7" fill="#cde8f1"/>${fill}<path d="M${x + 34} 34L${x + 6} 142" stroke="#8d9ca4" stroke-width="5" stroke-linecap="round"/><ellipse cx="${x + 4}" cy="146" rx="7" ry="12" transform="rotate(14 ${x + 4} 146)" fill="#b7c3c8"/><ellipse cx="${x}" cy="70" rx="44" ry="7.500" fill="none" stroke="#fff" stroke-width="3"/><path d="M${x - 36} 84L${x - 28} 158" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>${L(`M${x - 20} 46Q${x - 6} 60 ${x + 14} 54`, '#e09d62', 5)}<path d="M${x + 10} 45L${x + 24} 49L${x + 14} 61Z" fill="#e09d62"/>`;
    add('tst-look', '320 240', 'コップに みずを いれ、ティッシュと トイレットペーパーの きれはしを いれて、おなじ かいすう かきまぜて くらべる', `
      ${room(240, 130, '#f3e2c4', '#c99f74')}<rect x="120" y="0" width="80" height="58" fill="#cde2e8"/><path d="M160 0V58M120 28H200" stroke="${WHITE}" stroke-width="4"/><rect x="114" y="56" width="92" height="7" rx="2" fill="${WHITE}"/><path d="M0 190H320" stroke="#b98d60" stroke-width="2"/>
      ${cup(84, `<path d="M58 106Q70 100 86 108L104 102L108 138Q92 146 78 138L60 144Z" fill="${P}"/>${L('M66 114q12 -4 24 2M68 130q14 -4 28 0', '#d8dedb', 2)}`)}
      ${cup(236, bits(236, 130, 30, 27, 30, 0.85))}
      ${T(84, 198, 'ティッシュ', 13)}${T(236, 198, 'トイレットペーパー', 13)}${T(160, 226, 'どっちが ほどける？', 15)}`);
  }

  // ================= しっとり ティッシュ =================
  const sheen = (x, y, w, h) => `<path d="M${x + w * 0.12} ${y}h${w * 0.2}l${-w * 0.16} ${h}h${-w * 0.14}Z" fill="#e4e6f4"/><path d="M${x + w * 0.45} ${y}h${w * 0.1}l${-w * 0.16} ${h}h${-w * 0.1}Z" fill="#ecedf8"/>`;
  const gly = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d98a9a"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.4}" fill="#f6cfd6"/>`;

  add('tsl-notwet', '320 240', 'しっとり ティッシュは ぬれて いない。グリセリンと いう ほしつせいぶんで、かみの なかの みずを おおく して いる', `
    ${bg(240, '#f0ddcd')}${table(62, 240, '#bf9365', '#d8b083')}<path d="M0 120H320M0 200H320" stroke="#ae8256" stroke-width="1.600"/>
    ${shadow(80, 82, 56, 5)}${box(28, 46, 86, 34, 18, PU, 0.6)}
    ${shadow(240, 82, 34, 5)}<path d="M208 34H270V74Q239 86 208 74Z" fill="#8dc3dc"/><path d="M254 34H270V74Q262 78 254 79Z" fill="#5f97b8"/><ellipse cx="239" cy="34" rx="31" ry="7" fill="#dcecf2"/><path d="M230 34Q226 18 236 10Q240 18 250 14Q246 26 250 34Z" fill="#d6e8ef"/>${drop(239, 56, 7, 0, '#eaf5f9')}
    <path d="M24 102L138 98L146 184L18 188Z" fill="#2a2924" opacity=".13"/><path d="M22 98L134 94L142 178L16 182Z" fill="${P}"/>${sheen(40, 98, 90, 80)}
    ${[[42, 116], [76, 110], [112, 118], [56, 140], [94, 142], [124, 156], [36, 164], [74, 166]].map(p => gly(...p, 5.5)).join('')}
    <path d="M176 190Q166 170 178 150Q174 110 196 98L300 96Q312 130 304 160Q314 184 292 194Q230 202 176 190Z" fill="#8dc3dc" opacity=".55"/><path d="M190 98L296 94L300 180L184 184Z" fill="#c9e0ea"/>${L('M204 116q24 -8 40 2t40 -4M200 160q30 -8 46 0t44 -4', '#a9cbd9', 2.4)}${drop(220, 138, 8)}${drop(246, 130, 8)}${drop(272, 140, 8)}
    ${tag(74, 64, 'しっとり', null, null, 13)}${tag(281, 20, 'ウエット', 258, 46, 13)}${tag(50, 204, 'グリセリン', 74, 166)}
    ${T(160, 229, 'しっとりは ぬれて いない', 15)}`);

  add('tsl-catch', '320 230', 'ほしつせいぶんが、くうきの なかの みずを つかまえて、しっとり させる', `
    ${bg(230, '#dce6ee')}<rect x="196" y="0" width="96" height="88" fill="#c2dbe6"/><path d="M244 0V88M196 42H292" stroke="${WHITE}" stroke-width="5"/><rect x="188" y="86" width="112" height="7" rx="2" fill="${WHITE}"/>
    ${[[24, 30], [70, 18], [128, 24], [176, 62], [22, 84], [306, 60], [152, 14], [270, 22]].map(p => drop(...p, 3.5, 0, '#8fb8d0')).join('')}
    ${table(198, 230, '#b0835a', '#d0a878')}
    <path d="M30 132Q80 112 160 124T300 120L310 188Q230 200 160 192T14 196Z" fill="${P}"/><path d="M14 196Q90 184 160 192T310 188L311 198Q230 208 160 201T13 205Z" fill="${PS}"/>${L('M50 146q30 -10 60 0M200 138q40 6 80 -4M60 184q40 -8 70 0M210 184q34 4 66 -2', '#e4e4ee', 3)}
    ${[[62, 152], [134, 150], [266, 150]].map(([x, y], i) => `${arrow(x, y - 24, 180, 22, '#e09d62', 7)}${drop(x, 72 + (i % 2) * 4, 9)}${gly(x, y, 13)}${drop(x + 1, y + 1, 5)}`).join('')}
    ${[[100, 172], [204, 164], [30, 176], [296, 172]].map(p => gly(...p, 8)).join('')}
    ${tag(66, 44, 'くうきの みず', 62, 70)}${tag(200, 104, 'ほしつせいぶん', 204, 164)}
    ${T(160, 220, 'くうきの みずを つかまえる', 15, WHITE)}`);

  add('tsl-friction', '320 236', 'しっとり した かみは、はなを かむ ときの はだとの こすれを へらす', `
    ${bg(236, '#f0dfc6')}<rect x="0" y="0" width="60" height="236" fill="#e6d0b1"/>
    <path d="M200 40H320V46H200Z" fill="#c9a27c"/><rect x="286" y="12" width="12" height="28" fill="#6a98bd"/><rect x="299" y="18" width="10" height="22" fill="#c9634e"/>
    ${head(112, 98, 1.75, { eyes: 'shut', mouth: '', top: '#e5b844', dk: '#c4972c', hair: '#4a3b30' })}
    <path d="M70 118Q84 104 112 106Q142 102 156 118Q164 138 150 158Q132 150 114 162Q92 150 76 160Q60 138 70 118Z" fill="${P}"/><path d="M134 106Q152 108 156 118Q164 138 150 158Q144 154 136 155Q148 130 134 106Z" fill="#dfe0ec"/>${L('M112 112Q108 128 114 150M92 116q-4 14 2 28', '#dcdde8', 2.4)}
    ${hand(150, 136, 0.95, 1, '#e5b844', '#c4972c')}${hand(74, 136, 0.95, -1, '#e5b844', '#c4972c')}
    ${L('M168 98Q186 112 178 134', '#8674a8', 4)}<path d="M170 129L188 132L175 146Z" fill="#8674a8"/>
    ${table(190, 236, '#b98a5e', '#dcb98f')}${shadow(262, 200, 50, 5)}${box(214, 158, 76, 36, 16, PU, 0.6)}
    ${tag(238, 74, 'つるっ', null, null, 15)}${tag(246, 104, 'いたく なりにくい')}
    ${T(160, 223, 'こすれが へる', 15)}`);

  add('tsl-sweet', '320 236', 'すこし あまいのは グリセリンの あじ。でも くちに いれると のどに つまるので いれない', `
    ${bg(236, '#d8e6dc')}<rect y="0" width="320" height="16" fill="#c5d8ca"/><rect x="18" y="34" width="50" height="44" rx="3" fill="${WHITE}"/><rect x="23" y="39" width="40" height="34" fill="#f2cf6b"/><circle cx="43" cy="58" r="9" fill="#c9634e"/>
    ${head(120, 88, 1.45, { top: '#c9634e', dk: '#a84d3b', long: true, hair: '#6b4a35', mouth: 'M-6 17H6' })}
    <g transform="translate(0 -18)"><path d="M178 116L222 104L236 146L190 160Z" fill="${P}"/>${sheen(188, 116, 40, 34)}<path d="M212 107L222 104L236 146L224 150Z" fill="#dfe0ec"/>${gly(202, 124, 4.5)}${gly(214, 142, 4.5)}
    ${hand(226, 146, 0.85, 1, '#c9634e', '#a84d3b')}</g>
    ${L('M174 112Q164 106 150 110', '#c9634e', 5, ' stroke-dasharray="7 6"')}${cross(172, 84, 15)}
    ${table(186, 236, '#b98a5e', '#dcb98f')}${shadow(72, 198, 48, 5)}${box(22, 160, 80, 34, 16, PU, 0.6)}
    ${tag(238, 40, 'あまいのは グリセリン', 202, 106)}
    ${T(160, 221, 'くちには いれない', 15)}`);

  add('tsl-coat', '320 244', '2まい かさねた かみの おもてと うらに ほしつの えきを ぬり、ロールの まま おいて しみこませる', `
    ${bg(244, '#dcdde6')}${windows}${table(196, 244, '#a8a4a6', '#c9c5c8')}
    <path d="M36 74V198M36 178H60M134 60V198M246 122V198" stroke="#7d8d96" stroke-width="9"/>
    ${[[36, 86], [36, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="25" fill="#dfe6e6"/><circle cx="${x - 1}" cy="${y - 1}" r="23" fill="${P}"/><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#d5dcdc" stroke-width="1.500"/><circle cx="${x}" cy="${y}" r="6" fill="#b0835a"/>`).join('')}
    ${L('M38 61Q70 62 84 121H134', P, 4)}${L('M38 185Q70 184 84 126H134', '#eceae2', 4)}
    <path d="M134 121H246" stroke="#f3dfe4" stroke-width="4"/><path d="M134 126H246" stroke="#ecd0d7" stroke-width="4"/>
    <path d="M112 60H156L150 78H118Z" fill="#8d9ca4"/><path d="M116 64H152L148 76H120Z" fill="#e3aab2"/><path d="M112 190H156L152 172H116Z" fill="#8d9ca4"/><path d="M118 176H150L152 186H116Z" fill="#e3aab2"/>
    ${[97, 150].map(y => `<circle cx="134" cy="${y}" r="21.500" fill="#c98593"/><circle cx="133" cy="${y - 1}" r="18" fill="#e3aab2"/><circle cx="134" cy="${y}" r="5" fill="#5d6c75"/>`).join('')}
    <path d="M176 114H198M176 133H198" stroke="#e09d62" stroke-width="0"/>${arrow(204, 106, 90, 22, '#e09d62', 7)}
    <circle cx="246" cy="159" r="37" fill="#d9b9c2"/><circle cx="245" cy="160" r="34" fill="#f8e8ec"/>${[27, 20, 13].map(r => `<circle cx="246" cy="159" r="${r}" fill="none" stroke="#e3c3cb" stroke-width="2"/>`).join('')}<circle cx="246" cy="159" r="7" fill="#b0835a"/><circle cx="246" cy="159" r="3" fill="#6b4a35"/>
    ${tag(88, 88, '2まい', 81, 110)}${tag(174, 48, 'ほしつの えき', 146, 70)}${tag(262, 92, 'しばらく おく', 254, 132)}
    ${T(160, 226, 'ぬって、しみこませる', 15)}`);

  add('tsl-dry', '320 236', 'かわいて しまったら、おふろばの ような しっけの おおい ところに おくと、しっとりかんが もどる', `
    ${bg(236, '#ecd9bd')}<rect y="176" width="118" height="60" fill="#c99f74"/><rect x="118" width="202" height="236" fill="#cfe3e6"/><path d="M118 40H320M118 80H320M118 120H320M118 160H320M158 0V200M198 0V200M238 0V200M278 0V200" stroke="#bcd5d9" stroke-width="2"/><rect x="118" y="200" width="202" height="36" fill="#93b3bd"/><rect x="114" width="8" height="236" fill="${WHITE}"/>
    <rect x="8" y="150" width="96" height="8" rx="2" fill="#dcb98f"/><path d="M16 158H24V204H16ZM88 158H96V204H88Z" fill="#9a7048"/>
    ${box(18, 118, 68, 32, 14, PU, 0.65)}${L('M53 88l-4 10l5 6l-3 8M62 92l3 8l-4 8', '#c9bda6', 1.6)}
    <g transform="translate(-6 0)"><path d="M182 62H258V69H182Z" fill="#9a7048"/><path d="M190 69V80M250 69V80" stroke="#7a573a" stroke-width="5"/>${box(188, 32, 54, 30, 12, PU, 0)}${tuft(221, 28, 0.55)}</g>
    <path d="M146 136H312V186Q312 206 292 206H166Q146 206 146 186Z" fill="#fdfdf8"/><path d="M296 136H312V186Q312 206 292 206H280Q296 200 296 186Z" fill="#d3dcdc"/><rect x="140" y="130" width="176" height="11" rx="5" fill="${P}"/><ellipse cx="228" cy="135" rx="76" ry="4" fill="#8dc3dc"/>
    ${[170, 204, 246, 284].map((x, i) => L(`M${x} ${124 - i % 2 * 5}q-9 -9 0 -18t0 -18`, '#fff', 5, ' opacity=".85"')).join('')}
    ${L('M100 104Q132 80 160 56', '#e09d62', 7)}<path d="M150 50L172 44L164 66Z" fill="#e09d62"/>
    ${tag(54, 64, 'かわいた', 54, 98, 12)}${tag(284, 20, 'しっとり', 225, 20, 11.5)}${tag(228, 172, 'おふろば', null, null, 13)}${tag(284, 76, 'しっけ', 284, 100, 12)}
    ${T(219, 226, 'しっけで もどる', 15)}`);

  {
    const palm = (x, m) => `<g transform="translate(${x} 0) scale(${m} 1)"><path d="M-26 172H26L32 214H-32Z" fill="#6a98bd"/><path d="M-26 172H26L28 184H-28Z" fill="#8fb8d4"/><path d="M-36 134C-40 100 -34 92 -28 90V66Q-28 58 -21 58T-14 66V56Q-14 47 -6 47T2 56V60Q2 52 9 52T17 60V72Q17 65 24 65T31 72V120Q31 154 22 174H-20Q-28 160 -36 134Z" fill="#f3cfae"/><path d="M-30 104Q-46 100 -52 112Q-56 122 -46 128Q-34 138 -28 154Z" fill="#f3cfae"/><path d="M31 110V120Q31 154 22 174H8Q22 150 31 110Z" fill="#e3b38c"/>${L('M-14 68V90M2 62V90M17 74V92', '#dfae87', 2)}<path d="M-24 60q3 -2 6 0v8h-6zM-9 49q3 -2 6 0v8h-6zM7 54q3 -2 6 0v8h-6zM22 67q2 -2 5 0v7h-5z" fill="#fbe3d3"/></g>`;
    add('tsl-look', '320 246', 'ふつうの ティッシュと しっとり ティッシュを、てのこうに あてて さわりくらべる', `
      ${bg(246, '#cfe0d4')}<path d="M0 212H320V246H0Z" fill="#a9c4b2"/><path d="M0 44H320M0 128H320" stroke="#c0d5c7" stroke-width="3"/>
      <ellipse cx="96" cy="150" rx="46" ry="62" fill="#2a2924" opacity=".08"/><ellipse cx="236" cy="150" rx="46" ry="62" fill="#2a2924" opacity=".08"/>
      ${palm(88, -1)}${palm(232, 1)}
      <path d="M52 92L122 86L130 150L58 156Z" fill="#2a2924" opacity=".16"/><path d="M50 88L118 82L126 146L55 152Z" fill="${P}"/>${L('M58 98q8 5 16 0t16 1t24 -4M60 112q9 -5 18 0t18 -1t24 1M60 128q10 5 20 0t18 1t24 -4M62 142q12 -4 22 0t36 -5M80 90l4 14M102 104l-3 14M76 118l4 14M106 126l4 12', '#d3cec3', 1.6)}
      <path d="M198 86L266 92L262 156L190 150Z" fill="#2a2924" opacity=".16"/><path d="M200 82L268 88L262 152L192 146Z" fill="${P}"/><path d="M212 83L226 84L212 148L198 147ZM238 85.500L246 86L232 150L224 149.200Z" fill="#dfe1f2"/>
      ${box(10, 26, 36, 20, 9, GR, 0.36)}${box(268, 26, 36, 20, 9, PU, 0.36)}
      ${tag(94, 26, 'ふつう', null, null, 13)}${tag(218, 26, 'しっとり', null, null, 13)}${T(160, 234, 'さわって くらべよう', 15)}`);
  }
  // ================= れきし =================
  // しごと着の人：上着の えりと ネクタイ、ぼうし、ひげ を person に かさねる
  const suit = (x, y, s, top, hat, tash = 1, hair = '#6b4a35') => `${person(x, y, s, { top, bottom: '#4a4a52', hair })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 -24L0 -18L3 -24Z" fill="${WHITE}"/><path d="M-.700 -23H.700L1 -19L0 -17.500L-1 -19Z" fill="#c9634e"/><path d="M0 -17.500V-12" stroke="#2a2924" stroke-width=".5" opacity=".4"/>${tash ? `<path d="M-3 -27.600Q0 -29.400 3 -27.600Q1 -27 0 -27.700Q-1 -27 -3 -27.600Z" fill="${hair}"/>` : ''}<path d="M-7.500 -36.500C-7.500 -45 7.500 -45 7.500 -36.500Z" fill="${hat}"/><path d="M-11 -36.500Q0 -34 11 -36.500Q0 -39 -11 -36.500Z" fill="${hat}"/><path d="M-7.500 -38.500Q0 -36.800 7.500 -38.500" stroke="#2a2924" stroke-width="1" fill="none" opacity=".45"/></g>`;
  const KL = ['#dfe6ee', '#b9cbdc', '#8ea9c1', '#5f7a93'];
  // とりだし口の まるい あなが ない、ふたの あいた 箱（つみかさねた 紙）
  const flat = (x, y, w, h, d) => `<path d="M${x} ${y}l${d} ${-d * 0.8}h${w}l${-d} ${d * 0.8}Z" fill="${KL[3]}"/><path d="M${x + d} ${y - d * 0.8}h${w}l4 ${-h * 0.7}h${-w}Z" fill="${KL[0]}"/><path d="M${x + 6} ${y - 5}l${d - 4} ${-d * 0.7}h${w - 6}l${-d + 4} ${d * 0.7}Z" fill="${P}"/><path d="M${x + 6} ${y - 5}h${w - 6}v6h${-w + 6}Z" fill="${PS}"/><path d="M${x + 8} ${y - 2.5}h${w - 11}M${x + 8} ${y - 0.3}h${w - 11}" stroke="#c4cbc9" stroke-width="1"/><path d="M${x} ${y}h${w}v${h}h${-w}Z" fill="${KL[1]}"/><path d="M${x + w} ${y}l${d} ${-d * 0.8}v${h}l${-d} ${d * 0.8}Z" fill="${KL[2]}"/>`;

  add('tsh-before', '320 236', 'ティッシュの まえは、せいようでは ぬのの ハンカチ、にほんでは ちりがみで はなを かんで いた', `
    ${bg(236, '#d8cdb6')}<rect y="150" width="158" height="50" fill="#a87a55"/><rect y="146" width="158" height="6" fill="#8a6449"/>${L('M20 0V146M50 0V146M80 0V146M110 0V146M140 0V146', '#cbbd9f', 3)}
    <path d="M8 26H52V104H8Z" fill="#8a6449"/><path d="M13 31H47V99H13Z" fill="#c2dbe6"/><path d="M30 31V99M13 62H47" stroke="#8a6449" stroke-width="3"/>
    ${shadow(98, 196, 30, 4)}${person(98, 194, 3.4, { top: '#7a6a8a', bottom: '#4a4a52', mouth: 'M0 0', hair: '#8a6449', arm: '<path d="M-6 -21.500L-9 -16L-5 -21M6 -21.500L9.500 -16L6 -21" stroke="#66587a" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
    <path d="M80 98L116 96L124 128L98 138L72 130Z" fill="#f4f7f8"/><path d="M84 102L112 100L118 124L98 132L79 126Z" fill="none" stroke="#6a98bd" stroke-width="2.500"/>${L('M98 101V131M82 114L115 112', '#9dbcd3', 1.6)}<circle cx="78" cy="122" r="7" fill="#f3cfae"/><circle cx="118" cy="120" r="7" fill="#f3cfae"/>
    <rect x="162" width="158" height="200" fill="#efe3c4"/><path d="M178 14H304V132H178Z" fill="#fbf6e6"/><path d="M178 14H304V132H178ZM220 14V132M262 14V132M178 54H304M178 93H304" stroke="#a98a63" stroke-width="3" fill="none"/><rect x="162" y="140" width="158" height="60" fill="#c3bd84"/><path d="M162 168H320" stroke="#8a9a6a" stroke-width="4"/>
    ${person(206, 180, 2.7, { top: '#c9634e', long: true, hair: '#3f3a36', legs: false })}<path d="M188 142H226L232 182H182Z" fill="#4f6f8c"/>
    ${shadow(262, 192, 44, 5)}<path d="M220 160H306V168H220Z" fill="#8a5a3c"/><path d="M228 168H236V190H228ZM290 168H298V190H290Z" fill="#6b4530"/><ellipse cx="263" cy="160" rx="46" ry="7" fill="#b07a52"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${236 + i % 2} ${156 - i * 4}L${248 + i % 2} ${146 - i * 4}H${298 - i % 2}L${288 - i % 2} ${156 - i * 4}Z" fill="${i % 2 ? '#e3dbc4' : '#d2c8ab'}"/>`).join('')}<path d="M236 136L248 126H298L288 136Z" fill="#efe8d4"/>${L('M250 132l5 -2M268 130l4 1M278 133l5 -2', '#cbbf9f', 1.4)}
    <rect x="156" width="7" height="200" fill="${WHITE}"/><rect y="198" width="320" height="38" fill="#c4b088"/>
    ${tag(80, 186, 'ぬのの ハンカチ', 92, 134, 13)}${tag(266, 104, 'ちりがみ', 270, 131, 13)}
    ${T(160, 223, 'ティッシュの まえ', 15)}`);

  add('tsh-1914', '320 240', '1914ねん、マーラーと キンバリーが ヨーロッパの こうじょうで、しわを よせた しょくぶつの せんいの わた を みつけた', `
    ${bg(240, '#c9b79f')}<path d="M0 0H320V12H0Z" fill="#7a5b45"/>${[0, 1, 2, 3, 4, 5].map(j => `<path d="M0 ${34 + j * 26}H320" stroke="#bda98e" stroke-width="2"/>`).join('')}
    ${[96, 166, 236].map(x => `<path d="M${x} 82V44Q${x + 26} 18 ${x + 52} 44V82Z" fill="#d9e6ea"/><path d="M${x + 26} 32V82M${x} 60H${x + 52}" stroke="#7a5b45" stroke-width="3"/>`).join('')}
    ${table(190, 240, '#a0805f', '#bb9a76')}
    ${shadow(60, 200, 28, 4)}${shadow(122, 200, 28, 4)}${suit(60, 198, 2.9, '#5a6b5e', '#3f3a36')}${suit(122, 198, 2.8, '#6b6f86', '#6b4a35', 0, '#8a6449')}
    ${shadow(246, 202, 66, 6)}<path d="M196 140V200M296 140V200" stroke="#5d6c75" stroke-width="9"/><path d="M186 200H306" stroke="#4a565d" stroke-width="7"/>${wad(246, 138, 44)}
    <path d="M203 146Q196 164 176 162Q164 160 158 168L166 178Q178 170 192 174Q212 174 214 166Z" fill="#fbf8ee"/>${L('M206 156q-6 4 -4 12M194 162q-4 4 -2 10M182 163q-3 4 -1 9M172 163q-2 4 1 9', '#cfc7b2', 1.8)}
    ${year(10, 20, '1914')}${tag(236, 76, 'しわの ある かみわた', 236, 104, 12)}
    ${T(160, 226, 'ヨーロッパの こうじょうで みつけた', 15)}`);

  add('tsh-war', '320 240', 'せんそうで めんが たりなく なり、かみわたを けがの てあてと ガスマスクの フィルターに つかった', `
    ${bg(240, '#cfcbb8')}<path d="M0 0H320V10H0Z" fill="#a9a48c"/><path d="M80 0V104M160 0V104M240 0V104" stroke="#c0bba5" stroke-width="2"/>${table(104, 240, '#a98a63', '#c9ab82')}<path d="M0 160H320" stroke="#987a55" stroke-width="2"/>
    ${shadow(160, 106, 46, 5)}${wad(160, 66, 38)}<path d="M126 82Q124 104 140 104H196L200 94H150Q142 94 144 88Z" fill="#fbf8ee"/>${L('M148 96q-3 3 -1 7M162 95q-3 4 -1 8M176 95q-3 4 -1 8M190 95q-3 4 -1 7', '#cfc7b2', 1.8)}
    ${arrow(112, 146, 215, 34, '#e09d62', 7)}${arrow(228, 124, 145, 34, '#e09d62', 7)}
    ${shadow(76, 196, 62, 5)}<path d="M20 158L30 146H88L80 158Z" fill="#dfe3dc"/><path d="M20 158H80V192H20Z" fill="#fbf8ee"/><path d="M80 158L88 146V180L80 192Z" fill="#dcd6c4"/>${L('M26 166q4 -4 8 0t8 0t8 0t8 0t8 0t8 0M26 176q4 -4 8 0t8 0t8 0t8 0t8 0t8 0M26 186q4 -4 8 0t8 0t8 0t8 0t8 0t8 0', '#d3ccb9', 1.5)}<path d="M46 146H56L52 158V192H42V158Z" fill="#8fb8a0"/>
    <path d="M98 162Q98 156 112 156T126 162V188Q126 194 112 194T98 188Z" fill="#f4efe2"/><path d="M118 157Q126 158 126 162V188Q126 192 118 193Z" fill="#dcd6c4"/><ellipse cx="112" cy="162" rx="14" ry="5.500" fill="#fffdf8"/><ellipse cx="112" cy="162" rx="8" ry="3" fill="none" stroke="#d3ccb9" stroke-width="1.500"/>
    ${shadow(242, 198, 54, 6)}<path d="M206 140V188Q240 202 274 188V140Z" fill="#6f7a62"/><path d="M256 146H274V188Q266 192 256 194Z" fill="#565f4b"/><ellipse cx="240" cy="140" rx="34" ry="9" fill="#8c967c"/><path d="M230 126H250V139Q240 143 230 139Z" fill="#6f7a62"/><ellipse cx="240" cy="126" rx="10" ry="3.200" fill="#3f4638"/>
    <path d="M214 152H262V188Q238 196 214 187Z" fill="#3f4638"/>${[0, 1, 2].map(i => `<path d="M216 ${154 + i * 12}H260V${163 + i * 12}H216Z" fill="#fbf8ee"/>${L(`M219 ${159 + i * 12}q3 -4 6 0t6 0t6 0t6 0t6 0t6 0`, '#cfc7b2', 1.5)}`).join('')}
    ${year(10, 20, '1914〜1918', 98)}${tag(268, 40, 'かみわた', 184, 58)}${tag(56, 122, 'けがの てあて', 60, 152)}${tag(268, 212, 'フィルター', 246, 184)}
    ${T(118, 226, 'ガスマスクの フィルターに', 15)}`);

  add('tsh-1924', '320 238', '1924ねん、やわらかい かみに して「クリネックス」として うりだした', `
    ${bg(238, '#d9c3a8')}<path d="M196 10H314V150H196Z" fill="#8a6449"/><path d="M201 15H309V62H201ZM201 68H309V108H201Z" fill="#6b4a35"/>
    ${[[214, 62, '#8fb8a0'], [234, 62, '#d98a9a'], [254, 62, '#e5b844'], [292, 62, '#8fb8d4'], [214, 108, '#e5b844'], [292, 108, '#d98a9a']].map(([x, y, c]) => `<path d="M${x - 7} ${y}V${y - 18}Q${x - 7} ${y - 23} ${x - 3} ${y - 24}V${y - 30}H${x + 3}V${y - 24}Q${x + 7} ${y - 23} ${x + 7} ${y - 18}V${y}Z" fill="${c}"/><rect x="${x - 4}" y="${y - 34}" width="8" height="6" rx="2" fill="#efe3cc"/>`).join('')}
    <path d="M160 0V22" stroke="#6b4a35" stroke-width="2"/><path d="M142 40Q142 22 160 22T178 40Z" fill="#fbf1d9"/>
    <g>${person(60, 208, 3.5, { top: '#7fb8a5', hair: '#4a3b30', long: false, legs: false })}<path d="M29 99C27 66 42 54 60 54S93 66 91 99Q88 96 86 88Q60 78 34 88Q32 96 29 99Z" fill="#a84d3b"/><path d="M33 84Q60 74 87 84" stroke="#e5b844" stroke-width="5" fill="none"/></g>
    ${table(152, 238, '#9a6f4b', '#c99f74')}<path d="M0 196H320" stroke="#87603f" stroke-width="2"/>
    ${shadow(200, 188, 88, 6)}${flat(128, 136, 118, 48, 34)}<rect x="142" y="146" width="90" height="28" rx="3" fill="${WHITE}"/>${T(187, 164.500, 'クリネックス', 13)}
    <circle cx="120" cy="122" r="8" fill="#f3cfae"/><path d="M84 142Q100 138 114 124" stroke="#7fb8a5" stroke-width="13" stroke-linecap="round" fill="none"/>
    ${year(10, 14, '1924')}${tag(252, 92, 'やわらかい かみ', 214, 118)}
    ${T(160, 220, 'やわらかい かみの はこ', 15, WHITE)}`);

  add('tsh-cream', '320 240', 'さいしょは、かおに ぬった クリームを ふきとる 「けしょうおとし」の かみ として うられた', `
    ${bg(240, '#ead2cb')}${L('M30 0V190M90 0V190M150 0V190M210 0V190M270 0V190', '#e0c3bb', 4)}
    <path d="M206 186V88Q206 30 254 30T302 88V186Z" fill="#a9785a"/><path d="M215 178V88Q215 39 254 39T293 88V178Z" fill="#cfe2e6"/><path d="M226 148L268 52L282 62L240 164Z" fill="#fff" opacity=".45"/>
    <g>${head(116, 96, 1.5, { hair: '#4a3b30', top: '#7f9fbf', dk: '#6483a5', mouth: 'M-5 16Q0 20 5 16' })}
    <path d="M69 100C62 60 84 40 116 40S170 60 163 100Q170 128 156 130Q148 112 152 92Q140 76 116 74Q92 76 80 92Q84 112 76 130Q62 128 69 100Z" fill="#4a3b30"/><path d="M74 72Q116 50 158 72" stroke="#e5b844" stroke-width="6" fill="none"/>
    <path d="M84 104Q82 120 96 126Q106 122 100 110Q92 100 84 104Z" fill="#fffdf8"/><path d="M106 78Q116 72 126 78Q124 86 116 85Q108 86 106 78Z" fill="#fffdf8"/><path d="M134 104Q146 98 150 110Q148 124 138 124Q130 114 134 104Z" fill="#fffdf8"/></g>
    <path d="M136 108L168 98L178 126L148 138Q134 126 136 108Z" fill="${P}"/><path d="M160 101L168 98L178 126L168 130Z" fill="${PS}"/>${L('M144 112q8 -2 14 -6M148 124q8 -2 14 -6', '#d5dcda', 1.8)}${hand(164, 118, 0.9, 1, '#7f9fbf', '#6483a5')}
    ${table(188, 240, '#b98a5e', '#dcb98f')}${shadow(262, 200, 28, 4)}<path d="M238 164H286V190Q286 198 262 198T238 190Z" fill="#e3aab2"/><path d="M272 164H286V190Q286 196 272 197Z" fill="#c98593"/><ellipse cx="262" cy="164" rx="24" ry="7" fill="#f2d3d8"/><path d="M244 163Q250 150 262 154Q272 148 280 163Q262 170 244 163Z" fill="#fffdf8"/>
    ${shadow(56, 202, 46, 4)}${flat(18, 180, 62, 20, 16)}
    ${tag(262, 128, 'クリーム', 262, 158, 13)}${tag(48, 144, 'クリーム', 90, 116)}${tag(206, 78, 'ふきとる かみ', 160, 112)}
    ${T(160, 226, 'さいしょは けしょうおとし', 15)}`);

  add('tsh-popup', '320 236', '1929ねん、かみを かみあわせて おりたたみ、1まい ひくと つぎが でる はこが できた', `
    ${bg(236, '#cfdfe0')}<path d="M0 0H320V14H0Z" fill="#b9cdce"/><g transform="translate(238 -16)"><path d="M12 36H76V108H12Z" fill="#8a6449"/><path d="M18 42H70V102H18Z" fill="#f3e6d6"/><path d="M34 98Q30 72 44 72T54 98Z" fill="#7fb8a5"/><circle cx="44" cy="62" r="8" fill="#d98a9a"/><circle cx="36" cy="68" r="6" fill="#e5b844"/><circle cx="53" cy="68" r="6" fill="#c9634e"/></g>
    ${table(170, 236, '#b98a5e', '#dcb98f')}
    ${shadow(158, 206, 96, 7)}${box(66, 142, 148, 60, 38, KL, 0)}
    <path d="M136 128C130 106 142 100 136 84C150 90 158 80 166 78C170 90 180 88 186 92C178 104 186 114 182 128Q160 134 136 128Z" fill="#dbe9f0"/><path d="M166 78C170 90 180 88 186 92C178 104 186 114 182 128Q176 131 170 131Q176 104 166 78Z" fill="#b7cedb"/>
    <path d="M144 100C140 76 154 58 150 32L190 26C188 52 186 76 176 100Q160 88 144 100Z" fill="${P}"/><path d="M176 28L190 26C188 52 186 76 176 100Q172 96 166 94Q180 60 176 28Z" fill="${PS}"/>
    <path d="M246 95L330 148V196L234 129Z" fill="#c9634e"/><path d="M240 116L330 176V196L234 129Z" fill="#a84d3b"/>${hand(184, 32, 1.05, 1, '#c9634e', '#a84d3b')}${arrow(108, 34, 0, 34, '#e09d62', 9)}
    ${year(10, 8, '1929')}${tag(48, 92, '1まいめ', 153, 76)}${tag(56, 124, 'つぎの かみ', 146, 116)}
    ${T(160, 225, 'ひくと、つぎが でる', 15)}`);

  add('tsh-1930', '320 244', '1930ねん、「すてられる ハンカチ」と して うりだすと、うりあげが 2ばいに なった', `
    ${bg(244, '#dcd3b8')}<rect x="164" y="0" width="156" height="200" fill="#cdbf9d"/>
    ${head(84, 104, 1.3, { eyes: 'shut', mouth: '', top: '#6b6f86', dk: '#565a72', hair: '#6b4a35' })}
    <path d="M42 84Q38 52 84 50T126 84Q84 70 42 84Z" fill="#7a6a55"/><path d="M42 84Q84 66 126 84Q130 92 122 92Q84 78 46 92Q38 92 42 84Z" fill="#5f5242"/>
    <path d="M56 118Q66 108 84 110Q104 107 114 118Q120 134 110 148Q96 142 86 152Q70 142 58 150Q48 134 56 118Z" fill="${P}"/><path d="M100 110Q110 111 114 118Q120 134 110 148L100 146Q110 128 100 110Z" fill="${PS}"/>${L('M84 114Q81 126 86 142', '#d5dcda', 2)}
    ${hand(110, 130, 0.8, 1, '#6b6f86', '#565a72')}${hand(58, 130, 0.8, -1, '#6b6f86', '#565a72')}
    ${table(196, 244, '#a0805f', '#c4a37e')}
    ${shadow(202, 202, 28, 4)}${shadow(276, 202, 28, 4)}${[0, 1].map(i => box(178, 176 - i * 24, 40, 22, 10, KL, 0)).join('')}${tuft(203, 148, 0.4)}${[0, 1, 2, 3].map(i => box(250, 176 - i * 24, 40, 22, 10, KL, 0)).join('')}${tuft(275, 100, 0.4)}
    ${L('M206 122Q214 104 236 96', '#c9634e', 6)}<path d="M233 84L250 92L238 107Z" fill="#c9634e"/>
    ${year(10, 10, '1930')}${T(244, 28, 'うりあげ', 14)}${tag(244, 50, '2ばいに', null, null, 14)}
    ${T(160, 217, 'すてられる ハンカチ', 13)}${T(160, 236, 'はなを かむ かみに', 15)}`);

  add('tsh-1964', '320 240', '1964ねん、にほんで ティッシュが「こうきゅう けしょうし」として 1はこ 80〜100えんで うりだされた', `
    ${bg(240, '#d8e2da')}<rect y="0" width="320" height="26" fill="#c9634e"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 40} 0H${i * 40 + 20}V26Q${i * 40 + 10} 36 ${i * 40} 26Z" fill="#fbf1d9"/><path d="M${i * 40 + 20} 0H${i * 40 + 40}V26Q${i * 40 + 30} 36 ${i * 40 + 20} 26Z" fill="#c9634e"/>`).join('')}
    <g transform="translate(0 -8)"><path d="M100 76H312V83H100Z" fill="#a98a63"/>${[112, 136, 160].map(x => `<rect x="${x}" y="54" width="18" height="22" rx="2" fill="#8fb8d4"/><rect x="${x}" y="60" width="18" height="6" fill="${WHITE}"/>`).join('')}${[262, 286].map(x => `<rect x="${x}" y="50" width="18" height="26" rx="3" fill="#e5b844"/><rect x="${x}" y="57" width="18" height="8" fill="${WHITE}"/>`).join('')}</g>
    ${person(54, 216, 3.4, { top: '#d9a441', hair: '#3f3a36', legs: false })}<path d="M25 116C20 74 38 66 54 66S88 74 83 116Q92 118 88 124Q78 122 80 106Q76 92 54 92T28 106Q30 122 20 124Q16 118 25 116Z" fill="#3f3a36"/><path d="M36 140H46L48 152H60L62 140H72L76 180H32Z" fill="${WHITE}"/>
    ${table(168, 240, '#b0835a', '#dcb98f')}<path d="M0 206H320" stroke="#9c714a" stroke-width="2"/>
    ${shadow(164, 196, 64, 5)}<path d="M108 176L124 164H226L212 176Z" fill="#e58f82"/><path d="M108 176H212V192H108Z" fill="#c9634e"/><path d="M212 176L226 164V180L212 192Z" fill="#a84d3b"/>${box(114, 130, 86, 40, 20, ['#f7e6c0', '#ecd08f', '#cfa95a', '#8a6a34'], 0.45)}<path d="M126 142Q142 158 157 142T188 142" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M262 132V186" stroke="#7d6f60" stroke-width="4"/><path d="M246 188H278" stroke="#7d6f60" stroke-width="5" stroke-linecap="round"/><rect x="222" y="104" width="94" height="50" rx="5" fill="#f0e2b0"/><rect x="225" y="107" width="88" height="44" rx="3" fill="${WHITE}"/>${T(269, 125, '1はこ', 12)}${T(269, 143, '80〜100えん', 12, '#a84d3b', 'middle', 700)}
    ${year(10, 42, '1964')}${tag(170, 90, 'こうきゅう けしょうし')}
    ${T(160, 227, 'にほんでは こうきゅうな かみ', 15)}`);

  add('tsh-1971', '320 236', '1971ねんに、とりだしぐちに とうめいな フィルムの まどが ついた はこが でた', `
    ${bg(236, '#ecd3a8')}${[0, 1, 2, 3, 4].map(i => `<circle cx="${32 + i * 64}" cy="34" r="22" fill="#e2bd80"/><circle cx="${32 + i * 64}" cy="34" r="12" fill="#d99f5a"/>`).join('')}
    <path d="M0 78H320V236H0Z" fill="#a9784f"/><path d="M0 78H320V84H0Z" fill="#cfa277"/><path d="M0 140H320" stroke="#976841" stroke-width="2"/>
    <path d="M30 188L286 200L262 208L44 202Z" fill="#2a2924" opacity=".2"/>
    <path d="M36 146L84 78H262L284 146Z" fill="#f0a878"/><path d="M36 146H284V196H36Z" fill="#dd8250"/><path d="M36 146H284V152H36Z" fill="#e89a6c"/>${[70, 120, 170, 220].map(x => `<circle cx="${x + 15}" cy="174" r="12" fill="#f3c9a4"/><circle cx="${x + 15}" cy="174" r="5" fill="#c9634e"/>`).join('')}
    <ellipse cx="166" cy="113" rx="78" ry="23" fill="#b8623a"/><ellipse cx="166" cy="114" rx="74" ry="20.500" fill="#d9e6ea"/><path d="M108 113Q136 98 166 102T226 114Q196 128 166 126T108 113Z" fill="${P}" opacity=".9"/>
    <path d="M112 104Q126 97 142 95L122 127Q104 122 98 115ZM206 98Q222 101 232 107L214 128L194 132Z" fill="#fff" opacity=".6"/>
    <path d="M112 114Q166 106 220 114Q166 121 112 114Z" fill="#6a8a98"/>
    <path d="M140 114C138 92 150 78 144 52C158 58 168 48 176 40C182 54 194 52 204 56C190 74 198 94 192 114Q166 119 140 114Z" fill="${P}"/><path d="M176 40C182 54 194 52 204 56C190 74 198 94 192 114Q184 116 178 116.500Q188 76 176 40Z" fill="${PS}"/>
    ${year(10, 10, '1971')}${tag(262, 66, 'とうめいな まど', 226, 109, 12)}
    ${T(160, 223, 'とりだしぐちに まど', 15, WHITE)}`);

  add('tsh-table', '320 212', 'ティッシュの れきし。1914ねん かみわた、せんそうで フィルター、1924ねん クリネックス、1929ねん つぎが でる はこ、1964ねん にほんへ', `
    ${bg(212, '#dfe6da')}<path d="M0 0H320V16H0Z" fill="#cbd6c5"/><rect y="172" width="320" height="40" fill="#b9c4ac"/>
    <g transform="translate(0 -24)"><path d="M6 112H314V122H6Z" fill="#c99f74"/><path d="M6 122H314V127H6Z" fill="#a27549"/>
    ${wad(34, 87, 24)}
    <path d="M78 74V108Q97 116 116 108V74Z" fill="#6f7a62"/><path d="M106 77L116 74V108L106 111.500Z" fill="#565f4b"/><ellipse cx="97" cy="74" rx="19" ry="5.500" fill="#8c967c"/><path d="M91 64H103V73Q97 76 91 73Z" fill="#6f7a62"/><path d="M83 82H103V105H83Z" fill="#3f4638"/>${[0, 1].map(i => `<path d="M84 ${84 + i * 10}H102V${92 + i * 10}H84Z" fill="#fbf8ee"/>${L(`M86 ${88.5 + i * 10}q2 -3 4 0t4 0t4 0`, '#cfc7b2', 1.4)}`).join('')}
    ${flat(136, 90, 40, 22, 11)}${box(199, 90, 40, 22, 11, KL, 0.6)}${box(262, 90, 40, 22, 11, ['#f7e6c0', '#ecd08f', '#cfa95a', '#8a6a34'], 0.6)}
    ${L('M34 158H286', '#8d9ca4', 4)}${[[34, '1914', 'わた', '#b0835a'], [97, '1918', 'フィルター', '#6f7a62'], [160, '1924', 'はこ', '#2e8a63'], [223, '1929', 'つぎが でる', '#6a98bd'], [286, '1964', 'にほん', '#c9634e']].map(([x, y, s, c]) => `<circle cx="${x}" cy="158" r="8" fill="${WHITE}"/><circle cx="${x}" cy="158" r="5.500" fill="${c}"/>${T(x, 143, y, 13, '', 'middle', 700)}${T(x, 184, s, 11.5)}`).join('')}</g>
    ${T(160, 197, 'すこしずつ いまの かたちに', 15)}`);
})();
