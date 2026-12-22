// 場面の図 その1（2026-12-22、Opus 5.6 の見本6枚）。部品は figures-zz-0kit.js
(() => {
  const { INK, T, tag, num, arrow, person, add } = window.AHA_SCENE;
  // ---------- エレベーター ----------
  {
    const room = (x, y, w, c) => `<rect x="${x}" y="${y}" width="${w}" height="56" fill="${c}"/><rect x="${x}" y="${y + 50}" width="${w}" height="6" fill="#c9a27c"/>`;
    const lamp = (x, y) => `<path d="M${x} ${y}v7" stroke="#7d6f60" stroke-width="1.2"/><path d="M${x - 7} ${y + 13}Q${x} ${y + 1} ${x + 7} ${y + 13}Z" fill="#e5b844"/>`;
    const plant = (x, y) => `<path d="M${x} ${y - 9}C${x - 9} ${y - 14} ${x - 9} ${y - 22} ${x - 7} ${y - 24}C${x - 2} ${y - 21} ${x} ${y - 16} ${x} ${y - 9}C${x} ${y - 17} ${x + 3} ${y - 23} ${x + 8} ${y - 23}C${x + 10} ${y - 18} ${x + 7} ${y - 12} ${x} ${y - 9}Z" fill="#5f9f7f"/><path d="M${x - 6} ${y - 10}H${x + 6}L${x + 4.5} ${y}H${x - 4.5}Z" fill="#b0835a"/>`;
    const door = (x, y) => `<rect x="${x}" y="${y}" width="5" height="43" fill="#8fa3ad"/>`;
    add('elevator-basics', '320 296', 'かごはロープでつりさげられ、うえのモーターがロープをおくる。ロープのはんたいがわにはおもりがあり、かごがあがるとおもりはさがる', `
        <rect width="320" height="296" fill="#dcebee"/>
        <path d="M12 44q4 -12 16 -9q6 -12 19 -5q11 -3 13 8q6 1 5 6z" fill="#fffdf8"/>
        <rect y="262" width="320" height="34" fill="#c4b594"/>
        <path d="M100 20Q100 10 110 10H212Q222 10 222 20V78H100Z" fill="#efe3cc"/>
        <rect x="14" y="74" width="292" height="190" fill="#d9c4a2"/>
        <rect x="8" y="70" width="304" height="8" rx="3" fill="#b99b76"/>
        ${room(20, 82, 82, '#f8efdc')}${room(20, 143, 82, '#f3e6d6')}${room(20, 204, 82, '#f8efdc')}
        ${room(222, 82, 78, '#f3e6d6')}${room(222, 143, 78, '#f8efdc')}${room(222, 204, 78, '#f3e6d6')}
        <rect x="104" y="78" width="114" height="184" fill="#6f7f88"/><rect x="104" y="78" width="114" height="12" fill="#5d6c75"/>
        <path d="M110 78V262M181 78V262M212 78V262" stroke="#8d9ca4" stroke-width="2"/>
        ${door(99, 89)}${door(99, 150)}
        ${lamp(250, 143)}${lamp(48, 82)}
        ${plant(286, 254)}${plant(34, 132)}
        <rect x="236" y="228" width="30" height="5" rx="2" fill="#b0835a"/><path d="M240 233v21M262 233v21" stroke="#b0835a" stroke-width="3"/>
        <path d="M140 200V44M202 92V44" stroke="#2f3336" stroke-width="1.4"/><path d="M143 200V44M199 92V44" stroke="#2f3336" stroke-width="1.4"/><path d="M146 200V44M196 92V44" stroke="#2f3336" stroke-width="1.4"/>
        <path d="M150 74L160 42H182L192 74Z" fill="#8a7a69"/>
        <circle cx="171" cy="44" r="31" fill="#2f3336"/><circle cx="171" cy="44" r="28" fill="#b7bdbf"/><circle cx="171" cy="44" r="24" fill="#d5dadb"/>
        <circle cx="171" cy="44" r="13" fill="#c9634e"/><circle cx="168" cy="41" r="8" fill="#d98472"/><circle cx="171" cy="44" r="3.4" fill="#fffdf8"/>
        <path d="M153 41A18.5 18.5 0 0 1 184 31" stroke="#6b5a4c" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M191.500 38.500L189 26L179.500 34.500Z" fill="#6b5a4c"/>
        <rect x="186" y="92" width="26" height="54" rx="2.500" fill="#4a4f52"/>${[0, 1, 2, 3].map(i => `<rect x="189" y="${96 + i * 12}" width="20" height="9" rx="1.500" fill="#6b7276"/>`).join('')}
        ${arrow(199, 172, 180, 19, '#8fc0dc')}
        <path d="M134 204Q143 194 152 204Z" fill="#3a3f42"/>
        <rect x="112" y="202" width="66" height="55" rx="4" fill="#e09d62"/><rect x="116" y="207" width="58" height="46" rx="2" fill="#fbf1d9"/>
        <rect x="116" y="207" width="58" height="4" fill="#fff8d8"/><path d="M116 232H174" stroke="#d9c4a2" stroke-width="2"/><rect x="116" y="249" width="58" height="4" fill="#c9a27c"/>
        ${person(132, 251, 0.98, { top: '#6a98bd', bottom: '#5a5f70' })}${person(157, 251, 0.8, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}
        ${arrow(124, 160, 0, 25, '#f0b27a')}
        ${tag(268, 34, 'モーター', 183, 44)}
        ${tag(262, 112, 'おもり', 208, 118)}
        ${tag(56, 172, 'ロープ', 141, 179)}
        ${tag(58, 228, 'かご', 113, 229)}
        ${T(160, 283, 'かごが あがると、おもりは さがる', 13)}`);
  }

  // ---------- エスカレーター ----------
  {
    const W = 19.4, R = 11.2, X0 = 74, YL = 176, N = 9, YU = YL - N * R, X1 = X0 + N * W;
    const step = (x, y, c = '#dfe6e8', d = '#93a7b1') => `<path d="M${x + 0.6} ${y}h${W - 1.2}v3L${x + 5} ${y + R + 3.5}Q${x + 0.6} ${y + R + 2} ${x + 0.6} ${y + R - 2}Z" fill="${d}"/><rect x="${x + 0.3}" y="${y}" width="${W - 0.6}" height="3.400" rx="1" fill="${c}"/>`;
    let steps = '', back = '';
    for (let i = 0; i < N; i++) steps += step(X0 + i * W, YL - (i + 1) * R + R);
    steps = step(X0 - W, YL) + step(X0 - 2 * W, YL) + steps + step(X1, YU) + step(X1 + W, YU);
    const drop = 50;
    for (let i = 0; i < 10; i++) { const x = X0 + 4 + i * W, y = YL + drop - 4 - (i) * R; back += `<g transform="translate(${x + W} ${y}) rotate(180)" opacity=".8">${step(0, 0, '#a9b9c0', '#7b8e98')}</g>`; }
    const loop = `M${X0 - 22} ${YL + 9}H${X0 + 6}L${X1 + 6} ${YU + 10}H${X1 + 22}A14 14 0 0 1 ${X1 + 22} ${YU + 38}H${X1 + 14}L${X0 + 8} ${YL + 38}H${X0 - 22}A14 14 0 0 1 ${X0 - 22} ${YL + 10}Z`;
    const px = i => X0 + i * W + W / 2, py = i => YL - i * R;
    const rail = `M${X0 - 32} ${YL - 7}Q${X0 - 44} ${YL - 8} ${X0 - 42} ${YL - 16}Q${X0 - 40} ${YL - 21} ${X0 - 31} ${YL - 21}H${X0 - 6}Q${X0 + 2} ${YL - 21} ${X0 + 10} ${YL - 26}L${X1 - 8} ${YU - 17}Q${X1} ${YU - 21} ${X1 + 10} ${YU - 21}H${X1 + 30}Q${X1 + 40} ${YU - 21} ${X1 + 42} ${YU - 14}Q${X1 + 43} ${YU - 7} ${X1 + 32} ${YU - 7}`;
    add('escalator-basics', '320 260', 'だんはチェーンでわっかにつながり、うえのモーターでまわる。のりくちとおりくちではだんがたいらになり、うえまでいっただんは、うらがわをとおってもどる', `
        <rect width="320" height="260" fill="#f8efdc"/>
        <rect x="24" y="30" width="56" height="60" rx="4" fill="#dcebee"/><path d="M52 30V90M24 60H80" stroke="#fffdf8" stroke-width="3"/>
        <path d="M0 178H60L270 72H320V260H0Z" fill="#d6c09b"/><path d="M34 ${YL + 2}V232H92L288 119V${YU + 2}H${X1}L${X0} ${YL + 2}Z" fill="#4f5d65"/>
        <rect y="176" width="36" height="6" fill="#a98a63"/><rect x="284" y="${YU}" width="36" height="6" fill="#a98a63"/>
        ${back}
        <path d="${loop}" fill="none" stroke="#e5b844" stroke-width="3" stroke-dasharray="4 2.500"/>
        <circle cx="${X0 - 22}" cy="${YL + 24}" r="11" fill="#b7bdbf"/><circle cx="${X0 - 22}" cy="${YL + 24}" r="4" fill="#6f7f88"/>
        <circle cx="${X1 + 22}" cy="${YU + 24}" r="12" fill="#c9634e"/><circle cx="${X1 + 20}" cy="${YU + 22}" r="7" fill="#d98472"/><circle cx="${X1 + 22}" cy="${YU + 24}" r="3.200" fill="#fffdf8"/>
        <path d="${rail}L${X1} ${YU}L${X0} ${YL}Z" fill="#cde2e8" opacity=".75"/>
        ${steps}
        <path d="${rail}" fill="none" stroke="#3a3833" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>
        ${person(px(1), py(1), 1, { top: '#6a98bd', bottom: '#5a5f70' })}
        ${person(px(3) , py(3), 0.78, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}
        ${person(px(6), py(6), 1.04, { top: '#5f9f7f', bottom: '#8a7a69', hair: '#3f3a36' })}
        ${arrow(140, 74, 60, 24, '#e09d62', 8)}
        ${arrow(196, 187, 240, 24, '#e09d62', 8)}
        ${tag(44, 128, 'たいら', 46, 173)}
        ${tag(268, 26, 'たいら', 262, 73)}
        ${tag(282, 146, 'モーター', 270, 100, 11.5)}
        ${tag(218, 236, 'うらがわを とおって もどる')}
        ${tag(250, 192, 'チェーン', 236, 139)}`);
  }

  // ---------- くしゃみ ----------
  {
    // 右むきの子ども。原点は頭のまんなか
    const kid = (mode) => {
      const sn = mode === 'out';
      const skin = '#f3cfae', sh = '#e8b993', hair = '#6b4a35';
      return `
      <path d="M-34 78C-34 54 -20 44 -2 44S28 54 30 78Z" fill="${sn ? '#6a98bd' : '#6a98bd'}"/><path d="M-12 34H14V46Q2 56 -12 46Z" fill="${sh}"/>
      <g transform="rotate(${sn ? 10 : -12} 0 34)">
        <path d="M0 -42C24 -42 39 -27 39 -8C39 -3 41 0 44 5C47 10 45 14 40 14C38 15 38 17 38 20C37 33 24 42 4 42C-22 42 -42 26 -42 0C-42 -26 -22 -42 0 -42Z" fill="${skin}"/>
        ${sn ? `<path d="M39 17C32 15 25 19 25 26C25 33 30 36 34 33C37 29 39 24 39 17Z" fill="#8e3b30"/><path d="M27 31C29 28 33 28 35 31C32 35 29 35 27 31Z" fill="#e58f86"/>` : `<ellipse cx="33.500" cy="24" rx="3.600" ry="4.600" fill="#8e3b30"/>`}
        <circle cx="15" cy="17" r="7" fill="#eda9a0" opacity=".8"/>
        ${sn ? `<path d="M19 -2L28 2.500L19 7" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 -12L28 -8" stroke="${hair}" stroke-width="2.600" stroke-linecap="round"/>`
          : `<path d="M18 1Q23 -4 28 1" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M17 -9Q23 -14 29 -10" stroke="${hair}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`}
        <path d="M39 13.500q2.500 -2.500 4.500 -.5" stroke="${sh}" stroke-width="1.800" fill="none" stroke-linecap="round"/>
        <path d="M37 -16C30 -20 25 -24 22 -30C18 -22 8 -16 -4 -15C-4 -6 -8 -2 -10 4C-20 4 -18 22 -8 20C-10 30 -16 36 -24 35C-40 28 -47 14 -47 -4C-47 -32 -26 -49 2 -49C24 -49 37 -36 37 -16Z" fill="${hair}"/>
        <path d="M-34 -18C-28 -32 -16 -40 0 -41" stroke="#8a6449" stroke-width="3.500" fill="none" stroke-linecap="round"/>
        <ellipse cx="-11" cy="11" rx="6.500" ry="8.500" fill="${skin}"/><path d="M-13 7Q-8 8 -10 14" stroke="${sh}" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>`;
    };
    const dust = (x, y, r = 2.6) => `<path d="M${x - r} ${y}l${r * 0.8} ${-r}l${r * 1.2} ${r * 0.5}l${-r * 0.2} ${r * 1.2}l${-r} ${r * 0.4}z" fill="#8a7a69"/>`;
    add('sneeze-reflex', '320 224', 'はなに ほこりが はいって ムズムズ すると、「はっ はっ」と いきを すって、「ハクション！」と いきおいよく だす。ほこりが そとへ とんで いく', `
        <rect width="150" height="224" fill="#dcebee"/><path d="M150 0H320V224H150Z" fill="#f7d9b8"/>
        <path d="M209 134L332 40V206Z" fill="#fbead3"/><path d="M209 134L332 78V172Z" fill="#fffaf0"/>
        ${[[128, 92, 118, 86], [138, 112, 122, 108], [134, 134, 121, 124]].map(([a, b, c, d], i) => `<path d="M${a + 8} ${b}Q${a - 2} ${b - 5} ${[116, 113, 114][i]} ${[101, 108, 114][i]}" stroke="#6a98bd" stroke-width="2.800" fill="none" stroke-linecap="round"/>`).join('')}
        <path d="M107 109L117 101.500L118.500 114Z" fill="#6a98bd"/>
        ${dust(126, 84)}${dust(139, 101, 3)}${dust(129, 120, 2.4)}${dust(140, 142)}${dust(122, 98, 2)}
        <g transform="translate(62 116)">${kid('in')}</g>
        <g transform="translate(200 122) scale(.94)">${kid('out')}</g>
        ${[[-22, 34], [-9, 48], [3, 54], [15, 46], [27, 32]].map(([r, l]) => `<path transform="translate(247 140) rotate(${r})" d="M4 0H${l}" stroke="#e09d62" stroke-width="3.400" stroke-linecap="round"/>`).join('')}
        ${[[262, 116, 2.2], [283, 108, 3], [300, 124, 2.4], [308, 100, 2], [292, 150, 2.8], [274, 166, 2.2], [306, 170, 3], [311, 146, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8dbbd3"/>`).join('')}
        ${dust(276, 126, 3)}${dust(304, 134, 3)}${dust(296, 180, 2.6)}${dust(290, 92, 2.6)}
        ${T(75, 28, 'ムズムズ…', 14)}${T(75, 46, 'はっ はっ', 14)}
        ${T(236, 42, 'ハクション！', 23, '#b8503c', 'middle', 700)}
        ${tag(75, 206, 'いきを すう', null, null, 13)}${tag(235, 206, 'いきおいよく だす', null, null, 13)}`);
  }

  // ---------- ネコ ----------
  {
    const O = '#e0a066', D = '#c47f45', L = '#fbeedb', P = '#e59f9b';
    add('cat-basics', '320 256', 'すわった ネコが かたほうの まえあしを あげて いる。みみ・め・ひげ・した・つめ・にくきゅう・しっぽに しるしが ついて いる', `
        <rect width="320" height="256" fill="#dfe9dc"/><rect y="196" width="320" height="60" fill="#d8bd97"/><rect y="192" width="320" height="5" fill="#fffaf0"/>
        <ellipse cx="158" cy="230" rx="112" ry="17" fill="#c9634e"/><ellipse cx="158" cy="228" rx="98" ry="12.500" fill="#d98472"/>
        <path d="M124 216C96 222 74 208 74 178" fill="none" stroke="${O}" stroke-width="15" stroke-linecap="round"/>
        <path d="M74.500 188C74 184 74 181 74 178" fill="none" stroke="${D}" stroke-width="15" stroke-linecap="round"/>
        <path d="M158 104C126 112 112 160 108 196C105 218 114 230 134 231H184C204 230 212 216 208 194C204 160 190 112 158 104Z" fill="${O}"/>
        <path d="M112 176q14 1 18 7M109 194q13 0 18 6M203 172q-12 2 -16 8M208 192q-14 0 -18 6" stroke="${D}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M158 112C142 120 137 140 142 156C147 168 167 168 172 156C177 140 174 120 158 112Z" fill="${L}"/>
        <path d="M131 190V220M157 184V220" stroke="${D}" stroke-width="1.800" stroke-linecap="round"/>
        <ellipse cx="143" cy="223" rx="16" ry="9.500" fill="${L}"/><path d="M138 219v7M147 219v7" stroke="${D}" stroke-width="1.600" stroke-linecap="round"/>
        <ellipse cx="190" cy="224" rx="19" ry="9" fill="${L}"/><path d="M185 220v7M195 220v7" stroke="${D}" stroke-width="1.600" stroke-linecap="round"/>
        <path d="M190 172C206 166 219 150 224 130" stroke="${D}" stroke-width="25" stroke-linecap="round" fill="none"/><path d="M186 172C204 166 216 149 222 128" stroke="${O}" stroke-width="23" stroke-linecap="round" fill="none"/>
        ${[[-15, 7, -26], [-6, -1, -9], [6, -1, 9], [15, 7, 26]].map(([x, y, r]) => `<path transform="translate(${226 + x} ${94 + y}) rotate(${r})" d="M-2.600 0Q-1 -8 1.500 -10Q2.600 -5 2.600 0Z" fill="#fffdf8" stroke="#8a7a69" stroke-width="1"/>`).join('')}
        <path d="M206 114C202 104 208 97 214 98C216 90 224 90 226 94C229 90 237 90 238 98C245 98 250 105 246 114C245 128 236 134 226 134S207 128 206 114Z" fill="${L}"/>
        <path d="M216 119C216 112 221 109 226 109S236 112 236 119C236 126 231 126 226 126S216 126 216 119Z" fill="${P}"/>
        ${[[212, 107], [221, 101], [231, 101], [240, 107]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.600" ry="4.600" fill="${P}"/>`).join('')}
        <path d="M114 78C110 52 110 34 116 24C130 30 142 40 148 52Z" fill="${O}"/><path d="M202 78C206 52 206 34 200 24C186 30 174 40 168 52Z" fill="${O}"/>
        <path d="M119 62C117 48 117 40 120 34C128 39 135 45 139 52Z" fill="${P}"/><path d="M197 62C199 48 199 40 196 34C188 39 181 45 177 52Z" fill="${P}"/>
        <path d="M158 44C188 44 208 62 208 86C208 110 186 124 158 124S108 110 108 86C108 62 128 44 158 44Z" fill="${O}"/>
        <path d="M158 45V60M147 47L149 59M169 47L167 59" stroke="${D}" stroke-width="5" stroke-linecap="round"/><path d="M110 88h9M112 99l9 -2M206 88h-9M204 99l-9 -2" stroke="${D}" stroke-width="4" stroke-linecap="round"/>
        <path d="M158 88C150 90 138 94 137 104C137 115 148 120 158 120S179 115 179 104C178 94 166 90 158 88Z" fill="${L}"/>
        ${[136, 180].map(x => `<ellipse cx="${x}" cy="82" rx="10.500" ry="11" fill="#3a3833"/><ellipse cx="${x}" cy="82" rx="9" ry="9.600" fill="#c9c75a"/><ellipse cx="${x}" cy="82" rx="3.800" ry="8.400" fill="#2a2924"/><circle cx="${x + 3}" cy="77.500" r="2.400" fill="#fffdf8"/>`).join('')}
        <path d="M152 94H164Q163 100 158 101.500Q153 100 152 94Z" fill="#c9635e"/>
        <path d="M152.500 109.500C152 118 155 121 158 121S164 118 163.500 109.500Z" fill="#e58f86"/><path d="M158 111v5" stroke="#c9635e" stroke-width="1.200"/>
        <path d="M158 101V106Q153 112 146 108M158 106Q163 112 170 108" stroke="#5a4334" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M141 101L96 94M141 105L94 107M142 109L98 120M175 101L200 96M175 105L202 107M174 109L198 117" stroke="#fffdf8" stroke-width="1.800" stroke-linecap="round"/>
        ${tag(44, 34, 'みみ', 121, 42)}
        ${tag(40, 74, 'め', 128, 80)}
        ${tag(42, 114, 'ひげ', 100, 107)}
        ${tag(42, 152, 'した', 156, 117)}
        ${tag(34, 192, 'しっぽ', 72, 184)}
        ${tag(286, 70, 'つめ', 233, 86)}
        ${tag(272, 158, 'にくきゅう', 231, 120)}`);
  }

  // ---------- かみなり ----------
  {
    const bolt = (d, w) => `<path d="${d}" fill="none" stroke="#f7e08a" stroke-width="${w + 7}" stroke-linejoin="round" stroke-linecap="round" opacity=".28"/><path d="${d}" fill="none" stroke="#f7e08a" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fffdf0" stroke-width="${w * 0.4}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const ch = (x, y, plus) => `<circle cx="${x}" cy="${y}" r="7.500" fill="${plus ? '#c9634e' : '#4f7fa8'}"/><path d="M${x - 3.800} ${y}h7.600${plus ? `M${x} ${y - 3.800}v7.600` : ''}" stroke="#fffdf8" stroke-width="2" stroke-linecap="round"/>`;
    const house = (x, y, w, h, c) => `<path d="M${x} ${y}V${y - h}L${x + w / 2} ${y - h - w * 0.42}L${x + w} ${y - h}V${y}Z" fill="${c}"/><rect x="${x + w / 2 - 3.500}" y="${y - h + 3}" width="7" height="7" rx="1" fill="#f2cf6b"/>`;
    const w = '#fffdf8';
    add('thunder-basics', '320 270', 'かみなりは、くもの なかで わかれた プラスと マイナスの でんきが いっきに ながれる できごと。くもの なかで ながれる ものと、じめんに おちる ものが ある', `<defs><linearGradient id="n-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#37455c"/><stop offset="1" stop-color="#8a92a8"/></linearGradient><linearGradient id="n-cld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe3e8"/><stop offset=".6" stop-color="#a3acb9"/><stop offset="1" stop-color="#6b7688"/></linearGradient><radialGradient id="n-glo"><stop offset="0" stop-color="#f7e08a" stop-opacity=".42"/><stop offset="1" stop-color="#f7e08a" stop-opacity="0"/></radialGradient></defs>` + `
        <rect width="320" height="270" fill="url(#n-sky)"/>
        <path d="M0 74q14 -14 30 -4q16 -8 24 6H0Z" fill="#56637a"/><path d="M264 60q10 -12 26 -4q16 -8 30 2V66H264Z" fill="#56637a"/>
        <path d="M44 134C22 134 18 108 38 102C34 80 56 68 72 76C74 50 100 38 120 48C132 20 176 16 190 40C212 30 240 44 240 66C262 62 284 78 278 100C300 106 296 134 274 134Z" fill="url(#n-cld)"/>
        <path d="M72 76C82 78 88 84 90 92M120 48C132 52 138 60 139 68M240 66C230 68 224 74 222 82" stroke="#f3f5f7" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
        ${ch(108, 66, 1)}${ch(142, 46, 1)}${ch(174, 48, 1)}${ch(210, 60, 1)}
        ${ch(62, 118)}${ch(92, 120)}${ch(152, 120)}${ch(186, 118)}${ch(254, 117)}
        ${bolt('M196 70L206 82L198 87L214 98L207 101L222 107', 3.4)}
        <path d="M0 226Q60 204 124 216T250 212T320 218V270H0Z" fill="#46624f"/><path d="M0 240Q90 224 190 236T320 232V270H0Z" fill="#3a5443"/>
        <circle cx="121" cy="180" r="62" fill="url(#n-glo)"/>
        <path d="M118 236L123 192L128 236M119.500 224h7M120.500 212h5" stroke="#c9ced6" stroke-width="2" fill="none" stroke-linecap="round"/>
        ${bolt('M118 136L108 156L120 158L110 175L125 176L123 191', 4.6)}
        <path d="M120 158L136 168L133 178M108 156L96 166" stroke="#f7e08a" stroke-width="1.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        ${house(28, 238, 24, 15, '#6f5a55')}${house(58, 236, 20, 13, '#5e6a7c')}${house(168, 238, 22, 14, '#6f5a55')}${house(272, 236, 24, 16, '#5e6a7c')}
        ${[[14, 238], [212, 238], [224, 239], [258, 236]].map(([x, y]) => `<path d="M${x} ${y}V${y - 8}" stroke="#4a3f38" stroke-width="2.500"/><ellipse cx="${x}" cy="${y - 14}" rx="6.500" ry="9.500" fill="#547a62"/>`).join('')}
        ${T(228, 160, 'くもの なかで ながれる', 13, w)}<g class="lb"><path d="M222 147V114" stroke="${w}" stroke-width="1.300" opacity=".9"/></g>
        ${T(50, 180, 'じめんに', 13, w)}${T(50, 197, 'おちる', 13, w)}<g class="lb"><path d="M80 182H104" stroke="${w}" stroke-width="1.300" opacity=".9"/></g>
        <g class="lb">${ch(118, 254, 1)}${ch(186, 254)}</g>${T(130, 258.5, 'プラス', 12, w, 'start')}${T(198, 258.5, 'マイナス', 12, w, 'start')}`);
  }

  // ---------- 洗濯機 ----------
  {
    const shirt = (x, y, r, s, c, d) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-6 -11L-17 -5L-13 4L-8 2V13H8V2L13 4L17 -5L6 -11Q0 -6 -6 -11Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M-6 -11Q0 -5 6 -11" stroke="${d}" stroke-width="2" fill="none"/><path d="M-3 0V11" stroke="${d}" stroke-width="1.300" stroke-linecap="round"/></g>`;
    const sock = (x, y, r, c, d) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-4 -9H4V2L10 6Q12 11 6 11L-2 8Q-4 6 -4 2Z" fill="${c}"/><rect x="-4.500" y="-10" width="9" height="4" rx="1" fill="${d}"/></g>`;
    const machine = (x, id, inner, over = '') => `<g transform="translate(${x} 48)">
      <ellipse cx="46" cy="135" rx="46" ry="5" fill="#000" opacity=".12"/>
      <rect x="10" y="128" width="12" height="7" rx="2" fill="#5d6c75"/><rect x="70" y="128" width="12" height="7" rx="2" fill="#5d6c75"/>
      <path d="M8 0H84Q90 0 90 7V130H2V7Q2 0 8 0Z" fill="#fffdf8"/><path d="M80 0H84Q90 0 90 7V130H80Z" fill="#e6e6e0"/>
      <path d="M8 0H84Q90 0 90 7V15H2V7Q2 0 8 0Z" fill="#cfd9dc"/><circle cx="14" cy="8" r="3" fill="#c9634e"/><rect x="24" y="5.500" width="20" height="5" rx="2" fill="#5d6c75"/>
      <defs><clipPath id="${id}"><path d="M12 24H80V104Q80 118 66 118H26Q12 118 12 104Z"/></clipPath></defs>
      <path d="M8 22H84V104Q84 122 66 122H26Q8 122 8 104Z" fill="#8fa3ad"/>
      <g clip-path="url(#${id})"><rect x="12" y="24" width="68" height="94" fill="#eef3f3"/>${inner}</g>${over}</g>`;
    const fin = `<path d="M26 118Q30 108 46 108T66 118Z" fill="#6a98bd"/><path d="M34 112Q40 106 46 112Q52 106 58 112" stroke="#cde2e8" stroke-width="2" fill="none"/>`;
    const wave = (y, c) => `<path d="M12 ${y}q8.500 -5 17 0t17 0t17 0t17 0V118H12Z" fill="${c}"/>`;
    const bub = (l) => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf8" opacity=".92"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.35}" fill="#cde2e8"/>`).join('');
    const holes = [34, 46, 58, 70, 82, 94].map(y => `<circle cx="14.500" cy="${y}" r="1.500" fill="#8fa3ad"/><circle cx="77.500" cy="${y}" r="1.500" fill="#8fa3ad"/>`).join('');
    const cap = (cx, n, s) => `${num(cx - 26, 24, n)}${T(cx - 11, 29.5, s, 15, '', 'start')}`;
    add('washing-machine-basics', '320 236', 'せんたくきは、あらう、すすぐ、だっすいする、を じゅんばんに する。あらう ときは あわの みずで ふくを うごかし、すすぐ ときは きれいな みずで あわを ながし、だっすいでは はやく まわして みずを とばす', `
        <rect width="320" height="236" fill="#dcebee"/><rect y="176" width="320" height="60" fill="#e6d3b3"/><rect y="173" width="320" height="4" fill="#fffaf0"/>
        ${machine(8, 'n-w1', `${wave(52, '#a9cfe0')}${fin}${shirt(34, 76, -28, 0.95, '#c9634e', '#a84c39')}${sock(62, 66, 24, '#e5b844', '#c4972c')}${shirt(58, 94, 150, 0.7, '#5f9f7f', '#46806a')}
          ${bub([[18, 50, 6], [29, 46, 7.500], [42, 49, 6.500], [54, 45, 8], [67, 49, 6.500], [77, 47, 6], [23, 98, 3], [72, 80, 3.400], [48, 62, 2.600], [20, 66, 2.400]])}`,
          `<path d="M20 88C22 106 66 106 71 90" stroke="#fffdf8" stroke-width="3.200" fill="none" stroke-linecap="round"/><path d="M74 82L77 92L66.500 91Z" fill="#fffdf8"/>`)}
        ${machine(114, 'n-w2', `<path d="M40 20H52V60H40Z" fill="#8dc3dc"/><path d="M44 20V58" stroke="#dff0f6" stroke-width="2"/>${wave(56, '#bfe0ec')}${fin}${shirt(32, 82, 18, 0.95, '#c9634e', '#a84c39')}${sock(66, 78, -20, '#e5b844', '#c4972c')}${shirt(56, 98, 200, 0.7, '#5f9f7f', '#46806a')}
          <path d="M34 58q12 -7 24 0" stroke="#fffdf8" stroke-width="2.500" fill="none" stroke-linecap="round"/>${bub([[20, 56, 2.600], [73, 57, 2.200]])}`)}
        ${machine(220, 'n-w3', `${holes}${fin}${shirt(24, 82, 84, 0.86, '#c9634e', '#a84c39')}${sock(70, 62, 176, '#e5b844', '#c4972c')}${shirt(68, 92, -84, 0.66, '#5f9f7f', '#46806a')}
          ${[[23, 48, 90], [36, 58, 90], [21, 108, 90], [69, 42, -90], [58, 54, -90], [71, 78, -90], [42, 44, 90]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -5C3 -1 3.500 1 3.500 2.500A3.500 3.500 0 0 1 -3.500 2.500C-3.500 1 -3 -1 0 -5Z" fill="#6a98bd"/>`).join('')}`,
          `<path d="M22 34C28 26 62 26 69 34" stroke="#e09d62" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M74 40L64 38L72 29Z" fill="#e09d62"/>`)}
        ${[102.500, 208.500].map(x => `<path d="M${x} 104L${x + 7} 111L${x} 118Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>`).join('')}
        ${cap(48, '1', 'あらう')}${cap(154, '2', 'すすぐ')}${cap(256, '3', 'だっすい')}
        ${[['あわの みずで', 'うごかす', 54], ['きれいな みずで', 'あわを ながす', 160], ['はやく まわして', 'みずを とばす', 266]].map(([a, b, x]) => T(x, 206, a, 12) + T(x, 223, b, 12)).join('')}`);
  }
})();
