// 場面の図：おうちのなか その25（ポリぶくろの 話の なかの 図）
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, room, shadow, cloud, person } = window.AHA_SCENE;
  const add = (n, b, a, svg) => window.AHA_SCENE.add(n, b, a, svg.replace(/<[^>]*>/g, t => t.replace(/\d+\.\d{2,}/g, v => String(Math.round(v * 10) / 10))));
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // レジぶくろ。(x, y) は そこの まんなか、もとの大きさは 幅 80 高さ 88
  const bag = (x, y, s = 1, { c = '#fbfaf5', d = '#d3dbd9', b = '#b9c8c7', more = '' } = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 -88H-19Q-15 -87 -15 -80C-14 -62 14 -62 15 -80Q15 -87 19 -88H25L28 -60H-28Z" fill="${b}"/><path d="M-32 -83Q-32 -88 -27 -88H-24Q-19 -88 -19 -82C-19 -50 19 -50 19 -82Q19 -88 24 -88H27Q32 -88 32 -83C32 -58 40 -40 40 -16Q40 0 30 0H-30Q-40 0 -40 -16C-40 -40 -32 -58 -32 -83Z" fill="${c}"/>${more}<path d="M25 -88H27Q32 -88 32 -83C32 -58 40 -40 40 -16Q40 0 30 0H20C36 -16 25 -48 25 -88Z" fill="${d}"/><path d="M-26 -80C-26 -62 -30 -50 -32 -38M-22 -58L-23 -44M22 -58L20 -46" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-35 -26Q-36 -14 -32 -7" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>`;
  // ゴミぶくろ（すきとおって しっとり）。(x, y) は そこの まんなか、幅 78 高さ 70
  const gomi = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -54Q-22 -68 -14 -70Q-4 -69 0 -61Q4 -70 14 -68Q19 -64 8 -54Z" fill="#a9cdd6"/><path d="M-8 -54H8C12 -43 40 -40 39 -16Q38 0 27 0H-27Q-38 0 -39 -16C-40 -40 -12 -43 -8 -54Z" fill="#c3dde3"/><circle cx="-13" cy="-17" r="13" fill="#e7b9a6"/><path d="M4 -30l17 5l-5 20l-17 -4z" fill="#e6d49a"/><circle cx="24" cy="-11" r="8" fill="#a9cba6"/><path d="M4 -54H8C12 -43 40 -40 39 -16Q38 0 27 0H12C34 -12 26 -38 4 -54Z" fill="#7fabb8" opacity=".55"/><path d="M-9 -47Q-16 -38 -25 -33M-2 -48L-4 -35M-31 -24Q-34 -14 -30 -8" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
  // みちに そって ならぶ つぶの くさり（点線で かく）
  const chain = (d, c, l, w = 9, g = 11.5) => `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${c}" stroke-width="${w * 0.35}"/><path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="0 ${g}"/><path transform="translate(${-w * 0.16} ${-w * 0.18})" d="${d}" stroke="${l}" stroke-width="${w * 0.36}" stroke-dasharray="0 ${g}"/></g>`;
  // エチレン：2つの つぶ
  const eth = (x, y, r = 5, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${r / 5})"><path d="M-5 -2H5M-5 2H5" stroke="#fbe6d0" stroke-width="1.400"/><circle cx="-5.500" r="5" fill="#e09d62"/><circle cx="5.500" r="5" fill="#e09d62"/><circle cx="-7" cy="-1.600" r="1.700" fill="#f7d9b8"/><circle cx="4" cy="-1.600" r="1.700" fill="#f7d9b8"/></g>`;
  // つまむ手。(x, y) が つまむ先、うでは rot=0 で 右へ
  const hand = (x, y, rot = 0, c = '#6a98bd', flip = 1, l = 60) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(1 ${flip})"><path d="M44 -9H${44 + l}V11H44Z" fill="${c}"/><path d="M44 5H${44 + l}V11H44Z" fill="#2a2924" opacity=".15"/><path d="M28 6Q14 9 3 3" stroke="#e8b993" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="22" y="-11" width="26" height="22" rx="9" fill="#f3cfae"/><path d="M30 -7Q14 -11 3 -3" stroke="#f3cfae" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M27 3Q34 1 38 4" stroke="#e8b993" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  const lens = (x, y, r, c, inner) => `<circle cx="${x + 2}" cy="${y + 3}" r="${r + 4}" fill="#2a2924" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><g transform="translate(${x} ${y})">${inner}</g>`;
  const mark = (x, y, ok) => `<circle cx="${x}" cy="${y}" r="13" fill="${ok ? '#5f9f7f' : '#c9634e'}" stroke="${WHITE}" stroke-width="2"/><path d="${ok ? `M${x - 6} ${y}l4.500 5l8 -9` : `M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`}" stroke="${WHITE}" stroke-width="3.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const wood = (h, c = '#d8b588', d = '#c9a27c') => `${bg(h, c)}<path d="${R(Math.ceil(h / 46), i => `M0 ${30 + i * 46}H320`)}M70 30V76M230 76V122M110 122V168M260 168V214" stroke="${d}" stroke-width="2"/>`;
  const table = (y, h, c = '#c99e70', d = '#e0bf94') => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="5" fill="${d}"/>`;
  // おりたたんだ くさり／からまった くさり（どちらも だいたい 100×80、まんなか 0,0）
  const fold = (n, s, h) => { let d = `M${-(n - 1) * s / 2} ${h}`; for (let i = 0; i < n; i++) { const x = -(n - 1) * s / 2 + i * s, u = i % 2 ? h : -h; d += `V${u}`; if (i < n - 1) d += `A${s / 2} ${s / 2} 0 0 ${i % 2 ? 0 : 1} ${x + s} ${u}`; } return d; };
  const TANG = 'M-46 14C-34 -30 4 -36 12 -8S-22 34 -30 8S14 -44 34 -20S14 40 44 26';
  const TWIG = 'M-34 -10C-42 -20 -44 -28 -40 -36M-10 -28C-12 -36 -6 -40 2 -40M12 -8C22 -6 26 2 22 10M-24 21C-28 30 -34 32 -42 32M24 14C16 24 6 32 -6 32M34 -20C42 -24 46 -30 46 -36';

  // ---------- ポリ＝たくさん ----------
  {
    const face = (x, y, r = 11, c = '#e09d62') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - 3.5}" cy="${y - 5}" r="2.600" fill="#fbe6d0"/><path d="M${x - 3.5} ${y}v.1M${x + 3.5} ${y}v.1" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><path d="M${x - 2.5} ${y + 4}q2.500 2.400 5 0" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/>`;
    const P = [[124, 60], [150, 72], [176, 60], [202, 72], [228, 60], [254, 70], [280, 64], [301, 82], [294, 109], [267, 120], [241, 110], [215, 122], [189, 111], [163, 123], [137, 111], [111, 122], [85, 111], [59, 122], [33, 111], [7, 122], [-19, 112]];
    add('pbag-poly-many', '320 214', 'エチレンというつぶがたくさんつながるとポリエチレン。ポリはたくさんといういみ', `
      ${bg(214, '#3f6f7d')}<path d="M0 60Q60 -10 170 8T320 40V150Q220 170 120 150T0 160Z" fill="#528794"/>
      <circle cx="42" cy="48" r="33" fill="#6b9ca7"/>
      <path d="M31 45H53M31 51H53" stroke="#fbe6d0" stroke-width="2.600"/>${face(28, 48)}${face(56, 48)}
      ${arrow(105, 52, 90, 16, '#f2cf6b', 8)}
      <path d="M${P.map(p => p.join(' ')).join('L')}" fill="none" stroke="#fbe6d0" stroke-width="4" stroke-linejoin="round"/>
      ${[0, 1].map(k => `<g fill="${k ? '#eebb85' : '#e09d62'}">${P.filter((p, i) => (i >> 1) % 2 === k).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join('')}</g>`).join('')}
      <g fill="none" stroke-linecap="round"><path d="${P.map(([x, y]) => `M${x - 3.5} ${y - 5}v.1`).join('')}" stroke="#fbe6d0" stroke-width="5"/><path d="${P.map(([x, y]) => `M${x - 3.5} ${y}v.1m7 0v.1`).join('')}" stroke="${INK}" stroke-width="2.400"/><path d="${P.map(([x, y]) => `M${x - 2.5} ${y + 4}q2.500 2.400 5 0`).join('')}" stroke="${INK}" stroke-width="1.200"/></g>
      ${tag(42, 88, 'エチレン')}${tag(212, 32, 'ポリ ＋ エチレン', null, null, 13)}
      <path d="M0 152Q80 142 160 151T320 148V214H0Z" fill="#d8bd97"/>
      ${T(160, 175, '「ポリ」は ギリシャごで', 13)}${T(160, 200, '「たくさん」', 20, '#b8503c', 'middle', 700)}`);
  }

  // ---------- くさりの ながさ ----------
  {
    const pts = [];
    for (let i = 0; i < 18; i++) pts.push([22 + i * 15, i % 2 ? 162 : 154, 7]);
    [[290, 150, 6.6], [299, 141, 6.2], [299, 130, 5.8], [292, 121, 5.4]].forEach(p => pts.push(p));
    for (let i = 0; i < 24; i++) pts.push([282 - i * 10, i % 2 ? 112 : 118, 4.7]);
    // とおくの ぶんは 点線で
    const far = (d, w, g) => `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="#fbe6d0" stroke-width="1"/><path d="${d}" stroke="#e09d62" stroke-width="${w}" stroke-dasharray="0 ${g}"/><path d="${d}" stroke="#f0bf8c" stroke-width="${w}" stroke-dasharray="0 ${g} 0 ${g * 3}"/></g>`;
    const col = (i) => i < 2 ? 0 : (i >> 1) % 2 ? 1 : 2;
    add('pbag-chain-length', '320 226', 'とくにながいポリエチレンは、エチレンがやく1まん8000から21まんこつながっている', `
      ${bg(226, '#dcebee')}${cloud(56, 30, 0.8)}${cloud(276, 40, 0.6)}
      <path d="M0 64Q60 40 130 52T320 46V120H0Z" fill="#b5d3bd"/><path d="M0 80Q100 56 200 74T320 68V226H0Z" fill="#8fbf9f"/><path d="M0 128Q120 112 320 130V226H0Z" fill="#7db08d"/>
      ${far('M52 116C32 112 34 90 54 89H262', 6, 6.4)}${far('M262 89C278 87 276 72 260 71H92', 4.2, 4.4)}${far('M92 71C80 70 82 60 94 59H240', 2.8, 3)}
      <path d="M${pts.map(p => `${p[0]} ${p[1]}`).join('L')}" stroke="#fbe6d0" stroke-width="1.600" fill="none"/>
      ${['#c9634e', '#e09d62', '#f0bf8c'].map((c, k) => `<g fill="${c}">${pts.map((p, i) => col(i) === k ? `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}"/>` : '').join('')}</g>`).join('')}
      <circle cx="20" cy="152" r="2" fill="#fbe6d0"/><circle cx="35" cy="160" r="2" fill="#fbe6d0"/>
      ${tag(56, 137, 'エチレン 1こ', 29.5, 158)}
      ${T(256, 63, '…', 16)}
      <path d="M0 178H320V226H0Z" fill="#e6d3ae"/>
      ${T(160, 200, 'やく 1まん8000〜21まんこ', 17, '#b8503c', 'middle', 700)}${T(160, 218, '（とくに ながい もの）', 12.5)}`);
  }

  // ---------- げんゆから ふくろまで ----------
  {
    const pel = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.600" ry="3.300" fill="${WHITE}"/><path d="M${x - 4} ${y + 1.2}Q${x} ${y + 4.5} ${x + 4} ${y + 1.2}" stroke="#b9c8c7" stroke-width="1.200" fill="none"/>`;
    add('pbag-oil-to-bag', '320 200', 'げんゆからナフサ、ナフサからエチレン、エチレンをつないでポリエチレン、それがふくろになる', `
      ${bg(200, '#dcebee')}${cloud(60, 58, 0.6)}<path d="M176 118V72h9V118M196 118V62h9V118M216 118V84H262V118" fill="none" stroke="#b7c9cf" stroke-width="9"/><path d="M0 118V100H40V88H76V118ZM214 118V84H306V118Z" fill="#c4d5da"/><path d="M96 118V74Q96 66 106 66T116 74V118ZM126 118V84Q126 76 136 76T146 84V118Z" fill="#c4d5da"/>
      ${table(112, 200, '#a9b7b8', '#c9d4d4')}<path d="M0 152H320V157H0Z" fill="#8d9ca4"/>
      ${shadow(34, 146, 24)}<path d="M14 98H54V142Q34 150 14 142Z" fill="#5d6c75"/><path d="M42 98H54V142Q48 145 42 146Z" fill="#46535b"/><path d="M14 113Q34 121 54 113M14 129Q34 137 54 129" stroke="#8d9ca4" stroke-width="2.500" fill="none"/><ellipse cx="34" cy="98" rx="20" ry="6" fill="#8d9ca4"/><ellipse cx="34" cy="98" rx="16" ry="4.200" fill="#2f2c29"/><path d="M34 74C29 82 26 86 26 90A8 8 0 0 0 42 90C42 86 39 82 34 74Z" fill="#2f2c29"/><path d="M30 88Q30 92 33 94" stroke="#8a7a69" stroke-width="1.800" fill="none" stroke-linecap="round"/>
      ${shadow(97, 146, 22)}<path d="M91 86H103V106L118 140Q119 146 113 146H81Q75 146 76 140L91 106Z" fill="#eef5f6" opacity=".9"/><path d="M85 120H109L118 140Q119 146 113 146H81Q75 146 76 140Z" fill="#e8b65c"/><path d="M106 120H109L118 140Q119 146 113 146H104Q110 138 106 120Z" fill="#cf9640"/><rect x="88" y="83" width="18" height="5" rx="2.500" fill="#b7c9cf"/><path d="M87 128L83 138" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>
      <circle cx="160" cy="118" r="23" fill="#3f6f7d"/><circle cx="160" cy="118" r="20" fill="#528794"/>${eth(160, 107, 4, -14)}${eth(152, 122, 4, 24)}${eth(169, 124, 4, -40)}
      ${shadow(223, 146, 24)}${[[207, 137], [217, 138], [228, 137], [238, 138], [212, 131], [223, 131], [234, 131], [218, 125], [228, 125], [223, 119]].reverse().map(p => pel(...p)).join('')}<path d="M200 134H246L242 147H204Z" fill="#6a98bd"/><path d="M234 134H246L242 147H232Z" fill="#4f7fa8"/><rect x="198" y="132" width="50" height="4" rx="2" fill="#8fc0dc"/>
      ${shadow(286, 146, 27)}${bag(286, 146, 0.66)}
      ${[74, 134, 198, 259].map(x => arrow(x, 104, 90, 13, '#e09d62', 6)).join('')}
      ${tag(160, 22, 'げんゆから ふくろまで', null, null, 13)}
      ${[[34, 'げんゆ'], [97, 'ナフサ'], [160, 'エチレン'], [223, 'つぶ'], [286, 'ふくろ']].map(([x, s]) => tag(x, 177, s, null, null, 11.5)).join('')}`);
  }

  // ---------- みずに うく ----------
  {
    const cube = (x, y, c, d, l) => `<path d="M${x - 15} ${y - 28}H${x + 13}V${y}H${x - 15}Z" fill="${c}"/><path d="M${x - 15} ${y - 28}L${x - 9} ${y - 35}H${x + 19}L${x + 13} ${y - 28}Z" fill="${l}"/><path d="M${x + 13} ${y - 28}L${x + 19} ${y - 35}V${y - 7}L${x + 13} ${y}Z" fill="${d}"/>`;
    const pan = (x, y0, y) => `<path d="M${x} ${y0}L${x - 24} ${y}M${x} ${y0}L${x + 24} ${y}" stroke="#8a7a69" stroke-width="1.500"/><path d="M${x - 28} ${y}H${x + 28}Q${x + 22} ${y + 9} ${x} ${y + 9}T${x - 28} ${y}Z" fill="#c4972c"/><path d="M${x - 28} ${y}H${x + 28}L${x + 26} ${y + 3}H${x - 26}Z" fill="#f2cf6b"/>`;
    add('pe-float', '320 236', 'ポリぶくろはみずにうく。おなじおおきさでくらべると、ポリエチレンはみずよりかるい', `
      ${bg(236, '#f3e6d6')}<rect x="20" y="0" width="112" height="52" fill="#cfe6ee"/><path d="M76 0V52M14 54H138" stroke="#fffdf8" stroke-width="5"/>
      ${table(186, 236)}
      ${shadow(82, 201, 72, 6)}
      <path d="M12 72H152V188Q152 200 140 200H24Q12 200 12 188Z" fill="#e6f1f3" opacity=".8"/>
      <g transform="translate(128 104) rotate(-83) scale(1.05)"><path d="M-24 -88H-19Q-15 -87 -15 -80C-14 -62 14 -62 15 -80Q15 -87 19 -88H25L28 -60H-28Z" fill="#b9c8c7"/><path d="M-20 -83Q-20 -88 -15 -88H-14Q-9 -88 -9 -82C-9 -58 13 -58 13 -82Q13 -88 18 -88Q23 -88 22 -83C22 -58 26 -40 24 -12Q22 2 10 0H-14Q-24 0 -24 -16C-24 -40 -20 -58 -20 -83Z" fill="#fffefa"/><path d="M-20 -83C-20 -58 -24 -40 -24 -16Q-24 0 -14 0H-6C-16 -20 -14 -56 -20 -83Z" fill="#cfd9d7"/><path d="M12 -52L14 -30M4 -48L3 -24" stroke="#d3dbd9" stroke-width="2.500" stroke-linecap="round"/></g>
      <path d="M12 118Q30 112 47 118T82 118T117 118T152 118V188Q152 200 140 200H24Q12 200 12 188Z" fill="#6a98bd" opacity=".72"/><path d="M12 118Q30 112 47 118T82 118T117 118T152 118" stroke="#cfe6ee" stroke-width="3" fill="none"/><path d="M20 126V178" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/><path d="M12 72H152" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      ${shadow(240, 201, 42, 6)}<path d="M236 88H244V192H236Z" fill="#b0835a"/><path d="M241 88H244V192H241Z" fill="#8a6449"/><path d="M212 200Q214 190 240 189T268 200Z" fill="#b0835a"/>
      <path d="M192 99L288 77" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><circle cx="240" cy="88" r="6" fill="#e5b844"/>
      ${pan(192, 99, 160)}${cube(190, 160, '#6a98bd', '#4f7fa8', '#a9d0e4')}${pan(288, 77, 138)}${cube(286, 138, '#f1efe6', '#cfd6d1', '#ffffff')}
      ${tag(76, 28, 'みずに うかぶ', null, null, 13)}
      ${T(230, 24, 'おなじ おおきさで くらべると', 11.5)}${T(230, 45, 'ポリエチレンの ほうが かるい', 11.5, '#a03f2e', 'middle', 700)}
      ${T(192, 217, 'みず', 12)}${T(192, 231, '1.0', 13, '', 'middle', 700)}${T(278, 217, 'ポリエチレン', 12)}${T(278, 231, '0.91〜0.97', 13, '', 'middle', 700)}`);
  }

  // ---------- ヒートシール ----------
  {
    const bar = (y, f) => `<g transform="translate(64 ${y}) scale(1 ${f})"><rect x="-10" y="-70" width="20" height="42" fill="#8d9ca4"/><rect x="4" y="-70" width="6" height="42" fill="#6f7f88"/><rect x="-32" y="-32" width="64" height="16" rx="3" fill="#5d6c75"/><path d="M-26 -17H26V-5Q26 0 21 0H-21Q-26 0 -26 -5Z" fill="#c9634e"/><path d="M-22 -4H22" stroke="#f0a08a" stroke-width="3" stroke-linecap="round"/></g>`;
    add('heat-seal', '320 216', 'うすいまくを2まいかさねて、あついぼうではさむと、とけてひとつにくっつく。ふくろのそこはこうしてとじている', `
      ${bg(216, '#dfe6e3')}<path d="M0 0H128V216H0Z" fill="#d1dbd8"/>
      ${table(166, 216, '#a9b7b8', '#c9d4d4')}
      ${bar(82, 1)}${bar(114, -1)}
      <path d="M0 91Q60 95 128 91M0 105Q60 101 128 105" stroke="#7fb0cc" stroke-width="5" fill="none"/><path d="M0 90Q60 94 128 90M0 104Q60 100 128 104" stroke="#dff0f6" stroke-width="1.600" fill="none"/>
      ${arrow(18, 80, 180, 14, '#e09d62', 7)}${arrow(18, 116, 0, 14, '#e09d62', 7)}
      <path d="M103 58c-4 -5 4 -8 0 -14M112 60c-4 -5 4 -8 0 -14M103 152c-4 -5 4 -8 0 -14M112 150c-4 -5 4 -8 0 -14" stroke="#c9634e" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${arrow(148, 98, 90, 9, '#e09d62', 7)}
      ${lens(190, 98, 32, '#f7efdf', '<path d="M-31 -9C-18 -9 -16 -5 -10 -4H10C16 -5 18 -9 31 -9V-3C20 -3 17 0 10 4H-10C-17 0 -20 -3 -31 -3ZM-31 9C-18 9 -16 5 -10 4H10C16 5 18 9 31 9V3C20 3 17 0 10 -4H-10C-17 0 -20 3 -31 3Z" fill="#7fb0cc"/><rect x="-11" y="-5" width="22" height="10" rx="3" fill="#b58fb0"/><path d="M-8 -2.500H8" stroke="#e6cfe0" stroke-width="1.600" stroke-linecap="round"/>')}
      ${arrow(240, 98, 90, 6, '#e09d62', 6)}
      ${shadow(280, 156, 38)}${bag(280, 156, 0.84, { more: '<path d="M-37 -7H34" stroke="#b58fb0" stroke-width="5"/>' })}
      ${tag(66, 193, 'あつい ぼうで はさむ', null, null, 11.5)}${tag(190, 44, 'とけて ひとつに', null, null, 12)}${tag(262, 193, 'そこ', 270, 150)}
      `);
  }

  // ---------- 2しゅるいの ふくろ ----------
  add('pbag-two-kinds', '320 236', 'おなじポリエチレンでも、シャカシャカのレジぶくろと、しっとりしたゴミぶくろがある', `
      ${room(236, 178, '#e8efe2', '#d8bd97')}<path d="M0 44H320M0 88H320M0 132H320M40 0V44M140 0V44M240 0V44M90 44V88M190 44V88M290 44V88M40 88V132M140 88V132M240 88V132" stroke="#f3f7ef" stroke-width="2.500"/>
      <path d="M0 134H156V226H0Z" fill="#b98c60"/><path d="M0 128H164V138H0Z" fill="#e0bf94"/><path d="M74 138V178" stroke="#9c7450" stroke-width="2"/><circle cx="66" cy="156" r="3" fill="#e5b844"/><circle cx="82" cy="156" r="3" fill="#e5b844"/><path d="M74 178V226" stroke="#9c7450" stroke-width="2"/><path d="M0 222H156V230H0Z" fill="#8a6449"/>
      <path d="M92 74L110 38Q116 41 113 50L104 78Z" fill="#5f9f7f"/><path d="M86 74L93 44Q99 46 99 54L98 78Z" fill="#7db08d"/>
      ${shadow(80, 131, 42, 4)}${bag(80, 131, 0.98, { more: '<circle cx="-12" cy="-19" r="14" fill="#e9b7a6" opacity=".8"/><circle cx="14" cy="-17" r="12" fill="#ecd9a4" opacity=".8"/>' })}
      ${[[24, 74, -30], [30, 58, -10], [136, 74, 30], [130, 58, 10]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0l-3 -5l6 -4l-3 -6" stroke="#c97f3e" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
      ${shadow(238, 197, 62, 7)}${gomi(238, 198, 1.42)}
      ${tag(160, 18, 'どちらも ポリエチレン', null, null, 13)}
      ${tag(80, 160, 'レジぶくろ', null, null, 13)}${T(80, 195, 'シャカシャカ', 15, WHITE, 'middle', 700)}
      ${tag(238, 78, 'ゴミぶくろ', null, null, 13)}${T(238, 224, 'しっとり', 15, '#3f6f7d', 'middle', 700)}`);

  // ---------- ざいりょうの ひょう ----------
  {
    const cell = (x, y, c) => `<rect x="${x}" y="${y}" width="145" height="114" fill="${c}"/><path d="M${x} ${y}H${x + 145}V${y + 6}H${x}Z" fill="#2a2924" opacity=".1"/><rect x="${x}" y="${y + 74}" width="145" height="40" fill="#e0bf94"/><rect x="${x}" y="${y + 74}" width="145" height="4" fill="#f0d6b2"/>`;
    const lb = (x, y, a, b, c) => `${T(x, y, a, 12)}<g class="lb"><rect x="${x - 62}" y="${y + 5}" width="124" height="19" rx="9.500" fill="${c}"/>${T(x, y + 19, b, 13, '#fff', 'middle', 700)}</g>`;
    add('pbag-material-table', '320 250', 'レジぶくろはこうみつど、ゴミぶくろはていみつど、パリッとしたふくろはポリプロピレン、うきわはえんかビニル', `
      ${bg(250, '#a97c54')}<path d="M0 0H320V4H0Z" fill="#c49a6c"/>
      ${cell(10, 9, '#f3e6d6')}${cell(165, 9, '#e8efe2')}${cell(10, 128, '#e8efe2')}${cell(165, 128, '#f3e6d6')}
      ${shadow(82, 84, 36, 4)}${bag(82, 84, 0.74)}
      ${shadow(238, 84, 38, 4)}${gomi(238, 84, 0.92)}
      ${shadow(82, 203, 26, 3)}<path d="M60 143l4 -3l4 3l4 -3l4 3l4 -3l4 3l4 -3l4 3l4 -3l4 3l4 -3V203H60Z" fill="#cfe6ee" opacity=".8"/><circle cx="74" cy="190" r="10" fill="#c99e70"/><circle cx="91" cy="189" r="10" fill="#d8b588"/><circle cx="82" cy="174" r="10" fill="#c99e70"/><path d="M71 188v.1M77 192v.1M89 186v.1M94 191v.1M79 172v.1M85 176v.1" stroke="#6b4a35" stroke-width="3" stroke-linecap="round"/><path d="M66 146L61 200M100 150L78 201" stroke="#fff" stroke-width="3" opacity=".75"/><path d="M60 150H104" stroke="#8dbbd3" stroke-width="1.500"/><path d="M112 156l8 -4M113 164h9M112 172l8 4" stroke="#c97f3e" stroke-width="2.400" stroke-linecap="round"/>
      ${shadow(238, 203, 32, 4)}<circle cx="238" cy="170" r="24" fill="none" stroke="#fbf4e6" stroke-width="18"/><circle cx="238" cy="170" r="24" fill="none" stroke="#c9634e" stroke-width="18" stroke-dasharray="25.100 25.100"/><path d="M212 185A30 30 0 0 0 264 185" stroke="#2a2924" stroke-width="6" fill="none" opacity=".13"/><path d="M213 160A28 28 0 0 1 230 144" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/>
      ${lb(82, 96, 'レジぶくろ', 'こうみつど', '#4f7fa8')}${lb(238, 96, 'ゴミぶくろ', 'ていみつど', '#b8503c')}
      ${lb(82, 215, 'パリッと とうめい', 'ポリプロピレン', '#7a6596')}${lb(238, 215, 'うきわ', 'えんかビニル', '#8a6a2c')}`);
  }

  // ---------- そこと よこを くらべる ----------
  add('pbag-look-seal', '320 222', 'レジぶくろをたいらにおいて、そこのよこいっぽんのすじと、よこのおりめをくらべる', `
      ${wood(222)}
      <path d="M104 178V34H132V66Q134 92 164 92T196 66V34H224V178Z" fill="#2a2924" opacity=".15"/>
      <path d="M100 172V28H128V60Q130 86 160 86T192 60V28H220V172Z" fill="#fbfaf5"/><path d="M204 28H220V172H188Q208 130 204 28Z" fill="#e1e7e4"/>
      <path d="M112 40V66M118 96L146 124M200 96L178 118M130 140L166 134" stroke="#d3dbd9" stroke-width="2.200" stroke-linecap="round"/>
      <path d="M100 163H220" stroke="#c9634e" stroke-width="4"/><path d="M100 161.500H220" stroke="#e9a899" stroke-width="1.200"/>
      <path d="M94 74V156M226 74V156" stroke="#4f7fa8" stroke-width="3.400" stroke-dasharray="1 7" stroke-linecap="round"/>
      <g transform="translate(262 74)"><path d="M13 14L34 38" stroke="#8a6449" stroke-width="8" stroke-linecap="round"/><circle r="20" fill="#e6f1f3" opacity=".85"/><circle r="20" fill="none" stroke="#5d6c75" stroke-width="4"/><path d="M-11 -6Q-8 -12 -2 -13" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      ${tag(46, 104, 'よこは？', 94, 116, 13)}${tag(276, 138, 'よこは？', 226, 126, 13)}
      ${tag(186, 202, 'そこの すじ（ヒートシール）', 172, 163, 12)}`);

  // ---------- あんぜんに みる ----------
  add('pbag-look-safe', '320 214', 'うすいふくろははだにはりつきやすい。おとながもってみせ、あたまにかぶらない', `
      ${bg(214, '#dfe9dc')}<path d="M162 0H320V214H162Z" fill="#f3dccb"/><path d="M0 158H158V214H0Z" fill="#c9b48c"/><path d="M162 158H320V214H162Z" fill="#d8b094"/><path d="M0 155H158M162 155H320" stroke="#fffdf8" stroke-width="5"/><rect x="158" width="4" height="214" fill="#fffdf8"/>
      <rect x="12" y="16" width="44" height="46" rx="3" fill="#cfe6ee"/><path d="M34 16V62M12 39H56" stroke="#fffdf8" stroke-width="3"/>
      ${shadow(56, 176, 24)}${shadow(126, 176, 18)}
      ${person(52, 176, 2.7, { top: '#5f9f7f', bottom: '#5a5f70', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -23" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="14.500" cy="-23.500" r="1.900" fill="#f3cfae"/>' })}
      ${bag(98, 146, 0.42)}
      ${person(130, 176, 1.7, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}
      ${mark(138, 26, 1)}
      ${shadow(236, 176, 24)}
      ${person(236, 176, 2.3, { top: '#6a98bd', bottom: '#8a7a69', mouth: 'M-1.800 -26.600Q0 -27.800 1.800 -26.600', arm: '<path d="M-6 -21.500L-13 -29L-12.500 -40M6 -21.500L13 -29L12.500 -40" stroke="#6a98bd" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
      <path d="M208 82V38Q208 28 218 28H254Q264 28 264 38V82L252 78L238 83L222 78Z" fill="#fbfaf5"/><path d="M252 28H254Q264 28 264 38V82L252 78Q256 50 252 28Z" fill="#cfd8d5"/><path d="M216 40V70M230 38V68M243 40V66" stroke="#d3dbd9" stroke-width="2" stroke-linecap="round"/>
      <circle cx="207" cy="82" r="5" fill="#f3cfae"/><circle cx="265" cy="82" r="5" fill="#f3cfae"/>
      ${mark(296, 26, 0)}
      ${tag(79, 196, 'おとなが もって みせる', null, null, 11.5)}${tag(241, 196, 'あたまに かぶらない', null, null, 12)}`);

  // ---------- えだと ならびかた ----------
  add('pbag-branch-pack', '320 216', 'えだがすくないくさりはきちんとおりたたまれてならぶ。えだがおおいとからまってすきまができる', `
      ${bg(216, '#cfe0ec')}<rect x="160" width="160" height="216" fill="#f5d9cc"/>
      <g transform="translate(80 74)"><path d="${fold(9, 15, 44)}" transform="translate(2 3)" stroke="#2a2924" stroke-width="8" fill="none" opacity=".1"/>${chain(fold(9, 15, 44), '#4f7fa8', '#a9d0e4', 9, 10)}</g>
      <g transform="translate(240 74) scale(1.4)">${chain(TWIG, '#d98472', '#f7d3c6', 5.4, 6)}${chain(TANG, '#b8503c', '#eeb09f', 6.4, 7.2)}</g>
      <path d="M0 146H320V216H0Z" fill="#c99e70"/><rect y="146" width="320" height="5" fill="#e0bf94"/><rect x="158.500" width="3" height="216" fill="${WHITE}"/>
      ${bag(27, 204, 0.52)}${gomi(183, 204, 0.5)}
      ${T(101, 174, 'えだ すくない', 12.5)}${T(101, 196, 'きちんと ならぶ', 13, '', 'middle', 700)}
      ${T(262, 174, 'えだ おおい', 12.5)}${T(262, 196, 'からまって すきま', 12, '', 'middle', 700)}`);

  // ---------- おもさくらべ ----------
  {
    const cube = (x, c, l, d, inner) => `<g transform="translate(${x} 0)"><path d="M-28 -52H22V-2H-28Z" fill="${c}"/><path d="M-28 -52L-16 -64H34L22 -52Z" fill="${l}"/><path d="M22 -52L34 -64V-14L22 -2Z" fill="${d}"/><g transform="translate(-3 -27)">${inner}</g></g>`;
    add('pbag-density-scale', '320 222', 'けっしょうのぶぶんはみつどやく1.0、からまったぶぶんはやく0.85。おなじおおきさならけっしょうのほうがおもい', `
      ${bg(222, '#dcebee')}${cloud(40, 56, 0.7)}${cloud(196, 52, 0.55)}<path d="M0 132Q80 112 170 128T320 118V222H0Z" fill="#a9cfae"/><path d="M0 158Q160 148 320 158V222H0Z" fill="#8fbf9f"/>
      ${shadow(160, 178, 118, 7)}
      <path d="M140 178L154 136H166L180 178Z" fill="#8a6449"/><path d="M160 136H166L180 178H168Z" fill="#6b4a35"/>
      <g transform="translate(160 134) rotate(-13)"><rect x="-140" y="-4" width="280" height="10" rx="4" fill="#e09d62"/><rect x="-140" y="2" width="280" height="4" rx="2" fill="#b87840"/>
      <g transform="translate(0 -2)">${cube(-88, '#d6e6f1', '#eef6fa', '#a5c3d8', `<path d="${fold(6, 7.6, 15)}" stroke="#4f7fa8" stroke-width="3.400" fill="none"/>`)}${cube(88, '#f7dfd3', '#fdf0e8', '#dcb09d', `<g transform="scale(.48)"><path d="${TWIG}" stroke="#d98472" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${TANG}" stroke="#b8503c" stroke-width="6.500" fill="none" stroke-linecap="round"/></g>`)}</g></g>
      <circle cx="160" cy="136" r="6" fill="#e5b844"/>
      ${tag(160, 18, 'おなじ おおきさなら けっしょうが おもい', null, null, 12)}
      ${tag(64, 78, 'けっしょう', null, null, 12.5)}${tag(176, 78, 'からまり', null, null, 12.5)}
      ${T(66, 208, 'やく 1.0', 16, '#2f5f86', 'middle', 700)}${T(250, 208, 'やく 0.85', 16, '#a03f2e', 'middle', 700)}`);
  }

  // ---------- ひかりの とおりかた ----------
  {
    const torch = y => `<rect x="-6" y="${y - 8}" width="30" height="16" rx="3" fill="#c9634e"/><path d="M-6 ${y + 2}H24V${y + 8}H-6Z" fill="#a84c39"/><path d="M22 ${y - 9}L34 ${y - 15}V${y + 15}L22 ${y + 9}Z" fill="#8d9ca4"/><ellipse cx="34" cy="${y}" rx="4" ry="15" fill="#fff3c0"/>`;
    const ray = (r, l) => `<path transform="rotate(${r})" d="M48 -1.600L${l} -2.600L${l} -7L${l + 13} 0L${l} 7V2.600L48 1.600Z" fill="#f2cf6b"/>`;
    add('pe-crystal-light', '320 252', 'きちんとならんだかたまりがおおいと、ひかりがちらばってしろっぽくみえる。からまったぶぶんがおおいと、ひかりがとおってすきとおる', `
      ${bg(252, '#35505f')}<rect y="126" width="320" height="126" fill="#2c4452"/>
      <path d="M36 50L110 38V92L36 78Z" fill="#f2cf6b" opacity=".75"/>${torch(64)}
      <g transform="translate(138 64)">${[-56, -27, 0, 27, 56, 130].map((r, i) => ray(r, [54, 60, 56, 60, 54, 50][i])).join('')}<rect x="-34" y="-42" width="68" height="84" rx="7" fill="#fdfcf6"/><path d="M22 -42H27Q34 -42 34 -35V35Q34 42 27 42H22Z" fill="#cfdadc"/><path d="${fold(6, 9.6, 14)}" transform="translate(-3 -18)" stroke="#6a98bd" stroke-width="4" fill="none"/><path d="${fold(6, 9.6, 14)}" transform="translate(-3 20)" stroke="#6a98bd" stroke-width="4" fill="none"/></g>
      <path d="M36 176L322 166V214L36 204Z" fill="#f2cf6b" opacity=".75"/>${torch(190)}
      <g transform="translate(138 190)"><rect x="-34" y="-42" width="68" height="84" rx="7" fill="#d9eef2" opacity=".42"/><rect x="-34" y="-42" width="68" height="84" rx="7" fill="none" stroke="#e6f4f7" stroke-width="2" opacity=".8"/><g transform="scale(.64)"><path d="${TWIG}" stroke="#d98472" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="${TANG}" stroke="#b8503c" stroke-width="5.500" fill="none" stroke-linecap="round"/></g></g>
      ${arrow(212, 190, 90, 18, '#fff3c0', 9)}
      ${tag(54, 18, 'きちんと ならぶ')}${tag(40, 144, 'からまる')}
      ${tag(260, 52, 'ひかりが ちらばる', null, null, 11.5)}${tag(260, 78, 'しろっぽい', null, null, 13)}
      ${tag(264, 178, 'ひかりが とおる', null, null, 11.5)}${tag(264, 204, 'すきとおる', null, null, 13)}`);
  }

  // ---------- こうみつどと ていみつど ----------
  {
    const col = (x, hd) => {
      const c = hd ? '#4f7fa8' : '#b8503c', l = hd ? '#a9c6dc' : '#e9b9aa', f = p => p * 1.36;
      return `<rect x="${x}" width="160" height="262" fill="${hd ? '#dbe8f0' : '#f8e3d8'}"/><path d="M${x} 90H${x + 160}V100H${x}Z" fill="${hd ? '#b9cfdd' : '#e6c3b3'}"/>
      ${tag(x + 80, 18, hd ? 'こうみつど' : 'ていみつど', null, null, 14)}
      ${shadow(x + 36, 91, 28, 4)}${hd ? bag(x + 36, 92, 0.62) : gomi(x + 36, 92, 0.72)}
      ${T(x + 110, 56, hd ? 'レジぶくろ' : 'ゴミぶくろ', 12.5)}${T(x + 110, 78, hd ? 'シャカシャカ' : 'しっとり', 14, c, 'middle', 700)}
      ${hd ? '' : chain(`M${x + 34} 121Q${x + 30} 112 ${x + 46} 108M${x + 74} 121Q${x + 78} 134 ${x + 98} 132M${x + 104} 121Q${x + 104} 110 ${x + 124} 108`, '#d98472', '#f7d3c6', 5.5, 6.5)}${chain(`M${x + 14} 121H${x + 147}`, c, hd ? '#a9d0e4' : '#eeb09f', 7.5, 9)}
      ${T(x + 80, 152, hd ? 'えだ ほとんど なし' : 'ながい えだ たくさん', 12)}
      <rect x="${x + 12}" y="162" width="136" height="16" rx="3" fill="#fffdf8"/>${hd ? `<rect x="${x + 12}" y="162" width="${f(90)}" height="16" rx="3" fill="${l}"/>` : ''}<rect x="${x + 12}" y="162" width="${f(hd ? 60 : 50)}" height="16" rx="3" fill="${c}"/><rect x="${x + 14}" y="164" width="${f(hd ? 60 : 50) - 4}" height="3" rx="1.500" fill="#fff" opacity=".35"/>
      ${T(x + 80, 194, hd ? 'けっしょう 60〜90％' : 'けっしょう やく50％', 12)}
      <rect x="${x + 16}" y="211" width="132" height="10" rx="5" fill="#fffdf8"/><path d="M${x + 20} 216H${x + 20 + (hd ? 130 : 115) * 0.82}" stroke="#f0b27a" stroke-width="5"/><path d="M${x + 20} 216H${x + 20 + (hd ? 120 : 105) * 0.82}" stroke="#c97f3e" stroke-width="5"/><circle cx="${x + 18}" cy="216" r="8" fill="#c97f3e"/><circle cx="${x + 16}" cy="213" r="2.500" fill="#f7d9b8"/>
      ${T(x + 80, 242, hd ? 'とける 120〜130℃' : 'とける 105〜115℃', 12.5)}`;
    };
    add('pbag-hd-ld-table', '320 254', 'こうみつどはえだがほとんどなくけっしょうが60から90パーセントでシャカシャカ。ていみつどはえだがおおくけっしょうがやく50パーセントでしっとり', `${col(0, 1)}${col(160, 0)}<rect x="158.500" width="3" height="262" fill="#fffdf8"/>`);
  }

  // ---------- ながい えだ ----------
  add('pbag-long-branch', '320 224', 'こうあつほうでは、くさりのとちゅうからべつのくさりがはえてながいえだになる', `
      ${bg(224, '#8d9ca4')}<path d="M0 0H320V8H0Z" fill="#b7c4c9"/><path d="M0 182H320V224H0Z" fill="#c9d4d4"/>
      <rect x="22" y="36" width="276" height="142" rx="30" fill="#5d6c75"/><rect x="28" y="42" width="264" height="132" rx="26" fill="#f7dfd3"/><path d="M54 42H266Q292 42 292 68V74Q288 50 262 50H58Q34 50 28 74V68Q28 42 54 42Z" fill="#dcb8a8"/>
      ${[[11, 50], [11, 108], [11, 166], [309, 50], [309, 108], [309, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#6f7f88"/><circle cx="${x - 1}" cy="${y - 1}" r="2" fill="#c9d4d8"/>`).join('')}
      ${arrow(46, 108, 90, 13, '#e09d62', 8)}${arrow(274, 108, 270, 13, '#e09d62', 8)}${arrow(125, 62, 180, 12, '#e09d62', 8)}${arrow(125, 156, 0, 12, '#e09d62', 8)}
      ${chain('M100 115C84 104 98 84 80 74S60 72 58 82', '#d98472', '#f7d3c6', 8, 9.5)}${chain('M150 110C146 134 170 128 176 146S196 164 212 156', '#d98472', '#f7d3c6', 8, 9.5)}${chain('M206 88C200 70 222 74 226 62', '#d98472', '#f7d3c6', 8, 9.5)}${chain('M178 93C176 76 156 86 156 68', '#d98472', '#f7d3c6', 8, 9.5)}
      ${chain('M54 128C90 90 110 140 150 110S220 80 262 126', '#b8503c', '#eeb09f', 10, 11.5)}
      ${tag(160, 20, 'ながい えだ（ていみつど）', null, null, 13)}
      ${T(160, 200, 'すごい あつりょくで', 13)}${T(160, 217, 'あばれるように つながる', 13)}`);

  // ---------- まっすぐな くさり ----------
  add('pbag-straight-chain', '320 206', 'しょくばいのひょうめんで1こずつじゅんばんにつなぐと、まっすぐなくさりになる', `
      ${bg(206, '#cfe0ec')}<path d="M0 44Q90 30 180 46T320 40V110H0Z" fill="#dbe9f1"/>
      <path d="M0 132Q20 122 44 126T92 124Q120 122 132 136T170 150T230 158T320 154V206H0Z" fill="#8a7f8f"/><path d="M0 132Q20 122 44 126T92 124Q120 122 132 136L126 140Q110 130 92 131T44 133T0 140Z" fill="#b3a8b6"/><path d="M20 152h.1M62 146h.1M100 150h.1M44 172h.1M210 176h.1M262 168h.1M300 182h.1M136 184h.1" stroke="#756a7a" stroke-width="9" stroke-linecap="round"/>
      <circle cx="104" cy="122" r="13" fill="#e5b844"/><circle cx="100" cy="118" r="5" fill="#f7e3a0"/>
      ${chain('M114 106H330', '#4f7fa8', '#a9d0e4', 12, 14)}
      ${eth(24, 62, 6, 30)}${eth(50, 78, 6, 30)}${eth(76, 94, 6, 30)}
      <path d="M30 86Q50 106 74 112" stroke="#e09d62" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M84 114L72 118L74 106Z" fill="#e09d62" stroke="#e09d62" stroke-width="2" stroke-linejoin="round"/>
      ${arrow(286, 86, 90, 26, '#e09d62', 7)}
      ${tag(160, 20, 'まっすぐな くさり（こうみつど）', null, null, 13)}
      ${tag(50, 180, 'しょくばい', 66, 136, 12.5)}${tag(216, 136, '1こずつ じゅんばんに', null, null, 13)}`);

  // ---------- みじかい えだ ----------
  {
    const br = (y, o) => `<path d="${R(5, i => `M${o + i * 62} ${y}V${y - 13}`)}" stroke="#3f7f62" stroke-width="3"/>${R(5, i => `<circle cx="${o + i * 62}" cy="${y - 14}" r="4.600" fill="#e5b844"/><circle cx="${o - 1.5 + i * 62}" cy="${y - 15.5}" r="1.600" fill="#fbeec0"/>`)}${chain(`M${o - 62} ${y}H${o + 320}`, '#3f7f62', '#a5d1b6', 9, 10.33)}`;
    add('pbag-short-branch', '320 236', 'まっすぐなくさりに、ブテンなどでみじかいえだをそろえてつけると、ちょくさじょうていみつど', `
      ${bg(236, '#d6e8d9')}
      ${br(66, 36)}${br(100, 58)}
      ${arrow(296, 82, 90, 22, '#e09d62', 6)}${arrow(20, 82, 270, 22, '#e09d62', 6)}
      <path d="M0 116H320V236H0Z" fill="#d8bd97"/><path d="M0 116H320V120H0Z" fill="#ecd3ae"/>
      <path d="M62 142Q160 156 258 142V190Q160 176 62 190Z" fill="#2a2924" opacity=".12"/><path d="M60 138Q160 152 260 138V186Q160 172 60 186Z" fill="#c3dde3"/><path d="M60 138Q160 152 260 138V146Q160 160 60 146Z" fill="#e6f4f7"/><path d="M60 178Q160 164 260 178V186Q160 172 60 186Z" fill="#8fb9c5"/><path d="M86 162H132M188 162H234M104 170H146M176 154H214" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".8"/>
      ${hand(64, 162, 180, '#6a98bd', -1, 40)}${hand(256, 162, 0, '#6a98bd', 1, 40)}
      ${tag(160, 18, 'みじかい えだ（ちょくさじょう）', 160, 52, 13)}
      ${T(160, 209, 'からみにくく すべるように のびる', 12.5)}${T(160, 228, 'うすくても やぶれにくい', 14, '#2f6b50', 'middle', 700)}`);
  }

  // ---------- つるつる どうし ----------
  add('pbag-block-smooth', '320 236', 'つるつるのフィルムどうしはぴったりくっついて、ふくろのくちがひらきにくい', `
      ${bg(236, '#f3e6d6')}<path d="M0 0H320V34H0Z" fill="#e6d2b8"/>
      ${table(172, 236, '#a9b7b8', '#c9d4d4')}
      ${shadow(104, 190, 50, 6)}
      <path d="M58 80H150V182Q150 190 142 190H66Q58 190 58 182Z" fill="#c3dde3" opacity=".85"/><path d="M136 80H150V182Q150 190 142 190H128Q140 150 136 80Z" fill="#8fb9c5" opacity=".7"/><path d="M68 94V172M80 98V130" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M58 80H150" stroke="#5e93a5" stroke-width="3"/><path d="M96 96L104 120M116 94L112 112" stroke="#8fb9c5" stroke-width="2" stroke-linecap="round"/>
      ${hand(72, 80, 215, '#c9634e', -1, 60)}${hand(136, 80, -35, '#c9634e', 1, 100)}
      <path d="M92 66q-3 -6 0 -11M104 64q-3 -6 0 -12M116 66q-3 -6 0 -11" stroke="#c97f3e" stroke-width="2.400" fill="none" stroke-linecap="round"/>
      <path d="M150 82L208 104L206 146Z" fill="${WHITE}" opacity=".8"/>
      ${lens(250, 126, 44, '#f7efdf', '<path d="M-41 -15H41L43.500 0H-43.500Z" fill="#a9cdd6"/><path d="M-43.500 0H43.500L41 15H-41Z" fill="#7fabb8"/><path d="M-40 -11H40" stroke="#e6f4f7" stroke-width="3"/><path d="M-43 0H43" stroke="#4d8294" stroke-width="1.600"/>' + arrow(-20, -17, 180, 11, '#e09d62', 6) + arrow(-20, 17, 0, 11, '#e09d62', 6))}
      ${tag(252, 62, 'つるつる どうし', null, null, 14)}${tag(250, 190, 'ぴったり', 250, 127, 13)}
      ${T(104, 216, 'くちが ひらきにくい', 14, '', 'middle', 700)}`);

  // ---------- くっつきやすさ ----------
  add('pbag-block-density', '320 262', 'みつどがひくい、しっとりしたふくろのほうがくっつきやすい', `
      ${bg(262, '#dbe8f0')}<rect x="160" width="160" height="262" fill="#f8e3d8"/>${table(164, 262)}<rect x="158.500" width="3" height="164" fill="${WHITE}"/>
      ${shadow(80, 178, 44, 5)}<path d="M44 92Q44 74 52 74Q62 74 62 88Q80 96 98 88Q98 74 108 74Q116 74 116 92L112 130H48Z" fill="#a9bab9"/>${bag(80, 178, 0.98)}
      ${arrow(80, 62, 0, 14, '#5f9f7f', 7)}${arrow(80, 140, 180, 14, '#5f9f7f', 7)}
      ${shadow(240, 178, 44, 5)}<path d="M202 88H278V170Q278 178 270 178H210Q202 178 202 170Z" fill="#c3dde3"/><path d="M266 88H278V170Q278 178 270 178H258Q268 140 266 88Z" fill="#8fb9c5"/><path d="M202 88H278" stroke="#5e93a5" stroke-width="3"/><path d="M212 102V162M222 104V126" stroke="#fff" stroke-width="3.600" stroke-linecap="round" opacity=".85"/>
      ${hand(214, 88, 250, '#e5b844', -1, 100)}${hand(266, 88, -70, '#e5b844', 1, 100)}
      ${tag(160, 245, 'しっとり ＝ ひらきにくい', null, null, 13)}
      ${T(80, 197, 'こうみつど', 12.5)}${tag(80, 215, 'くっつきにくい', null, null, 12.5)}
      ${T(240, 197, 'ていみつど', 12.5)}${tag(240, 215, 'くっつきやすい', null, null, 12.5)}`);
})();
