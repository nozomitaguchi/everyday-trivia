// 場面の図：まちの きほん その1（しんごう・どうろ・おうだんほどう・トンネル・かいだん・ひじょうぐち・ビル・でんちゅう）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // 横をむいた子（右むき）。(x, y) は腰、足の先まで約 20*s。手足は折れ線の点で書く
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  // 横から見た車（右むき）。(x, y) はタイヤの下
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  // 前（back なら後ろ）から見た車。(x, y) は地面
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;

  // ---------- しんごう ----------
  add('traffic-light-basics', '320 262', 'みちのきかいがくるまのかずをかぞえ、けいさつのコンピューターがしんごうのながさをきめる', `
    ${bg(262, '#dcebee')}${cloud(176, 32, 0.6)}
    <path d="M0 176V128H26V146H52V112H84V138H118V120H146V176Z" fill="#c3d8de"/>
    <rect y="172" width="320" height="16" fill="#e0d3ba"/><rect y="185" width="320" height="4" fill="#b7ab94"/><rect y="189" width="320" height="73" fill="#6f7b82"/>
    <path d="M6 208h26M56 208h26M106 208h26M156 208h26M206 208h26M256 208h26M306 208h14" stroke="${WHITE}" stroke-width="3" opacity=".75"/>
    <path d="M196 60H312V174H196Z" fill="#efe3cc"/><path d="M300 60H312V174H300Z" fill="#d9c9ab"/><rect x="191" y="54" width="126" height="8" rx="2" fill="#4f7fa8"/>
    <rect x="204" y="70" width="92" height="92" fill="#f8efdc"/><rect x="204" y="152" width="92" height="10" fill="#c9a27c"/>
    <rect x="211" y="76" width="62" height="46" rx="4" fill="#4a5a63"/><rect x="215" y="80" width="54" height="38" rx="2" fill="#bfe0ec"/>
    <path d="M215 98H269M233 80V118M252 80V118" stroke="${WHITE}" stroke-width="4"/><circle cx="233" cy="98" r="4" fill="#2f9d86"/><circle cx="252" cy="98" r="4" fill="#c9634e"/><path d="M238 98h9" stroke="#e09d62" stroke-width="3"/>
    <rect x="237" y="122" width="10" height="9" fill="#4a5a63"/><rect x="208" y="131" width="68" height="6" rx="2" fill="#a97b55"/><path d="M213 137v18M271 137v18" stroke="#a97b55" stroke-width="4"/>
    ${person(285, 157, 0.98, { top: '#4f7fa8', bottom: '#3f5068', arm: '<path d="M6 -21L8.600 -13.500M-6 -21L-13 -24" stroke="#4f7fa8" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14.500" cy="-24.600" r="1.800" fill="#f3cfae"/>' })}<path d="M276 120Q276 115 285 115T294 120L293 124H277Z" fill="#3b5f85"/><path d="M276 123h15" stroke="#2c4764" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M18 186V46" stroke="#8d9ca4" stroke-width="7"/><path d="M20.500 186V46" stroke="#74848c" stroke-width="2"/><path d="M16 50H48" stroke="#8d9ca4" stroke-width="5" stroke-linecap="round"/>
    <circle cx="63" cy="61" r="25" fill="#7fd6c0" opacity=".35"/>
    <rect x="42" y="42" width="104" height="38" rx="17" fill="#48555c"/><rect x="42" y="42" width="104" height="33" rx="16" fill="#5d6c75"/>
    <circle cx="63" cy="61" r="12.500" fill="#2f9d86"/><circle cx="59.500" cy="57" r="5.500" fill="#8fe0cc"/><circle cx="94" cy="61" r="12.500" fill="#85724a"/><circle cx="125" cy="61" r="12.500" fill="#7a4a42"/>
    <path d="M50 57A13.500 13.500 0 0 1 76 57M81 57A13.500 13.500 0 0 1 107 57M112 57A13.500 13.500 0 0 1 138 57" stroke="#36424a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M176 186V128H150" stroke="#8d9ca4" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <path d="M136 144H152L170 236H112Z" fill="#fff3b8" opacity=".5"/><path d="M134 126H154L151 144H137Z" fill="#e9ecec"/><path d="M147 126H154L151 144H146Z" fill="#c3cbce"/><rect x="138" y="142" width="12" height="4" rx="1.500" fill="${INK}"/>
    <path d="M154 134Q184 130 196 106" stroke="#c97f3e" stroke-width="2.600" stroke-dasharray="5 4" fill="none"/><path d="M199 99L201 109L192 106Z" fill="#c97f3e"/>
    <path d="M196 82Q176 88 156 74" stroke="#c97f3e" stroke-width="2.600" stroke-dasharray="5 4" fill="none"/><path d="M149 69L160 71L154 79Z" fill="#c97f3e"/>
    ${[[56, '#e5b844', '#c4972c'], [141, '#c9634e', '#a84c39'], [226, '#6a98bd', '#4f7fa8']].map(([x, a, b]) => shadow(x, 241, 36, 5) + car(x, 241, 1.08, a, b, -1)).join('')}
    ${tag(92, 24, 'あおを ながく', 66, 52)}${tag(76, 148, 'くるまを かぞえる', 140, 136, 11.5)}${tag(254, 36, 'コンピューター', 246, 79)}`);

  // ---------- どうろ ----------
  {
    const st = [[60, 172, 8], [78, 186, 9], [80, 166, 6], [98, 174, 9], [116, 188, 8], [118, 167, 7], [201, 168, 8], [212, 187, 9], [222, 171, 7], [238, 184, 9], [246, 168, 7], [262, 178, 8], [62, 192, 6], [98, 193, 5], [136, 165, 6], [186, 163, 6], [262, 194, 5], [138, 192, 6], [182, 193, 6], [160, 164, 6], [160, 194, 5], [230, 196, 4]];
    const gut = x => `<path d="M${x - 14} 143H${x + 14}V176H${x - 14}Z" fill="#cfd3d0"/><path d="M${x - 9} 143H${x + 9}V171H${x - 9}Z" fill="#7d8d96"/><path d="M${x - 9} 157q4.500 -3 9 0t9 0V171H${x - 9}Z" fill="#8dc3dc"/>`;
    add('road-basics', '320 266', 'どうろをよこからきると、くろいアスファルトのしたに、いしのそう、そのしたにつちがある。まんなかがすこしたかく、はしにみぞがある', `
      ${bg(266, '#dcebee')}${cloud(48, 30, 0.8)}${cloud(286, 40, 0.6)}
      <path d="M0 76Q60 60 120 72T320 68V150H0Z" fill="#a9c79a"/>${tree(40, 92, 0.8)}${tree(76, 82, 0.6)}${tree(276, 90, 0.8)}${tree(244, 80, 0.55)}
      <path d="M0 143L146 74H174L320 143Z" fill="#e0d3ba"/><path d="M6 143L149 74H152L34 143ZM314 143L171 74H168L286 143Z" fill="#aeb8b8"/>
      <path d="M46 143Q160 111 274 143L168 74H152Z" fill="#6f7b82"/><path d="M46 143Q100 128 160 127V74H152Z" fill="#7f8b92"/>
      <path d="M160 76v5M160 86v8M160 100v9M160 116v11" stroke="${WHITE}" stroke-width="3"/>
      <rect y="143" width="320" height="123" fill="#b58f66"/><path d="M0 143H32V152H0ZM288 143H320V152H288Z" fill="#c9bca2"/>
      <path d="M46 160H274V206H46Z" fill="#d3cdbf"/><path d="M46 158Q160 126 274 158V170H46Z" fill="#d3cdbf"/>
      ${st.map(([x, y, r], i) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" fill="${i % 3 ? '#a9aaa2' : '#969a96'}"/><ellipse cx="${x - r * 0.25}" cy="${y - r * 0.25}" rx="${r * 0.5}" ry="${r * 0.32}" fill="${WHITE}" opacity=".35"/>`).join('')}
      <path d="M46 143Q160 111 274 143V160Q160 128 46 160Z" fill="#3f474c"/><path d="M46 143Q160 111 274 143V146Q160 114 46 146Z" fill="#59646b"/>
      ${gut(32)}${gut(288)}
      ${[[24, 200], [18, 236], [84, 222], [120, 244], [226, 220], [296, 214], [304, 244], [204, 246], [60, 246]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.500" fill="#9f7a53"/>`).join('')}
      ${shadow(196, 122, 26, 4)}${carF(196, 122, 1.05, '#c9634e', '#a84c39')}
      ${tag(108, 34, 'まんなかが すこし たかい', 160, 126, 12)}
      ${tag(271, 112, 'アスファルト', 250, 143, 11.5)}
      ${tag(160, 180, 'いしの そう')}${tag(160, 222, 'つち')}${tag(28, 194, 'みぞ', 32, 164)}${tag(292, 194, 'みぞ', 288, 164)}
      ${T(160, 256, 'わかりやすく おおげさに かいて あるよ', 12, WHITE)}`);
  }

  // ---------- おうだんほどう ----------
  add('crosswalk-basics', '320 262', 'しゃどうをよこぎるしろいしまと、あおいひょうしき。ここはあるくひとがわたるためのばしょ', `
    ${bg(262, '#dcebee')}${cloud(46, 26, 0.8)}
    <path d="M0 108V62H44V46H92V74H128V108ZM196 108V70H226V108ZM286 108V52H320V108Z" fill="#c6d9dc"/>
    <path d="M10 108V66L42 46L74 66V108Z" fill="#f8efdc"/><path d="M4 68L42 42L80 68Z" fill="#c9634e"/><rect x="20" y="76" width="14" height="14" fill="#a9cfe0"/><rect x="46" y="78" width="14" height="30" fill="#a97b55"/>
    ${tree(112, 106, 1)}${tree(164, 106, 0.85)}
    <rect y="104" width="320" height="20" fill="#e5dac4"/><rect y="121" width="320" height="5" fill="#b7ab94"/>
    <rect y="126" width="320" height="92" fill="#6f7b82"/><rect y="126" width="320" height="8" fill="#616d74"/>
    <path d="M0 171H92M232 171H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="22 12" opacity=".8"/>
    <path d="M106 128L98 170" stroke="${WHITE}" stroke-width="6"/><path d="M228 174L238 216" stroke="${WHITE}" stroke-width="6"/>
    ${[0, 1, 2, 3, 4, 5].map(i => { const y = 130 + i * 14.6, h = 7 + i * 0.4, k = v => (v - 126) * 0.13; return `<path d="M${130 - k(y)} ${y}H${200 + k(y)}L${200 + k(y + h)} ${y + h}H${130 - k(y + h)}Z" fill="${WHITE}"/>`; }).join('')}
    <rect y="218" width="320" height="44" fill="#efe5d0"/><rect y="215" width="320" height="5" fill="#c9bda4"/><path d="M132 224H198V230H132Z" fill="#e5b844"/><path d="M132 224H198V226H132Z" fill="#f2cf6b"/>
    ${shadow(54, 162, 38, 5)}${car(54, 162, 1.15, '#6a98bd', '#4f7fa8')}
    ${shadow(284, 210, 40, 5)}${car(284, 210, 1.25, '#e5b844', '#c4972c', -1)}
    ${shadow(170, 188, 13, 3)}${person(168, 189, 1.5, { arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21L10.500 -28L10.500 -37" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="10.500" cy="-39" r="2" fill="#f3cfae"/>' })}
    ${shadow(252, 118, 8, 2)}<path d="M252 118V60" stroke="#aeb8bc" stroke-width="5"/><path d="M253.500 118V60" stroke="#8d9ca4" stroke-width="2"/>
    <path d="M252 10L282 34V76H222V34Z" fill="${WHITE}"/><path d="M252 14L279 35.500V73H225V35.500Z" fill="#2f6fb5"/><path d="M252 24L274 67H230Z" fill="${WHITE}"/>
    <g stroke="${INK}" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M252 45V53" stroke-width="5"/><path d="M251 54L246.500 62M253 54L257 62" stroke-width="3"/><path d="M251 45L246 50.500M253 45L257.500 50" stroke-width="2.200"/><path d="M239 65h5M249 65h5M259 65h5" stroke-width="2"/></g><circle cx="252" cy="38.500" r="3.200" fill="${INK}"/>
    ${tag(156, 40, 'あおい ひょうしき', 226, 54, 11.5)}${tag(76, 196, 'しろい しま', 130, 191)}
    ${T(160, 249, 'あるく ひとが わたる ための ばしょ', 13)}`);

  // ---------- トンネル ----------
  add('tunnel-basics', '320 266', 'やまのしたをくぐるトンネル。てんじょうはまるいアーチのかたち', `<defs><clipPath id="tunnel-basics-m"><path d="M0 190C40 150 66 60 118 40C140 30 160 42 180 34C226 22 262 120 320 156V266H0Z"/></clipPath><clipPath id="tunnel-basics-h"><path d="M92 222V152A68 68 0 0 1 228 152V222Z"/></clipPath></defs>
    ${bg(266, '#dcebee')}${cloud(276, 42, 0.9)}
    <path d="M0 170Q40 110 80 130T160 120T320 110V200H0Z" fill="#b9d3c0"/>
    <g clip-path="url(#tunnel-basics-m)"><rect width="320" height="266" fill="#b99a76"/><path d="M0 120Q90 66 170 92T320 74V120Q240 128 170 126T0 164Z" fill="#c7ab88"/><path d="M0 196Q80 156 160 172T320 150V190Q240 206 160 200T0 232Z" fill="#a88863"/>
      <path d="M0 190C40 150 66 60 118 40C140 30 160 42 180 34C226 22 262 120 320 156" fill="none" stroke="#6fa583" stroke-width="22"/><path d="M0 190C40 150 66 60 118 40C140 30 160 42 180 34C226 22 262 120 320 156" fill="none" stroke="#8fbf8a" stroke-width="9"/>
      ${[[58, 170, 8], [40, 210, 7], [74, 130, 6], [128, 70, 7], [196, 66, 6], [226, 96, 7], [262, 160, 8], [286, 196, 7], [250, 206, 5], [28, 232, 6], [160, 58, 5]].map(([x, y, r]) => `<path d="M${x - r} ${y + r * 0.5}L${x - r * 0.4} ${y - r * 0.6}L${x + r * 0.6} ${y - r * 0.5}L${x + r} ${y + r * 0.6}Z" fill="#93754f" opacity=".6"/>`).join('')}</g>
    ${[[84, 72, 0.6], [152, 38, 0.6], [206, 48, 0.6], [234, 80, 0.6], [264, 116, 0.6], [46, 132, 0.6]].map(([x, y, s]) => tree(x, y, s, '#4f8f6e')).join('')}
    <rect y="222" width="320" height="44" fill="#8f7252"/>
    <path d="M82 222V152A78 78 0 0 1 238 152V222Z" fill="#d9d5c9"/><path d="M160 74A78 78 0 0 1 238 152V222H228V152A68 68 0 0 0 160 84Z" fill="#bdb9ae"/>
    <g clip-path="url(#tunnel-basics-h)"><rect x="92" y="84" width="136" height="138" fill="#57636b"/><path d="M102 222V156A58 58 0 0 1 218 156V222Z" fill="#657279"/><path d="M116 222V162A44 44 0 0 1 204 162V222Z" fill="#75828a"/><path d="M130 222V168A30 30 0 0 1 190 168V222Z" fill="#8a979e"/>
      <path d="M92 222L146 182H174L228 222Z" fill="#454f55"/><path d="M160 184v4M160 193v7M160 206v11" stroke="${WHITE}" stroke-width="2.600"/><path d="M99 222L149 182M221 222L171 182" stroke="${WHITE}" stroke-width="1.600" opacity=".8"/>
      ${[[118, 118, 16, -42], [131, 134, 10, -42], [141, 148, 6, -42]].map(([x, y, l, r]) => `<path transform="translate(${x} ${y}) rotate(${-r + 8})" d="M${-l / 2} 0H${l / 2}" stroke="#fbeeb4" stroke-width="${l / 3.2}" stroke-linecap="round"/><path transform="translate(${320 - x} ${y}) rotate(${r - 8})" d="M${-l / 2} 0H${l / 2}" stroke="#fbeeb4" stroke-width="${l / 3.2}" stroke-linecap="round"/>`).join('')}</g>
    <path d="M146 182V171A14 14 0 0 1 174 171V182Z" fill="#eaf6f8"/><path d="M146 178Q153 170 160 176T174 173V182H146Z" fill="#8fbf8a"/><path d="M155 182L159 176H161L165 182Z" fill="#7f8b92"/>
    <path d="M92 222H228L262 266H58Z" fill="#59646b"/><path d="M160 226v10M160 246v14" stroke="${WHITE}" stroke-width="3.500"/><path d="M99 222L68 266M221 222L252 266" stroke="${WHITE}" stroke-width="2.500"/>
    ${shadow(196, 238, 26, 4)}${carF(196, 238, 1.15, '#e5b844', '#c4972c')}${carF(141, 208, 0.62, '#6a98bd', '#4f7fa8', true)}
    ${tag(60, 88, 'まるい てんじょう', 126, 96, 12)}${tag(70, 19, 'やまの したを くぐる')}`);

  // ---------- かいだん ----------
  {
    const X = 48, Y = 214, W = 32, H = 17, n = 6;
    const sx = i => X + i * W, sy = i => Y - (i + 1) * H;
    let d = `M${X} ${Y}`; for (let i = 0; i < n; i++) d += `V${sy(i)}H${i === n - 1 ? 320 : sx(i + 1)}`;
    add('stairs-basics', '320 262', 'かいだんは、たいらなあしばをすこしずつたかくならべたもの。1だんのたかさがけあげ、あしをのせるおくゆきがふみづら', `
      ${room(262, Y, '#f3e6d6', '#d8bd97')}
      <rect x="28" y="34" width="56" height="58" rx="3" fill="${WHITE}"/><rect x="33" y="39" width="46" height="48" fill="#bfe0ec"/><path d="M56 39V87M33 63H79" stroke="${WHITE}" stroke-width="3"/>
      <path d="M262 0v14" stroke="#7d6f60" stroke-width="1.500"/><path d="M250 26Q262 6 274 26Z" fill="#e5b844"/><ellipse cx="262" cy="27" rx="12" ry="3" fill="#fbeeb4"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${sx(i) + 16} ${sy(i)}V${sy(i) - 44}" stroke="#c9a27c" stroke-width="3.500"/>`).join('')}<path d="M286 112V68M312 112V68" stroke="#c9a27c" stroke-width="3.500"/>
      <path d="M${X + 6} ${sy(0) - 38}L${sx(5) + 22} ${sy(5) - 44}H320" stroke="#a97b55" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}V${Y}Z" fill="#e3cba6"/><path d="M${X} ${Y}L${sx(5) + 20} ${sy(5) + 14}H320V${Y}Z" fill="#d2b78e"/>
      <rect x="262" y="142" width="44" height="72" rx="2" fill="#c09a6d"/><rect x="267" y="147" width="34" height="67" fill="#cda97d"/><circle cx="296" cy="182" r="2.500" fill="#7d5a3a"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${sx(i)} ${sy(i)}h5v${H}h-5z" fill="#fbf1d9"/><path d="M${sx(i) - 3} ${sy(i)}H${i === 5 ? 320 : sx(i + 1)}v5H${sx(i) - 3}Z" fill="#a97b55"/><path d="M${sx(i) - 3} ${sy(i)}H${i === 5 ? 320 : sx(i + 1)}v2H${sx(i) - 3}Z" fill="#c09468"/>`).join('')}
      <path d="M${sx(4)} ${sy(4) - 7}H${sx(5)}M${sx(4)} ${sy(4) - 12}v10M${sx(5)} ${sy(4) - 12}v10" stroke="#4f7fa8" stroke-width="2.600"/>
      <path d="M${sx(4) + 13} ${sy(4)}V${sy(3)}M${sx(4) + 8} ${sy(4)}h10M${sx(4) + 8} ${sy(3)}h10" stroke="#c9634e" stroke-width="2.600"/>
      ${kid(107, 146.500, 1.55, { top: '#6a98bd', bottom: '#c9634e', long: true, hair: '#6b4a35', legN: [[1, 0], [9, 0], [11, 7]], legF: [[-1, 0], [-1, 9], [-4, 18]], armN: [[1, -13], [6, -8], [11, -10]], happy: true })}
      ${tag(186, 40, 'ふみづら', 196, sy(4) - 7, 13)}${tag(226, 174, 'けあげ', sx(4) + 13, sy(4) + 9, 13)}
      ${T(160, 246, 'たいらな あしばを すこしずつ たかく', 13)}`);
  }

  // ---------- ひじょうぐち ----------
  {
    const run = c => `<circle cx="4.500" cy="-14.500" r="3.700" fill="${c}"/><g stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M1 -8L-2 1" stroke-width="6"/><path d="M2 -8.500L8 -4L12 -7M0 -9L-7 -8L-10 -2" stroke-width="3"/><path d="M-1 1L6 5L4 13M-3 1L-6 8L-14 9" stroke-width="3.800"/></g>`;
    add('emergency-exit-basics', '320 262', 'ドアのうえにみどりのはこ（ひなんぐちゆうどうとう）、ろうかのまがりかどのひくいところにしろいはこ（つうろゆうどうとう）', `<defs><radialGradient id="emergency-exit-basics-g"><stop offset="0" stop-color="#bdf0d2" stop-opacity=".85"/><stop offset="1" stop-color="#bdf0d2" stop-opacity="0"/></radialGradient></defs>
      ${bg(262, '#e6dfd0')}<path d="M0 0H190L206 10H320V0Z" fill="#f8f4e8"/><path d="M0 0H186L200 0V22H0Z" fill="#f8f4e8"/><rect y="20" width="190" height="3" fill="#d2c9b5"/>
      <rect y="190" width="320" height="72" fill="#c2b294"/><path d="M0 190H190V194H0Z" fill="#a99a7c"/>
      <path d="M44 194H142L182 262H20Z" fill="#cfc0a2"/>
      <path d="M188 0H212V216L188 192Z" fill="#c9bfa9"/><rect x="212" width="108" height="216" fill="#f1ead9"/><rect x="212" y="210" width="108" height="7" fill="#a99a7c"/><path d="M188 186L212 210V217L188 193Z" fill="#8f8167"/>
      <ellipse cx="94" cy="66" rx="88" ry="60" fill="url(#emergency-exit-basics-g)"/>
      <rect x="54" y="98" width="80" height="94" fill="#8d9ca4"/><rect x="59" y="103" width="70" height="89" fill="#b9c6ca"/><path d="M119 103H129V192H119Z" fill="#a3b2b8"/><rect x="66" y="112" width="22" height="42" rx="2" fill="#dcebee"/><path d="M68 150L84 114h4L70 154Z" fill="${WHITE}" opacity=".7"/><circle cx="118" cy="152" r="4" fill="#5d6c75"/><path d="M118 152h-11" stroke="#5d6c75" stroke-width="3.500" stroke-linecap="round"/>
      <rect x="55" y="45" width="78" height="46" rx="4" fill="#7d8d96"/><rect x="58" y="47" width="72" height="41" rx="2.500" fill="#1f9d6b"/><path d="M58 50Q58 47 61 47H127Q130 47 130 50V57H58Z" fill="${WHITE}" opacity=".14"/>
      <path d="M100 83V52H120V83" stroke="${WHITE}" stroke-width="4" fill="none"/><g transform="translate(82 69)">${run(WHITE)}</g>
      <ellipse cx="264" cy="160" rx="52" ry="42" fill="${WHITE}" opacity=".4"/>
      <rect x="232" y="142" width="64" height="38" rx="4" fill="#8d9ca4"/><rect x="235" y="144" width="58" height="33" rx="2.500" fill="${WHITE}"/><g transform="translate(276 162) scale(-.85 .85)">${run('#1f9d6b')}</g><path d="M257 160H243M249 153.500L242 160L249 166.500" stroke="#1f9d6b" stroke-width="4.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${tag(158, 104, 'ドアの うえ', 128, 70)}${tag(94, 18, 'ひなんぐち ゆうどうとう', 94, 46)}${tag(252, 84, 'まがりかど', 212, 118)}
      ${tag(248, 236, 'つうろ ゆうどうとう', 264, 178)}`);
  }

  // ---------- ビル ----------
  {
    const X = [72, 116, 160, 204, 248], F = [36, 66, 96, 126, 156, 186, 216];
    const cells = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) cells.push([X[c], F[r], r, c]);
    const desk = (x, y) => `<path d="M${x - 9} ${y - 9}H${x + 9}M${x - 7} ${y - 9}V${y}M${x + 7} ${y - 9}V${y}" stroke="#a97b55" stroke-width="2.200"/><rect x="${x - 5}" y="${y - 17}" width="9" height="6.500" rx="1" fill="#5d6c75"/>`;
    add('building-basics', '320 270', 'ビルはたてのはしらとよこのはりをくんだほねぐみで、おもさをうけとめる', `
      ${bg(270, '#dcebee')}${cloud(38, 34, 0.8)}${cloud(296, 58, 0.6)}
      <path d="M0 218V150H30V128H56V218ZM282 218V140H304V160H320V218Z" fill="#bfd4da"/>
      <rect y="216" width="320" height="54" fill="#cdbb99"/><rect y="216" width="320" height="6" fill="#b8a582"/>
      <path d="M252 32L280 46V216H252Z" fill="#8ba4b0"/>${F.slice(1, 6).map(y => `<path d="M252 ${y}L280 ${y + (216 - y) * 0.06 + 2}v4L252 ${y + 5}Z" fill="#74909d"/>`).join('')}<path d="M264 38V216" stroke="#74909d" stroke-width="3"/>
      ${cells.map(([x, y, r, c]) => c < 2 ? `<rect x="${x}" y="${y}" width="44" height="30" fill="${r % 2 ? '#fbf1d9' : '#f8e8cc'}"/>` : `<rect x="${x}" y="${y}" width="44" height="30" fill="#a9cfe0"/><path d="M${x + 6} ${y + 30}L${x + 24} ${y}H${x + 34}L${x + 16} ${y + 30}Z" fill="${WHITE}" opacity=".35"/>`).join('')}
      ${desk(98, 63)}${desk(142, 93)}${desk(94, 123)}${desk(144, 153)}${plant(133, 63)}${plant(100, 183)}
      ${person(138, 184, 0.56, { top: '#5f9f7f' })}${person(88, 154, 0.56, { top: '#6a98bd' })}${person(134, 124, 0.56, { top: '#e5b844', long: true })}${person(92, 215, 0.6, { top: '#c9634e', bottom: '#4f6f8c' })}${person(144, 215, 0.54, { top: '#8a7fb0', long: true, bottom: '#5a5f70' })}
      <path d="${F.slice(0, 6).map(y => `M69 ${y}H252`).join('')}" stroke="#8d9ca4" stroke-width="6"/><path d="${F.slice(0, 6).map(y => `M69 ${y + 2}H252`).join('')}" stroke="#6f7f88" stroke-width="2"/>
      <path d="${X.map(x => `M${x} 32V218`).join('')}" stroke="#a7b3b8" stroke-width="8"/><path d="${X.map(x => `M${x + 3} 32V218`).join('')}" stroke="#7d8d96" stroke-width="2.500"/>
      <path d="M66 30H254V36H66Z" fill="#6f7f88"/><path d="M254 30L282 44V50L254 36Z" fill="#5d6c75"/>
      ${X.map(x => `<path d="M${x - 9} 222H${x + 9}L${x + 12} 232H${x - 12}Z" fill="#8d9ca4"/>`).join('')}
      ${[72, 160, 248].map(x => arrow(x, 214, 180, 22, '#e09d62', 7)).join('')}
      ${tag(30, 96, 'はしら', 72, 82, 13)}${tag(290, 104, 'はり', 226, 96, 13)}
      ${T(160, 256, 'たて と よこの ほねぐみ', 14)}`);
  }

  // ---------- でんちゅうの でんせん ----------
  {
    const wire = (y, c, w, x = 160, sag = 7) => `<path d="M-4 ${y - 2}Q${x / 2} ${y + sag} ${x} ${y}Q${(x + 324) / 2} ${y + sag} 324 ${y - 2}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
    const ins = (x, y) => `<path d="M${x - 3.500} ${y}h7l1 7h-9z" fill="${WHITE}"/><path d="M${x + 1} ${y}h2.500l1 7h-3z" fill="#cfd9dc"/>`;
    add('utility-pole-wire-order', '320 280', 'でんちゅうのでんせんは、うえからつよいでんき、よわいでんき、でんわやインターネットのじゅん', `
      ${bg(280, '#cfe5ec')}${cloud(272, 118, 0.7)}${cloud(48, 100, 0.7)}
      <path d="M0 246V214H34V246ZM246 246V206H288V246Z" fill="#b5d0d8"/>
      <rect y="244" width="320" height="36" fill="#d9cbae"/><rect y="244" width="320" height="4" fill="#bfae8c"/>
      <path d="M14 250V212L52 190L90 212V250Z" fill="#f8efdc"/><path d="M6 214L52 186L98 214L94 219L52 194L10 219Z" fill="#c9634e"/><rect x="26" y="220" width="16" height="16" fill="#f2cf6b"/><path d="M34 220v16M26 228h16" stroke="${WHITE}" stroke-width="2"/><rect x="60" y="222" width="15" height="28" fill="#a97b55"/>
      ${tree(122, 250, 0.85)}
      <path d="M153 262L155 28H165L167 262Z" fill="#b5b8b3"/><path d="M161 28H165L167 262H161Z" fill="#959a97"/><ellipse cx="160" cy="28" rx="5" ry="2" fill="#cfd1cc"/>${shadow(160, 262, 16, 3)}
      <path d="M122 54H198" stroke="#7d8d96" stroke-width="5" stroke-linecap="round"/><path d="M142 56L158 72M178 56L162 72" stroke="#7d8d96" stroke-width="2.500"/>
      ${ins(130, 45)}${ins(172, 45)}${ins(192, 45)}
      ${wire(41, '#c9634e', 2.600, 130, 5)}${wire(44, '#c9634e', 2.600, 172, 9)}${wire(47, '#c9634e', 2.600, 192, 13)}
      <path d="M172 47Q190 66 184 86" stroke="#c9634e" stroke-width="2" fill="none"/>
      <path d="M164 96h14M164 118h14" stroke="#7d8d96" stroke-width="4"/><path d="M174 88H200V126Q200 131 187 131T174 126Z" fill="#a3aeb1"/><path d="M191 88H200V126Q200 130 191 131Z" fill="#828f94"/><ellipse cx="187" cy="88" rx="13" ry="4" fill="#c3cbcd"/><path d="M181 80h5v7h-5zM190 80h5v7h-5z" fill="${WHITE}"/>
      <path d="M192 130Q194 146 168 152" stroke="#d6a62f" stroke-width="2" fill="none"/>
      <path d="M160 146V170" stroke="#7d8d96" stroke-width="5"/>
      ${[149, 157, 165].map(y => wire(y, '#e0ae35', 2.600, 160, 6)).join('')}${[149, 157, 165].map(y => `<circle cx="160" cy="${y}" r="3.200" fill="${WHITE}"/>`).join('')}
      <path d="M158 165Q112 190 74 202" stroke="#e0ae35" stroke-width="2" fill="none"/>
      ${wire(196, '#4f7fa8', 4.600, 160, 7)}<rect x="153" y="191" width="14" height="9" rx="2" fill="#5d6c75"/>
      ${tag(60, 22, '6600ボルト', 60, 46.500, 12.500)}${tag(254, 82, 'へんあつき', 193, 104, 12.500)}${T(254, 104, '（よわめる）', 12)}
      ${tag(78, 130, '100〜200ボルト', 62, 154, 12.500)}${tag(238, 222, 'でんわ・インターネット', 220, 199, 12)}`);
  }
})();
