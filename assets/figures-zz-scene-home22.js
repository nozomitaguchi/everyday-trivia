// 場面の図 おうちのなか その22（はさみ・むしめがね・トイレ・れいぞうこ・せいでんき）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // うで（person の座標。[x1, y1, x2, y2] が1本）
  const arms = (c, list, skin = '#f3cfae') => list.map(([a, b, x, y]) => `<path d="M${a} ${b}L${x} ${y}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2" fill="${skin}"/>`).join('');
  // 年の名札
  const yr = (x, y, s, c = '#b8603f') => { const w = [...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /\d/.test(k) ? 0.62 : 1), 0) * 12.5 + 16; return `<g class="lb"><rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="19" rx="9.500" fill="${c}"/>${T(+(x + w / 2).toFixed(1), y + 14, s, 12.5, '#fff', 'middle', 700)}</g>`; };
  // はさみ。支点が原点、刃は右むき。a=ひらき
  const sc = (x, y, r, s, a, c, d, b = ['#e3e9ea', '#aab7bb']) => {
    const half = (k, h, m) => `<g transform="rotate(${-k * a}) scale(1 ${k})"><path d="M-6 5L-4 -5L9 -6L72 0Q72 3 67 3L8 5Z" fill="${m}"/><path d="M2 0L-18 6" stroke="${h}" stroke-width="8" stroke-linecap="round"/><ellipse cx="-36" cy="11" rx="17" ry="10" fill="none" stroke="${h}" stroke-width="6.500"/></g>`;
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${half(-1, d, b[1])}${half(1, c, b[0])}<circle r="4" fill="#7b888d"/><circle cx="-1" cy="-1" r="1.600" fill="#e3e9ea"/></g>`;
  };
  // U じの わばさみ。右むき
  const ub = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M42 11H8A11 11 0 0 1 8 -11H42" fill="none" stroke="#5f6d73" stroke-width="7" stroke-linecap="round"/><path d="M42 -13H8" stroke="#8fa0a6" stroke-width="2" stroke-linecap="round"/><path d="M40 15L44 7L104 0Q98 8 84 11Z" fill="#8fa0a6"/><path d="M40 -15L44 -6L106 1Q98 -8 84 -12Z" fill="#c3ced1"/></g>`;

  // ---------- はさみの あんぜん ----------
  add('scissors-safety', '320 250', 'はさみは つかったら おとなに かえし、おとなは たかい ところに しまう', `
    ${room(250, 190, '#f3e6d6', '#d8bd97')}<path d="M160 0H320V186H160Z" fill="#dfe9dc"/><path d="M160 191H320V250H160Z" fill="#cbb089"/>
    <rect x="16" y="52" width="52" height="46" rx="3" fill="${WHITE}"/><rect x="20" y="56" width="44" height="38" fill="#cde2e8"/><path d="M42 56V94M20 75H64" stroke="${WHITE}" stroke-width="3"/>
    <rect x="196" y="84" width="112" height="8" rx="2" fill="#a9794f"/><rect x="196" y="90" width="112" height="3" fill="#8a6449"/><path d="M206 93v9l10 -9M298 93v9l-10 -9" fill="#8a6449"/>
    <path d="M274 58h26v26h-26z" fill="#6a98bd"/><path d="M274 58h26v7h-26z" fill="#4f7fa8"/><rect x="196" y="64" width="7" height="20" fill="#c9634e"/><rect x="203" y="60" width="6" height="24" fill="#e5b844"/>
    ${shadow(38, 218, 22)}${shadow(120, 220, 28)}${shadow(218, 220, 28)}${shadow(292, 218, 18)}
    ${person(122, 220, 2.5, { top: '#5f9f7f', bottom: '#5a5f70', arm: arms('#5f9f7f', [[6, -21.5, 8.6, -13.5], [-6, -21, -12.5, -17]]) })}
    ${person(34, 218, 1.9, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35', arm: arms('#e5b844', [[-6, -21.5, -8.6, -13.5], [6, -21, 14.5, -21.5]]) })}
    ${sc(76, 177, 180, 0.42, 1, '#d9604b', '#a8432f')}<path d="M57 176q4 -5 8 -1q0 6 -6 6z" fill="#f3cfae"/><circle cx="91" cy="180" r="5" fill="#f3cfae"/>
    ${arrow(92, 148, 90, 20)}
    ${person(218, 220, 2.5, { top: '#5f9f7f', bottom: '#5a5f70', arm: arms('#5f9f7f', [[-6, -21.5, -8.6, -13.5], [6, -21.5, 12.500, -51]]) })}
    ${sc(237, 78, 180, 0.4, 1, '#d9604b', '#a8432f')}
    ${person(292, 218, 1.5, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35' })}
    ${arrow(272, 116, 0, 26)}
    <path d="M160 0V250" stroke="${WHITE}" stroke-width="4"/>${num(18, 20, 1)}${num(178, 20, 2)}
    ${T(82, 25, 'おとなに かえす', 13)}${T(255, 25, 'たかい ところに しまう', 11.5)}
    ${T(80, 240, 'つかったら', 13)}`);

  // ---------- はさみの れきし ----------
  {
    const sheep = `<path d="M70 82V98M80 84V98M112 84V98M122 82V98" stroke="#5a4a40" stroke-width="5" stroke-linecap="round"/><path d="M62 68C52 60 58 46 68 48C70 38 84 36 90 42C98 34 112 36 116 44C128 42 134 54 128 64C132 76 122 86 112 82C104 90 92 90 86 84C76 90 60 82 62 68Z" fill="#fbf4e6"/><path d="M62 68C60 82 76 90 86 84C92 90 104 90 112 82C120 86 130 78 129 68C118 76 80 80 62 68Z" fill="#e2d5bd"/><path d="M74 56q5 -6 10 0q5 -6 10 0M98 60q5 -6 10 0" stroke="#e2d5bd" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M46 52Q42 62 48 72Q56 78 62 70Q66 58 60 50Q52 46 46 52Z" fill="#6b5a4c"/><path d="M60 52q9 -2 10 5q-7 3 -11 0z" fill="#5a4a40"/><path d="M46 52Q52 42 64 49Q60 56 46 52Z" fill="#fbf4e6"/><circle cx="50" cy="60" r="1.800" fill="${WHITE}"/><circle cx="49.800" cy="60.200" r="1" fill="${INK}"/>`;
    add('scissors-history', '320 350', 'ひつじの けを かる U じの はさみから、ようばさみ、ステンレスの はさみへ', `
      ${bg(110, '#cfe4ea')}${cloud(270, 22, 0.8)}<path d="M0 66Q70 40 160 62T320 54V110H0Z" fill="#a9c99a"/><path d="M0 84Q120 74 320 86V110H0Z" fill="#8fb585"/>
      ${shadow(96, 99, 40, 5)}${sheep}${ub(214, 67, 180, 0.72)}<path d="M134 78q8 -7 13 0q8 1 4 8q-14 5 -17 -8z" fill="#fbf4e6"/><path d="M152 92q7 -5 11 1q5 4 -2 6q-10 1 -9 -7z" fill="#f1e7d3"/>
      ${person(232, 104, 1.5, { top: '#d9b36a', bottom: '#a9794f', hair: '#4a3b30', arm: arms('#d9b36a', [[6, -21.5, 8.6, -13.5], [-6, -21.5, -11, -23]]) })}
      <g transform="translate(0 110)"><rect width="320" height="106" fill="#ead9bf"/><rect x="16" y="14" width="60" height="26" fill="#c9634e"/><rect x="16" y="22" width="60" height="4" fill="#a8432f"/><rect x="84" y="10" width="20" height="30" fill="#4f6f8c"/><rect x="8" y="40" width="112" height="5" fill="#a9794f"/>
        <path d="M0 78H320V106H0Z" fill="#a9794f"/><path d="M0 78H320V83H0Z" fill="#c69a6c"/>
        ${person(244, 98, 1.75, { top: '#4f5d70', bottom: '#4a4f52', legs: false, arm: arms('#4f5d70', [[6, -21.5, 10, -14], [-6, -21.5, -15, -20]]) })}
        <path d="M22 72L150 66L170 78L148 86L24 92Z" fill="#3f5a78"/><path d="M22 72L150 66L156 70L30 78Z" fill="#5c7a99"/><path d="M24 92L148 86V92L24 98Z" fill="#2f4560"/>
        ${sc(190, 72, 176, 0.8, 11, '#6f7f86', '#4f5d65', ['#b9c4c8', '#85949a'])}<circle cx="219" cy="64" r="5" fill="#f3cfae"/></g>
      <g transform="translate(0 216)"><rect width="320" height="106" fill="#dcebee"/><rect x="238" y="8" width="66" height="50" rx="3" fill="${WHITE}"/><rect x="243" y="13" width="56" height="40" fill="#b9dcea"/><path d="M271 13V53" stroke="${WHITE}" stroke-width="3"/>
        <path d="M0 62H320V106H0Z" fill="#dcb98c"/><path d="M0 62H320V66H0Z" fill="#edd2a9"/>
        <path d="M20 74L104 68L120 96L30 102Z" fill="${WHITE}"/><path d="M118 74L58 82L60 87L118 80Z" fill="#dcb98c"/>${shadow(178, 92, 58, 5)}
        ${sc(152, 78, 177, 0.96, 9, '#e09d62', '#c07a3e', ['#f4f8f9', '#c3d0d5'])}<path d="M100 60l2.500 -7l2.500 7l7 2.500l-7 2.500l-2.500 7l-2.500 -7l-7 -2.500z" fill="${WHITE}"/><path d="M126 56l1.500 -4l1.500 4l4 1.500l-4 1.500l-1.500 4l-1.500 -4l-4 -1.500z" fill="${WHITE}"/></g>
      <path d="M0 110H320M0 216H320" stroke="${WHITE}" stroke-width="4"/><rect y="322" width="320" height="28" fill="#c9a67c"/>
      <circle cx="160" cy="110" r="11" fill="${WHITE}"/><circle cx="160" cy="216" r="11" fill="${WHITE}"/><path d="M153 107L160 114L167 107ZM153 213L160 220L167 213Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>
      ${tag(64, 18, 'わばさみ（U じ）', null, null, 12)}${tag(244, 127, 'ようばさみ（ねじどめ）', 190, 182, 12)}${tag(52, 236, 'ステンレス', 98, 290, 12.5)}
      ${T(160, 341, 'すこしずつ いまの かたちに', 13)}`);
  }

  // ---------- 「はさみ」の ことば ----------
  add('scissors-words', '320 230', '「はさみ」は「はさむ」から', `
    ${bg(230, '#e6c99f')}<path d="M0 44H320M0 98H320M0 152H320M0 206H320" stroke="#d6b588" stroke-width="2"/>
    <path d="M0 0H160V230H0Z" fill="#cfe0da"/><path d="M0 58H160M0 116H160M0 174H160" stroke="#bfd4cc" stroke-width="2"/>
    <g transform="translate(150 118)"><g transform="rotate(12)"><path d="M10 12L-86 0Q-88 -4 -80 -5L10 -14Z" fill="#c3ced1"/><path d="M10 12L-86 0L10 5Z" fill="#f1f5f6"/></g><path d="M-134 -28L-62 -30Q-56 0 -62 32L-134 34Z" fill="#fff"/><path d="M-62 -30Q-56 0 -62 32L-69 32Q-63 0 -69 -30Z" fill="#dfe6e8"/><path d="M-134 -28L-62 -30L-61 -24L-134 -22Z" fill="#c9634e"/><g transform="rotate(-12)"><path d="M10 -12L-86 0Q-88 4 -80 5L10 14Z" fill="#aab7bb"/><path d="M10 -12L-86 0L10 -5Z" fill="#e3e9ea"/></g></g>
    ${arrow(92, 90, 180, 22)}${arrow(92, 146, 0, 22)}
    <path d="M160 0V230" stroke="${WHITE}" stroke-width="4"/>
    
    ${shadow(244, 148, 56, 8)}${sc(246, 120, -38, 0.92, 15, '#d9604b', '#a8432f')}
    <circle cx="160" cy="118" r="15" fill="${WHITE}"/><path d="M155 109L166 118L155 127Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2.500" stroke-linejoin="round"/>
    ${T(80, 40, 'はさむ', 22, '', 'middle', 700)}${T(240, 40, 'はさみ', 22, '', 'middle', 700)}
    <rect y="196" width="320" height="34" fill="#b98f63"/>${T(160, 218, 'うごきの ことばが なまえに', 14, '#fffdf8', 'middle', 700)}`);

  // ---------- むしめがねで おおきく ----------
  {
    const bug = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -3L-10 -6M-7 1H-11M-7 4L-10 7M7 -3L10 -6M7 1H11M7 4L10 7M-2 -9L-4 -12M2 -9L4 -12" stroke="${INK}" stroke-width="1.200" stroke-linecap="round"/><circle cy="-6" r="4.200" fill="${INK}"/><circle cx="-1.800" cy="-8" r=".9" fill="${WHITE}"/><circle cx="1.800" cy="-8" r=".9" fill="${WHITE}"/><ellipse cy="1" rx="7.500" ry="8" fill="#c9443a"/><path d="M-7 -2Q-5 -7 0 -7Q-4 -3 -4 6Q-8 4 -7 -2Z" fill="#e06a55"/><path d="M0 -7V9" stroke="${INK}" stroke-width="1"/><g fill="${INK}"><circle cx="-3.700" cy="-1.500" r="1.500"/><circle cx="3.700" cy="-1.500" r="1.500"/><circle cx="-3.800" cy="4" r="1.500"/><circle cx="3.800" cy="4" r="1.500"/><circle cy="-4.800" r="1.500"/></g></g>`;
    const leaf = `<path d="M-54 32C-52 -8 -14 -40 48 -44C52 4 14 40 -54 32Z" fill="#5f9f5f"/><path d="M-54 32C-20 14 10 -8 48 -44C52 4 14 40 -54 32Z" fill="#4c8a50"/><path d="M-66 40Q-10 14 48 -44M-22 17L-26 -8M4 0L2 -26M-14 13L16 22M10 -5L36 0" stroke="#a5cf9a" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
    add('magnifying-glass-bigger', '320 236', 'ひだり：はっぱの うえの てんとうむしは ちいさい。みぎ：むしめがねで のぞくと、レンズの なかの てんとうむしが おおきく みえる', `
      <defs><clipPath id="magnifying-glass-bigger-c"><circle cx="234" cy="106" r="44"/></clipPath></defs>
      ${bg(236, '#d3e6cf')}<circle cx="30" cy="70" r="26" fill="#bcd9b6"/><circle cx="140" cy="176" r="34" fill="#bcd9b6"/><circle cx="296" cy="50" r="30" fill="#bcd9b6"/>
      <path d="M0 196Q40 184 80 194T160 190T240 194T320 188V236H0Z" fill="#8fb585"/><path d="M8 206C14 180 18 162 22 150M172 206C176 180 178 164 180 152" stroke="#4c8a50" stroke-width="5" stroke-linecap="round" fill="none"/>
      <g transform="translate(84 112)">${leaf}</g>${bug(82, 112, 0.9)}
      <g transform="translate(240 112)">${leaf}</g>
      <circle cx="234" cy="106" r="46" fill="#4c8a50"/><g clip-path="url(#magnifying-glass-bigger-c)"><g transform="translate(240 112) scale(2.900)">${leaf}</g>${bug(234, 110, 2.6)}<path d="M190 106A44 44 0 0 1 234 62V150Q200 150 190 106Z" fill="#fff" opacity=".08"/></g>
      <path d="M269 141L300 172" stroke="#7b888d" stroke-width="7"/><path d="M276 148L306 178" stroke="#8a4a35" stroke-width="13" stroke-linecap="round"/><path d="M277 145L306 174" stroke="#b8603f" stroke-width="7" stroke-linecap="round"/>
      <circle cx="234" cy="106" r="47" fill="none" stroke="#7b888d" stroke-width="7"/><circle cx="234" cy="105" r="47.500" fill="none" stroke="#c3ced1" stroke-width="3"/><path d="M202 88Q209 74 222 70" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>
      <path d="M160 0V236" stroke="${WHITE}" stroke-width="4"/><circle cx="160" cy="112" r="12" fill="${WHITE}"/>${next(157, 112)}
      ${T(80, 28, 'そのまま', 15, '', 'middle', 700)}${T(240, 28, 'むしめがねで', 15, '', 'middle', 700)}${tag(80, 216, 'ちいさい', null, null, 13)}${tag(240, 216, 'おおきく みえる', null, null, 13)}`);
  }

  // ---------- むしめがねの れきし ----------
  {
    // ローマの 字（線でかく）
    const G = ['M0 8L3 0L6 8M1.200 5.500H4.800', 'M0 0L3 8L6 0', 'M0 8V0L3 5L6 0V8', 'M1 8V0H4.500Q6 2.500 4.500 4H1', 'M0 0H6M3 0V8'];
    const line = (x, y, n, s, k = 0, c = '#7a6a55') => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="1.300">${Array.from({ length: n }, (_, i) => `<path transform="translate(${i * 9} 0)" d="${G[(i + k) % 5]}"/>`).join('')}</g>`;
    add('magnifying-glass-history', '320 352', 'みずの ガラスだま → みがいた いしの どくしょせき → レンズ 1まいの けんびきょう', `
      <defs><clipPath id="magnifying-glass-history-a"><circle cx="190" cy="62" r="33"/></clipPath><clipPath id="magnifying-glass-history-b"><path d="M150 92Q150 54 192 54T234 92Z"/></clipPath></defs>
      ${bg(118, '#ecd9bd')}<path d="M20 0h16v84h-16zM284 0h16v84h-16z" fill="#f6ecd9"/><path d="M30 0h6v84h-6zM294 0h6v84h-6z" fill="#dcc6a2"/><rect y="84" width="320" height="34" fill="#c0906a"/><rect y="84" width="320" height="4" fill="#d9ad84"/>
      <path d="M116 38H262V88H116Z" fill="#fbf1d9"/><rect x="108" y="34" width="10" height="58" rx="5" fill="#dcc18f"/><rect x="260" y="34" width="10" height="58" rx="5" fill="#dcc18f"/>${line(124, 48, 4, 0.9)}${line(124, 62, 4, 0.9, 2)}${line(124, 76, 4, 0.9, 1)}${line(228, 48, 4, 0.9, 1)}${line(228, 62, 4, 0.9)}${line(228, 76, 4, 0.9, 3)}
      <path d="M182 16h16l-2 16h-12z" fill="#cde2e8"/><path d="M179 13h22v5h-22z" fill="#e8f2f5"/><circle cx="190" cy="62" r="35" fill="#a9d0e0"/><g clip-path="url(#magnifying-glass-history-a)">${line(160, 50, 3, 2.7, 0, '#3f5a6a')}<path d="M155 62Q165 100 226 84V100H155Z" fill="#6a98bd" opacity=".3"/></g><path d="M165 52Q170 36 184 33" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round"/>
      ${person(66, 112, 1.75, { top: '#fbf4e6', bottom: '#dcc6a2', hair: '#8a7a69', arm: arms('#fbf4e6', [[-6, -21.5, -8.6, -13.5], [6, -21.5, 15, -25]]) })}
      <g transform="translate(0 118)"><rect width="320" height="118" fill="#c9bfae"/><path d="M252 74V34Q252 14 274 14T296 34V74Z" fill="#f2dfa0"/><path d="M274 14V74M252 44H296" stroke="#8a7a69" stroke-width="3"/><rect y="92" width="320" height="26" fill="#8a6449"/><rect y="92" width="320" height="4" fill="#a9794f"/>
        <path d="M104 98Q104 90 112 90H190V104H104Z" fill="#8a3f35"/><path d="M112 74Q150 62 192 76Q236 62 272 74V98Q236 88 192 100Q150 88 112 98Z" fill="#fbf1d9" transform="translate(0 0)"/><path d="M192 76V100" stroke="#dcc18f" stroke-width="2"/>${line(118, 80, 3, 0.85, 1)}${line(242, 80, 3, 0.85)}
        <g clip-path="url(#magnifying-glass-history-b)"><rect x="150" y="50" width="84" height="44" fill="#dcebee"/>${line(156, 66, 5, 2, 2, '#3f5a6a')}<path d="M150 92V80Q190 92 234 74V92Z" fill="#8fb9cc" opacity=".45"/></g><path d="M161 74Q166 63 178 60" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
        ${person(56, 116, 1.75, { top: '#7a5a42', bottom: '#5b4332', hair: '#b7a793', arm: arms('#7a5a42', [[-6, -21.5, -8.6, -13.5], [6, -21.5, 14, -17]]) })}</g>
      <g transform="translate(0 236)"><rect width="320" height="116" fill="#d5e0e6"/><rect x="18" y="0" width="60" height="56" fill="${WHITE}"/><path d="M22 0h24v52h-24zM50 0h24v52h-24z" fill="#b9dcea"/><rect y="90" width="320" height="26" fill="#a9794f"/><rect y="90" width="320" height="4" fill="#c69a6c"/>
        ${person(98, 114, 1.75, { top: '#4f5d70', bottom: '#4a4f52', long: true, hair: '#6b4a35', arm: arms('#4f5d70', [[-6, -21.5, -8.6, -13.5], [6, -21.500, 14, -24]]) })}
        <g transform="translate(168 10)"><path d="M10 0H36Q42 0 42 6V60Q42 66 36 66H10Q4 66 4 60V6Q4 0 10 0Z" fill="#a8842f"/><path d="M8 0H32Q38 0 38 6V60Q38 66 32 66H8Q2 66 2 60V6Q2 0 8 0Z" fill="#d9b553"/><path d="M8 3H16V63H8Q5 63 5 60V6Q5 3 8 3Z" fill="#ecd07c"/><g fill="#8a6a22"><circle cx="8" cy="7" r="2"/><circle cx="32" cy="7" r="2"/><circle cx="8" cy="59" r="2"/><circle cx="32" cy="59" r="2"/></g><circle cx="20" cy="22" r="8" fill="#a8842f"/><circle cx="20" cy="22" r="5" fill="#cde8f2"/><circle cx="18.500" cy="20.500" r="1.800" fill="#fff"/><path d="M20 76V44L20 36" stroke="#7b888d" stroke-width="4"/><path d="M20 38V26" stroke="#5f6d73" stroke-width="2"/><rect x="13" y="72" width="14" height="6" rx="3" fill="#5f6d73"/></g></g>
      <path d="M0 118H320M0 236H320" stroke="${WHITE}" stroke-width="4"/><circle cx="160" cy="118" r="11" fill="${WHITE}"/><circle cx="160" cy="236" r="11" fill="${WHITE}"/><path d="M153 115L160 122L167 115ZM153 233L160 240L167 233Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>
      ${yr(8, 8, '1せいき')}${yr(8, 126, '13せいき', '#4f7fa8')}
      ${tag(248, 18, 'みずの たま', 206, 36)}${tag(208, 142, 'どくしょせき', 200, 176)}${tag(268, 262, 'レンズ 1まい', 188, 268, 11.5)}${tag(262, 306, 'けんびきょう', 206, 300)}`);
  }

  // ---------- むしめがねの なまえ ----------
  {
    const say = (x, y, s, tx) => { const w = [...s].length * 13 + 18; return `<g class="lb"><path d="M${tx - 5} ${y + 9}L${tx} ${y + 21}L${tx + 6} ${y + 9}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13" fill="${WHITE}"/>${T(x, y + 5, s, 13, '', 'middle', 700)}</g>`; };
    add('magnifying-glass-words', '320 244', 'おなじ どうぐに、むしめがね・ルーペ・かくだいきょうの 3つの なまえ', `
      ${bg(244, '#cfe0da')}<rect x="112" y="0" width="96" height="30" fill="${WHITE}"/><path d="M116 0h42v26h-42zM162 0h42v26h-42z" fill="#b9dcea"/>
      ${person(58, 176, 2.1, { top: '#e5b844', legs: false, long: true, hair: '#6b4a35' })}${person(160, 172, 2.1, { top: '#6a98bd', legs: false })}${person(262, 176, 2.1, { top: '#5f9f7f', legs: false, hair: '#8a7a69' })}
      <path d="M0 146H320V244H0Z" fill="#dcb98c"/><path d="M0 146H320V151H0Z" fill="#edd2a9"/><path d="M0 186H320" stroke="#cba677" stroke-width="2"/>
      <ellipse cx="132" cy="190" rx="34" ry="18" fill="#2a2924" opacity=".12"/><path d="M156 194L212 206" stroke="#8a4a35" stroke-width="11" stroke-linecap="round"/><path d="M158 192L212 203" stroke="#b8603f" stroke-width="5" stroke-linecap="round"/><ellipse cx="126" cy="184" rx="33" ry="19" fill="#7b888d"/><ellipse cx="126" cy="182" rx="33" ry="18.500" fill="#c3ced1"/><ellipse cx="126" cy="182" rx="27" ry="14" fill="#d9ecf2"/><path d="M106 180Q111 172 122 171" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      <rect y="214" width="320" height="30" fill="#b98f63"/>
      ${say(58, 62, 'むしめがね', 58)}${say(160, 32, 'ルーペ', 160)}${say(256, 62, 'かくだいきょう', 262)}
      ${T(160, 234, 'おなじ どうぐに 3つの なまえ', 13.5, '#fffdf8', 'middle', 700)}`);
  }

  // ---------- うすい いたの むしめがね ----------
  add('magnifying-glass-fresnel', '320 244', 'カードの ような うすい いたの むしめがね。ひかりに かざすと、まるい すじが なんじゅうにも みえる', `
    ${bg(244, '#e8dcc4')}<path d="M0 0H320V34L250 48H70L0 34Z" fill="#f6eedd"/><circle cx="160" cy="70" r="120" fill="#fff4c8" opacity=".5"/><circle cx="160" cy="60" r="78" fill="#fff4c8" opacity=".6"/>
    <path d="M157 0h6v14h-6z" fill="#a98a63"/><ellipse cx="160" cy="22" rx="56" ry="13" fill="#fffdf0"/><path d="M104 22A56 13 0 0 0 216 22A56 20 0 0 1 104 22Z" fill="#e9d79a"/>
    <path d="M0 176H320V244H0Z" fill="#c9a67c"/><path d="M0 172H320V177H0Z" fill="${WHITE}"/><rect x="14" y="120" width="42" height="52" fill="#a9794f"/><path d="M20 126h6v20h-6zM27 126h5v20h-5zM33 128h6v18h-6z" fill="#c9634e"/><path d="M27 126h5v20h-5zM42 126h7v20h-7zM20 152h29v14h-29z" fill="#6a98bd"/><path d="M14 147h42v4h-42z" fill="#8a6449"/>
    <path d="M196 244C196 214 214 196 236 184L276 206C284 220 284 232 284 244Z" fill="#6a98bd"/><path d="M212 192C214 176 214 164 220 154L252 158C262 172 262 186 256 200Q230 212 212 192Z" fill="#f3cfae"/>
    <g transform="rotate(-5 156 116)"><rect x="82" y="66" width="148" height="104" rx="8" fill="#8fb9cc"/><rect x="80" y="63" width="148" height="104" rx="8" fill="#dff0f4" opacity=".94"/>
      <g fill="none">${[46, 40, 34, 28, 22, 16, 10, 5].map(r => `<circle cx="154" cy="115" r="${r}" stroke="#7fa9bb" stroke-width="1.800"/><circle cx="153.400" cy="114.200" r="${r - 1.6}" stroke="#fff" stroke-width="1.400"/>`).join('')}</g><path d="M86 90L108 67H124L86 108Z" fill="#fff" opacity=".6"/></g>
    <path d="M214 166C204 160 196 152 198 145C202 139 212 146 224 152Z" fill="#f3cfae"/><path d="M218 172C208 160 214 150 226 150C240 150 250 158 248 174C240 188 226 186 218 172Z" fill="#f3cfae"/><path d="M208 190Q234 208 262 200L268 212Q234 220 202 200Z" fill="#4f7fa8"/><path d="M222 176Q232 184 246 176" stroke="#dfae86" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M200 147q4 -3 8 1" stroke="#fbe6d2" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${tag(272, 84, 'まるい すじ', 193, 98)}${tag(100, 212, 'うすい いたの むしめがね', 106, 170, 12.5)}`);
  // ---------- トイレの みず ----------
  // よこむきの べんき。左むき、(0,0) が タンクの ふたの 左うえ あたり
  const wc = (x, y, s, cut = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="34" y="0" width="24" height="36" rx="3" fill="${WHITE}"/><path d="M50 0h5q3 0 3 3v30q0 3 -3 3h-5z" fill="#dfe3df"/><rect x="32" y="-3" width="28" height="5" rx="2.500" fill="#cfd6d4"/><path d="M0 33H56V40Q50 42 46 50V74H16V62Q2 52 0 33Z" fill="${WHITE}"/><path d="M56 33V40Q50 42 46 50V74H36V50Q40 38 44 33Z" fill="#dfe3df"/><rect x="-2" y="30" width="38" height="5" rx="2.500" fill="#cfd6d4"/>${cut}</g>`;
  add('toilet-water', '320 316', 'トイレをよこからきったえ。べんきのおくは まがった みちに なっていて、そこに みずが のこる。この みずが げすいの においを とめる', `
    <defs><clipPath id="toilet-water-c"><rect y="168" width="192" height="80"/></clipPath></defs>
    ${bg(316, '#cfe3e0')}<path d="M0 60H320M0 108H320M0 156H320M0 204H320M44 0V254M100 0V254M156 0V254M212 0V254M268 0V254" stroke="#e4f0ed" stroke-width="2"/>
    <rect y="254" width="320" height="62" fill="#b59a76"/><rect y="254" width="320" height="7" fill="#d9c4a2"/><ellipse cx="30" cy="300" rx="7" ry="4" fill="#a3875f"/><ellipse cx="172" cy="272" rx="6" ry="3.500" fill="#a3875f"/><ellipse cx="268" cy="272" rx="7" ry="3.500" fill="#a3875f"/>
    ${shadow(158, 256, 104, 5)}
    <path d="M10 116H278V128Q278 132 272 132H248V254H110C98 254 94 248 90 236C80 210 40 194 20 154C12 138 10 126 10 116Z" fill="${WHITE}"/><path d="M278 116V128Q278 132 272 132H248V254H228V132L236 116Z" fill="#dfe3df"/><path d="M90 236C80 210 40 194 20 154L30 156C50 190 88 204 98 232Q102 246 114 254H110C98 254 94 248 90 236Z" fill="#dfe3df"/>
    <path d="M22 122C24 164 58 198 112 201H120C124 178 146 142 172 122Z" fill="#e3ebea"/>
    <g fill="none" stroke="#c3cfce" stroke-width="20"><path d="M108 196C116 216 126 217 136 217C160 217 162 192 172 176Q180 160 192 160C208 160 218 178 218 198V254"/></g><g fill="none" stroke="#e3ebea" stroke-width="16"><path d="M108 196C116 216 126 217 136 217C160 217 162 192 172 176Q180 160 192 160C208 160 218 178 218 198V262"/></g>
    <path d="M22 122C24 164 58 198 112 201H120C124 178 146 142 172 122Z" fill="#e3ebea"/>
    <g clip-path="url(#toilet-water-c)"><path d="M22 122C24 164 58 198 112 201H120C124 178 146 142 172 122Z" fill="#6fb0d4"/><path d="M108 196C116 216 126 217 136 217C160 217 162 192 172 176Q180 160 192 160" fill="none" stroke="#6fb0d4" stroke-width="16"/><path d="M36 168H138V172H38ZM170 168H192V171H168Z" fill="#a9d6ea"/></g>
    <rect x="8" y="110" width="166" height="8" rx="4" fill="#e0c79c"/><rect x="8" y="110" width="166" height="3.500" rx="1.700" fill="#f0dfbd"/>
    <path d="M218 252V288Q218 300 230 300H320" fill="none" stroke="#7d8d90" stroke-width="24"/><path d="M218 246V288Q218 300 230 300H320" fill="none" stroke="#5a5348" stroke-width="16"/><path d="M226 303H320V308H232Q226 307 226 303Z" fill="#8a7a5a"/>
    ${[[214, 206], [221, 226], [214, 246], [221, 266]].map(([x, y]) => `<path d="M${x} ${y}q5 -4 0 -8t0 -8" stroke="#a58fc0" stroke-width="2.600" fill="none" stroke-linecap="round"/>`).join('')}<path d="M250 298q4 -5 8 0t8 0M282 298q4 -5 8 0t8 0" stroke="#a58fc0" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <path d="M206 170l9 9M215 170l-9 9" stroke="#fff" stroke-width="6.500" stroke-linecap="round"/><path d="M206 170l9 9M215 170l-9 9" stroke="#c9443a" stroke-width="3.600" stroke-linecap="round"/>
    <rect x="186" y="44" width="90" height="74" rx="6" fill="${WHITE}"/><path d="M190 70H272V108Q272 114 266 114H196Q190 114 190 108Z" fill="#6fb0d4"/><path d="M190 70H272V74H190Z" fill="#a9d6ea"/><path d="M190 50H272V70H190Z" fill="#e3ebea"/><rect x="182" y="38" width="98" height="9" rx="3" fill="#cfd6d4"/>
    <rect x="250" y="62" width="8" height="54" fill="#dfe3df"/><path d="M200 116V68M202 66L236 68M226 56V108M176 56H226" stroke="#7b888d" stroke-width="2.200" fill="none"/><rect x="195" y="60" width="10" height="10" rx="2" fill="#93a1a6"/><circle cx="238" cy="69" r="7.500" fill="#e09d62"/><circle cx="236" cy="66.500" r="3" fill="#f0c096"/><path d="M214 114Q226 100 238 114Z" fill="#5f6d73"/><path d="M174 52h8v14h-3z" fill="#93a1a6"/>
    ${tag(250, 20, 'タンク', 262, 92)}${tag(44, 228, 'のこる みず', 78, 184)}${tag(58, 284, 'まがった みち', 136, 217)}${tag(90, 38, 'この みずが においを とめる', null, null, 11.5)}<g class="lb"><path d="M112 48L182 176" stroke="${INK}" stroke-width="1.300"/><circle cx="182" cy="176" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag(284, 232, 'げすいへ', 252, 300, 12)}`);

  // ---------- トイレの れきし ----------
  {
    const pipe = (w, c) => `<path d="M0 0V38C0 66 40 66 40 38V28C40 12 50 8 62 8H92" fill="none" stroke="${c}" stroke-width="${w}"/>`;
    const buck = (x, y) => `<path d="M${x} ${y - 24}L${x - 8} ${y - 8}M${x} ${y - 24}L${x + 8} ${y - 8}" stroke="#8a7a69" stroke-width="1.500"/><path d="M${x - 10} ${y - 9}H${x + 10}L${x + 8} ${y + 9}H${x - 8}Z" fill="#a9794f"/><path d="M${x + 3} ${y - 9}H${x + 10}L${x + 8} ${y + 9}H${x + 2}Z" fill="#8a6040"/><path d="M${x - 9.5} ${y - 4}H${x + 9.5}M${x - 8.5} ${y + 4}H${x + 8.5}" stroke="#dcb98c" stroke-width="1.500"/>`;
    const veg = (x, y) => `<path d="M${x} ${y}c-7 -4 -10 -10 -9 -16c5 1 8 5 9 10c0 -8 2 -13 6 -15c4 4 3 9 0 14c3 -3 6 -4 9 -3c-1 6 -6 10 -15 10z" fill="#5f9f5f"/><path d="M${x - 5} ${y - 1}Q${x} ${y - 6} ${x + 5} ${y - 1}Z" fill="#fbf4e6"/>`;
    add('toilet-history', '320 350', 'むかしは うんちを はたけの こやしに した。1775ねん、くだを エスじに まげて みずで においに ふたを した。いまの べんきにも その まがった みちが ある', `
      
      ${bg(116, '#cfe4ea')}<path d="M0 60Q80 36 180 58T320 48V116H0Z" fill="#a9c99a"/><path d="M226 40L262 18L298 40Z" fill="#8a7250"/><path d="M234 40H290V64H234Z" fill="#e8d9bd"/><path d="M252 46h18v18h-18z" fill="#6b5a4c"/>
      <path d="M0 78H320V116H0Z" fill="#a98560"/><path d="M0 88H320M0 102H320" stroke="#94724f" stroke-width="4"/>${[196, 222, 248, 274, 300].map((x, i) => veg(x, i % 2 ? 90 : 104) + veg(x + 2, i % 2 ? 110 : 88)).join('')}
      ${person(92, 108, 1.7, { top: '#4f6f8c', bottom: '#8a7a69', hair: '#3f3a36', arm: arms('#4f6f8c', [[-6, -21.5, -11, -23.5], [6, -21.5, 11, -23.5]]) })}<path d="M50 66Q92 58 134 66" stroke="#8a6040" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="73" cy="65" r="3.500" fill="#f3cfae"/><circle cx="111" cy="65" r="3.500" fill="#f3cfae"/>${buck(52, 90)}${buck(132, 90)}
      <g transform="translate(0 116)"><rect width="320" height="116" fill="#e6d8c6"/><path d="M0 0H320V8H0Z" fill="#d6c2a6"/><circle cx="34" cy="60" r="15" fill="#a9794f"/><circle cx="34" cy="60" r="11.500" fill="${WHITE}"/><path d="M34 60V52M34 60L40 63" stroke="${INK}" stroke-width="1.800" stroke-linecap="round"/><rect y="94" width="320" height="22" fill="#8a6449"/><rect y="94" width="320" height="4" fill="#a9794f"/>
        ${person(86, 112, 1.75, { top: '#5a4b6b', bottom: '#4a4f52', long: true, hair: '#b7a793', arm: arms('#5a4b6b', [[-6, -21.5, -8.6, -13.5], [6, -21.5, 14, -24]]) })}
        <g transform="translate(162 26)">${pipe(24, '#8a9a9f')}${pipe(16, '#e3ebea')}<path d="M-8 30V38C-8 76 48 76 48 38V30H32V38C32 55 8 55 8 38V30Z" fill="#6fb0d4"/><path d="M-8 30H8V33H-8ZM32 30H48V33H32Z" fill="#a9d6ea"/><path d="M-13 -4H13V2H-13ZM88 -5H94V21H88Z" fill="#6f7f86"/>
        <path d="M84 8q-4 -5 -8 0t-8 0" stroke="#a58fc0" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M52 13l7 7M59 13l-7 7" stroke="#fff" stroke-width="5.500" stroke-linecap="round"/><path d="M52 13l7 7M59 13l-7 7" stroke="#c9443a" stroke-width="3" stroke-linecap="round"/></g></g>
      <g transform="translate(0 232)"><rect width="320" height="118" fill="#cfe3e0"/><path d="M0 30H320M0 62H320M40 0V96M96 0V96M152 0V96M208 0V96M264 0V96" stroke="#e4f0ed" stroke-width="2"/><rect y="94" width="320" height="24" fill="#c9b190"/>${shadow(192, 105, 46, 5)}
        ${wc(152, 10, 1.28, `<path d="M8 40Q12 54 22 58L30 40Z" fill="#6fb0d4"/><path d="M20 55Q23 66 29 65C36 64 33 51 40 50Q44 50 44 57V74" fill="none" stroke="#9fb0b0" stroke-width="7.500"/><path d="M20 55Q23 66 29 65C36 64 33 51 40 50Q44 50 44 57V74" fill="none" stroke="#e3ebea" stroke-width="5"/><path d="M20 55Q23 66 29 65C34 64 33 56 36 52" fill="none" stroke="#6fb0d4" stroke-width="5"/>`)}
        <rect x="282" y="34" width="24" height="5" rx="2" fill="#93a1a6"/><path d="M285 38h18v26l-3 -3l-3 3l-3 -3l-3 3l-3 -3l-3 3z" fill="${WHITE}"/></g>
      <path d="M0 116H320M0 232H320" stroke="${WHITE}" stroke-width="4"/><circle cx="160" cy="116" r="11" fill="${WHITE}"/><circle cx="160" cy="232" r="11" fill="${WHITE}"/><path d="M153 113L160 120L167 113ZM153 229L160 236L167 229Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>
      ${yr(8, 8, 'むかし')}${yr(8, 126, '1775ねん', '#4f7fa8')}${yr(8, 242, 'いま')}
      ${tag(152, 18, 'うんちを はたけの こやしに', null, null, 12)}${tag(268, 202, 'エスじの くだ', 208, 198, 12)}${tag(272, 134, 'みずで ふた', 206, 176, 12)}${tag(68, 296, 'まがった みち', 189, 324, 12.5)}`);
  }

  // ---------- トイレの ことば ----------
  add('toilet-words', '320 236', 'トイレの もとの ことばは フランスごの トワレット、「ちいさな ぬの」。それが べんきの なまえに なった', `
    ${bg(236, '#ead6d2')}<path d="M20 0V178M52 0V178M84 0V178M116 0V178M148 0V178" stroke="#f3e4e0" stroke-width="5"/><path d="M160 0H320V236H160Z" fill="#cfe3e0"/><path d="M160 60H320M160 112H320M200 0V178M248 0V178M296 0V178" stroke="#e4f0ed" stroke-width="2"/>
    <rect y="176" width="160" height="60" fill="#b0835a"/><rect x="160" y="176" width="160" height="60" fill="#c9b190"/><rect y="172" width="320" height="5" fill="${WHITE}"/>
    <ellipse cx="34" cy="98" rx="19" ry="25" fill="#b98a3c"/><ellipse cx="34" cy="98" rx="14.500" ry="20" fill="#d9ecf2"/><path d="M26 92Q28 84 36 82" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M6 126H64V134H6Z" fill="#8a5a3c"/><path d="M10 134h7l-2 62h-3zM54 134h7l-2 62h-3z" fill="#7a4c32"/><path d="M52 116h7v10h-7z" fill="#6a98bd"/>
    ${shadow(108, 202, 28)}${person(108, 202, 2.6, { top: '#6a98bd', bottom: '#4f6f8c', long: true, hair: '#8a5f3c' })}
    <path d="M88 142Q108 150 128 142L136 158Q138 172 134 178Q108 188 82 178Q78 170 80 158Z" fill="#f7e6e4"/><path d="M122 144L128 142L136 158Q138 172 134 178L124 181Q128 160 122 144Z" fill="#e3bcb8"/><path d="M94 147Q92 164 94 181M108 149V184" stroke="#e3bcb8" stroke-width="2" fill="none"/><path d="M82 178q4 5 8.700 1.500q4 5 8.700 1.500q4 5 8.700 .5q4 4 8.700 -.5q4 3 8.700 -1.500q4 2 8.500 -1.500" stroke="#d98472" stroke-width="2" fill="none"/>
    ${shadow(240, 200, 48, 6)}${wc(200, 82, 1.55, `<path d="M52 -3h6v2.500h-6z" fill="#93a1a6"/>`)}<rect x="176" y="112" width="20" height="4" rx="2" fill="#93a1a6"/><path d="M178 115h16v24l-2.700 -3l-2.700 3l-2.600 -3l-2.700 3l-2.600 -3l-2.700 3z" fill="${WHITE}"/>
    <path d="M160 0V236" stroke="${WHITE}" stroke-width="4"/><circle cx="160" cy="88" r="15" fill="${WHITE}"/><path d="M155 79L166 88L155 97Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2.500" stroke-linejoin="round"/>
    ${T(80, 32, 'トワレット', 19, '', 'middle', 700)}${T(240, 32, 'トイレ', 19, '', 'middle', 700)}${T(80, 50, 'フランスごの ことば', 12)}
    ${tag(76, 218, 'ちいさな ぬの', 96, 172, 13)}${tag(240, 218, 'べんきの なまえに', null, null, 13)}`);

  // ---------- トイレ 1かいの みず ----------
  {
    const bucket = x => `${shadow(x + 32, 200, 32, 5)}<path d="M${x + 3} 142Q${x + 32} 104 ${x + 61} 142" fill="none" stroke="#7b888d" stroke-width="2.600"/><path d="M${x} 138H${x + 64}L${x + 56} 200H${x + 8}Z" fill="#dce7ea"/><path d="M${x + 1.5} 148H${x + 62.5}L${x + 56} 200H${x + 8}Z" fill="#6fb0d4"/><path d="M${x + 48} 148H${x + 62.5}L${x + 56} 200H${x + 45}Z" fill="#5596bd"/><path d="M${x + 1.5} 148H${x + 62.5}L${x + 62} 152H${x + 2}Z" fill="#a9d6ea"/><rect x="${x - 2}" y="135" width="68" height="6" rx="3" fill="#a9b9c0"/><path d="M${x + 11} 158L${x + 15} 190" stroke="#fff" stroke-width="3.500" opacity=".5" stroke-linecap="round"/>${T(x + 32, 174, '10', 16, '#fff', 'middle', 700)}${T(x + 32, 189, 'リットル', 11.5, '#fff')}`;
    const bottle = (x, f) => `${shadow(x + 14, 200, 15, 4)}<path d="M${x + 9} 124H${x + 19}V130Q${x + 28} 136 ${x + 28} 146V196Q${x + 28} 200 ${x + 24} 200H${x + 4}Q${x} 200 ${x} 196V146Q${x} 136 ${x + 9} 130Z" fill="#e6f1f4"/><path d="M${x} ${200 - f}H${x + 28}V196Q${x + 28} 200 ${x + 24} 200H${x + 4}Q${x} 200 ${x} 196Z" fill="#6fb0d4"/><path d="M${x} ${200 - f}H${x + 28}v3H${x}Z" fill="#a9d6ea"/><path d="M${x + 22} 134Q${x + 28} 139 ${x + 28} 146V196Q${x + 28} 200 ${x + 24} 200H${x + 22}Z" fill="#2f6f99" opacity=".2"/><rect x="${x + 8}" y="117" width="12" height="8" rx="2" fill="#4f7fa8"/><path d="M${x + 5} 150V192" stroke="#fff" stroke-width="2.500" opacity=".7" stroke-linecap="round"/><path d="M${x} 158h28M${x} 176h28" stroke="#fff" stroke-width="1.200" opacity=".6"/>`;
    add('toilet-flush-volume', '320 294', 'むかしの トイレは 1かいに やく 20リットル、いまの トイレは 4.8リットルや 3.8リットル。10リットルの バケツと 2リットルの ペットボトルで くらべる', `
      ${bg(294, '#e9dcc6')}<path d="M0 34H160M0 66H160M0 98H160M30 0V112M80 0V112M130 0V112" stroke="#f3ead9" stroke-width="2"/><path d="M160 0H320V294H160Z" fill="#cfe3e0"/><path d="M160 34H320M160 66H320M160 98H320M200 0V112M250 0V112M300 0V112" stroke="#e4f0ed" stroke-width="2"/>
      <rect y="112" width="160" height="182" fill="#c9a67c"/><rect x="160" y="112" width="160" height="182" fill="#b9ab93"/><rect y="109" width="320" height="4" fill="${WHITE}"/>
      ${wc(44, 44, 0.95)}${wc(204, 44, 0.95)}
      ${bucket(10)}${bucket(86)}${bottle(186, 66)}${bottle(222, 66)}${bottle(258, 26)}
      <path d="M160 0V294" stroke="${WHITE}" stroke-width="4"/><circle cx="160" cy="80" r="13" fill="${WHITE}"/>${next(157, 80)}
      ${yr(8, 8, 'むかし')}${yr(172, 8, 'いま', '#4f7fa8')}
      ${T(80, 222, '1かい やく 20リットル', 13, '', 'middle', 700)}${T(80, 240, 'バケツ 2はい', 12)}
      ${T(240, 222, '1かい 4.8リットル', 13, '', 'middle', 700)}${T(240, 240, '2リットルの ペットボトル', 11.5)}${T(240, 255, '2ほんと すこし', 11.5)}
      ${tag(240, 275, '3.8リットルも ある', null, null, 11.5)}`);
  }

  // ---------- れいぞうこの そとは あったかい ----------
  {
    const snow = (x, y, r) => `<path d="M${x} ${y - r}V${y + r}M${(x - r * 0.87).toFixed(1)} ${y - r / 2}L${(x + r * 0.87).toFixed(1)} ${y + r / 2}M${(x + r * 0.87).toFixed(1)} ${y - r / 2}L${(x - r * 0.87).toFixed(1)} ${y + r / 2}" stroke="#6a98bd" stroke-width="1.800" stroke-linecap="round"/>`;
    const heat = (x, y, k) => `<path d="M${x} ${y}q${4 * k} -5 ${8 * k} 0t${8 * k} 0" stroke="#d2604a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    add('fridge-warm-outside', '320 262', 'れいぞうこの なかは ひんやり つめたいのに、よこの めんからは ねつが でて いて ほんのり あったかい', `
      ${room(262, 212, '#f3e2cd', '#c9a67c')}<path d="M0 142H84V212H0Z" fill="#a9c4bd"/><path d="M0 136H88V144H0Z" fill="#8a6449"/><path d="M40 150V206" stroke="#94b2aa" stroke-width="3"/><path d="M30 164h6M46 164h6" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/><path d="M12 122h30v14h-30z" fill="#7b888d"/><path d="M8 120h38v4h-38z" fill="#5f6d73"/><path d="M22 115h10v5h-10z" fill="#5f6d73"/>
      <path d="M112 34Q78 40 78 120T112 216ZM212 34Q246 40 246 120T212 216Z" fill="#f0a98c" opacity=".35"/>
      ${shadow(162, 238, 62, 7)}<rect x="112" y="24" width="100" height="212" rx="7" fill="#f4f5f0"/><path d="M196 24H205Q212 24 212 31V229Q212 236 205 236H196Z" fill="#dcded8"/><path d="M112 40Q112 24 119 24H116Q112 26 112 31V229Q112 236 119 236H118V24Z" fill="#e8a48c"/><path d="M212 31Q212 24 205 24H206V236H205Q212 236 212 229Z" fill="#e8a48c"/>
      <rect x="122" y="34" width="76" height="118" rx="3" fill="#8fb9cc"/><rect x="126" y="38" width="68" height="110" rx="2" fill="#e2f1f6"/><path d="M126 74H194M126 112H194" stroke="#a9cbd8" stroke-width="3"/><path d="M126 38H194V44H126Z" fill="#fff"/>
      <path d="M132 58h9v-6h4v6h1q2 2 2 5v10h-16v-10q0 -3 2 -5z" fill="${WHITE}"/><path d="M132 64h16v6h-16z" fill="#6a98bd"/><rect x="168" y="60" width="20" height="13" rx="2" fill="#e5b844"/><rect x="168" y="60" width="20" height="4" rx="2" fill="#f0cf74"/><circle cx="138" cy="103" r="7.500" fill="#d2604a"/><path d="M138 96q3 -3 6 -1q-3 3 -6 1z" fill="#5f9f5f"/><circle cx="180" cy="102" r="8.500" fill="#8dbb6f"/><path d="M130 124H190L186 146H134Z" fill="#c4dfe9"/><path d="M140 134q8 -8 16 0zM160 134q8 -8 16 0z" fill="#8dbb6f"/>${snow(158, 58, 7)}${snow(159, 94, 7)}
      <path d="M118 158H206" stroke="#c9cbc4" stroke-width="2.500"/><rect x="126" y="166" width="5" height="34" rx="2.500" fill="#93a1a6"/>
      ${[66, 104, 146].map(y => heat(106, y, -1) + (y === 146 ? '' : heat(218, y, 1))).join('')}
      ${shadow(262, 240, 30)}${person(262, 240, 2.5, { top: '#6a98bd', bottom: '#5a5f70', long: true, hair: '#5a4334', arm: arms('#6a98bd', [[6, -21.5, 8.600, -13.5], [-6, -21.5, -19, -26]]) })}
      ${tag(55, 34, 'なかは ひんやり', 130, 90, 11.5)}${tag(266, 38, 'よこは ぽかぽか', 212, 92, 11.5)}
      <g transform="translate(294 118)"><rect x="-6" y="-46" width="12" height="50" rx="6" fill="${WHITE}"/><path d="M-2.200 -30H2.200V6H-2.200Z" fill="#d2604a"/><circle cy="8" r="8.500" fill="${WHITE}"/><circle cy="8" r="6" fill="#d2604a"/></g>`);
  }
  // ---------- れいぞうこの れきし ----------
  {
    const icebox = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect width="30" height="42" rx="2" fill="#b98a5c"/><path d="M24 0h4q2 0 2 2v38q0 2 -2 2h-4z" fill="#94683f"/><rect x="3" y="3" width="21" height="14" rx="1.500" fill="#cfa274"/><rect x="3" y="20" width="21" height="19" rx="1.500" fill="#cfa274"/><path d="M20 8v5M20 27v6" stroke="#e5c65a" stroke-width="2.200" stroke-linecap="round"/><path d="M3 42v3M27 42v3" stroke="#7a5235" stroke-width="3"/></g>`;
    const ice = (x, y, w = 12) => `<path d="M${x} ${y}h${w}v${w * 0.75}h${-w}z" fill="#b9dcea"/><path d="M${x} ${y}l3 -4h${w}l-3 4z" fill="#eaf6fa"/><path d="M${x + w} ${y}l3 -4v${w * 0.75}l-3 4z" fill="#8fc0d8"/>`;
    const mt = (x, y) => `<rect x="${x + 8}" y="${y - 13}" width="22" height="13" rx="4" fill="#cfd6d4"/><path d="M${x + 11} ${y - 10}h16M${x + 11} ${y - 6}h16" stroke="#93a1a6" stroke-width="1.600"/><rect x="${x}" y="${y}" width="38" height="34" rx="2.500" fill="${WHITE}"/><path d="M${x + 31} ${y}h4.500q2.500 0 2.500 2.500v29q0 2.500 -2.500 2.500h-4.500z" fill="#d5d9d5"/><rect x="${x + 4}" y="${y + 4}" width="23" height="26" rx="1.500" fill="#eceee9"/><path d="M${x + 23} ${y + 14}v7" stroke="#7b888d" stroke-width="2.200" stroke-linecap="round"/><path d="M${x + 4} ${y + 34}v5M${x + 34} ${y + 34}v5" stroke="#93a1a6" stroke-width="3"/>`;
    const fr = (x, y, c = '#f4f5f0', h = 40) => `<rect x="${x}" y="${y}" width="24" height="${h}" rx="2.500" fill="${c}"/><path d="M${x + 19} ${y}h2.500q2.500 0 2.500 2.500v${h - 5}q0 2.500 -2.500 2.500h-2.500z" fill="#2a2924" opacity=".12"/><path d="M${x} ${y + 14}h24" stroke="#2a2924" stroke-width="1.200" opacity=".25"/><path d="M${x + 4} ${y + 6}v5M${x + 4} ${y + 18}v8" stroke="#7b888d" stroke-width="2" stroke-linecap="round"/>`;
    const P = [
      ['むかし', '#cfe4ea', '#8fb585', ['ひむろ：ふゆの こおりを', 'なつまで しまう'], `<path d="M58 48Q62 14 100 12T146 48Z" fill="#8a7250"/><path d="M100 12Q142 14 146 48H124Q124 20 100 12Z" fill="#6f5a3e"/><path d="M80 48V34Q80 26 96 26T112 34V48Z" fill="#4a3f34"/>${ice(83, 39, 11)}${ice(96, 39, 11)}${ice(90, 31, 10)}`],
      ['1834', '#eadfd0', '#a9794f', ['パーキンス：ガスを', 'ちぢめて ひやす きかい'], `<rect x="100" y="16" width="16" height="32" rx="2" fill="#7b888d"/><rect x="111" y="16" width="5" height="32" fill="#5f6d73"/><path d="M108 16V6M100 6h16" stroke="#5a4a40" stroke-width="3" stroke-linecap="round"/><path d="M116 24h12q4 0 4 4v2h-8v14h14v-14h8" stroke="#c07a3e" stroke-width="2.600" fill="none"/>${ice(126, 40, 10)}${person(78, 52, 1.05, { top: '#4f5d70', hair: '#b7a793', arm: arms('#4f5d70', [[-6, -21.5, -8.6, -13.5], [6, -21.5, 16, -30]]) })}`],
      ['1879', '#e6dcc4', '#a9794f', ['リンデ：ビールの ための', 'れいとうきの かいしゃ'], `<path d="M52 48V22l14 -8v8l14 -8v8l14 -8V48Z" fill="#b8603f"/><path d="M84 48V20l10 -6V48Z" fill="#94492e"/><path d="M58 30h7v7h-7zM71 30h7v7h-7z" fill="#f2dfa0"/><rect x="58" y="6" width="6" height="14" fill="#94492e"/><path d="M104 30h18v18h-18z" fill="#e9b24a"/><path d="M116 30h6v18h-6z" fill="#cf9430"/><path d="M122 34h5v9h-5" stroke="#dcc18f" stroke-width="2.500" fill="none"/><path d="M102 30q0 -6 6 -5q5 -5 9 0q7 0 6 5z" fill="${WHITE}"/><path d="M134 24q9 -4 17 0v24h-17z" fill="#a9794f"/><path d="M134 30h17M134 42h17" stroke="#6f5a3e" stroke-width="2"/>`],
      ['1903', '#d7e4e2', '#b59a76', ['にほんで こおりの', 'れいぞうこ'], `${icebox(66, 6, 0.98)}<path d="M69 9h20v13h-20z" fill="#5a4333"/>${ice(72, 13, 11)}${person(120, 52, 1.1, { top: '#4f6f8c', bottom: '#4a5f78', hair: '#3f3a36', arm: arms('#4f6f8c', [[6, -21.5, 8.6, -13.5], [-6, -21.5, -11, -20]]) })}${ice(100, 24, 10)}`],
      ['1913', '#efe0c8', '#a9794f', ['ドメルレ：こおりの はこに', 'のせる でんきの きかい'], `${icebox(84, 22, 0.62)}<rect x="82" y="8" width="24" height="13" rx="2" fill="#7b888d"/><path d="M101 8h3q2 0 2 2v9q0 2 -2 2h-3z" fill="#5f6d73"/><circle cx="91" cy="14.500" r="4" fill="#c3ced1"/><path d="M106 16h12q6 0 6 6v8" stroke="#3a3833" stroke-width="2" fill="none"/><rect x="118" y="28" width="12" height="12" rx="2" fill="${WHITE}"/><path d="M122 32v4M126 32v4" stroke="${INK}" stroke-width="1.500"/><path d="M70 6v10M65.500 12L70 17L74.500 12" stroke="#c97f3e" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
      ['1927', '#dbe3ea', '#b0835a', ['モニタートップ：', 'きかいを とじこめた'], `<g transform="translate(6 1) scale(.92)">${mt(78, 14)}</g>${person(136, 52, 1.05, { top: '#c9634e', long: true })}`],
      ['1928', '#e6dfec', '#a9794f', ['フロン：どくの ない', 'れいばい'], `<rect x="74" y="16" width="22" height="33" rx="6" fill="#8f83bf"/><path d="M89 16.500q7 1 7 6V43q0 6 -7 6z" fill="#6f63a3"/><rect x="80" y="9" width="10" height="8" rx="2" fill="#7b888d"/><circle cx="85" cy="32" r="7.500" fill="${WHITE}"/><path d="M81 32l3 3.500l5.500 -6.500" stroke="#3f8f5f" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${person(124, 52, 1.05, { top: '#fbfaf4', bottom: '#5a5f70', hair: '#8a7a69', arm: arms('#fbfaf4', [[6, -21.5, 8.6, -13.5], [-6, -21.5, -16, -24]]) })}`],
      ['1930', '#f1dccf', '#b0835a', ['にほんの いちごうき', 'エスエス1200'], `<g transform="translate(6 1) scale(.92)">${mt(66, 14)}</g><rect x="118" y="10" width="28" height="19" rx="1.500" fill="${WHITE}"/><circle cx="132" cy="19.500" r="5.500" fill="#c9443a"/><path d="M117 8v41" stroke="#8a6449" stroke-width="2.500"/>`],
      ['1970', '#d5e6d3', '#8fb585', ['100けんに 89けんが', 'もつ ように'], [54, 88, 122].map((x, i) => `<path d="M${x} 24h30v26h-30z" fill="${['#f4e6cc', '#f8efdc', '#f4e6cc'][i]}"/><path d="M${x - 4} 25L${x + 15} 9L${x + 34} 25Z" fill="${['#c9634e', '#4f7fa8', '#8a6449'][i]}"/><g transform="translate(${x + 9} 28) scale(.52)">${fr(0, 0, ['#f4b8a8', '#ffffff', '#a9d6c4'][i])}</g>`).join('')],
      ['2002', '#d3e8ec', '#c9a67c', ['ノンフロン：', 'イソブタンへ'], `${fr(66, 7, '#e8edf0', 43)}<path d="M100 30Q100 14 124 12Q126 34 106 36Q102 36 100 30Z" fill="#5f9f5f"/><path d="M96 42Q104 26 118 18" stroke="#3f7f4f" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="138" cy="22" r="9" fill="#fff" opacity=".7"/><path d="M133 22l3.500 4l6.500 -8" stroke="#3f8f5f" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
    ];
    add('fridge-history', '320 420', 'れいぞうこの れきし。ひむろ、1834ねん パーキンス、1879ねん リンデ、1903ねん こおりの れいぞうこ、1913ねん ドメルレ、1927ねん モニタートップ、1928ねん フロン、1930ねん にほんの いちごうき、1970ねん 100けんに 89けん、2002ねん ノンフロン', `
      ${bg(420, '#e9d8bb')}${P.map(([y, c, f, cap, art], i) => `<g transform="translate(${(i % 2) * 161} ${(i >> 1) * 84})"><rect width="159" height="48" fill="${c}"/><rect y="42" width="159" height="7" fill="${f}"/>${art}${yr(5, 5, y, i % 2 ? '#4f7fa8' : '#b8603f')}${T(79.5, 62, cap[0], 11.5)}${T(79.5, 76.500, cap[1], 11.5)}</g>`).join('')}
      <path d="M160 0V420" stroke="#d1b88f" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="160" cy="${24 + i * 84}" r="8" fill="${WHITE}"/><path d="M158 ${20 + i * 84}l4.500 4l-4.500 4z" fill="#c97f3e" stroke="#c97f3e" stroke-width="1.500" stroke-linejoin="round"/>`).join('')}`);
  }

  // ---------- れいぞうこの ことば ----------
  add('fridge-words', '320 252', 'れいぞうこの ことば。にほんごは「ひやして ためて おく はこ」、えいごの リフリジレーターは ラテンごの「さむさ」から', `
    ${room(252, 178, '#f0e0ca', '#c9a67c')}<path d="M162 0H320V252H162Z" fill="#cfe1ec"/><path d="M162 128L204 84L232 116L266 74L320 132V178H162Z" fill="#a9c6d9"/><path d="M190 99L204 84L217 99L209 96L204 101L198 96ZM250 94L266 74L284 93L274 91L267 97L259 91Z" fill="#fff"/><path d="M162 162Q200 146 250 158T320 152V252H162Z" fill="#eef6f9"/><path d="M162 184Q220 170 320 186V252H162Z" fill="#dcebf2"/>
    ${[[178, 66], [240, 74], [300, 66], [186, 130], [252, 112], [304, 108], [232, 142], [298, 146]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 2.4 : 3.2}" fill="#fff"/>`).join('')}
    ${shadow(62, 200, 38, 5)}<rect x="28" y="70" width="64" height="130" rx="5" fill="#f4f5f0"/><path d="M82 70h5q5 0 5 5v120q0 5 -5 5h-5z" fill="#d5d9d5"/><rect x="33" y="76" width="47" height="70" rx="2" fill="#dff0f6"/><path d="M33 98h47M33 122h47" stroke="#a9cbd8" stroke-width="2.500"/><path d="M39 86h8v11h-8z" fill="${WHITE}"/><path d="M39 90h8v4h-8z" fill="#6a98bd"/><rect x="54" y="87" width="19" height="10" rx="2" fill="#e5b844"/><circle cx="43" cy="115" r="5.500" fill="#d2604a"/><circle cx="56" cy="115" r="5.500" fill="#d2604a"/><circle cx="70" cy="114" r="6.500" fill="#8dbb6f"/><path d="M36 128h41l-3 16h-35z" fill="#b9dcea"/><path d="M42 134q6 -6 12 0zM58 134q6 -6 12 0z" fill="#8dbb6f"/><path d="M28 152h54" stroke="#c9cbc4" stroke-width="2.500"/><rect x="36" y="160" width="4.500" height="24" rx="2" fill="#93a1a6"/>
    ${shadow(126, 206, 20)}${person(126, 206, 2, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35', arm: arms('#e5b844', [[6, -21.5, 8.6, -13.5], [-6, -21.500, -13, -26]]) })}<path d="M94 148h9v13h-9z" fill="${WHITE}"/><path d="M94 152h9v5h-9z" fill="#5f9f7f"/>
    ${shadow(240, 208, 24)}${person(240, 208, 2, { top: '#c9634e', bottom: '#4f5d70', arm: arms('#c9634e', [[-6, -21.5, 2, -17.5], [6, -21.5, -2, -15.5]]), mouth: 'M-2.500 -26.500l1.300 -1l1.200 1l1.300 -1l1.200 1' })}<path d="M226 162Q240 170 254 162L255 170Q240 177 225 170ZM246 170l8 14l-7 2l-6 -14z" fill="#4f7fa8"/><path d="M222 132Q224 122 240 121T258 132L259 137H221Z" fill="#4f7fa8"/><circle cx="240" cy="120" r="5" fill="${WHITE}"/><path d="M216 156q-4 4 0 8t0 8M264 156q4 4 0 8t0 8" stroke="#6a98bd" stroke-width="2.400" fill="none" stroke-linecap="round"/>
    <path d="M161 0V252" stroke="${WHITE}" stroke-width="4"/>
    ${T(80, 28, 'れいぞうこ', 18, '', 'middle', 700)}${T(80, 47, 'ひくい おんどで しまう', 12)}
    ${T(241, 28, 'リフリジレーター', 16, '', 'middle', 700)}${T(241, 47, 'えいごの ことば', 12)}
    ${T(80, 229, 'ひやして ためて', 12.5)}${T(80, 244, 'おく はこ', 12.5)}${T(241, 236, 'ラテンごの「さむさ」から', 12)}`);

  // ---------- れいばいの ラベル ----------
  add('fridge-refrigerant', '320 256', 'れいぞうこの ドアの うちがわの ラベルに、「れいばい イソブタン」「だんねつ はっぽうガス シクロペンタン」と かいて ある', `
    ${room(256, 214, '#dfe9dc', '#c9a67c')}
    ${shadow(74, 240, 78, 8)}<path d="M0 22H54V238H0Z" fill="#e8ebe6"/><path d="M0 30H46V150H0Z" fill="#8fb9cc"/><path d="M0 34H42V146H0Z" fill="#dff0f6"/><path d="M0 34H42V42H0Z" fill="#fff"/><path d="M0 72H42M0 110H42" stroke="#a9cbd8" stroke-width="3"/><path d="M6 52h10v18h-10z" fill="${WHITE}"/><path d="M6 57h10v7h-10z" fill="#6a98bd"/><rect x="21" y="58" width="17" height="12" rx="2" fill="#e5b844"/><circle cx="10" cy="102" r="7" fill="#d2604a"/><circle cx="29" cy="101" r="8" fill="#8dbb6f"/><path d="M0 122H38L35 144H0Z" fill="#b9dcea"/><path d="M0 158H54" stroke="#c9cbc4" stroke-width="2.500"/><path d="M0 164H48V230H0Z" fill="#f4f5f0"/>
    <path d="M54 22L136 38V170L54 156Z" fill="#cdd3cf"/><path d="M58 27L131 41V164L58 151Z" fill="#f4f7f5"/><path d="M136 38l7 -3v132l-7 3z" fill="#aab5b3"/>
    <path d="M60 56L129 66V71L60 61Z" fill="#a9cbd8"/><g fill="#fbf1e0"><ellipse cx="70" cy="50" rx="6" ry="7.500"/><ellipse cx="84" cy="52" rx="6" ry="7.500"/><ellipse cx="98" cy="54" rx="6" ry="7.500"/><ellipse cx="112" cy="56" rx="6" ry="7.500"/></g>
    <path d="M60 124L129 133V152L60 142Z" fill="#a9cbd8"/><path d="M66 112h11v28l-11 -1.500z" fill="#d2604a"/><path d="M68 104h7v8h-7z" fill="${WHITE}"/><path d="M84 116h13v27l-13 -2z" fill="#e5b844"/><path d="M87 109h7v7h-7z" fill="#8a6449"/><path d="M60 128L129 137V152L60 142Z" fill="#c4dfe9" opacity=".85"/>
    <path d="M76 76L118 82V112L76 106Z" fill="#fff"/><path d="M76 76L118 82V88L76 82Z" fill="#5f9f7f"/><path d="M80 90L114 95M80 96L114 101M80 102L104 105.500" stroke="#93a1a6" stroke-width="2"/>
    <path d="M118 82L160 40V190L118 112Z" fill="#fff" opacity=".5"/>
    <rect x="163" y="43" width="148" height="152" rx="8" fill="#2a2924" opacity=".14"/><rect x="160" y="38" width="150" height="152" rx="8" fill="${WHITE}"/><path d="M160 58V46Q160 38 168 38H302Q310 38 310 46V58Z" fill="#5f9f7f"/><path d="M172 48h46" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <rect x="168" y="66" width="134" height="50" rx="5" fill="#e4f0e4"/><rect x="168" y="122" width="134" height="60" rx="5" fill="#f6ecd4"/>
    ${T(176, 83, 'れいばい', 12, '', 'start')}${T(235, 107, 'イソブタン', 17, '#2f7a50', 'middle', 700)}
    ${T(174, 139, 'だんねつ はっぽうガス', 11.5, '', 'start')}${T(235, 167, 'シクロペンタン', 16, '#a8602a', 'middle', 700)}
    ${tag(182, 216, 'ドアの うちがわの ラベル', 112, 107, 12)}`);

  // ---------- ドアノブの バチッ ----------
  {
    const e = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3f6f99"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.3}" r="${r * 0.6}" fill="#5c8db8"/><path d="M${x - r * 0.55} ${y}h${r * 1.1}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
    add('static-shock-door', '320 262', 'ふゆ、セーターを きた こどもが ドアノブに ゆびを ちかづけると、ゆびと ノブの あいだに ひばなが とんで バチッと なる', `
      ${room(262, 214, '#e9dccb', '#b0835a')}<ellipse cx="216" cy="240" rx="92" ry="15" fill="#8f83bf"/><ellipse cx="216" cy="238" rx="80" ry="11" fill="#a89dd0"/>
      <rect x="256" y="66" width="58" height="66" rx="3" fill="${WHITE}"/><rect x="261" y="71" width="48" height="56" fill="#8fb0c8"/><path d="M261 116q14 -8 26 -3t22 -2v16h-48z" fill="#fff"/><g fill="#fff"><circle cx="269" cy="82" r="2.200"/><circle cx="280" cy="94" r="2"/><circle cx="297" cy="80" r="2.200"/><circle cx="302" cy="98" r="2"/><circle cx="270" cy="104" r="1.800"/></g><path d="M285 71v56" stroke="${WHITE}" stroke-width="3"/>
      <path d="M0 14H118V214H0Z" fill="#8a6040"/><path d="M0 22H110V214H0Z" fill="#c1935f"/><path d="M104 22H110V214H104Z" fill="#a3774a"/><path d="M8 36H86V100H8ZM8 124H86V200H8Z" fill="#a3774a"/><path d="M12 40H86V100H12ZM12 128H86V200H12Z" fill="#cfa274"/>
      <rect x="88" y="118" width="17" height="42" rx="7" fill="#a8842f"/><rect x="88" y="118" width="14" height="42" rx="6" fill="#d9b553"/><circle cx="97" cy="136" r="12" fill="#8f979a"/><circle cx="96" cy="135" r="11" fill="#c3ced1"/><circle cx="92.500" cy="131" r="4" fill="#fff" opacity=".85"/>
      <g transform="translate(218 240) scale(3.700)"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#4f6f8c"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${WHITE}" stroke-width="2.800" stroke-linecap="round"/></g>
      <path d="M241 160L250 188" stroke="#a8432f" stroke-width="15" stroke-linecap="round"/><circle cx="252" cy="196" r="7.500" fill="#f3cfae"/>
      <path d="M200 164L156 141" stroke="#d2604a" stroke-width="16" stroke-linecap="round"/><path d="M160 134L152 148" stroke="#f0d9c0" stroke-width="5" stroke-linecap="round"/><path d="M152 132C144 129 139 132 138 135L124 134Q120 137 124 140L137 141C138 147 144 149 149 146Z" fill="#f3cfae"/><path d="M138 141q5 1 8 -1" stroke="#dfae86" stroke-width="1.600" fill="none" stroke-linecap="round"/>
      <path d="M200 151H236Q244 153 245 166L244 195Q218 201 192 195L191 166Q192 153 200 151Z" fill="#d2604a"/><path d="M230 151H236Q244 153 245 166L244 195Q238 197 230 198Z" fill="#b34a36"/><path d="M192 170l6.600 -6l6.600 6l6.600 -6l6.600 6l6.600 -6l6.600 6l6.600 -6l6.600 6" stroke="#f0d9c0" stroke-width="3.400" fill="none" stroke-linejoin="round"/><path d="M192 191Q218 197 244 191" stroke="#a8432f" stroke-width="4" fill="none"/><path d="M203 150Q218 158 233 150" stroke="#f0d9c0" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="217" cy="122" r="30" fill="#f3cfae"/><path d="M186 124C182 98 196 86 218 86S252 98 249 124C245 111 236 106 222 107C209 108 193 109 186 124Z" fill="#5a4334"/><path d="M200 90l-5 -10M212 86l-2 -12M224 86l3 -12M237 90l7 -9" stroke="#5a4334" stroke-width="3" stroke-linecap="round"/><circle cx="205" cy="124" r="3.400" fill="${INK}"/><circle cx="227" cy="124" r="3.400" fill="${INK}"/><circle cx="198" cy="133" r="5" fill="#e3aab2"/><circle cx="235" cy="133" r="5" fill="#e3aab2"/><ellipse cx="215" cy="138" rx="4" ry="5" fill="#8e3b30"/>
      ${e(174, 150, 5)}${e(204, 182)}${e(222, 179)}${e(236, 184)}${e(188, 157, 5)}
      <g stroke="#e2a92c" stroke-width="2.800" stroke-linecap="round"><path d="M115 122V110M107 124L101 113M123 124L130 114M115 150V161M108 148L103 157M122 148L128 157"/></g><path d="M108 136L112 130L114.500 139L118 131L123 137" stroke="#e2a92c" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M108 136L112 130L114.500 139L118 131L123 137" stroke="#fff6c8" stroke-width="2.200" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
      ${T(214, 36, 'バチッ！', 26, '#b8503c', 'middle', 700)}${tag(214, 56, 'さわる まえに ひばなが とぶ', null, null, 12)}
      <g class="lb"><path d="M120 226L198 186" stroke="${INK}" stroke-width="1.300"/><circle cx="198" cy="186" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="8" y="222" width="134" height="36" rx="12" fill="${WHITE}"/>${T(75, 237, 'からだに たまった', 12.5)}${T(75, 252, 'でんきが いっきに', 12.5)}</g>`);
  }

  // ---------- せいでんきの つかいみち ----------
  {
    const m = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#3f6f99"/><path d="M${x - 2.2} ${y}h4.400" stroke="#fff" stroke-width="1.600" stroke-linecap="round"/>`;
    const dots = (a, c, r) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
    const fl = (x, y, k = 0) => `<path transform="translate(${x} ${y}) rotate(${k})" d="M0 0V-16" stroke="#8f83bf" stroke-width="3" stroke-linecap="round"/>`;
    add('static-electricity-uses', '320 300', 'せいでんきで くっつける ぎじゅつ。プリンターの くろい こな、えんとつの けむりの つぶ、こなの とりょう、たって くっつく ちいさな け', `
      
      <rect width="159" height="149" fill="#e8dfd0"/><rect y="106" width="159" height="43" fill="#c9a67c"/>
      <path d="M14 34Q14 28 20 28H138Q144 28 144 34V112H14Z" fill="#cfd6d4"/><path d="M134 28h4q6 0 6 6v78h-10z" fill="#aab5b3"/><rect x="22" y="38" width="106" height="66" rx="3" fill="#5f6d73"/><rect x="100" y="31.500" width="20" height="4" rx="2" fill="#6fae86"/>
      <circle cx="62" cy="66" r="23" fill="#5f9f7f"/><circle cx="59" cy="63" r="17" fill="#7fb996"/><circle cx="62" cy="66" r="5" fill="#3f4a4f"/><path d="M46 56A19 19 0 0 1 60 47" stroke="#dcefe2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 41.500l6 3.500l-5 5z" fill="#dcefe2"/>
      <path d="M96 42h26v18h-18z" fill="#3a3833"/>${dots([[93, 56], [88, 61], [94, 64], [89, 69], [98, 62], [86, 53], [92, 74]], '#26241f', 2.3)}${dots([[84.500, 60], [85.500, 66], [85, 72], [82.500, 78], [78, 83], [72, 87], [66, 89]], '#26241f', 2.3)}
      <path d="M22 90H152V95H22Z" fill="#fff"/><path d="M144 90h8v5h-8z" fill="#e3e0d6"/>${dots([[74, 91], [80, 91], [86, 91], [96, 91], [102, 91], [114, 91], [120, 91], [126, 91]], '#26241f', 2)}<path d="M128 86v3M22 104h106" stroke="#5f6d73" stroke-width="2"/>
      <g transform="translate(161 0)"><rect width="159" height="149" fill="#cfe4ea"/>${cloud(128, 20, 0.6)}<rect y="112" width="159" height="37" fill="#a9b59a"/><path d="M100 26h20l5 90h-30z" fill="#b0765a"/><path d="M113 26h7l5 90h-9z" fill="#8f5a42"/><path d="M99 34h22l.6 9h-23z" fill="#f4e6dc"/><path d="M8 52H92V114H8Z" fill="#7b888d"/><path d="M13 57H87V109H13Z" fill="#e6ecec"/><path d="M87 70h10v18h-10z" fill="#7b888d"/><path d="M0 72h13v20h-13z" fill="#7b888d"/>
        ${[34, 72].map(x => `<rect x="${x}" y="59" width="6" height="48" fill="#e2978a"/><path d="M${x + 3} 63v5M${x + 0.5} 65.500h5" stroke="#fff" stroke-width="1.500"/>`).join('')}${dots([[6, 78], [5, 86], [18, 74], [19, 90], [46, 70], [50, 88], [33, 80], [33, 88], [33, 96], [71, 76], [71, 84], [71, 92], [71, 100], [33, 102]], '#857c70', 3.2)}${m(24, 70)}${m(24, 86)}${m(54, 66)}${m(56, 84)}</g>
      <g transform="translate(0 151)"><rect width="159" height="149" fill="#e9dcc0"/><rect y="108" width="159" height="41" fill="#b9a586"/>
        <path d="M72 14H156" stroke="#7b888d" stroke-width="4"/><path d="M98 16v16M138 16v16" stroke="#7b888d" stroke-width="2"/><rect x="86" y="32" width="64" height="68" rx="6" fill="#c9634e"/><path d="M140 32h4q6 0 6 6v56q0 6 -6 6h-4z" fill="#a8432f"/><rect x="94" y="40" width="40" height="24" rx="3" fill="#d98472"/><rect x="94" y="70" width="40" height="22" rx="3" fill="#d98472"/>
        <path d="M0 62h28l6 -4v18l-6 -4h-8l-5 24h-10l4 -24H0Z" fill="#5f6d73"/><path d="M0 62h28l6 -4v4H0Z" fill="#8fa0a6"/>${dots([[42, 66], [50, 60], [51, 72], [60, 52], [62, 66], [60, 80], [71, 44], [73, 58], [72, 74], [70, 88], [82, 38], [83, 52], [83, 66], [83, 80], [83, 93]], '#c9634e', 2.7)}</g>
      <g transform="translate(161 151)"><rect width="159" height="149" fill="#e4ddee"/><rect y="112" width="159" height="37" fill="#b8a78d"/><path d="M16 88H143V106H16Z" fill="#a89dd0"/><path d="M16 88H143V94H16Z" fill="#f0dfae"/><path d="M137 88h6v18h-6z" fill="#8f83bf"/>${[24, 34, 44, 54, 64, 74, 84, 94, 104, 114, 124, 134].map(x => fl(x, 89)).join('')}${fl(40, 50)}${fl(70, 42)}${fl(100, 52)}${fl(128, 44)}${[[40, 66], [70, 62], [100, 68], [128, 64]].map(([x, y]) => arrow(x, y, 180, 9, '#c97f3e', 4)).join('')}</g>
      <path d="M160 0V300M0 150H320" stroke="${WHITE}" stroke-width="4"/>
      ${T(79, 19, 'プリンター', 13, '', 'middle', 700)}${T(208, 19, 'えんとつ', 13, '', 'middle', 700)}${T(36, 172, 'とそう', 13, '', 'middle', 700)}${T(240, 172, 'ちいさな け', 13, '', 'middle', 700)}
      ${tag(79, 132, 'くろい こな', 86, 91, 12)}${tag(240, 134, 'くうきを きれいに', null, null, 12)}${tag(79, 282, 'こなの とりょう', 62, 217, 12)}${tag(240, 282, 'たって くっつく', null, null, 12)}`);
  }

  // ---------- せいでんきの れきし ----------
  {
    const st = 'stroke-linecap="round"';
    add('static-electricity-history', '320 340', 'せいでんきが わかって きた れきし。こすった こはくの なぞから、いおうの たまの きかい、でんきを ためる びん、そして にほんの エレキテルへ', `
      <rect width="159" height="154" fill="#cfe4ea"/><path d="M0 74Q60 60 159 72V154H0Z" fill="#d9c79a"/><path d="M8 20h34v6H8zM12 26h6v52h-6zM32 26h6v52h-6z" fill="#fbf4e6"/><path d="M15 26h3v52h-3zM35 26h3v52h-3z" fill="#e2d5bd"/><path d="M4 78h42v6H4z" fill="#e2d5bd"/>
      ${shadow(64, 128, 20)}${person(64, 128, 1.8, { top: '#fbf4e6', bottom: '#e2d5bd', hair: '#6b4a35', arm: arms('#fbf4e6', [[-6, -21.5, -8.6, -13.5], [6, -21.5, 13, -22]]) })}
      <path d="M92 86Q94 66 112 66Q132 68 133 84Q132 102 112 103Q92 102 92 86Z" fill="#d98e2c"/><path d="M94 82Q98 69 112 69Q128 71 128 83Q122 96 108 96Q95 94 94 82Z" fill="#efb04a"/><ellipse cx="105" cy="77" rx="6.500" ry="4" fill="#fff" opacity=".6"/><g stroke="#e0bd55" stroke-width="3" ${st}><path d="M94 106l12 -3M112 108l12 -5M100 113l-10 5M126 114l11 3M108 120l12 3"/></g><path d="M108 116v-6M122 114v-5" stroke="#c97f3e" stroke-width="2" ${st} stroke-dasharray="2 3"/>
      <g transform="translate(161 0)"><rect width="159" height="154" fill="#e6d8c6"/><rect x="112" y="12" width="36" height="46" fill="#b9dcea"/><path d="M130 12v46M112 35h36" stroke="${WHITE}" stroke-width="3"/><rect y="104" width="159" height="50" fill="#a9794f"/>
        ${person(38, 128, 1.8, { top: '#5a4b6b', bottom: '#4a4f52', long: true, hair: '#8a7a69', arm: arms('#5a4b6b', [[-6, -21.5, -8.6, -13.5], [6, -21.5, 17, -24.5]]) })}
        <path d="M66 112V72h7v40zM126 112V72h7v40z" fill="#8a5a3c"/><rect x="58" y="108" width="84" height="8" rx="2" fill="#6f4630"/><path d="M62 78H138V92h8" stroke="#5f6d73" stroke-width="4" fill="none"/><circle cx="99" cy="78" r="23" fill="#d9bf45"/><circle cx="95" cy="74" r="17" fill="#ecd766"/><circle cx="90" cy="68" r="5" fill="#fff" opacity=".6"/><circle cx="73" cy="84" r="4" fill="#f3cfae"/><path d="M84 50Q98 42 112 49" stroke="#c97f3e" stroke-width="3" fill="none" ${st}/><path d="M109 43l8 9l-11 1z" fill="#c97f3e"/></g>
      <g transform="translate(0 156)"><rect width="159" height="154" fill="#dbe3ea"/><rect y="104" width="159" height="50" fill="#8a6449"/><rect y="104" width="159" height="5" fill="#a9794f"/>
        ${shadow(104, 116, 24, 4)}<path d="M82 60Q82 54 88 54H120Q126 54 126 60V110Q126 116 120 116H88Q82 116 82 110Z" fill="#e8f2f5"/><path d="M82 78H126V110Q126 116 120 116H88Q82 116 82 110Z" fill="#aab7bb"/><path d="M114 78H126V110Q126 116 120 116H114Z" fill="#85949a"/><path d="M88 62V108" stroke="#fff" stroke-width="3.500" opacity=".8" ${st}/><rect x="88" y="47" width="32" height="8" rx="2" fill="#a9794f"/><path d="M104 47V28" stroke="#5f6d73" stroke-width="3"/><circle cx="104" cy="24" r="6.500" fill="#c3ced1"/><circle cx="102" cy="22" r="2.200" fill="#fff"/><path d="M104 55V80" stroke="#8f979a" stroke-width="2"/>
        ${person(40, 128, 1.8, { top: '#4f6f8c', bottom: '#4a4f52', long: true, hair: '#d8d0c2', arm: arms('#4f6f8c', [[-6, -21.5, -8.6, -13.5], [6, -21.5, 13, -28]]) })}</g>
      <g transform="translate(161 156)"><rect width="159" height="154" fill="#efe3cc"/><path d="M96 0h63v96h-63z" fill="#fbf7ea"/><path d="M96 0v96M117 0v96M138 0v96M96 32h63M96 64h63" stroke="#b98f63" stroke-width="2.500"/><rect y="96" width="159" height="58" fill="#b9b27a"/><path d="M0 124H159" stroke="#8f8a58" stroke-width="3"/>
        ${shadow(110, 128, 34, 5)}<rect x="78" y="78" width="64" height="48" rx="2" fill="${WHITE}"/><path d="M130 78h12v48h-12z" fill="#dcd2bd"/><path d="M76 74h68v7h-68z" fill="#a9794f"/><g fill="none" stroke="#c9634e" stroke-width="2"><circle cx="104" cy="103" r="10"/><path d="M104 93q-8 10 0 20M104 93q8 10 0 20"/></g><path d="M88 74V56M120 74V56" stroke="#5f6d73" stroke-width="3"/><path d="M88 56Q104 46 120 56" stroke="#c07a3e" stroke-width="2.600" fill="none"/><circle cx="88" cy="55" r="4" fill="#d9b553"/><circle cx="120" cy="55" r="4" fill="#d9b553"/><path d="M78 100H68V90h-5" stroke="#5f6d73" stroke-width="4" fill="none" stroke-linejoin="round"/>
        ${person(38, 134, 1.8, { top: '#4a5f78', bottom: '#7a6a55', hair: '#33302c', arm: arms('#4a5f78', [[-6, -21.5, -8.6, -13.5], [6, -21.5, 13, -24]]) })}<path d="M34 60q4 -7 8 0v4h-8z" fill="#33302c"/><path d="M33 91L38 99L43 91" stroke="${WHITE}" stroke-width="2.500" fill="none"/></g>
      <path d="M160 0V310M0 155H320" stroke="${WHITE}" stroke-width="4"/><circle cx="160" cy="80" r="11" fill="${WHITE}"/>${next(157, 80)}<circle cx="160" cy="236" r="11" fill="${WHITE}"/>${next(157, 236)}<circle cx="160" cy="155" r="13" fill="${WHITE}"/><path d="M166 149L154 161M154 152V161H163" stroke="#c97f3e" stroke-width="3" fill="none" ${st} stroke-linejoin="round"/>
      <rect y="310" width="320" height="30" fill="#b98f63"/>
      ${num(16, 17, 1)}${num(178, 17, 2)}${num(16, 173, 3)}${num(178, 173, 4)}
      ${tag(86, 140, 'こすった こはく', null, null, 12)}${tag(240, 140, 'いおうの たま', null, null, 12)}${tag(72, 294, 'でんきを ためる びん', null, null, 11.5)}${tag(240, 298, 'にほんの エレキテル', null, null, 12)}
      ${T(160, 330, '1600ねん → 1700ねんだい', 13.5, '#fffdf8', 'middle', 700)}`);
  }
})();
