// ものの顔：そらとけしき その1（おつきさま・そらの いろ・あめと ゆき・たいよう・はなび・くも・かみなり）
(() => {
  const { INK, WHITE, bg, shadow, drop, add } = window.AHA_SCENE;
  const face = (id, alt, svg) => add(`cover-${id}`, '320 240', alt, svg);
  const f1 = n => +n.toFixed(1);
  const grad = (id, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="240" fill="url(#${id})"/>`;
  const stars = (l, c = '#fdf3cf') => `<g fill="${c}">${l.map(([x, y, r = 1.6]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  // まるい こぶの 重なりで 雲をつくる
  const puff = (c, l) => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;

  // ---------- おつきさま ----------
  face('moon', 'よぞらに うかぶ まんまるの おつきさま', `${grad('cover-moon-s', [[0, '#26344f'], [1, '#5d6f93']])}
    ${stars([[34, 40, 2.2], [66, 92], [40, 142, 1.4], [282, 44, 2], [296, 104, 1.5], [262, 150, 2.2], [92, 28, 1.4], [240, 22, 1.5], [22, 92, 1.4]])}
    <circle cx="162" cy="106" r="98" fill="#f7e7ad" opacity=".1"/><circle cx="162" cy="106" r="88" fill="#f7e7ad" opacity=".16"/>
    <circle cx="162" cy="106" r="76" fill="#f6e4a6"/><path d="M208 45A76 76 0 0 1 102 153C152 168 214 122 208 45Z" fill="#e3c77c"/>
    <g fill="#d3b56e"><path d="M128 62C140 50 160 54 164 66C170 80 158 92 144 92C128 92 118 76 128 62Z"/><path d="M168 78C182 72 198 80 198 94C198 106 184 110 174 104C166 98 162 84 168 78Z"/><path d="M118 100C132 94 150 102 152 116C154 134 138 146 122 138C108 132 106 106 118 100Z"/><path d="M168 116C178 112 188 120 186 130C182 138 168 136 164 128C162 122 164 118 168 116Z"/><circle cx="206" cy="70" r="6"/><circle cx="104" cy="82" r="5"/></g>
    <circle cx="156" cy="160" r="6" fill="#fdf5d8"/><path d="M154 152L150 144M160 153L163 146M163 160L172 161M150 163L143 167M157 167L158 174" stroke="#fdf5d8" stroke-width="1.600" stroke-linecap="round" opacity=".8"/><path d="M104 74C112 58 124 46 140 41" stroke="#fdf5d8" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M176 150q8 -14 24 -10q10 -14 26 -6q16 -4 18 10q14 0 14 10H168q0 -4 8 -4z" fill="#8f9dbb" opacity=".9"/><path d="M168 154q0 -4 8 -4q30 6 82 4z" fill="#73829f"/>
    <path d="M0 206Q70 180 150 198T320 184V240H0Z" fill="#33475a"/><path d="M0 220Q90 206 180 216T320 208V240H0Z" fill="#273849"/>
    ${[[40, 202], [58, 200], [270, 196], [288, 194]].map(([x, y], i) => `<path d="M${x} ${y - 30}L${x + 11} ${y + 6}H${x - 11}Z" fill="${i % 2 ? '#22313f' : '#2b3d4d'}"/>`).join('')}`);

  // ---------- そらの いろ ----------
  face('sky-color', 'うえは あおく、ひくい たいようの まわりは オレンジいろの ゆうやけぞら', `${grad('cover-sky-color-s', [[0, '#4f7fa8'], [0.34, '#8dbad0'], [0.56, '#f0dcb4'], [0.76, '#eba266'], [1, '#d9764f']])}
    ${[[150, '.16'], [112, '.2'], [78, '.26']].map(([r, o]) => `<circle cx="196" cy="168" r="${r}" fill="#f6c27a" opacity="${o}"/>`).join('')}
    <circle cx="196" cy="168" r="44" fill="#f6d27a"/><circle cx="196" cy="168" r="35" fill="#fbe7ae"/>
    <path d="M40 62q8 -20 30 -14q14 -20 36 -6q22 -4 22 14q12 2 12 12H30q0 -6 10 -6z" fill="${WHITE}"/><path d="M30 68q0 -6 10 -6q46 10 90 -2q10 2 10 8z" fill="#cfdfe6"/>
    <path d="M206 84q10 -12 30 -7q18 -10 34 2q16 0 18 9H196q0 -4 10 -4z" fill="#f8dcc0"/><path d="M196 88q0 -4 10 -4q40 5 80 1l2 3z" fill="#e3a583"/>
    <path d="M16 132q18 -8 42 -4q24 -6 44 4zM238 134q16 -7 34 -3q18 -4 30 3z" fill="#d98a63" opacity=".8"/>
    <path d="M118 104q7 -8 13 0q6 -8 13 0M150 90q5 -6 10 0q5 -6 10 0" stroke="#4a5568" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M0 188Q60 158 118 184T236 186T320 170V240H0Z" fill="#8a5a62"/><path d="M0 206Q80 190 160 202T320 194V240H0Z" fill="#5d4453"/><path d="M160 202Q180 196 196 196T236 200Q196 206 160 202Z" fill="#c98468"/>
    ${[[50, 202, 1], [74, 202, 0.8], [276, 200, 1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#46343f"><path d="M-3 4L-2 -18H2L3 4Z"/><circle cy="-26" r="15"/><circle cx="-10" cy="-18" r="9"/><circle cx="10" cy="-19" r="9"/></g>`).join('')}`);

  // ---------- あめと ゆき ----------
  const flake = (x, y, r, t = 0) => `<g transform="translate(${x} ${y}) rotate(${t})" stroke="${WHITE}" stroke-width="${f1(r * 0.22)}" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 ${-r}V${r}M${f1(-r * 0.3)} ${f1(-r * 0.92)}L0 ${f1(-r * 0.6)}L${f1(r * 0.3)} ${f1(-r * 0.92)}M${f1(-r * 0.3)} ${f1(r * 0.92)}L0 ${f1(r * 0.6)}L${f1(r * 0.3)} ${f1(r * 0.92)}"/>`).join('')}</g>`;
  face('rain-snow', 'くもの ひだりから あめ、みぎから ゆきが ふる', `${bg(240, '#7d9fb4')}<path d="M160 0H320V240H160Z" fill="#a4b4cb"/>
    <path d="M0 208Q80 198 160 206V240H0Z" fill="#7a9a72"/><path d="M160 204Q240 184 320 198V240H160Z" fill="${WHITE}"/><path d="M160 222Q240 206 320 218V240H160Z" fill="#dfe6ee"/>
    <ellipse cx="92" cy="220" rx="56" ry="10" fill="#a9d0df"/><path d="M62 219a16 3.500 0 0 0 32 0M100 222a12 3 0 0 0 24 0" stroke="${WHITE}" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${[[70, 134], [102, 130], [134, 136], [52, 166], [86, 164], [120, 168], [68, 198], [104, 198], [140, 194]].map(([x, y]) => drop(x, y, 7, 12, '#d3e8f0')).join('')}
    ${flake(192, 136, 13)}${flake(232, 142, 15, 15)}${flake(268, 132, 11, 8)}${flake(210, 184, 11, 20)}${flake(182, 112 + 60, 9)}
    ${shadow(254, 211, 28, 5, 0.12)}<circle cx="254" cy="194" r="19" fill="#f1f3f5"/><path d="M268 181A19 19 0 0 1 240 207C256 210 272 198 268 181Z" fill="#cdd7e2"/><circle cx="254" cy="169" r="13" fill="#f7f8f8"/><path d="M263 160A13 13 0 0 1 246 179C258 181 267 172 263 160Z" fill="#cdd7e2"/><circle cx="249" cy="167" r="1.800" fill="${INK}"/><circle cx="258" cy="167" r="1.800" fill="${INK}"/><path d="M253 170L243 173L253 174Z" fill="#e09d62"/><path d="M242 178Q254 185 266 178L265 184Q254 190 243 184Z" fill="#cf5a4a"/>
    ${puff('#8d9bab', [[78, 92, 26], [116, 98, 26], [160, 100, 27], [204, 98, 26], [242, 92, 25]])}
    ${puff('#d5dce3', [[72, 82, 27], [106, 62, 34], [156, 54, 40], [206, 64, 34], [246, 82, 26], [130, 88, 26], [180, 90, 26]])}${puff('#f3f5f5', [[66, 74, 16], [100, 50, 20], [150, 38, 24], [202, 52, 18]])}`);

  // ---------- たいよう ----------
  face('sun', 'そらで かがやく たいよう', `${bg(240, '#86bcd6')}<circle cx="160" cy="116" r="150" fill="#a3cee0"/><circle cx="160" cy="116" r="118" fill="#c4dfe3"/>
    ${Array.from({ length: 12 }, (_, i) => `<g transform="translate(160 116) rotate(${i * 30})"><path d="${i % 2 ? 'M-11 -66Q-4 -80 0 -92Q4 -80 11 -66Z' : 'M-14 -66Q-5 -88 0 -106Q5 -88 14 -66Z'}" fill="${i % 2 ? '#eca75a' : '#f0c04f'}"/></g>`).join('')}
    <circle cx="160" cy="116" r="64" fill="#f6dc8c"/><circle cx="160" cy="116" r="57" fill="#f2c14c"/><path d="M198 74A57 57 0 0 1 110 143C150 160 204 130 198 74Z" fill="#e39a3f"/><path d="M184 92A40 40 0 0 1 128 148C160 146 186 126 184 92Z" fill="#eaab45"/><path d="M116 108C118 92 130 78 146 74" stroke="#fdf0be" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="117" cy="123" r="4.500" fill="#fdf0be"/>
    <path d="M10 214q8 -22 32 -17q16 -20 40 -6q24 -5 24 14q14 2 14 13q12 4 12 22H0v-22q2 -4 10 -4zM224 220q-14 4 -14 20M212 240q0 -18 14 -20q4 -18 24 -14q14 -16 34 -5q20 -4 36 10v29z" fill="${WHITE}"/><path d="M0 226q66 -8 130 14H0zM210 240q40 -16 110 -8v8z" fill="#d6e5ea"/>`);

  // ---------- はなび ----------
  const burst = (x, y, r, n, c, d, e) => {
    const P = (k, a) => `${f1(x + r * k * Math.sin(a))} ${f1(y - r * k * Math.cos(a))}`;
    const ray = (k, l, o) => Array.from({ length: n }, (_, i) => { const a = (i + o) * 2 * Math.PI / n; return `M${P(k, a)}L${P(l, a)}`; }).join('');
    const dot = (k, o) => Array.from({ length: n }, (_, i) => `M${P(k, (i + o) * 2 * Math.PI / n)}h.1`).join('');
    return `<circle cx="${x}" cy="${y}" r="${f1(r * 1.05)}" fill="${c}" opacity=".12"/><g fill="none" stroke-linecap="round"><path d="${ray(0.36, 0.86, 0)}" stroke="${c}" stroke-width="${f1(r * 0.055)}"/><path d="${ray(0.2, 0.56, 0.5)}" stroke="${d}" stroke-width="${f1(r * 0.05)}"/><path d="${dot(0.98, 0)}" stroke="${e}" stroke-width="${f1(r * 0.1)}"/><path d="${dot(0.68, 0.5)}" stroke="${e}" stroke-width="${f1(r * 0.08)}"/></g><circle cx="${x}" cy="${y}" r="${f1(r * 0.1)}" fill="${e}"/>`;
  };
  face('fireworks', 'よぞらに ひらいた おおきな はなび', `${grad('cover-fireworks-s', [[0, '#232c47'], [1, '#4b5479']])}
    <path d="M136 206Q140 170 138 136" stroke="#e9b978" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/><path d="M236 206Q232 170 234 150" stroke="#9fc6d8" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".5"/>
    ${burst(136, 96, 82, 18, '#dc6a55', '#f0c65a', '#fdf0c4')}${burst(236, 128, 46, 14, '#7fb6d2', '#d9eaf0', '#fdf6dc')}${burst(244, 48, 30, 12, '#74b896', '#f0c65a', '#fdf0c4')}
    <path d="M0 210V194H22V184H40V198H58V178H70V190H90V200H112V188H128V202H150V194H172V204H196V186H212V198H232V206H252V190H270V180H284V196H304V188H320V240H0Z" fill="#1d2439"/>
    <g fill="#f0c65a">${[[28, 190], [62, 184], [62, 194], [96, 204], [118, 194], [178, 208], [202, 192], [258, 196], [275, 186], [275, 196], [309, 194]].map(([x, y]) => `<rect x="${x}" y="${y}" width="4" height="5"/>`).join('')}</g>
    <rect y="212" width="320" height="28" fill="#39436a"/><path d="M104 220h64M118 228h36M128 235h18" stroke="#dc6a55" stroke-width="3.500" stroke-linecap="round" opacity=".75"/><path d="M216 219h40M226 227h22" stroke="#7fb6d2" stroke-width="3" stroke-linecap="round" opacity=".75"/><path d="M20 224h34M276 230h26" stroke="#6d78a0" stroke-width="2.500" stroke-linecap="round"/>`);

  // ---------- くも ----------
  face('cloud', 'なつの そらに もくもく のびた しろい くも', `${grad('cover-cloud-s', [[0, '#5d9cc4'], [1, '#b5d9e4']])}
    ${puff('#b3c8d6', [[70, 154, 30], [112, 160, 30], [160, 162, 32], [208, 160, 30], [250, 154, 28]])}<rect x="66" y="150" width="188" height="36" rx="16" fill="#b3c8d6"/>
    ${puff('#e2eaee', [[74, 138, 32], [112, 118, 40], [152, 84, 46], [196, 102, 42], [232, 134, 34], [156, 130, 42], [120, 76, 26], [184, 64, 28]])}
    ${puff(WHITE, [[68, 130, 22], [100, 106, 28], [136, 74, 32], [172, 56, 22], [112, 70, 18], [180, 96, 26], [216, 124, 20], [146, 116, 26]])}
    <path d="M120 128q14 14 32 6M168 120q14 10 28 0M84 146q12 10 26 2M156 86q12 6 20 -4" stroke="#c7d6df" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M18 62q6 -12 20 -8q12 -10 24 2q10 0 10 10H10q0 -4 8 -4z" fill="${WHITE}" opacity=".85"/><path d="M262 48q6 -10 17 -7q10 -9 21 1q9 0 9 9H254q0 -3 8 -3z" fill="${WHITE}" opacity=".85"/>
    <path d="M0 206Q70 188 150 200T320 190V240H0Z" fill="#8fbb7c"/><path d="M0 222Q90 208 180 218T320 210V240H0Z" fill="#74a566"/>${[[36, 204], [288, 200], [266, 203]].map(([x, y], i) => `<path d="M${x - 1.500} ${y}h3v-10h-3z" fill="#7a5a44"/><circle cx="${x}" cy="${y - 15}" r="${i ? 9 : 11}" fill="#4f8f6c"/>`).join('')}`);

  // ---------- かみなり ----------
  face('thunder', 'くろい くもから おちる いなずま', `${grad('cover-thunder-s', [[0, '#363f5c'], [1, '#8b86a6']])}
    <circle cx="164" cy="150" r="92" fill="#f7e08a" opacity=".13"/><circle cx="164" cy="150" r="60" fill="#f7e08a" opacity=".16"/>
    ${[[60, 142], [92, 160], [68, 184], [240, 144], [262, 166], [232, 188], [38, 166], [286, 142]].map(([x, y]) => `<path d="M${x} ${y}l-4 16" stroke="#b9c9de" stroke-width="3" stroke-linecap="round" opacity=".75"/>`).join('')}
    <path d="M0 212Q70 200 150 208T320 202V240H0Z" fill="#3a4a4f"/><path d="M52 212V196L66 184L80 196V212ZM248 208V194L261 183L274 194V208Z" fill="#2c383d"/><rect x="62" y="198" width="8" height="8" fill="#f2cf6b"/><rect x="257" y="195" width="8" height="8" fill="#f2cf6b"/>
    <path d="M150 98L206 98L176 140L202 140L140 212L156 160L128 160Z" fill="#f7e08a" opacity=".35" stroke="#f7e08a" stroke-width="12" stroke-linejoin="round"/><path d="M150 98L206 98L176 140L202 140L140 212L156 160L128 160Z" fill="#f2c84f"/><path d="M150 98L178 98L156 146L178 146L140 212L156 160L128 160Z" fill="#fdf0b8"/>
    ${puff('#4a5168', [[76, 92, 28], [116, 98, 28], [162, 102, 28], [208, 98, 28], [248, 92, 26]])}
    ${puff('#6c7590', [[70, 80, 29], [106, 60, 35], [158, 52, 40], [210, 62, 34], [250, 80, 27], [134, 84, 28], [184, 86, 28]])}${puff('#8e97b0', [[64, 70, 17], [98, 48, 21], [150, 36, 24], [204, 50, 19], [244, 70, 13]])}`);
})();
