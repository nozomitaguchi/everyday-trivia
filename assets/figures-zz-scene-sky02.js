// 場面の図：ほし（stb-）と ほしの またたき（tw-）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const L = '#f6f1df', GOLD = '#f0d27c', LIGHT = '#f6dd8c', WARM = '#e8a468', COOL = '#a6dcf2', AIR = '#5b82b4';
  // 夜空：上から下へ明るくなる
  const grad = (id, a, b) => `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const night = (id, h, a = '#1c2344', b = '#4c4f86') => `${grad(id, a, b)}${bg(h, `url(#${id})`)}`;
  const dots = (ps, r = 1.1, o = 0.85) => `<path d="${ps.map(([x, y]) => `M${x} ${y}h.01`).join('')}" stroke="#fff" stroke-width="${2 * r}" stroke-linecap="round" opacity="${o}"/>`;
  // 四つの角の星。r は光のわの大きさ
  const star = (x, y, r = 9, c = GOLD, o = 1) => { const k = r * 0.2; return `<g transform="translate(${x} ${y})"${o < 1 ? ` opacity="${o}"` : ''}><circle r="${(r * 1.1).toFixed(1)}" fill="${c}" opacity=".22"/><path d="M0 ${-r}Q${k} ${-k} ${r} 0Q${k} ${k} 0 ${r}Q${-k} ${k} ${-r} 0Q${-k} ${-k} 0 ${-r}Z" fill="${c}"/><circle r="${(r * 0.27).toFixed(1)}" fill="#fffbe6"/></g>`; };
  const txt = (...a) => `<g class="lb">${T(...a)}</g>`;
  const lt = (x, y, s, size = 12.5, a = 'middle') => txt(x, y, s, size, L, a);
  // 光のすじ
  const beam = (d, w = 2.6, c = LIGHT) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w * 3}" stroke-linejoin="round" stroke-linecap="round" opacity=".22"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const dash = (d, c = L, w = 1.4, o = 0.8) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="4 4" stroke-linecap="round" opacity="${o}"/>`;
  const ang = (x1, y1, x2, y2) => +(Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI + 90).toFixed(1);
  const ray = (x1, y1, x2, y2, c = LIGHT, w = 5) => arrow(x2, y2, ang(x1, y1, x2, y2), +Math.hypot(x2 - x1, y2 - y1).toFixed(1), c, w);
  // 空気のかたまり
  const blob = (x, y, rx, ry, warm) => { const c = warm ? WARM : COOL; return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity=".5"/><ellipse cx="${x - rx * 0.12}" cy="${y - ry * 0.15}" rx="${(rx * 0.7).toFixed(1)}" ry="${(ry * 0.62).toFixed(1)}" fill="${c}" opacity=".55"/>`; };
  const hill = (y, h, c1 = '#36604f', c2 = '#2a4b42', x0 = 0, w = 320) => `<path d="M${x0} ${y}q${w * 0.25} -9 ${w * 0.5} -1t${w * 0.5} -1V${h}H${x0}Z" fill="${c1}"/><path d="M${x0} ${y + 12}q${w * 0.3} -7 ${w * 0.6} 0t${w * 0.4} -2V${h}H${x0}Z" fill="${c2}"/>`;
  // 横をむいて見上げる子。f=-1 で左むき。目は (x + 3.6*s*f, y - 34.2*s)
  const gaze = (x, y, s, o = {}) => { const { f = 1, top = '#e09d62', bottom = '#4f6f8c', hair = '#5a4334', rot = 0, long = false } = o; return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * f} ${s})"><path d="M-4.500 -14H4.500L4 -1.500H.6L0 -9L-.8 -1.500H-4.200Z" fill="${bottom}"/><path d="M-3.600 -1.200h4M1 -1.200h4" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-3 -24H3Q5.500 -23 5.400 -12.500Q0 -11 -5.400 -12.500Q-5.500 -23 -3 -24Z" fill="${top}"/><path d="M0 -21L4.500 -15" stroke="#fff" stroke-width="3.600" stroke-linecap="round" opacity=".25"/><circle cx="5.200" cy="-14" r="1.800" fill="#f3cfae"/><g transform="rotate(-35 0 -31)">${long ? `<path d="M-8 -36C-13 -28 -12 -21 -9 -19C-5 -20 -3 -24 -2 -28Z" fill="${hair}"/>` : ''}<circle cy="-31" r="8.400" fill="#f3cfae"/><circle cx="8.300" cy="-29.800" r="1.400" fill="#f3cfae"/><path d="M8.500 -36C6 -43 -7 -42.500 -9 -33C-10 -26 -6 -22.500 -2 -23C-3.500 -28 -2.500 -32 1 -35C4 -34.500 7 -34.500 8.500 -36Z" fill="${hair}"/><circle cx="4.800" cy="-31.500" r="1.100" fill="${INK}"/><circle cx="3" cy="-27.800" r="1.500" fill="#e3aab2"/><path d="M5 -26.300Q6.300 -25.600 7 -26.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g></g>`; };
  // うしろすがた
  const back = (x, y, s, o = {}) => { const { top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, point = false } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L-8.600 -13.500M6 -21.500L${point ? '13 -30' : '8.600 -13.500'}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="${point ? 14 : 8.9}" cy="${point ? -31.4 : -12.2}" r="1.800" fill="#f3cfae"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cx="-8.400" cy="-30" r="1.700" fill="#f3cfae"/><circle cx="8.400" cy="-30" r="1.700" fill="#f3cfae"/><circle cy="-32" r="8.900" fill="${hair}"/>${long ? `<path d="M-8.900 -32Q-10 -23 -7.500 -19H7.500Q10 -23 8.900 -32Z" fill="${hair}"/>` : ''}<path d="M-5 -37Q0 -40 4 -38" stroke="#fff" stroke-width="1.500" opacity=".2" fill="none" stroke-linecap="round"/></g>`; };
  // 光の当たる玉。rot は光の来るむき（0 で左から）
  const lit = (x, y, r, dark, light, rot = 0, deco = '') => `<g transform="translate(${x} ${y}) rotate(${rot})"><circle r="${r}" fill="${dark}"/><path d="M0 ${-r}A${r} ${r} 0 0 0 0 ${r}Z" fill="${light}"/>${deco}</g>`;
  const crater = (r, c = '#cfc7ac') => `<circle cx="${-r * 0.5}" cy="${-r * 0.3}" r="${(r * 0.17).toFixed(1)}" fill="${c}"/><circle cx="${-r * 0.35}" cy="${r * 0.35}" r="${(r * 0.22).toFixed(1)}" fill="${c}"/><circle cx="${-r * 0.75}" cy="${r * 0.15}" r="${(r * 0.1).toFixed(1)}" fill="${c}"/>`;
  const scope = (x, y, s, rot) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L-13 36M0 0L13 36M0 0V34" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/><g transform="rotate(${rot})"><path d="M-22 -5H8V5H-22Z" fill="#b9c4cc"/><path d="M6 -7H36V7H6Z" fill="#dfe6e8"/><path d="M6 2H36V7H6ZM-22 1H6V5H-22Z" fill="#93a7b1"/><path d="M34 -8.500h5v17h-5z" fill="#c9634e"/><path d="M-28 -3.500h7v7h-7z" fill="#4a4f52"/></g><circle r="4" fill="#5a4334"/></g>`;
  const houses = (x, y, c = '#232a49') => `<path d="M${x} ${y}v-14l11 -9l11 9v5h9v-11h17v20Z" fill="${c}"/><path d="M${x + 8} ${y - 11}h6v5h-6zM${x + 35} ${y - 15}h6v5h-6z" fill="${GOLD}"/>`;
  const split = (h, x = 160) => `<path d="M${x} 0V${h}" stroke="#fffaf0" stroke-width="4"/>`;

  add('stb-reflect', '320 236', 'わくせいや つきは じぶんでは ひからず、たいようの ひかりを はねかえして ひかる。つきの あかるい ところは、たいようの ひかりが あたって いる ばしょ', `
    ${night('stb-reflect-a', 236, '#171d3b', '#3c4078')}
    ${dots([[96, 22], [140, 40], [246, 24], [300, 40], [232, 82], [306, 170], [270, 200], [84, 60], [130, 150], [26, 206]])}
    <circle cx="10" cy="110" r="58" fill="#f2cf6b" opacity=".16"/><circle cx="10" cy="110" r="46" fill="#f2cf6b" opacity=".3"/><circle cx="10" cy="110" r="35" fill="#f0b956"/><circle cx="4" cy="103" r="25" fill="#f7d680"/>
    <linearGradient id="stb-reflect-b"><stop offset=".25" stop-color="#7fb4d6"/><stop offset=".62" stop-color="#3f6592"/><stop offset=".75" stop-color="#28406a"/></linearGradient>
    <circle cx="170" cy="334" r="137" fill="#8fc0dc" opacity=".2"/><circle cx="170" cy="334" r="130" fill="url(#stb-reflect-b)"/><path d="M96 228Q122 206 150 212Q160 224 140 236H92Z" fill="#7fb48f"/><path d="M196 208Q232 216 252 236H214Q206 220 196 208Z" fill="#2f5a4e"/>
    ${ray(54, 100, 162, 62)}${ray(58, 116, 262, 116)}
    ${lit(190, 52, 23, '#454b70', '#f3ecd2', -18, crater(23))}
    ${lit(284, 116, 16, '#5d4638', '#e9b987', 0, '<path d="M-14.500 -6Q-7 -4 0 -6M-15.500 3Q-7 5.500 0 3" stroke="#cf9566" stroke-width="2.600" fill="none"/>')}
    ${gaze(228, 217, 0.9, { rot: 26, f: 1 })}
    ${dash('M196 78L237 176', '#f3ecd2', 1.8, 1)}${dash('M276 133L250 176', '#e9b987', 1.8, 1)}
    ${arrow(239, 181, 157, 5, '#f3ecd2', 5)}${arrow(247, 181, 211, 5, '#e9b987', 5)}
    ${tag(46, 32, 'たいよう')}${tag(240, 38, 'つき')}${tag(280, 88, 'わくせい')}${tag(102, 180, 'はねかえった ひかりが めに')}`);

  {
    const W = [[-30, 6], [-12, -4], [6, 4], [24, -8], [40, 4]];
    const cons = (x, y) => `<path d="M${W.map(([a, b]) => `${x + a} ${y + b}`).join('L')}" fill="none" stroke="${L}" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>${W.map(([a, b]) => star(x + a, y + b, 5.5)).join('')}`;
    const m = (x, y, k) => `<g transform="translate(${x} ${y})"><circle r="8.500" fill="#4d547c"/><path d="${k}" fill="#f3ecd2"/></g>`;
    add('stb-kinds', '320 262', 'くらべる。こうせい（ほし）は じぶんで ひかり、いちも あかるさも ほとんど かわらない。わくせいは たいようの ひかりを かえし、せいざの あいだを うごく。つきも ひかりを かえし、まいにち かたちと いちが かわる', `
      ${night('stb-kinds-a', 262, '#1c2344', '#353b6b')}
      <rect y="104" width="320" height="78" fill="#33407a" opacity=".75"/><rect width="320" height="26" fill="#141a35"/>
      ${lt(124, 18, 'ひかりかた')}${lt(250, 18, 'うごき')}
      ${dots([[86, 40], [14, 92], [308, 60], [12, 116], [90, 196], [12, 250]])}
      ${star(48, 55, 21)}${lt(48, 95, 'こうせい')}
      <g stroke="${GOLD}" stroke-width="2" stroke-linecap="round" transform="translate(-13)"><circle cx="137" cy="50" r="7" fill="${GOLD}"/><path d="M137 38v-4M137 62v4M125 50h-4M149 50h4M128.500 41.500l-3 -3M145.500 41.500l3 -3M128.500 58.500l-3 3M145.500 58.500l3 3"/></g>${lt(124, 87, 'じぶんで ひかる', 11.5)}
      ${cons(241, 50)}${lt(250, 79, 'いちも あかるさも', 11.5)}${lt(250, 95, 'ほとんど かわらない', 11.5)}
      ${lit(48, 137, 18, '#5d4638', '#e9b987', 0, '<path d="M-16.500 -7Q-8 -4.500 0 -7M-17.500 3Q-8 6 0 3" stroke="#cf9566" stroke-width="3" fill="none"/>')}${lt(48, 173, 'わくせい')}
      ${[134, 212].map((y, i) => `<g transform="translate(-13)"><circle cx="108" cy="${y}" r="7" fill="#f0b956"/><circle cx="108" cy="${y}" r="11" fill="#f0b956" opacity=".25"/>${ray(120, y - 3, 146, y - 3, LIGHT, 4)}<path d="M150 ${y + 8}Q136 ${y + 5} 126 ${y + 15}" fill="none" stroke="${i ? '#f3ecd2' : '#e9b987'}" stroke-width="2" stroke-dasharray="3 3"/>${lit(157, y, 8, i ? '#4d547c' : '#5d4638', i ? '#f3ecd2' : '#e9b987')}</g>`).join('')}
      ${lt(124, 173, 'ひかりを かえす', 11.5)}
      ${cons(241, 134)}<circle cx="206" cy="150" r="4" fill="#e9b987" opacity=".45"/><circle cx="232" cy="145" r="4" fill="#e9b987" opacity=".65"/>${ray(212, 149, 268, 146, '#e9b987', 4)}<circle cx="277" cy="147" r="5" fill="#e9b987"/>${lt(245, 173, 'せいざの あいだを うごく', 11.5)}
      ${lit(48, 214, 18, '#4d547c', '#f3ecd2', 0, crater(18))}${lt(48, 251, 'つき')}${lt(124, 251, 'ひかりを かえす', 11.5)}
      ${m(200, 212, 'M0 -8.500A8.500 8.500 0 0 1 0 8.500A5.500 8.500 0 0 0 0 -8.500Z')}${m(230, 205, 'M0 -8.500A8.500 8.500 0 0 1 0 8.500Z')}${m(260, 205, 'M0 -8.500A8.500 8.500 0 0 1 0 8.500A4.500 8.500 0 0 1 0 -8.500Z')}${m(290, 212, 'M0 -8.500A8.500 8.500 0 0 1 0 8.500A8.500 8.500 0 0 1 0 -8.500Z')}
      ${lt(250, 235, 'まいにち かたちと', 11.5)}${lt(250, 251, 'いちが かわる', 11.5)}`);
  }

  {
    const S = [[30, 56], [64, 78], [104, 52], [48, 124], [92, 130]];
    const sky = x => `<g transform="translate(${x} 0)"><path d="M30 56L64 78L104 52M64 78L48 124M64 78L92 130" fill="none" stroke="${L}" stroke-width="1.200" stroke-dasharray="3 3" opacity=".7"/>${S.map(([a, b]) => star(a, b, 8)).join('')}${dots([[14, 88], [128, 34], [138, 122], [20, 140]])}${hill(172, 206, '#36604f', '#2a4b42', -4, 164)}${houses(96, 174)}${tree(22, 176, 0.8, '#3f7360')}</g>`;
    add('stb-fixed', '320 206', '「こうせい」の なまえは、みかけの いちや あかるさが ほとんど かわらない ことから、つきや わくせいと くべつして つけられた。ほしの ならびは かわらず、わくせいは その あいだを うごいて いく', `
      ${night('stb-fixed-a', 206)}${sky(2)}${sky(162)}${split(206)}
      <circle cx="122" cy="100" r="9" fill="#f2b98a" opacity=".3"/><circle cx="122" cy="100" r="5.500" fill="#f2b98a"/>
      <circle cx="282" cy="100" r="5" fill="none" stroke="#f2b98a" stroke-width="1.200" stroke-dasharray="2 2"/>${ray(274, 100, 202, 103, '#f2b98a', 4.5)}<circle cx="192" cy="103" r="9" fill="#f2b98a" opacity=".3"/><circle cx="192" cy="103" r="5.500" fill="#f2b98a"/>
      ${lt(79, 22, 'ある よる', 13)}${lt(241, 22, 'なんにちか あと', 13)}
      ${tag(123, 79, 'わくせい')}${lt(79, 198, 'ならびは おなじ')}${lt(241, 198, 'わくせいだけ うごく')}`);
  }

  {
    const p = (x, y, as) => `${as.map(a => { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return ray(+(x + 9 * c).toFixed(1), +(y + 9 * s).toFixed(1), +(x + 25 * c).toFixed(1), +(y + 25 * s).toFixed(1), '#fff3c4', 3.6); }).join('')}<circle cx="${x}" cy="${y}" r="5" fill="#3f78a6"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="2" fill="#a8d2ea"/>`;
    const g = (x, y, r) => `<g opacity=".6">${star(x, y, r, '#fffdf0')}</g><circle cx="${x}" cy="${y}" r="${r + 4}" fill="none" stroke="#fff" stroke-width="1.200" stroke-dasharray="2.500 3"/>`;
    add('stb-daytime', '320 232', 'ひるまでも そらには ほしが ある。みえないのは、ほしよりも そらの ほうが あかるいから。くうきの ちいさな つぶに たいようの ひかりが あたって、いろいろな ほうこうに はねかえるので、そらが あかるく みえる', `
      ${night('stb-daytime-a', 232, '#6fb0da', '#c9e4ee')}${sun(38, 38, 20)}
      ${g(208, 28, 8)}${g(284, 36, 10)}${g(246, 62, 7)}${g(302, 82, 7)}
      ${ray(58, 57, 78, 82, '#f6c84f', 5)}${ray(66, 47, 136, 82, '#f6c84f', 5)}${ray(47, 64, 57, 124, '#f6c84f', 5)}
      ${p(86, 95, [-60, 20, 110, 190])}${p(150, 92, [-75, 0, 80, 150])}${p(60, 141, [-20, 60, 160])}
      ${cloud(300, 124, 0.9)}
      <path d="M0 196Q80 180 170 192T320 186V232H0Z" fill="#8dbb80"/><path d="M0 212Q120 198 320 210V232H0Z" fill="#74a56e"/>
      <path d="M262 192v-20l16 -13l16 13v20Z" fill="#f3e6d6"/><path d="M258 174l20 -17l20 17Z" fill="#c9634e"/><path d="M273 180h10v12h-10z" fill="#8a6449"/>${tree(236, 194, 0.9)}
      ${shadow(196, 206, 12)}${gaze(196, 206, 1.05, { top: '#c9634e' })}
      ${tag(240, 106, 'ほしは ある', 246, 74)}${txt(244, 146, 'でも そらが まぶしい', 12.5, INK)}
      ${txt(136, 224, 'くうきの つぶで ひかりが ちらばる', 12.5, INK)}`);
  }

  add('stb-day-scope', '320 216', '1とうせいの ような あかるい ほしなら、ぼうえんきょうを つかうと ひるまでも みられる。うちゅうには くうきが ないので、ひるでも そらは くろい', `
    ${night('stb-day-scope-a', 216, '#6fb0da', '#c9e4ee')}
    ${cloud(40, 30, 0.8)}
    <path d="M0 178Q90 166 190 178V216H0Z" fill="#8dbb80"/><path d="M0 192Q90 182 190 194V216H0Z" fill="#74a56e"/>
    <path d="M94 116L128 90L112 76Z" fill="#fff" opacity=".35"/><circle cx="142" cy="56" r="32" fill="#fffdf8"/><circle cx="142" cy="56" r="28" fill="#8ec4e2"/>${star(142, 56, 12, '#fffbe2')}<path d="M120 40A28 28 0 0 1 140 28" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>
    ${shadow(72, 187, 22)}${scope(76, 142, 1.15, -50)}${shadow(38, 191, 11)}${gaze(38, 191, 1.08, { top: '#c9634e' })}
    <rect x="194" width="126" height="216" fill="#0c1022"/>
    ${dots([[210, 22], [228, 66], [206, 96], [304, 98], [262, 104], [310, 20], [236, 30], [306, 134]], 1.3, 1)}${star(214, 48, 6, '#fffbe6')}${star(300, 118, 5, '#fffbe6')}
    <circle cx="272" cy="54" r="30" fill="#f2cf6b" opacity=".2"/><circle cx="272" cy="54" r="19" fill="#fbe7a2"/>
    <clipPath id="stb-day-scope-c"><rect x="194" width="126" height="216"/></clipPath><g clip-path="url(#stb-day-scope-c)"><circle cx="258" cy="258" r="102" fill="#8fc0dc" opacity=".35"/><circle cx="258" cy="258" r="97" fill="#5d9cc8"/><path d="M212 178Q236 168 256 176Q250 192 226 198Z" fill="#8dbb80"/><path d="M262 172Q286 172 300 182M210 200Q240 192 270 198" stroke="#fff" stroke-width="5" opacity=".7" fill="none" stroke-linecap="round"/></g>
    <path d="M192 0V216" stroke="#fffaf0" stroke-width="4"/>
    ${tag(58, 72, '1とうせい', 130, 58)}${txt(95, 210, 'ぼうえんきょうで', 12.5, INK)}${lt(257, 136, 'うちゅうは')}${lt(257, 152, 'ひるも くろい')}`);

  {
    const B = [[-17, -8], [-8, -18], [5, -20], [16, -12], [-3, -9], [10, -4], [20, -2], [-20, -2]], D = [[-18, 8], [-9, 17], [4, 20], [15, 13], [-4, 9], [9, 7], [19, 4], [-12, 4]];
    const ball = (y, mode) => `<g transform="translate(40 ${y})"><circle r="25" fill="#2b3566"/><path d="M-25 0A25 25 0 0 1 25 0Z" fill="#46549a"/>${dots(mode === 2 ? B.slice(1, 6) : B, 1.5, 1)}${mode ? '<path d="M-25 0A25 25 0 0 0 25 0Z" fill="#36604f"/>' : dots(D, 1.5, 1)}${mode === 2 ? dots([B[0], B[6], B[7]], 1.2, 0.3) : ''}<path d="M-25 0H25" stroke="#8fb5a0" stroke-width="1.600"/>${mode ? '' : '<circle r="4.500" fill="#6aa7cf"/><path d="M-3 -2Q1 -4 3 0Q0 3 -3 -2Z" fill="#7fb48f"/>'}${mode ? '<g transform="translate(0 1)">' + back(0, 0, 0.3) + '</g>' : ''}</g>`;
    const bar = (y, w, c, d, s, n) => `${lt(78, y - 13, s, 12, 'start')}<rect x="78" y="${y - 7}" width="${w}" height="22" rx="4" fill="${d}"/><rect x="78" y="${y - 7}" width="${w}" height="15" rx="4" fill="${c}"/>${dots([...Array(Math.round(w / 12.5))].map((_, i) => [84 + i * 12.5, y + (i % 2 ? 6 : -1)]), 1.5, 0.95)}${txt(82 + w, y + 9, n, 14, '#ffe9a8', 'start', 700)}`;
    add('stb-count', '320 226', '1とうせいから 6とうせいまでの ほしは、そら ぜんぶで やく8600こ。ちへいせんより うえに でて いるのは はんぶんの やく4300こ。ひくい ほしは みえにくいので、いちどに みえるのは やく3000こ', `
      ${night('stb-count-a', 226)}${dots([[300, 18], [280, 100], [308, 150], [230, 92], [246, 160], [14, 66], [70, 72]], 1, 0.5)}
      ${ball(38, 0)}${ball(100, 1)}${ball(162, 2)}
      ${bar(41, 150, '#7fb0d8', '#5a88b4', 'そら ぜんぶ', 'やく8600こ')}${bar(103, 75, '#8fc3b0', '#659a88', 'ちへいせんの うえ', 'やく4300こ')}${bar(165, 52.3, '#edc25c', '#c79a3c', 'いちどに みえる', 'やく3000こ')}
      <rect y="198" width="320" height="28" fill="#2a4b42"/>${lt(160, 216, '6とうせいまで（めで みえる いちばん くらい ほし）', 12)}`);
  }

  add('stb-magnitude', '320 226', 'ほしの あかるさは「とうきゅう」で あらわす。いちばん あかるい ほしを 1とうせい、めで みえる いちばん くらい ほしを 6とうせいと した。1とう ちがうと やく2.5ばい、5とう ちがうと 100ばい。1とうせいは 21こ', `
    ${night('stb-magnitude-a', 226, '#161c3a', '#4c4f86')}${lt(36, 20, 'あかるい', 12)}${lt(286, 20, 'くらい', 12)}
    <path d="M66 16H254" stroke="${L}" stroke-width="1.200" opacity=".6"/><path d="M262 16l-8 -4v8Z" fill="${L}" opacity=".8"/>
    ${[23, 17, 13, 9.5, 6.5, 4].map((r, i) => `<circle cx="${36 + i * 50}" cy="62" r="${(r * 1.18).toFixed(1)}" fill="#fff6d6" opacity="${(0.24 - i * 0.02).toFixed(2)}"/>${star(36 + i * 50, 62, r, '#fbe6a4', +(1 - i * 0.08).toFixed(2))}${lt(36 + i * 50, 110, `${i + 1}とう`)}`).join('')}
    <path d="M36 117Q61 138 82 121" fill="none" stroke="${GOLD}" stroke-width="2" stroke-linecap="round"/><path d="M87 116l-9 2l6 7Z" fill="${GOLD}"/>${lt(60, 146, 'やく2.5ばい')}
    <path d="M36 158V150M286 158V117M36 158H286" stroke="${L}" stroke-width="1.500" fill="none"/>${lt(200, 151, '1とうと 6とうで 100ばい', 13)}
    ${hill(188, 226)}${houses(240, 190)}${tree(218, 192, 0.8, '#3f7360')}${tree(20, 192, 1, '#3f7360')}
    ${back(56, 199, 0.82, { point: true })}${back(80, 198, 0.62, { top: '#e5b844', long: true })}
    ${tag(158, 210, '1とうせいは 21こ')}`);

  {
    const bd = (x, y, w, h, c, d) => { let s = ''; for (let j = y + 8; j < y + h - 8; j += 11) for (let i = x + 5; i < x + w - 7; i += 10) if ((i * 3 + j * 7 + x) % 5) s += `M${i} ${j}h5v5h-5z`; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w - 5}" y="${y}" width="5" height="${h}" fill="${d}"/><path d="${s}" fill="#f6d980"/>`; };
    const grain = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff3cf"/>`;
    add('stb-city', '320 236', 'まちの あかりの ひかりが、くうきの なかの ちりや すいてきに はねかえされて、めに とどく。だから おおきな まちでは ほしが ほとんど みえず、そら ぜんたいが しろっぽく みえる', `
      ${night('stb-city-a', 236, '#141a36', '#343a6e')}${grad('stb-city-b', '#5f6684', '#cbbd9d')}<rect width="160" height="236" fill="url(#stb-city-b)"/>
      ${star(28, 20, 5, '#fff', 0.7)}
      ${bd(4, 124, 34, 84, '#3d4763', '#2f3850')}${bd(42, 104, 26, 104, '#48536f', '#384158')}${bd(120, 136, 38, 72, '#3d4763', '#2f3850')}
      <path d="M72 208V152Q72 146 80 146" stroke="#2f3850" stroke-width="3" fill="none"/><path d="M76 143h12l2 6H74Z" fill="#2f3850"/><circle cx="82" cy="152" r="4.500" fill="#fff3c0"/><circle cx="82" cy="152" r="12" fill="#fff3c0" opacity=".35"/>
      ${ray(83, 140, 91, 87, '#fff3c0', 4.5)}${ray(58, 98, 82, 82, '#fff3c0', 4.5)}${ray(136, 130, 109, 88, '#fff3c0', 4.5)}
      ${[[92, 78, 3], [100, 74, 2.4], [106, 80, 3], [84, 74, 2], [98, 82, 2.2], [114, 74, 2], [74, 68, 1.8], [126, 66, 1.8], [46, 72, 1.6], [140, 88, 1.6], [24, 80, 1.6]].map(a => grain(...a)).join('')}
      ${ray(98, 90, 103, 162, '#ffe7a0', 5)}
      <path d="M0 206H160V236H0Z" fill="#5d6478"/><path d="M0 206H160V210H0Z" fill="#7a8194"/>
      ${gaze(102, 211, 1.02, { top: '#c9634e', long: true })}
      ${dots([[176, 22], [190, 58], [204, 34], [222, 72], [236, 20], [250, 46], [262, 84], [276, 26], [288, 60], [306, 30], [310, 92], [182, 98], [208, 112], [240, 104], [294, 112], [226, 128], [264, 136], [184, 138], [308, 142], [246, 64], [270, 110], [198, 82]], 1.2, 0.95)}${star(196, 44, 8)}${star(260, 62, 9, '#cfe4ff')}${star(300, 76, 7)}${star(216, 94, 7, '#f3b494')}${star(286, 128, 6)}${star(280, 14, 6)}
      <path d="M160 196Q200 170 240 186T320 172V236H160Z" fill="#26433f"/><path d="M160 208Q240 194 320 206V236H160Z" fill="#2f5748"/>${tree(296, 206, 1.1, '#3f7360')}${tree(276, 208, 0.8, '#356552')}${gaze(214, 212, 1.02, { f: 1, top: '#5f9f9f' })}
      ${split(236)}
      ${tag(84, 48, 'ちりや すいてき', 100, 74)}${lt(80, 228, 'まち：しろっぽい')}${lt(240, 228, 'くらい ところ')}`);
  }

  {
    const A = [[24, 58], [46, 66], [62, 78], [80, 90], [84, 112], [116, 114], [126, 90]], Z = [[14, 84], [50, 54], [70, 92], [82, 74], [66, 122], [118, 128], [138, 76]];
    const link = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]];
    const con = (P, x) => `<path d="${link.map(([a, b]) => `M${P[a][0] + x} ${P[a][1]}L${P[b][0] + x} ${P[b][1]}`).join('')}" stroke="${L}" stroke-width="1.300" stroke-dasharray="3 3" opacity=".75"/>${P.map(p => star(p[0] + x, p[1], 8)).join('')}`;
    add('stb-constellation', '320 216', 'こうせいは とても とおいので、すうねんや すうじゅうねんでは いちが ほとんど かわらない。でも なんまんねん、なんじゅうまんねんと たつと、せいざの かたちも まるっきり かわる', `
      ${night('stb-constellation-a', 216)}
      ${con(A, 4)}<g opacity=".45">${A.map(p => `<circle cx="${p[0] + 165}" cy="${p[1]}" r="3.500" fill="none" stroke="#fff"/>`).join('')}</g>${A.map((p, i) => { const q = Z[i], d = Math.hypot(q[0] - p[0], q[1] - p[1]), u = (q[0] - p[0]) / d, v = (q[1] - p[1]) / d; return dash(`M${(p[0] + 165 + u * 5).toFixed(1)} ${(p[1] + v * 5).toFixed(1)}L${(q[0] + 165 - u * 7).toFixed(1)} ${(q[1] - v * 7).toFixed(1)}`, '#f3b494', 1.8, 1); }).join('')}${con(Z, 165)}
      ${dots([[20, 130], [140, 44], [96, 48], [184, 136], [306, 46], [250, 142]], 1, 0.6)}
      ${hill(166, 216, '#36604f', '#2a4b42', 0, 160)}<path d="M160 172Q200 142 250 166T320 156V216H160Z" fill="#3f5c56"/><path d="M160 180Q240 168 320 180V216H160Z" fill="#2a4b42"/>
      ${houses(98, 170)}${back(36, 182, 0.8)}${back(58, 182, 0.62, { top: '#e5b844', long: true })}
      ${split(216)}<rect y="188" width="320" height="28" fill="#23403a"/>
      ${lt(80, 24, 'いま', 13)}${lt(241, 24, 'なんまんねんも あと', 13)}${lt(160, 207, 'ほしは すこしずつ ばらばらに うごく', 13)}`);
  }

  add('stb-halley', '320 254', '1718ねん、ハレーは じぶんが はかった ほしの いちを、やく1900ねん まえの ヒッパルコスの きろくと くらべた。シリウスは やく0.5ど、アークツルスは やく1ど みなみへ ずれて いた。これを「こゆううんどう」の はっけんと いう', `
    ${night('stb-halley-a', 254, '#1a2040', '#4c4f86')}
    ${dots([[20, 48], [92, 44], [160, 60], [300, 46], [208, 116], [112, 112], [284, 176]], 1.1, 0.7)}
    
    ${[[158, 62, 36, 'シリウス', 'やく0.5ど'], [240, 50, 72, 'アークツルス', 'やく1ど']].map(([x, y, d, a, b]) => `<circle cx="${x}" cy="${y}" r="7.500" fill="#8fc0dc" opacity=".25"/><circle cx="${x}" cy="${y}" r="7.500" fill="none" stroke="#a9d3ea" stroke-width="2" stroke-dasharray="3 2.500"/><circle cx="${x}" cy="${y}" r="1.800" fill="#a9d3ea"/>${ray(x, y + 9, x, y + d - 7, '#f3b494', 5)}${star(x, y + d, 10)}${lt(x, y + d + 26, a)}${lt(x, y + d + 42, b)}`).join('')}
    ${lt(294, 96, 'みなみ', 12)}${arrow(294, 126, 180, 22, L, 5)}
    <path d="M0 190H320V254H0Z" fill="#8a6449"/><path d="M0 190H320V197H0Z" fill="#a57b58"/>
    <g transform="translate(52 214)"><path d="M-22 -30Q-24 -52 -8 -55H8Q24 -52 22 -30V-20H-22Z" fill="#7a4a42"/><path d="M-6 -54H6L4 -34L0 -30L-4 -34Z" fill="#fffdf8"/><path d="M-17 -80C-26 -70 -26 -50 -17 -44C-10 -42 -10 -48 -10 -56H10C10 -48 10 -42 17 -44C26 -50 26 -70 17 -80C12 -97 -12 -97 -17 -80Z" fill="#a58a70"/><path d="M-19 -70q-4 6 0 11M19 -70q4 6 0 11M-16 -56q-3 5 1 9M16 -56q3 5 -1 9" stroke="#8a7058" stroke-width="2" fill="none" stroke-linecap="round"/><circle cy="-70" r="14" fill="#f3cfae"/><path d="M-14 -72Q-12 -84 0 -88Q12 -84 14 -72Q8 -80 0 -84Q-8 -80 -14 -72Z" fill="#a58a70"/><circle cx="-5" cy="-69" r="1.500" fill="${INK}"/><circle cx="5" cy="-69" r="1.500" fill="${INK}"/><circle cx="-8" cy="-65" r="2.300" fill="#e3aab2"/><circle cx="8" cy="-65" r="2.300" fill="#e3aab2"/><path d="M-3 -63Q0 -60.500 3 -63" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/></g>
    <path d="M6 192L98 192L106 212H-2Z" fill="#f0e2bd"/><path d="M6 192q-5 -4 0 -7h90q6 3 2 7Z" fill="#d9c493"/><g fill="none" stroke="#7fa9c4" stroke-width="1.600"><circle cx="30" cy="201" r="2.600"/><circle cx="62" cy="199" r="2.600"/></g><path d="M34 206l3 1M66 206l5 1M16 200h6M80 203h8" stroke="#b89a68" stroke-width="1.600" stroke-linecap="round"/><circle cx="30" cy="207" r="1.800" fill="#d08c3c"/><circle cx="62" cy="208" r="1.800" fill="#d08c3c"/><path d="M28 192L20 187M76 192L84 187" stroke="#7a4a42" stroke-width="8" stroke-linecap="round"/><circle cx="31" cy="194" r="3.500" fill="#f3cfae"/><circle cx="73" cy="194" r="3.500" fill="#f3cfae"/>
    ${lt(160, 24, '1718ねん ハレーが くらべた', 14)}
    <circle cx="124" cy="209" r="5.500" fill="none" stroke="#bfe2f4" stroke-width="2" stroke-dasharray="3 2"/>${lt(136, 213, 'やく1900ねん まえの', 12, 'start')}${lt(136, 228, 'ヒッパルコスの きろく', 12, 'start')}
    <g transform="translate(104 35)">${star(20, 207, 7)}${lt(32, 211, 'ハレーの とき', 12, 'start')}</g>`);

  add('stb-look', '320 262', 'みてみよう。はれた よる、いえの まどから、いちばん あかるい ほしを 1つ みつけて、まわりに みえる ほしを かぞえる。なんこ みえるか よそうしてから。ベランダに でる ときは おとなと いっしょに、てすりには ちかづかない', `
    ${bg(262, '#6d7395')}<rect y="186" width="320" height="76" fill="#8a7568"/><rect y="182" width="320" height="6" fill="#8d92b0"/>
    <rect x="50" y="10" width="226" height="138" rx="3" fill="#a99c8f"/>${grad('stb-look-a', '#171d3b', '#474b84')}<rect x="57" y="17" width="212" height="124" fill="url(#stb-look-a)"/>
    ${dots([[84, 42], [96, 78], [136, 34], [148, 68], [130, 94], [76, 62], [186, 40], [214, 66], [244, 34], [256, 88], [196, 98]], 1.6, 1)}${star(114, 58, 15)}<circle cx="114" cy="58" r="40" fill="none" stroke="#fff" stroke-width="1.300" stroke-dasharray="4 4" opacity=".7"/>
    <path d="M57 141V128Q110 118 160 128T269 122V141Z" fill="#26433f"/>${houses(200, 130, '#1d2542')}
    <path d="M163 17V141" stroke="#a99c8f" stroke-width="6"/><rect x="44" y="146" width="238" height="8" rx="2" fill="#c2b5a6"/>
    <path d="M30 4H296" stroke="#5a4334" stroke-width="4" stroke-linecap="round"/><path d="M32 6H66Q60 80 42 160H30Q34 80 32 6Z" fill="#c98472"/><path d="M294 6H260Q266 80 284 160H296Q292 80 294 6Z" fill="#c98472"/><path d="M42 6Q42 90 36 160M52 6Q52 80 42 140M284 6Q284 90 290 160M274 6Q274 80 284 140" stroke="#b06d5d" stroke-width="2" fill="none"/>
    ${shadow(196, 212, 20)}${shadow(142, 213, 14)}${back(196, 210, 1.72, { top: '#5f9f7f', bottom: '#4a4f66' })}${back(142, 212, 1.2, { top: '#e5b844', bottom: '#c9634e', long: true, point: false })}
    ${tag(114, 115, '1、2、3…')}${tag(214, 32, 'なんこ みえる？', undefined, undefined, 11.5)}
    <rect y="218" width="320" height="44" fill="#5f5048"/><path d="M26 227l13 23H13Z" fill="#edc25c" stroke="#edc25c" stroke-width="3" stroke-linejoin="round"/>${txt(26, 248, '！', 14, INK, 'middle', 700)}
    ${lt(180, 236, 'へやの まどから。ベランダは おとなと', 12.5)}${lt(180, 253, 'てすりには ちかづかない', 12.5)}`);

  add('tw-bend', '320 250', 'ほしの ひかりは、ちじょうに とどくまでに くうきの そうを とおる。くうきには おんどの ちがいなどで わずかに こさの ちがいが あり、ひかりは すこし まがる。これを シンチレーションと いう', `
    ${night('tw-bend-a', 250, '#12172f', '#2b3262')}${dots([[30, 24], [84, 46], [230, 20], [306, 20], [120, 16]])}
    ${grad('tw-bend-b', '#3f5f96', '#7fa6cc')}<path d="M0 72Q160 58 320 72V250H0Z" fill="url(#tw-bend-b)"/>
    ${blob(130, 104, 56, 15, 1)}${blob(196, 140, 60, 15, 0)}${blob(138, 174, 52, 14, 1)}${blob(290, 118, 34, 10, 1)}${blob(24, 128, 36, 10, 0)}
    ${dash('M174 40L158 188', L, 1.6, 0.95)}
    ${beam('M174 40L171 80L154 106L182 140L167 168L158 188', 3)}${star(174, 28, 15)}
    ${hill(216, 250)}${tree(262, 220, 1.1, '#3f7360')}${tree(286, 222, 0.8, '#3a6b58')}
    ${shadow(154, 226, 12)}${gaze(153.5, 226, 1.1)}
    ${tag(268, 44, 'うちゅう')}${tag(264, 88, 'くうきの そう')}${tag(60, 156, 'すこしずつ まがる', 176, 131)}${lt(160, 243, 'てんせん＝まっすぐの みち', 12)}`);

  {
    const thermo = (x, y, warm) => `<path d="M${x} ${y}V${y + 34}" stroke="#fffdf8" stroke-width="11" stroke-linecap="round"/><circle cx="${x}" cy="${y + 40}" r="9" fill="#fffdf8"/><circle cx="${x}" cy="${y + 40}" r="6" fill="${warm ? '#d2604a' : '#4d8fc2'}"/><path d="M${x} ${y + 40}V${y + (warm ? 6 : 27)}" stroke="${warm ? '#d2604a' : '#4d8fc2'}" stroke-width="4.500" stroke-linecap="round"/>`;
    add('tw-warm-cool', '320 236', 'ひかりの まがりかたは くうきの おんどで かわる。あたたかい くうきは ひかりを あまり まげず、つめたい くうきは ひかりを よく まげる', `
      ${night('tw-warm-cool-a', 236, '#161c3a', '#363c70')}${dots([[70, 52], [140, 48], [104, 66], [232, 50], [304, 60], [262, 70], [16, 74], [180, 80]])}
      ${grad('tw-warm-cool-b', '#d99461', '#efc094')}${grad('tw-warm-cool-c', '#7bb6d6', '#bfe2ee')}
      <path d="M0 94Q40 82 80 92T160 90V236H0Z" fill="url(#tw-warm-cool-b)"/><path d="M160 90Q200 82 240 92T320 90V236H160Z" fill="url(#tw-warm-cool-c)"/>
      ${dash('M74 91L148 165', '#7a4c30', 1.6, 0.9)}${dash('M234 91L308 165', '#33607c', 1.6, 0.9)}
      ${beam('M35 52L74 91L130 164', 3.2, '#fbe9a6')}${beam('M195 52L234 91L250 164', 3.2, '#fbe9a6')}${arrow(134, 169, 142.5, 6, '#fbe9a6', 7)}${arrow(251.5, 171, 167.6, 6, '#fbe9a6', 7)}
      ${star(30, 47, 11)}${star(190, 47, 11)}
      ${thermo(24, 118, 1)}${thermo(184, 118, 0)}
      ${split(236)}<path d="M0 206H320V236H0Z" fill="#2a4b42"/><path d="M158 206h4v30h-4z" fill="#2a4b42"/>
      ${lt(79, 22, 'あたたかい くうき', 13)}${lt(241, 22, 'つめたい くうき', 13)}${tag(80, 190, 'あまり まがらない')}${tag(241, 190, 'よく まがる')}
      ${lt(160, 225, 'きいろ＝ほしの ひかり、てんせん＝まっすぐ', 12.5)}`);
  }

  {
    const pane = (x, B, d, up, f) => `<g transform="translate(${x} 0)">${B.map(b => blob(...b)).join('')}${up}${beam(d, 2.8)}${star(82, 32, 11)}${dots([[24, 34], [126, 24], [140, 46]], 1, 0.7)}${gaze(78, 214, 0.95, { top: '#c9634e', f })}</g>`;
    add('tw-bubbles', '320 244', 'おんどの ちがう くうきは、あたたかい くうきや つめたい くうきの あわの ような かたまりに なって、あがったり さがったり して いる。ひかりは かたまりに はいる たびに すこし まがり、かたまりが うごくので まがりかたも かわりつづける', `
      ${night('tw-bubbles-a', 244, '#12172f', '#2b3262')}${grad('tw-bubbles-b', '#3f5f96', '#7fa6cc')}<path d="M0 62Q160 52 320 62V244H0Z" fill="url(#tw-bubbles-b)"/>
      ${hill(208, 244)}
      ${pane(0, [[62, 142, 38, 15, 1], [104, 94, 38, 15, 0]], 'M82 42L83 78L100 104L62 146L74.600 181', arrow(44, 80, 0, 18, '#f2b27c', 6) + arrow(130, 140, 180, 20, '#c3e8f7', 6), -1)}
      ${pane(160, [[62, 94, 38, 15, 1], [104, 142, 38, 15, 0]], 'M82 42L81 78L62 104L104 148L81.500 181', dash('M62 158V114', '#f2b27c', 1.8, 0.9) + dash('M126 78V122', '#c3e8f7', 1.8, 0.9), 1)}
      ${split(244)}<rect x="156" y="222" width="8" height="22" fill="#2a4b42"/>
      ${lt(34, 24, 'いま', 13)}${lt(197, 20, 'すこし あと', 12)}
      ${tag(44, 116, 'あたたかい', 46, 138, 11.5)}${tag(117, 72, 'つめたい', 116, 93, 11.5)}
      ${lt(160, 236, 'かたまりが うごくと ひかりの みちが かわる', 12.5)}`);
  }

  {
    const V = [[130, [[0, 0], [11, -9], [-10, 10]], 'いま'], [205, [[4, 6], [15, -4], [-7, 15], [-9, -8]], 'つぎ'], [280, [[-8, 2], [6, -10], [-15, 12], [2, 16], [14, 5]], 'そのつぎ']];
    add('tw-speckle', '320 232', 'ちきゅうの たいきは むらが あるので、くうきの かたまりごとに、ひとつの てんの ような ほしから いくつもの ぞうが できる。くうきは いつも うごいて いるので、ぞうの かずと ばしょも いつも かわる', `
      ${night('tw-speckle-a', 232, '#161c3a', '#4c4f86')}${dots([[14, 20], [90, 70], [14, 74], [310, 160], [166, 164], [246, 156]], 1, 0.7)}
      <path d="M0 92Q160 80 320 92V200H0Z" fill="${AIR}" opacity=".45"/>${blob(34, 112, 26, 9, 1)}${blob(62, 134, 24, 8, 0)}
      ${beam('M48 52L49 104L56 132L55 150', 2.2)}${star(48, 46, 13)}
      ${hill(200, 232)}${scope(44, 172, 0.95, -62)}
      <path d="M68 158Q84 124 96 112" stroke="${L}" stroke-width="1.500" stroke-dasharray="4 4" fill="none"/>
      ${V.map(([x, P]) => `<circle cx="${x}" cy="88" r="34.500" fill="#dfe6e8"/><circle cx="${x}" cy="88" r="31" fill="#141a35"/><circle cx="${x}" cy="88" r="25" fill="#3b477c" opacity=".5"/>${P.map(([a, b], i) => star(x + a, 88 + b, i % 2 ? 6 : 7.5)).join('')}`).join('')}
      <path d="M167 85l5 3l-5 3zM242 85l5 3l-5 3z" fill="${GOLD}" stroke="${GOLD}" stroke-width="1.500" stroke-linejoin="round"/>
      ${V.map(([x, , s]) => lt(x, 142, s)).join('')}${lt(48, 24, 'ほしは ひとつ', 12)}${lt(207, 38, 'ぼうえんきょうで おおきく すると', 12)}
      ${lt(205, 176, 'ぞうの かずと ばしょが', 13)}${lt(205, 194, 'いつも かわる', 13)}${lt(205, 222, '→ キラキラ', 13)}`);
  }

  {
    const P = (x, warm, d, s, on, bx) => `<g transform="translate(${x} 0)">${blob(bx, 100, 38, 15, warm)}${beam(d, 2.6)}${star(56, 26, 11)}<circle cx="24" cy="150" r="15" fill="#fffdf8"/><circle cx="24" cy="150" r="12.500" fill="#1c2344"/>${on ? star(24, 150, 8) : '<circle cx="24" cy="150" r="4" fill="none" stroke="#8d95c0" stroke-width="1.200" stroke-dasharray="2 2"/>'}<circle cx="38.500" cy="165" r="2.600" fill="#fffdf8"/><circle cx="43" cy="170" r="1.600" fill="#fffdf8"/>${shadow(54, 211, 11)}${gaze(52, 210, 1, { top: '#e09d62' })}${lt(53, 228, s, 13)}</g>`;
    add('tw-blink', '320 238', 'ほしから めには、ほとんど 1ぽんの ひかりの すじしか とどかない。その ひかりが くうきで そらされると、ほしは いっしゅん きえた ように みえ、また あらわれる', `
      ${night('tw-blink-a', 238, '#12172f', '#2b3262')}${grad('tw-blink-b', '#3f5f96', '#7fa6cc')}<path d="M0 62Q160 54 320 62V238H0Z" fill="url(#tw-blink-b)"/>${dots([[20, 30], [90, 40], [128, 22], [196, 44], [234, 28], [306, 38]], 1, 0.7)}
      ${hill(200, 238)}
      ${P(0, 0, 'M56 36L56 174', 'みえる', 1, 56)}${P(107, 1, 'M56 36L56 96L87 206', 'きえた！', 0, 62)}${P(214, 0, 'M56 36L56 174', 'また みえる', 1, 56)}
      <circle cx="194" cy="206" r="8" fill="${LIGHT}" opacity=".35"/>${split(238, 107)}${split(238, 214)}`);
  }

  {
    const w = P => P.map(([x, y], i) => `${i ? 'L' : 'M'}${(x + 2.2 * Math.sin(y * 0.62)).toFixed(1)} ${y.toFixed(1)}`).join('') + 'Z';
    const seg = C => { const o = []; C.forEach(([x, y], i) => { const [a, b] = C[(i + 1) % C.length], n = Math.max(1, Math.round(Math.abs(b - y) / 2)); for (let k = 0; k < n; k++) o.push([x + (a - x) * k / n, y + (b - y) * k / n]); }); return w(o); };
    const X = 186, sy = (x, y) => [X + x, 112 + y];
    const car = C => seg(C.map(p => sy(...p)));
    add('tw-road', '320 226', 'あつい ひに、ねっした どうろから あがる くうきの ゆらぎで、とおくの くるまが ゆらゆら して みえる。おんどの ちがう くうきで ひかりが まがるから', `
      ${night('tw-road-a', 226, '#7db9de', '#e3eee6')}${sun(286, 36, 17)}${cloud(40, 74, 0.7)}
      <path d="M0 106Q60 84 120 100T240 92T320 100V130H0Z" fill="#a9c9a4"/><path d="M0 114H320V226H0Z" fill="#c9cf94"/><path d="M0 114H320V122H0Z" fill="#b3bf85"/>
      <path d="M130 114H206L300 226H20Z" fill="#7d8287"/><path d="M130 114H206L218 128H116Z" fill="#a3a8aa"/><path d="M167 118v7M166 134v12M165 158v18M163 190v30" stroke="#fffdf8" stroke-width="3"/><path d="M133 114L30 226M203 114L290 226" stroke="#e8e8e2" stroke-width="2" opacity=".8"/>
      <ellipse cx="${X}" cy="128" rx="26" ry="4" fill="#dcebee" opacity=".7"/>
      <path d="${car([[-22, -12], [-16, -14], [-11, -29], [11, -29], [16, -14], [22, -12], [23, 7], [-23, 7]])}" fill="#c9634e"/><path d="${car([[-12, -14], [-8.5, -26], [8.5, -26], [12, -14]])}" fill="#cfe5ee"/><path d="${car([[-23, 0], [23, 0], [23, 7], [-23, 7]])}" fill="#a44b3a"/><path d="${car([[-20, 7], [-13, 7], [-13, 14], [-20, 14]])}${car([[13, 7], [20, 7], [20, 14], [13, 14]])}" fill="${INK}"/><path d="${car([[-19, -8], [-11, -8], [-11, -3], [-19, -3]])}${car([[11, -8], [19, -8], [19, -3], [11, -3]])}" fill="#fbeeb0"/>
      <g fill="none" stroke="#fff6dc" stroke-width="2.200" stroke-linecap="round" opacity=".85">${[140, 156, 214, 230].map((x, i) => `<path d="M${x} ${140 + i % 2 * 5}q-7 -7 0 -14t0 -14t0 -14"/>`).join('')}</g><g fill="none" stroke="#fff6dc" stroke-width="1.600" stroke-linecap="round" opacity=".7"><path d="M176 146q-5 -5 0 -10t0 -10M196 148q-5 -5 0 -10t0 -10"/></g>
      ${tag(72, 28, 'ねっした みちから')}${tag(72, 50, 'あがる くうき', 139, 113)}${tag(186, 62, 'ゆらゆら', undefined, undefined, 13)}
      ${tag(234, 178, 'ほしの またたきと')}${tag(234, 200, 'おなじ しくみ')}`);
  }

  {
    const zig = (x, a) => `M${x} 74L${x} 96L${x - a} 122L${x + a} 148L${x} 168`;
    add('tw-point-disk', '320 254', 'ほし（こうせい）は とても とおいので てんに しか みえない。わくせいは ずっと ちかいので、ぼうえんきょうで みると まるい かたちが みえる。まるの あちこちから くる ひかりが ゆれても ならされるので、わくせいは ほしほど またたかない', `
      ${night('tw-point-disk-a', 254, '#12172f', '#2b3262')}${dots([[20, 40], [130, 50], [40, 74], [180, 60], [306, 44], [296, 78]], 1, 0.6)}
      ${grad('tw-point-disk-b', '#3f5f96', '#7fa6cc')}<path d="M0 88Q160 80 320 88V254H0Z" fill="url(#tw-point-disk-b)"/>
      ${blob(62, 116, 34, 12, 1)}${blob(98, 146, 34, 12, 0)}${blob(222, 116, 38, 12, 0)}${blob(258, 146, 38, 12, 1)}
      ${beam('M80 54L80 96L67 122L95 148L81 170', 2.6)}<circle cx="80" cy="52" r="6" fill="#fff" opacity=".25"/><circle cx="80" cy="52" r="2.600" fill="#fff"/>
      ${beam(zig(228, 7), 1.7)}${beam(zig(241, -7), 1.7)}${beam(zig(254, 6), 1.7)}
      <clipPath id="tw-point-disk-c"><circle cx="241" cy="54" r="20"/></clipPath><circle cx="241" cy="54" r="20" fill="#ecca98"/><g clip-path="url(#tw-point-disk-c)"><path d="M218 46Q241 50 264 46M218 62Q241 67 264 62" stroke="#c98d5f" stroke-width="4.500" fill="none"/><path d="M218 54Q241 58 264 54" stroke="#f8e6c4" stroke-width="3" fill="none"/><path d="M246 30Q268 54 240 78H270V30Z" fill="#6b4a3a" opacity=".25"/></g>
      ${hill(222, 254)}
      ${star(81, 188, 18)}<path d="M104 176l5 -3M104 200l5 3M58 176l-5 -3M58 200l-5 3" stroke="${GOLD}" stroke-width="2.200" stroke-linecap="round"/><circle cx="241" cy="188" r="17" fill="#f7e2b2" opacity=".3"/><circle cx="241" cy="188" r="12" fill="#f7e2b2"/>
      ${back(24, 232, 0.8)}${back(184, 232, 0.8, { top: '#e5b844', long: true })}${split(254)}
      ${lt(80, 24, 'ほし', 14)}${lt(241, 24, 'わくせい', 14)}${tag(114, 52, 'てん')}${tag(290, 54, 'まる')}${lt(84, 246, 'キラキラ', 13)}${lt(241, 246, 'あまり またたかない', 13)}`);
  }

  add('tw-far', '320 200', 'たいようの つぎに ちかい こうせい プロキシマ・ケンタウリでも、ちきゅうから 4こうねん あまり（ひかりの はやさで 4ねん あまり かかる きょり）。くらくて めだけでは みえない', `
    ${night('tw-far-a', 200, '#12172f', '#363c70')}${dots([[90, 30], [130, 116], [170, 22], [204, 134], [240, 34], [300, 24], [150, 172], [306, 176], [250, 160], [24, 26], [120, 60], [210, 104]])}${star(196, 36, 5, '#cfe4ff')}${star(140, 146, 5)}
    <circle cx="40" cy="190" r="82" fill="#8fc0dc" opacity=".22"/><circle cx="40" cy="190" r="74" fill="#4f86b4"/><path d="M-6 132Q20 122 44 128Q56 142 40 156Q14 158 -6 146Z" fill="#6fa884"/><path d="M70 150Q92 150 104 166Q96 184 78 178Z" fill="#6fa884"/><path d="M40 116A74 74 0 0 1 114 190V200H90Q96 140 40 116Z" fill="#1f3a60" opacity=".35"/>
    ${gaze(48, 119, 1, { top: '#c9634e', rot: 4 })}
    ${dash('M88 84H262', LIGHT, 3, 1)}${arrow(80, 84, 270, 8, LIGHT, 7)}
    <circle cx="284" cy="84" r="20" fill="#d9604a" opacity=".18"/><circle cx="284" cy="84" r="12" fill="#c9634e"/><circle cx="280" cy="80" r="7" fill="#e08a72"/>
    ${lt(174, 68, 'ひかりでも 4ねん あまり', 14)}${lt(277, 118, 'プロキシマ・', 12)}${lt(277, 134, 'ケンタウリ', 12)}${lt(48, 178, 'ちきゅう', 13)}
    ${tag(208, 178, 'くらくて めだけでは みえない')}`);

  add('tw-horizon', '320 250', 'ほしが ちへいせんの ちかくに ある ときは、ひかりが くうきの そうを とおる みちのりが ながく なるので、ほしは より またたきやすい。まうえの ほしは くうきの そうを みじかく とおる', `
    ${night('tw-horizon-a', 250, '#12172f', '#2f3668')}${dots([[30, 40], [60, 84], [220, 70], [280, 40], [200, 100], [306, 96], [24, 110]])}
    <circle cx="104" cy="420" r="300" fill="#4c74aa"/><circle cx="104" cy="420" r="264" fill="#6c96c2" opacity=".55"/>
    <circle cx="104" cy="420" r="220" fill="#36604f"/><circle cx="104" cy="424" r="212" fill="#2a4b42"/>
    ${dash('M108 40V120', LIGHT, 2, 0.9)}${beam('M108 121V162', 4.5)}
    ${dash('M290 146L252 149', LIGHT, 2, 0.9)}${beam('M247 149.500L220 147L190 156L160 153L116 163', 4.5)}
    ${star(108, 30, 13)}${star(297, 145, 13)}<path d="M297 124v-5M312 130l3.500 -3.500M312 160l3.500 3.500M297 166v5" stroke="${GOLD}" stroke-width="2.200" stroke-linecap="round"/>
    ${tree(40, 211, 0.8, '#3f7360')}${shadow(104, 203, 12)}${gaze(104, 202, 1.05, { top: '#c9634e' })}
    ${tag(54, 142, 'みじかい', 105, 142)}${tag(232, 186, 'ながい → よく またたく', 190, 157)}${tag(214, 116, 'くうきの そう', 162, 136)}
    ${lt(168, 28, 'まうえの ほし', 12)}${lt(104, 240, 'ちきゅう', 13)}`);

  add('tw-moon', '320 226', 'くうき（たいき）の ない つきから みると、ほしは まったく またたかない。うちゅうを たびした うちゅうひこうしで、ほしが またたくのを みたと ほうこく した ひとは いない', `
    ${night('tw-moon-a', 226, '#161c3a', '#5f7fae')}<rect x="160" width="160" height="226" fill="#0c0f20"/>
    ${blob(52, 116, 36, 12, 1)}${blob(112, 142, 36, 12, 0)}
    ${star(56, 62, 14)}${star(112, 82, 10)}${star(128, 46, 7)}<path d="M56 41v-5M56 83v5M35 62h-5M77 62h5M41 47l-4 -4M71 77l4 4M41 77l-4 4M71 47l4 -4M112 97v4M127 82h4M97 82h-4" stroke="${GOLD}" stroke-width="2" stroke-linecap="round"/>
    ${hill(190, 226, '#36604f', '#2a4b42', 0, 160)}${tree(134, 194, 1, '#3f7360')}${gaze(46, 198, 1.1, { top: '#c9634e' })}
    ${[[196, 58, 3.4], [238, 78, 3], [286, 52, 3.8], [302, 96, 2.6], [212, 104, 2.4], [262, 44, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffbe6"/>`).join('')}${dots([[178, 84], [226, 48], [258, 100], [312, 70], [182, 124], [308, 130]], 0.9, 0.9)}
    <path d="M160 184Q196 168 236 178T320 172V226H160Z" fill="#a9a9ad"/><path d="M160 200Q230 188 320 198V226H160Z" fill="#8c8c93"/><ellipse cx="190" cy="190" rx="13" ry="3.600" fill="#8c8c93"/><path d="M177 190a13 3.600 0 0 0 26 0a13 2 0 0 1 -26 0Z" fill="#c9c9cc"/><ellipse cx="300" cy="186" rx="9" ry="2.600" fill="#8c8c93"/>
    <g transform="translate(276 200) scale(1.250)"><path d="M-11 -25h6v13h-6z" fill="#b7bdc4"/><path d="M-5 -13H5L5.500 -1H.8L0 -8L-.8 -1H-5.500Z" fill="#dfe4e8"/><path d="M-5.500 -1h4M1.500 -1h4" stroke="#8b949d" stroke-width="3" stroke-linecap="round"/><path d="M-7 -20L-10 -12M7 -20L10 -12" stroke="#dfe4e8" stroke-width="4.500" stroke-linecap="round"/><rect x="-7" y="-25" width="14" height="14" rx="4" fill="#f4f5f3"/><path d="M-3.500 -19h7v4h-7z" fill="#6a98bd"/><circle cy="-32" r="9" fill="#f4f5f3"/><path d="M-7 -34.500Q0 -40 6 -35Q7 -28.500 1 -28Q-6 -27.500 -7 -34.500Z" fill="#3b4a72"/><path d="M-4.500 -34.500Q-1 -37 2 -36" stroke="#a8c8e6" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>
    ${split(226)}${lt(79, 22, 'ちきゅうの うえ', 13)}${lt(241, 22, 'つきの うえ', 13)}${lt(80, 217, 'キラキラ', 13)}${tag(212, 132, 'くうき なし')}${tag(212, 156, 'じっと ひかる')}`);

  add('tw-hubble', '320 250', 'ハッブル うちゅう ぼうえんきょうは、くうきの ゆれを さける ため、たいきの うえの きどうに おかれた。1990ねん4がつ24にち、スペースシャトル・ディスカバリーごうで うちあげ。いまは ちじょう やく483キロメートルを まわって いる', `
    ${night('tw-hubble-a', 250, '#0f1329', '#242a54')}${dots([[12, 60], [14, 90], [146, 14], [300, 30], [304, 96], [270, 14], [30, 130], [130, 132]])}${star(118, 110, 5, '#fffbe6')}${star(292, 62, 6, '#fffbe6')}
    <circle cx="160" cy="470" r="288" fill="#8fc0dc" opacity=".28"/><circle cx="160" cy="470" r="276" fill="#8fc0dc" opacity=".3"/><circle cx="160" cy="470" r="264" fill="#4f86b4"/>
    <path d="M40 250Q52 226 96 222Q124 226 116 250Z" fill="#6fa884"/><path d="M232 218Q262 224 292 246L240 250Q224 234 232 218Z" fill="#6fa884"/><path d="M118 216Q160 206 206 214" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55" fill="none"/>
    ${dash('M0 122Q160 34 320 122', '#c9cde0', 1.3, 0.5)}
    <g transform="translate(194 72) rotate(-16)"><path d="M-14 -46h20v31h-20zM-14 15h20v31h-20z" fill="#4a6ea8"/><path d="M-14 -46h7v31h-7zM-14 15h7v31h-7z" fill="#6a90c6"/><path d="M-14 -35.500H6M-14 -25H6M-14 25.500H6M-14 36H6" stroke="#c9cde0" stroke-width="1"/><path d="M-4 -16V16" stroke="#8e93a0" stroke-width="3"/><path d="M-38 -14H-8V14H-38Z" fill="#c3c9d2"/><path d="M-10 -11H34V11H-10Z" fill="#dfe4e8"/><path d="M-38 6H-8V14H-38ZM-10 4H34V11H-10Z" fill="#9aa5b2"/><path d="M-30 -14V14M-20 -14V14M4 -11V11M18 -11V11" stroke="#b0b8c2" stroke-width="1.400"/><path d="M34 -10h3v20h-3z" fill="#2b3148"/><path d="M36 -11L48 -20L50 -17L38 -7Z" fill="#c9cde0"/></g>
    ${ray(178, 128, 178, 206, L, 5)}${arrow(178, 122, 0, 12, L, 5)}
    <g transform="translate(44 176) rotate(24)"><path d="M-4 18L0 38L4 18Z" fill="#f0a856"/><path d="M-2 18L0 29L2 18Z" fill="#fff3c0"/><path d="M-7 -13Q-3.500 -24 0 -13V18H-7Z" fill="#c9824e"/><path d="M-10 -8Q-8.500 -14 -7 -8V18H-10Z" fill="#dfe4e8"/><path d="M1 -14Q5 -20 7 -10L8 4L13 14V18H1Z" fill="#fffdf8"/><path d="M8 4L13 14V18H8Z" fill="#8e93a0"/></g>
    ${lt(80, 30, '1990ねん うちあげ', 12.5)}${lt(80, 48, 'くうきの ゆれの うえ', 12.5)}${lt(190, 158, 'やく 483キロメートル', 12, 'start')}${tag(120, 160, 'たいき', 130, 191)}${lt(160, 243, 'ちきゅう', 13)}`);

  add('tw-lake', '320 250', '「ちじょうから ほしを かんそく するのは、みずうみの そこから バードウォッチングを する ような もの」。ゆれる みずを とおして とりを みるのと おなじで、ゆれる くうきを とおして ほしを みて いる', `
    ${night('tw-lake-a', 250, '#bfe0ee', '#eef2e2')}${cloud(48, 30, 0.8)}<path d="M0 74Q50 40 104 66T210 58T320 70V90H0Z" fill="#9cc0a4"/><path d="M0 80Q100 66 320 78V90H0Z" fill="#7da889"/>
    ${grad('tw-lake-b', '#7ec0d8', '#33688f')}<path d="M0 86q20 -7 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V250H0Z" fill="url(#tw-lake-b)"/><path d="M0 86q20 -7 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#fff" stroke-width="2.500" fill="none" opacity=".8"/>
    <g transform="translate(186 38)"><path d="M-4 0Q-10 -22 -32 -24Q-26 -8 -8 4Z" fill="#7d8ea0"/><path d="M2 0Q12 -24 32 -20Q24 -4 6 5Z" fill="#93a4b4"/><path d="M-22 6Q-10 -5 8 -3Q18 -6 21 0L27 3L20 5Q10 14 -8 9L-24 13Z" fill="#fffdf8"/><path d="M-22 6L-34 5L-24 13Z" fill="#7d8ea0"/><path d="M21 0L28 3L20.500 5Z" fill="#e5a844"/><circle cx="16" cy="0" r="1.300" fill="${INK}"/></g>
    <path d="M182 56V84" stroke="#fffdf0" stroke-width="2.600" stroke-dasharray="5 4"/><path d="M182 88q-13 12 0 24t0 24t0 24q-9 8 -13 15" stroke="#fffdf0" stroke-width="2.800" fill="none" stroke-dasharray="6 4"/>
    <g stroke="#cfeaf3" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".55"><path d="M22 118q12 -7 24 0t24 0M214 124q12 -7 24 0t24 0M88 146q12 -7 24 0t24 0M60 104q10 -5 20 0M262 106q10 -5 20 0t20 0"/></g>
    <path d="M0 218Q90 204 180 216T320 210V250H0Z" fill="#b9a274"/><path d="M0 232Q120 222 320 230V250H0Z" fill="#9c875f"/><ellipse cx="284" cy="220" rx="17" ry="8" fill="#8b8f92"/><path d="M34 218q-8 -14 0 -26t-2 -22M46 218q8 -12 1 -24t3 -18" stroke="#4f8f72" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M84 176l-9 -5v10zM84 176q8 -8 18 0q-10 8 -18 0Z" fill="#e8a468"/>
    ${shadow(152, 229, 16)}${gaze(152, 228, 1.45, { top: '#4d6f9c', bottom: '#4d6f9c' })}
    <g transform="translate(152 228) scale(1.450) rotate(-35 0 -31)"><path d="M-9 -32.500H3" stroke="#c9634e" stroke-width="2"/><rect x="1.500" y="-35.500" width="8" height="7.500" rx="2.500" fill="#cdeaf3" opacity=".75"/><rect x="1.500" y="-35.500" width="8" height="7.500" rx="2.500" fill="none" stroke="#c9634e" stroke-width="1.400"/><circle cx="4.800" cy="-31.500" r="1.100" fill="${INK}"/></g>
    <g fill="none" stroke="#e6f6fa" stroke-width="1.500"><circle cx="132" cy="164" r="3"/><circle cx="126" cy="152" r="4"/><circle cx="133" cy="140" r="2.400"/></g>
    ${tag(246, 40, 'とり')}${tag(78, 234, 'みずうみの そこ')}${tag(250, 158, 'ゆれる みず ごし')}${tag(250, 182, '→ ゆらゆら')}`);

  add('tw-maunakea', '320 246', 'にっぽんの すばる ぼうえんきょうは、ハワイの マウナケアさんの さんちょう、ひょうこう 4207メートルに ある。さんちょうは 1ねんの 80パーセント いじょうが はれで、ほしの ぞうの ゆれが ちいさい', `
    ${night('tw-maunakea-a', 246, '#141a36', '#6a6fa4')}${dots([[24, 22], [60, 60], [96, 24], [130, 54], [214, 20], [236, 56], [270, 30], [304, 58], [16, 88], [290, 92], [108, 78], [188, 14]], 1.2, 0.95)}${star(44, 40, 10)}${star(284, 72, 8, '#cfe4ff')}${star(118, 40, 6)}${star(306, 18, 7)}
    <path d="M0 214L118 124Q136 113 160 112T204 124L320 210V246H0Z" fill="#8a6354"/><path d="M168 112Q190 114 204 124L320 210V246H220Q176 180 168 112Z" fill="#6b4c46"/><path d="M118 124Q140 150 120 186M96 142Q108 164 80 196" stroke="#a37a66" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M142 116V86Q142 80 148 79H174Q180 80 180 86V116Z" fill="#dfe4e8"/><path d="M166 116V79H174Q180 80 180 86V116Z" fill="#a9b4bf"/><path d="M152 79H168V104H152Z" fill="#1c2344"/><path d="M155 100L158 84H163L165 100Z" fill="#8fc0dc"/><path d="M138 112H184V118H138Z" fill="#b9c0c8"/><path d="M142 90H152M142 98H152M168 90H180M168 98H180" stroke="#93a0ac" stroke-width="1.200"/>
    <path d="M156 78L120 0H176L165 78Z" fill="#fff" opacity=".07"/>
    <g fill="#c9d0e4"><path d="M0 196q14 -20 36 -10q14 -18 36 -4q18 -14 34 2q24 -14 40 2q22 -16 42 0q20 -16 40 -2q18 -16 38 0q20 -14 54 4V246H0Z"/></g><path d="M0 214q24 -16 48 -4q26 -16 52 0q28 -16 54 0q30 -14 56 0q26 -16 54 -2q28 -12 56 2V246H0Z" fill="#e9ebf3"/>
    ${tag(73, 100, 'すばる ぼうえんきょう', 143, 100, 11.5)}${tag(254, 112, 'ひょうこう')}${tag(254, 135, '4207メートル', 181, 117)}${tag(56, 128, 'はれが おおい')}${tag(56, 150, 'ゆれが ちいさい')}
    ${tag(212, 168, 'マウナケアさん', 160, 156)}${txt(160, 230, 'くも', 13, INK)}`);
})();
