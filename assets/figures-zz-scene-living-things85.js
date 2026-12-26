// 場面の図：いきもの85（クモの ことば、ネコの きほん、ネコの めが ひかる わけ）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const g = (x, y, s, body, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${body}</g>`;
  const ln = (d, c, w = 2, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const f1 = n => +n.toFixed(1);

  // ---------- クモ（うえから みた ところ。あたまが した） ----------
  const spider = (k, face = true) => {
    const C = { gold: ['#e0b54a', '#c4922f', '#4a433c', '#e0b54a'], joro: ['#e8c34c', '#cfa234', '#3f3a36', '#e0b54a'], kogane: ['#35322e', '#252320', '#3f3a36', '#8a7a52'], wolf: ['#9a7350', '#7a5638', '#6b4a32', '#b08a62'] }[k];
    const L = ['M7 4L30 16L38 42', 'M9 -1L36 0L52 18', 'M9 -6L36 -18L52 -8', 'M6 -10L26 -34L38 -52'];
    const legs = L.map(d => ln(d, C[2], k === 'wolf' ? 6 : 4.4) + ln(d, C[3], k === 'wolf' ? 2 : 2.6, k === 'wolf' ? 'opacity=".6"' : 'stroke-dasharray="4 9"')).join('');
    const ab = {
      gold: `<ellipse cy="-28" rx="15" ry="19" fill="${C[0]}"/>${ln('M-12 -39Q0 -35 12 -39M-14 -29Q0 -24 14 -29M-12 -18Q0 -13 12 -18', '#3f3a36', 4)}`,
      joro: `<ellipse cy="-34" rx="12.500" ry="26" fill="${C[0]}"/><path d="M3 -59.500C16 -54 16 -14 3 -8.500C9 -20 9 -48 3 -59.500Z" fill="${C[1]}"/>${ln('M-9 -50Q0 -47 9 -50M-11.500 -39Q0 -35 11.500 -39M-11.500 -28Q0 -24 11.500 -28M-9.500 -17Q0 -14 9.500 -17', '#6a98bd', 4)}`,
      kogane: `<path d="M0 -58C17 -58 23 -42 20 -27C17 -14 8 -8 0 -8S-17 -14 -20 -27C-23 -42 -17 -58 0 -58Z" fill="${C[0]}"/>${ln('M-15.500 -47Q0 -43 15.500 -47M-18.500 -34Q0 -29 18.500 -34M-15 -20Q0 -15 15 -20', '#e5b844', 6)}`,
      wolf: `<ellipse cy="-28" rx="15" ry="20" fill="${C[0]}"/><path d="M4 -47C20 -42 19 -12 4 -8.500C10 -20 10 -36 4 -47Z" fill="${C[1]}"/>${ln('M-7 -38L0 -34L7 -38M-8 -29L0 -25L8 -29M-6 -20L0 -16L6 -20', C[1], 3)}`,
    }[k];
    return `${legs}<g transform="scale(-1 1)">${legs}</g>${ab}<circle r="11.500" fill="${k === 'wolf' ? '#7a5638' : '#6b625a'}"/><path d="M-5 9v5M5 9v5" stroke="${C[2]}" stroke-width="3.400" stroke-linecap="round"/>${face ? `<circle cx="-4" cy="3" r="3.600" fill="${WHITE}"/><circle cx="4" cy="3" r="3.600" fill="${WHITE}"/><circle cx="-3.600" cy="3.600" r="1.900" fill="${INK}"/><circle cx="3.600" cy="3.600" r="1.900" fill="${INK}"/>` : ''}`;
  };
  // まるい あみ
  const web = (x, y, R, c = WHITE, w = 1.3) => {
    const p = (r, i) => { const a = (i * 30 + 8) * Math.PI / 180; return `${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}`; };
    let d = ''; for (let i = 0; i < 12; i++) d += `M${x} ${y}L${p(R * 1.12, i)}`;
    for (const r of [0.3, 0.48, 0.66, 0.84, 1]) d += `M${[...Array(12)].map((_, i) => p(R * r, i)).join('L')}Z`;
    return ln(d, c, w, 'opacity=".85"');
  };

  // アラクネ
  add('swd-arachne', '320 236', 'ギリシャしんわの アラクネは、めがみ アテナに はたおりの しょうぶを いどんで クモに かえられた。クモがたるいの アラクニドは この なまえから', `
    ${bg(236, '#ecd9b8')}<rect x="206" width="114" height="236" fill="#7ba79a"/><rect y="176" width="206" height="60" fill="#c9a77a"/><path d="M206 184Q262 174 320 184V236H206Z" fill="#6a9689"/>
    <rect x="190" y="26" width="20" height="150" fill="#f7efdf"/><path d="M203 26h7v150h-7z" fill="#dccbad"/><path d="M196 30V172" stroke="#dccbad" stroke-width="2"/><rect x="184" y="16" width="32" height="11" rx="2" fill="#f7efdf"/><rect x="184" y="174" width="32" height="9" rx="2" fill="#dccbad"/>
    <rect x="20" y="42" width="7" height="140" fill="#8a6449"/><rect x="117" y="42" width="7" height="140" fill="#75533b"/><rect x="14" y="42" width="116" height="8" rx="3" fill="#a87b57"/>
    ${ln([...Array(14)].map((_, i) => `M${33 + i * 6} 50V152`).join(''), '#fbf3e0', 2)}
    <rect x="30" y="50" width="84" height="46" fill="#8f83bf"/><path d="M30 60h84M30 88h84" stroke="#e5b844" stroke-width="3"/><path d="M34 80l7 -12l7 12l7 -12l7 12l7 -12l7 12l7 -12l7 12l7 -12l7 12" stroke="#fbf3e0" stroke-width="2.400" fill="none"/>
    ${[...Array(7)].map((_, i) => `<rect x="${36 + i * 12}" y="150" width="6" height="10" rx="2" fill="#b0835a"/>`).join('')}
    ${shadow(68, 210, 22)}${shadow(154, 210, 24)}
    ${g(68, 210, 1.9, `<path d="M-6 -20H6L9 -2H-9Z" fill="#7568a8"/>` + person(0, 0, 1, { legs: false, long: true, hair: '#5a4334', top: '#8f83bf', arm: ln('M-6 -21L-12 -29M6 -21L12 -31', '#8f83bf', 3.6) + '<circle cx="-12.500" cy="-30.500" r="1.800" fill="#f3cfae"/><circle cx="12.500" cy="-32.500" r="1.800" fill="#f3cfae"/>' }))}
    ${g(154, 210, 2.1, `<path d="M-6 -20H6L9.500 -2H-9.500Z" fill="#e3ded0"/><path d="M12 -42V-1" stroke="#a87b57" stroke-width="1.400"/><path d="M12 -48L14 -41H10Z" fill="#b7bdbf"/>` + person(0, 0, 1, { legs: false, long: true, hair: '#a8733f', top: '#fbf6ea' }) + '<path d="M-9 -32C-9 -43 9 -43 9 -32C5 -36 -5 -36 -9 -32Z" fill="#e5b844"/><path d="M-7 -40Q0 -50 8 -39Q0 -43 -7 -40Z" fill="#c9634e"/>')}
    ${web(262, 100, 44)}${g(262, 104, 0.72, spider('gold'))}${arrow(220, 158, 90, 24, '#e09d62', 9)}
    ${tag(74, 22, 'はたおりの めいじん')}${tag(56, 222, 'アラクネ')}${tag(152, 222, 'アテナ')}${tag(262, 222, 'アラクネ → クモ', null, null, 11.5)}`);

  // ターラント
  {
    const P = (a, X = 12, Y = 26) => 'M' + a.map(([o, l]) => `${f1(X + (o - 6.5) * 12.6)} ${f1(Y + (47 - l) * 17)}`).join('L') + 'Z';
    const it = P([[7.5, 43.8], [8.2, 44], [8.9, 44.4], [9.8, 44.1], [10.3, 43.5], [10.6, 42.9], [11.1, 42.4], [12.2, 41.8], [13, 41.2], [14, 40.8], [14.5, 40.6], [15, 40.2], [15.6, 40], [15.9, 39.3], [16.1, 38.8], [15.7, 37.95], [16.1, 37.95], [16.6, 38.4], [17.1, 39], [16.6, 39.7], [16.8, 40.3], [17.2, 40.5], [17.9, 40.25], [18.35, 39.8], [18.5, 40.15], [18, 40.65], [16.9, 41.1], [15.9, 41.6], [16.1, 41.9], [15.2, 41.9], [14.2, 42.5], [13.6, 43.5], [12.5, 44.1], [12.3, 45.2], [13.7, 45.7], [13.5, 46.5], [12.2, 47], [10.5, 46.7], [9, 46], [8, 46.2], [7, 45.8], [6.8, 45], [7.1, 44.2]]);
    const isl = P([[12.5, 38], [13.3, 38.2], [15.5, 38.25], [15.1, 37.4], [15.1, 36.7], [14.3, 37], [12.9, 37.6]]) + P([[8.3, 40.9], [9.2, 41.2], [9.7, 40.6], [9.6, 39.2], [9, 39], [8.4, 39], [8.5, 40]]);
    const land = c => `<path d="${it}${isl}" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
    add('swd-tarantula', '320 240', 'タランチュラは みなみイタリアの みなとまち ターラントから きた なまえ。おどりの タランテラも まちの なまえから と かんがえる ほうが たしかそう', `
      ${bg(240, '#9cc6d6')}${ln('M20 222q6 -5 12 0t12 0M128 34q6 -5 12 0t12 0M26 128q-6 -4 -12 0M134 216q6 -5 12 0t12 0M136 64q6 -5 12 0t12 0', '#c4e0e8', 2.4)}
      <g transform="translate(3 4)">${land('#6f9fb2')}</g>${land('#8fbf8a')}<path d="M66 82L88 104L108 122L126 146L128 168" fill="none" stroke="#74a673" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M192 0H320V240H192Q178 180 190 120T192 0Z" fill="#ecd3a6"/><path d="M190 126Q250 118 320 126V132H190Z" fill="#dcbd88"/>
      ${ln('M152 130Q172 92 206 70', '#c9634e', 3.4, 'stroke-dasharray="1 6"')}${ln('M152 142Q176 176 214 182', '#c9634e', 3.4, 'stroke-dasharray="1 6"')}${next(208, 68, '#c9634e')}${next(217, 183, '#c9634e')}
      <circle cx="146.800" cy="136.500" r="7" fill="${WHITE}"/><circle cx="146.800" cy="136.500" r="4.600" fill="#c9634e"/>
      ${shadow(264, 86, 40, 6)}${g(264, 60, 0.78, spider('wolf'))}
      ${shadow(262, 211, 26)}${g(262, 210, 1.55, `<path d="M-7 -15H7L15 -5Q0 1 -15 -5Z" fill="#c9634e"/><path d="M-15 -5Q0 1 15 -5L14 -8Q0 -3 -14 -8Z" fill="#e5b844"/>` + ln('M-4 -4L-6 1M4 -4L9 -1', '#f3cfae', 3) + person(0, 0, 1, { legs: false, long: true, hair: '#4a3830', top: '#fbf6ea', arm: ln('M-6 -21L-14 -33M6 -21L14 -34', '#fbf6ea', 3.4) + '<circle cx="-14.500" cy="-34" r="1.800" fill="#f3cfae"/><circle cx="15.500" cy="-37" r="5" fill="#e5b844"/><circle cx="15.500" cy="-37" r="3.400" fill="#f7efdf"/>', mouth: 'M-2 -28Q0 -25 2 -28' }))}
      ${T(62, 58, 'イタリア', 13)}${tag(143, 213, 'ターラント', 146.8, 136.5, 11.5)}${tag(262, 110, 'タランチュラ')}${tag(248, 227, 'タランテラ（おどり）', null, null, 11.5)}`);
  }

  // ウェブの なまえ
  {
    const N = [[44, 66], [118, 50], [196, 74], [276, 54], [72, 134], [160, 118], [244, 138], [118, 180], [202, 182]];
    const E = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 5], [5, 6], [2, 6], [4, 7], [7, 8], [8, 6], [0, 5], [5, 8]];
    const pc = ['#c9634e', '#5f9f7f', '#e5b844'];
    add('swd-www', '320 236', 'インターネットの ウェブ（World Wide Web）と いう なまえは 1990ねん10がつに えらばれた。どこからでも つながる かたちが すうがくの グラフ、つまり あみの め だから', `
      ${bg(236, '#3f5876')}<circle cx="160" cy="122" r="112" fill="#4f7fa8"/><path d="M160 10A112 112 0 0 1 160 234A150 150 0 0 0 160 10Z" fill="#456f95"/>
      <path d="M78 66Q96 36 128 32Q142 48 126 62Q134 78 112 88Q100 110 90 96Q74 92 78 66ZM112 122Q138 116 142 140Q134 170 122 192Q108 176 112 122ZM180 40Q220 34 246 72Q254 96 228 98Q204 92 184 72ZM196 118Q222 110 232 128Q226 158 208 168Q194 146 196 118Z" fill="#6fa587" opacity=".75"/>
      ${ln(E.map(([a, b]) => `M${N[a]}L${N[b]}`).join('').replace(/,/g, ' '), '#f2dfa0', 2.6)}
      ${N.map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M-8 11H8L11 18H-11Z" fill="#bdae92"/><rect x="-17" y="-15" width="34" height="28" rx="4" fill="#ece0c8"/><path d="M13 -15q4 0 4 4V9q0 4 -4 4Z" fill="#d3c3a4"/><rect x="-13" y="-11" width="25" height="19" rx="2" fill="${WHITE}"/><rect x="-10" y="-8" width="8" height="7" fill="${pc[i % 3]}"/><path d="M1 -6.500H9M1 -2.500H7M-10 3H9" stroke="#8fa3ad" stroke-width="1.800"/></g>`).join('')}
      ${tag(160, 18, '1990ねん 10がつ')}${tag(160, 217, 'あみの め（グラフ）だから')}`);
  }

  // ジョロウグモと コガネグモ
  add('swd-look', '320 240', 'こうえんや ずかんで、ジョロウグモと コガネグモの からだの いろと もようを くらべ、なまえの もとと てらしあわせる', `
    ${bg(240, '#a5c9b0')}${tree(26, 186, 2.4, '#7db08d')}${tree(294, 186, 2.4, '#7db08d')}<path d="M0 178Q160 164 320 178V240H0Z" fill="#8bb07a"/><path d="M0 206Q160 194 320 206V240H0Z" fill="#7da06c"/>
    <path d="M10 0L14 210M160 0V196M310 0L306 210" stroke="#7a5a43" stroke-width="8" stroke-linecap="round"/>
    ${web(82, 88, 60)}${web(238, 88, 60)}${g(82, 100, 0.98, spider('joro'))}${g(238, 102, 0.98, spider('kogane'))}
    ${shadow(160, 212, 26)}${person(160, 211, 1.6, { top: '#c9634e', bottom: '#4f6f8c', arm: ln('M-6 -21L-8 -15M6 -21L8 -15', '#c9634e', 3.6) + '<path d="M-13 -20L0 -17V-8L-13 -11ZM13 -20L0 -17V-8L13 -11Z" fill="#fbf3e0"/><path d="M0 -17V-8L13 -11V-20Z" fill="#e6d9bd"/><path d="M-9 -17v4M9 -17v4" stroke="#c4922f" stroke-width="3"/>' })}
    ${tag(74, 172, 'ジョロウグモ')}${tag(248, 172, 'コガネグモ')}${tag(160, 226, 'どっちが こがねいろ？', null, null, 13)}`);

  // あさグモ
  add('swd-look-asa', '320 226', 'あさ、まどの そとや うえこみで クモを みかけたら、それが いいつたえの「あさグモ」。みる だけで つかまえない', `
    ${room(226, 184, '#f0dcc4', '#c9a07a')}<rect x="118" y="18" width="184" height="142" rx="4" fill="${WHITE}"/><rect x="126" y="26" width="168" height="126" fill="#bfe0ea"/><path d="M126 96Q200 74 294 92V152H126Z" fill="#f7dfa8" opacity=".7"/>
    ${sun(266, 58, 14)}${cloud(156, 50, 0.7)}<path d="M126 152V134Q134 118 150 126Q160 112 178 124Q192 112 208 124Q226 112 240 126Q258 114 270 128Q288 120 294 136V152Z" fill="#5f9f7f"/><path d="M126 152V146Q140 134 156 144Q176 132 196 144Q220 132 240 144Q266 134 294 146V152Z" fill="#4d8a6c"/>
    ${web(200, 82, 40, '#fffdf8', 1.5)}${g(200, 88, 0.62, spider('gold'))}
    <rect x="112" y="156" width="196" height="9" rx="3" fill="#e3cfae"/><path d="M104 14Q118 80 100 150H92V14ZM300 14Q296 80 312 150H320V14Z" fill="#e59f7a"/><rect x="86" y="9" width="234" height="6" rx="3" fill="#a87b57"/>
    ${shadow(54, 214, 26)}${person(54, 213, 2.3, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35', mouth: 'M-2 -28Q0 -25 2 -28' })}
    ${ln('M78 128L158 98', '#c9634e', 2, 'stroke-dasharray="2 5"')}
    ${tag(192, 202, 'あさグモ みつけた', null, null, 13)}${tag(48, 74, 'みる だけ')}`);

  // ---------- ネコの ぶひん ----------
  const OR = { a: '#e0a066', d: '#c47f45', l: '#fbeedb', p: '#e59f9b', e: '#c9c75a', n: '#c9635e', w: '#fffdf8', s: 1 };
  const WILD = { ...OR, a: '#c9b08a', d: '#8f7550', l: '#efe2c8', p: '#c99a86' };
  const CAL = { a: '#fbf6ec', d: '#ddd3c2', l: '#fffdf8', p: '#e3a3aa', e: '#b9cf7a', n: '#d98a8a', w: '#9a8f86', c1: '#d2995a', c2: '#4a433f' };
  const CNI = { a: '#9da1c4', d: '#7f83a8', l: '#b0b4d2', p: '#83698c', e: '#6f7696', n: '#a87c94', w: '#c9cce0', c1: '#8f6f72', c2: '#2c2d48' };
  const CDK = { a: '#5c638a', d: '#4b5277', l: '#69709a', p: '#544d70', e: '#3f466a', n: '#665a7e', w: '#8088ac', c1: '#56506c', c2: '#262a45' };
  // しょうめんの かお。まんなかが (0,0)、はば 100
  const head = (c, eye = 'slit', wh = true) => `<path d="M-44 -6C-48 -32 -48 -50 -42 -60C-28 -54 -16 -44 -10 -32Z" fill="${c.c1 || c.a}"/><path d="M44 -6C48 -32 48 -50 42 -60C28 -54 16 -44 10 -32Z" fill="${c.c2 || c.a}"/><path d="M-39 -22C-41 -36 -41 -44 -38 -50C-30 -45 -23 -39 -19 -32ZM39 -22C41 -36 41 -44 38 -50C30 -45 23 -39 19 -32Z" fill="${c.p}"/>
    <path d="M0 -40C30 -40 50 -22 50 2C50 26 28 40 0 40S-50 26 -50 2C-50 -22 -30 -40 0 -40Z" fill="${c.a}"/>${c.s ? ln('M0 -37V-24M-11 -36L-9 -25M11 -36L9 -25', c.d, 5) + ln('M-46 4h7M-44 15l7 -2M46 4h-7M44 15l-7 -2', c.d, 4) : `<path d="M0 -40C-30 -40 -50 -22 -50 2C-36 0 -20 -12 0 -40Z" fill="${c.c1}"/><path d="M0 -40C30 -40 50 -22 50 2C36 0 20 -12 0 -40Z" fill="${c.c2}"/>`}
    <path d="M0 4C-8 6 -20 10 -21 20C-21 31 -10 36 0 36S21 31 21 20C20 10 8 6 0 4Z" fill="${c.l}"/>
    ${[-22, 22].map(x => eye === 'glow' ? `<circle cx="${x}" cy="-2" r="18" fill="#8fe08a" opacity=".28"/><circle cx="${x}" cy="-2" r="11" fill="#8fe08a"/><circle cx="${x}" cy="-2" r="5.500" fill="#e9ffd8"/>` : `<ellipse cx="${x}" cy="-2" rx="10.500" ry="11" fill="${eye === 'dark' ? '#2a2f4c' : INK}"/><ellipse cx="${x}" cy="-2" rx="9" ry="9.600" fill="${c.e}"/><ellipse cx="${x}" cy="-2" rx="${{ slit: 2, dark: 6.500, round: 7.600, mid: 4 }[eye]}" ry="8.400" fill="${eye === 'dark' ? '#23283f' : '#2a2924'}"/>${eye === 'dark' ? '' : `<circle cx="${x + 3}" cy="-6.500" r="2.300" fill="${WHITE}"/>`}`).join('')}
    <path d="M-6 10H6Q5 16 0 17.500Q-5 16 -6 10Z" fill="${c.n}"/>${ln('M0 17V22Q-5 28 -12 24M0 22Q5 28 12 24', c.c2 && c !== CAL ? c.c2 : '#5a4334', 2)}${wh ? ln('M-17 17L-62 10M-17 21L-64 23M-16 25L-60 36M17 17L62 10M17 21L64 23M16 25L60 36', c.w, 1.8) : ''}`;
  // しょうめんで すわる ネコ。かおの まんなかが (0,0)、あしの さきが y=148
  const sit = (c, eye = 'slit') => `${ln('M34 134C62 140 82 126 80 98', c.c2 || c.a, 14)}${ln('M80 104L80 98', c.s ? c.d : c.a, 14)}<path d="M0 20C-32 28 -44 76 -48 112C-51 134 -42 146 -24 147H24C42 146 51 134 48 112C44 76 32 28 0 20Z" fill="${c.a}"/>${c.s ? ln('M-44 92q14 1 18 7M-47 110q13 0 18 6M44 92q-14 1 -18 7M47 110q-13 0 -18 6', c.d, 5) : `<path d="M34 58C46 80 50 100 49 122C40 126 28 112 26 92C25 76 28 64 34 58Z" fill="${c.c1}"/><path d="M-33 60C-42 76 -46 94 -48 110C-38 112 -28 100 -27 84C-27 72 -29 64 -33 60Z" fill="${c.c2}"/>`}<path d="M0 28C-16 36 -21 56 -16 72C-11 84 11 84 16 72C21 56 16 36 0 28Z" fill="${c.l}"/>${ln('M0 100V138', c.d, 2)}<ellipse cx="-14" cy="140" rx="15" ry="8.500" fill="${c.l}"/><ellipse cx="14" cy="140" rx="15" ry="8.500" fill="${c.l}"/>${ln('M-19 138v6M-10 138v6M10 138v6M19 138v6', c.d, 1.6)}${head(c, eye)}`;
  // よこがお（みぎむき）。はなの さきが (33,1)
  const prof = (c, pu = 1.6, more = '') => `<path d="M2 -20L15 -38L19 -13Z" fill="${c.d}"/><path d="M-20 4C-22 -14 -8 -24 4 -22C14 -21 20 -12 23 -6C29 -4 33 0 32 5C30 11 24 13 18 14C10 20 -4 22 -12 18C-18 14 -20 10 -20 4Z" fill="${c.a}"/><path d="M23 -5C29 -4 33 0 32 5C30 11 24 13 18 14C11 11 14 0 23 -5Z" fill="${c.l}"/><path d="M-13 -15L-10 -40L8 -21Z" fill="${c.a}"/><path d="M-8 -20L-7 -32L3 -22Z" fill="${c.p}"/>${c.s ? ln('M-18 2l8 2M-16 10l7 0', c.d, 3) : ''}${pu ? `<ellipse cx="13" cy="-6" rx="4.600" ry="5.200" fill="${c.e}" stroke="${INK}" stroke-width="1.200"/><ellipse cx="14" cy="-6" rx="${pu}" ry="4.200" fill="${INK}"/>` : ''}<path d="M27 -3.500Q34 -3.500 33.500 1Q31 4 28 2Z" fill="${c.n}"/>${more}${ln('M30 6Q26 10 20 8', '#5a4334', 1.5)}${ln('M22 6L4 9M22 8L6 15', c.w, 1.3)}`;
  // よこむきの からだ（みぎむき）。あしもとが y=0
  const leg = (x, c, l) => `<path d="M${x - 10} -48H${x + 10}L${x + 5} -8Q${x + 13} -7 ${x + 12} 0H${x - 6}L${x - 5} -20Z" fill="${c}"/><path d="M${x - 5.6} -7H${x + 6}Q${x + 13} -6 ${x + 12} 0H${x - 6}Z" fill="${l}"/>`;
  const hind = (x, c, l) => `<path d="M${x - 16} -58C${x + 14} -64 ${x + 16} -42 ${x + 4} -28L${x - 2} -8Q${x + 7} -7 ${x + 7} 0H${x - 12}L${x - 12} -20C${x - 18} -32 ${x - 21} -44 ${x - 16} -58Z" fill="${c}"/><path d="M${x - 12} -7H${x - 1}Q${x + 7} -6 ${x + 7} 0H${x - 12}Z" fill="${l}"/>`;
  const trunk = c => `<path d="M-68 -56C-68 -78 -46 -80 -20 -77C10 -74 34 -86 50 -78C62 -70 60 -46 50 -38C30 -30 -20 -28 -42 -31C-60 -32 -70 -42 -68 -56Z" fill="${c.a}"/><path d="M-50 -34C-20 -46 20 -46 53 -44C46 -34 30 -32 0 -30C-24 -29 -40 -30 -50 -34Z" fill="${c.l}"/>${ln('M-26 -76L-24 -62M-8 -75L-7 -61M10 -76L10 -62', c.d, 5)}`;
  const walk = c => `${ln('M-62 -64C-86 -62 -94 -82 -84 -100', c.a, 10)}${ln('M-87 -94L-84 -100', c.d, 10)}${hind(-34, c.d, c.d)}${leg(26, c.d, c.d)}${trunk(c)}${hind(-52, c.a, c.l)}${leg(44, c.a, c.l)}${g(66, -84, 1, prof(c))}`;
  // あしの うら
  const paw = `<path d="M-32 6C-36 -8 -28 -18 -20 -16C-18 -27 -6 -27 -3 -21C0 -27 4 -27 6 -21C10 -27 20 -26 22 -15C30 -16 36 -6 32 8C32 28 20 36 0 36S-32 26 -32 6Z" fill="#e0a066"/><path d="M22 -15C30 -16 36 -6 32 8C32 28 20 36 0 36C18 30 26 16 22 -15Z" fill="#c47f45"/><path d="M-15 16C-15 6 -8 2 0 2S15 6 15 16C16 27 7 26 0 25C-7 26 -16 27 -15 16Z" fill="#e59f9b"/><path d="M-10 12Q-6 6 2 6" stroke="#f3bdb6" stroke-width="3" fill="none" stroke-linecap="round"/>${[[-22, -2], [-9, -11], [9, -11], [22, -2]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5.400" ry="7" fill="#e59f9b"/>`).join('')}`;

  // なかま
  add('ctb-family', '320 246', 'ネコの なかま。いえの ネコの もとは リビアヤマネコ。ライオンや トラも おなじ ネコの なかま', `
    ${bg(246, '#f3dcae')}<path d="M100 112Q150 92 210 104T320 92V246H100Z" fill="#dfc286"/><path d="M0 96H100V246H0Z" fill="#b9cfae"/><path d="M0 176Q160 160 320 176V246H0Z" fill="#cfae74"/><path d="M0 176Q50 168 100 170V246H0Z" fill="#9cba84"/>
    <path d="M-10 82L48 38L106 82Z" fill="#c9634e"/><path d="M48 38L106 82H94L44 42Z" fill="#a84d3b"/><rect x="4" y="82" width="88" height="96" fill="#f7ead2"/><rect x="28" y="96" width="44" height="82" fill="#a87b57"/>
    ${ln('M118 178q-4 -14 -10 -20M118 178q0 -16 2 -24M118 178q4 -12 10 -16M196 176q-3 -12 -8 -16M196 176q2 -14 6 -20', '#a8894f', 2.6)}
    ${shadow(48, 193, 38)}${g(48, 102, 0.6, sit(OR))}${shadow(154, 193, 38)}${g(154, 102, 0.6, sit(WILD))}${arrow(87, 146, -90, 20, '#c9634e', 8)}
    <path d="M236 124Q234 84 262 84T290 124Z" fill="#cf9f58"/><path d="M206 114Q236 98 262 103T320 98V180H206Z" fill="#c9a766"/>
    <circle cx="262" cy="62" r="36" fill="#8f5f34"/><circle cx="262" cy="62" r="31" fill="#a8733f"/>${[...Array(12)].map((_, i) => `<circle cx="${f1(262 + 33 * Math.cos(i * 0.5236))}" cy="${f1(62 + 33 * Math.sin(i * 0.5236))}" r="7.500" fill="${i % 2 ? '#8f5f34' : '#a8733f'}"/>`).join('')}
    <circle cx="243" cy="42" r="7" fill="#dcae62"/><circle cx="281" cy="42" r="7" fill="#dcae62"/><ellipse cx="262" cy="63" rx="23" ry="24" fill="#e3b96e"/><path d="M262 60C254 62 250 70 252 78Q262 88 272 78C274 70 270 62 262 60Z" fill="#fbeedb"/><path d="M257 67H267L262 73Z" fill="#7a4a3a"/>${ln('M262 73v3Q258 80 254 77M262 76Q266 80 270 77', '#5a4334', 1.5)}<circle cx="252" cy="58" r="2.700" fill="${INK}"/><circle cx="272" cy="58" r="2.700" fill="${INK}"/>
    <path d="M226 198Q228 160 262 160T300 198Z" fill="#d98a3f"/>${ln('M234 172l9 6M230 183l10 4M291 172l-9 6M296 183l-10 4', '#3a3833', 3.4)}<path d="M206 198L210 182L214 194L220 178L225 194L232 184L238 194L246 182L252 195L260 184L266 195L274 183L280 194L288 180L294 194L302 182L308 194L314 180L320 194V200H206Z" fill="#a8894f"/>
    <circle cx="240" cy="126" r="8" fill="#d98a3f"/><circle cx="284" cy="126" r="8" fill="#d98a3f"/><circle cx="240" cy="127" r="4" fill="#3a3833"/><circle cx="284" cy="127" r="4" fill="#3a3833"/><ellipse cx="262" cy="146" rx="29" ry="27" fill="#e39a4a"/><path d="M262 144C252 146 246 154 248 164Q262 178 276 164C278 154 272 146 262 144ZM243 137q6 -8 12 -2l-2 6zM281 137q-6 -8 -12 -2l2 6z" fill="#fbf6ec"/>${ln('M262 121v9M253 122l2 7M271 122l-2 7M234 142l8 2M234 152l8 0M237 161l8 -3M290 142l-8 2M290 152l-8 0M287 161l-8 -3', '#3a3833', 3.4)}<path d="M257 152H267L262 158Z" fill="#c9635e"/>${ln('M262 158v3Q258 165 254 162M262 161Q266 165 270 162', '#5a4334', 1.5)}<circle cx="251" cy="144" r="2.800" fill="${INK}"/><circle cx="273" cy="144" r="2.800" fill="${INK}"/>
    ${tag(112, 20, 'もとは この ヤマネコ')}${tag(48, 208, 'いえの ネコ')}${tag(152, 208, 'リビアヤマネコ')}${tag(262, 208, 'ライオンや トラも', null, null, 11.5)}${tag(262, 231, 'なかま')}`);

  // おおきさ
  add('ctb-size', '320 226', 'ネコの おおきさ。からだの ながさは 36から 55センチ、おもさは 2から 7.5キロ', `
    ${room(226, 132, '#dfe9dc', '#d8bd97')}<path d="M0 158H320M0 190H320" stroke="#c9ab82" stroke-width="1.600"/>
    <rect x="20" y="20" width="64" height="50" rx="3" fill="${WHITE}"/><rect x="25" y="25" width="54" height="40" fill="#bfe0ea"/><path d="M52 25V65" stroke="${WHITE}" stroke-width="3"/>
    ${shadow(104, 164, 70, 7)}${g(106, 164, 1, walk(OR))}
    <path d="M38 88V178M206 86V178" stroke="#c9634e" stroke-width="1.600" stroke-dasharray="4 4"/><rect x="38" y="172" width="168" height="15" rx="2" fill="#f2cf6b"/>${ln([...Array(13)].map((_, i) => `M${44 + i * 13} 173v${i % 3 ? 5 : 9}`).join(''), '#8a6449', 1.4)}
    ${shadow(266, 187, 44, 6)}<path d="M228 172H304L310 188H222Z" fill="#6a98bd"/><path d="M222 188H310V192Q310 195 306 195H226Q222 195 222 192Z" fill="#4f7fa8"/><rect x="230" y="167" width="72" height="7" rx="3" fill="#dfe6e8"/>
    ${g(266, 88, 0.56, sit(OR))}
    ${tag(104, 207, 'からだ 36〜55センチ')}${tag(257, 209, '2〜7.5キロ')}`);

  // よるの かり
  {
    const grass = (y, c, k) => `<path d="M0 226V${y}` + [...Array(27)].map((_, i) => `L${f1(i * 12.3 + 3)} ${y - 8 - ((i * k) % 5) * 3}L${f1(i * 12.3 + 8)} ${y + 2}`).join('') + `V226Z" fill="${c}"/>`;
    const N = { ...OR, a: '#c08a62', d: '#96623f', l: '#d9c3ae', p: '#a8747a', e: '#dfe67a' };
    add('ctb-night', '320 226', 'よるの くさむら。ネコが みを ひくくして、ネズミに そっと ちかづく。ひとりで まちぶせを する', `
      ${bg(226, '#2f3d55')}<circle cx="272" cy="52" r="30" fill="#f2dc94" opacity=".16"/><circle cx="272" cy="52" r="19" fill="#f2dc94"/><circle cx="266" cy="47" r="4" fill="#e0c678"/><circle cx="279" cy="58" r="3" fill="#e0c678"/>${[[30, 62], [84, 74], [130, 58], [204, 70], [48, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="#f2dc94"/>`).join('')}
      <path d="M0 116Q70 88 150 108T320 100V226H0Z" fill="#38506a"/>${grass(136, '#3f6458', 3)}<path d="M0 172Q160 160 320 172V226H0Z" fill="#35574c"/>
      ${ln('M42 166C22 172 14 164 10 150', N.a, 9)}<path d="M118 158L146 164Q154 166 153 172H132L112 166Z" fill="${N.d}"/>
      <path d="M34 170C30 142 48 130 66 138C84 146 104 146 116 140C134 132 146 142 142 156C138 170 116 174 96 173H50Q36 176 34 170Z" fill="${N.a}"/><path d="M34 170C32 152 48 142 62 152C72 162 66 172 58 174H40Q34 174 34 170Z" fill="${N.d}" opacity=".45"/><path d="M52 168H78Q84 170 82 176H52Z" fill="${N.l}"/><path d="M106 158L136 170Q142 172 140 177H118L100 168Z" fill="${N.a}"/><path d="M122 170L136 170Q142 172 140 177H122Z" fill="${N.l}"/>${ln('M78 145l2 11M91 147l1 11M104 146l0 11', N.d, 4.4)}
      ${g(152, 142, 0.92, prof(N, 3.2))}
      ${ln('M200 160H228', '#f2dc94', 2.6, 'stroke-dasharray="1 7"')}${next(236, 160, '#f2dc94')}
      ${ln('M284 170Q300 176 308 164', '#c9a0a0', 2.4)}<path d="M252 172C250 158 268 152 280 160C288 166 288 172 284 174H258Z" fill="#a9b0ba"/><circle cx="262" cy="156" r="6" fill="#8f97a3"/><circle cx="262" cy="156" r="3.400" fill="#d3a3a8"/><path d="M266 160C256 158 248 164 245 170Q250 175 262 174Z" fill="#bcc2ca"/><circle cx="256" cy="165" r="1.700" fill="${INK}"/><circle cx="245" cy="170" r="1.800" fill="#d98a8a"/>
      ${grass(192, '#4f7d62', 2)}${grass(208, '#3f6b54', 4)}
      ${T(150, 32, 'よるに そっと ちかづく', 14, '#fff')}`);
  }

  // つめ：まえあし（うえが あしくび、したが ゆび）
  {
    const foot = (cl) => `${cl ? [[-27, 32], [-10, 40], [10, 40], [27, 32]].map(([x, y]) => `<path d="M${x - 5} ${y - 4}Q${x - 5} ${y + 12} ${x + 3} ${y + 19}Q${x + 6} ${y + 8} ${x + 5} ${y - 4}Z" fill="${WHITE}"/><path d="M${x + 1} ${y - 4}Q${x + 2} ${y + 10} ${x + 3} ${y + 19}Q${x + 6} ${y + 8} ${x + 5} ${y - 4}Z" fill="#cfc4b4"/>`).join('') : ''}<path d="M-22 -130H22L26 0H-26Z" fill="#e0a066"/><path d="M10 -130H22L26 0H12Z" fill="#c47f45"/>${ln('M-20 -66q12 6 22 2M-22 -44q14 6 26 2', '#c47f45', 6)}<path d="M-38 14C-40 -6 -24 -18 0 -18S40 -6 38 14C38 30 24 38 0 38S-38 30 -38 14Z" fill="#fbeedb"/>${[[-27, 22, 11, 14], [27, 22, 11, 14], [-10, 28, 11, 15], [10, 28, 11, 15]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fbeedb"/>`).join('')}${ln('M-19 14Q-18 26 -20 34M0 16V40M19 14Q18 26 20 34', '#d9b48c', 2.4)}`;
    add('ctb-claws', '320 236', 'ネコの まえあし。あるく ときは つめを しまって いて、つかまる ときだけ つめを だす', `
      ${bg(236, '#dfe9dc')}<rect y="138" width="160" height="98" fill="#d8bd97"/><rect y="134" width="160" height="5" fill="${WHITE}"/><path d="M0 164H160M0 194H160" stroke="#c9ab82" stroke-width="1.600"/>
      <rect x="160" width="160" height="236" fill="#a5c9b0"/><circle cx="192" cy="40" r="30" fill="#7db08d"/><circle cx="312" cy="70" r="34" fill="#7db08d"/><path d="M182 236Q190 120 184 0H300Q292 120 304 236Z" fill="#a87b57"/><path d="M272 0H300Q292 120 304 236H274Q266 120 272 0Z" fill="#8a6449"/>${ln('M200 20q4 30 0 56M206 120q-6 40 0 80M286 30q-4 40 0 70M288 130q-4 30 2 70M240 6v26M262 14v20', '#7a5840', 3)}
      ${ln('M213 64l0 -20M230 54l0 -20M250 54l0 -20M267 64l0 -20', '#e9cfa8', 2.4)}
      ${shadow(78, 160, 48, 8)}${g(78, 118, 1.02, foot(false))}<g transform="translate(240 112) rotate(180)">${foot(true)}</g><rect x="158" width="4" height="236" fill="${WHITE}"/>
      ${tag(78, 184, 'あるく とき', null, null, 13)}${tag(78, 210, 'しまう', null, null, 13)}${tag(240, 184, 'つかまる とき', null, null, 13)}${tag(240, 210, 'だす', null, null, 13)}${tag(294, 24, 'つめ', 268, 62)}`);
  }

  // にくきゅう
  add('ctb-pads', '320 220', 'あしの うらの にくきゅうが クッションに なって、あるいても おとが しない', `
    ${bg(220, '#cfdde6')}<rect y="164" width="320" height="56" fill="#b98d63"/><rect y="164" width="320" height="7" fill="#d3a97c"/><path d="M70 171V220M190 171V220M286 171V220" stroke="#a37850" stroke-width="2"/>
    <circle cx="78" cy="82" r="62" fill="#e6eef2"/>${g(78, 78, 1.45, paw)}
    <path d="M192 0H244L240 84C262 92 292 104 294 130Q294 148 276 150H204Q186 148 188 128Z" fill="#e0a066"/><path d="M192 0H208L204 90Q200 122 208 150H204Q186 148 188 128Z" fill="#c47f45"/>${ln('M204 30q16 6 30 2M202 56q18 6 32 2', '#c47f45', 6)}<path d="M240 104C262 100 292 108 294 130Q294 148 276 150H232Q224 120 240 104Z" fill="#fbeedb"/>${ln('M262 112Q268 126 262 142M280 116Q284 128 280 142', '#d9b48c', 2.4)}
    <path d="M192 144Q210 138 230 146Q236 164 226 164H198Q184 162 192 144Z" fill="#e59f9b"/><path d="M240 147Q256 142 270 147Q276 164 268 164H244Q234 162 240 147Z" fill="#e59f9b"/><path d="M274 147Q286 142 292 146Q297 162 290 164H278Q270 162 274 147Z" fill="#d98a86"/>${ln('M198 150Q208 146 220 150M246 152Q256 149 264 152', '#f3bdb6', 3)}
    ${ln('M180 160q-8 -2 -10 -8M304 160q6 -2 8 -8', WHITE, 2.6)}${arrow(170, 132, 180, 34, '#e09d62', 9)}
    ${tag(78, 192, 'にくきゅう', 78, 102, 13)}${tag(226, 192, 'ふわっ（おとが しない）')}`);

  // ひげ
  add('ctb-whiskers', '320 226', 'ネコが せまい すきまに かおを いれて、ひげの さきが かべに ふれるかで ひろさを たしかめる', `
    ${bg(226, '#8fb8a0')}<path d="M90 150Q160 138 230 150V226H90Z" fill="#6f9f78"/>${shadow(160, 206, 56, 8)}
    <path d="M160 120C122 128 112 168 112 206H208C208 168 198 128 160 120Z" fill="#c47f45"/>
    ${g(160, 104, 1.06, head(OR, 'mid', false))}
    ${[0, 47, 231, 278].map((x, i) => `<rect x="${x - (i < 2 ? 5 : 0)}" width="45" height="226" fill="${i % 2 ? '#e3c79a' : '#dcbc8c'}"/><rect x="${x + (i < 2 ? 34 : 39)}" width="6" height="226" fill="#bf9a68"/>`).join('')}
    <path d="M0 40H87M0 186H87M231 40H320M231 186H320" stroke="#bf9a68" stroke-width="9"/>${[[20, 40], [66, 40], [252, 40], [298, 40], [20, 186], [66, 186], [252, 186], [298, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.200" fill="#7a5840"/>`).join('')}
    ${ln('M142 122L88 112M142 126L88 128M143 130L88 145M178 122L231 112M178 126L231 128M177 130L231 145', WHITE, 2.2)}
    ${[112, 128, 145].map(y => `<circle cx="88" cy="${y}" r="4.200" fill="#c9634e"/><circle cx="231" cy="${y}" r="4.200" fill="#c9634e"/>`).join('')}${ln('M76 104l-7 -5M74 128h-9M76 152l-7 5M243 104l7 -5M245 128h9M243 152l7 5', '#c9634e', 2.6)}
    ${tag(44, 82, 'ひげ', 100, 114.500, 13)}${tag(160, 208, 'ひげで すきまを はかる', null, null, 13)}`);

  // ひとみ
  add('ctb-pupil', '320 226', 'ネコの ひとみ。あかるい ところでは ほそく、くらい ところでは まるく おおきく ひらく', `
    <rect width="160" height="226" fill="#cfe6ea"/><rect x="160" width="160" height="226" fill="#2f3d55"/>${sun(30, 32, 15)}${cloud(126, 34, 0.8)}<path d="M0 150Q80 134 160 150V226H0Z" fill="#a9c98a"/><path d="M160 150Q240 134 320 150V226H160Z" fill="#3f5a5c"/>
    <path d="M300 22A15 15 0 1 0 306 46A18 18 0 0 1 300 22Z" fill="#f2dc94"/>${[[182, 30], [250, 22], [212, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="#f2dc94"/>`).join('')}
    ${g(80, 124, 1.16, head(OR, 'slit'))}${g(240, 124, 1.16, head({ ...OR, a: '#c48c66', d: '#9c6845', l: '#dcc8b6', p: '#b07c80', w: '#dfe2ea' }, 'round'))}
    <rect x="158" width="4" height="226" fill="${WHITE}"/>${tag(80, 200, 'あかるい：ほそい', null, null, 13)}${tag(240, 200, 'くらい：まるい', null, null, 13)}`);

  // は：うえ 14（16）＋した 12（14）
  {
    const arch = (n, up, R, S) => [...Array(n)].map((_, i) => {
      const inc = 6, side = (n - 8) / 2, k = i < side ? 'm' : i === side || i === n - 1 - side ? 'c' : i > n - 1 - side ? 'm' : 'i';
      const m = (n - 1) / 2, o = i - m, a = Math.sign(o) * (Math.abs(o) <= 2.5 ? Math.abs(o) * 11 : Math.abs(o) === 3.5 ? 42 : 42 + (Math.abs(o) - 3.5) * (68 / side - 6)) * Math.PI / 180;
      const x = R * Math.sin(a), y = -R * 1.05 * Math.cos(a), r = a * 180 / Math.PI, s = S;
      const p = { i: `M${-2.2 * s} -2H${2.2 * s}V${3 * s}Q0 ${5 * s} ${-2.2 * s} ${3 * s}Z`, c: `M${-3.6 * s} -3H${3.6 * s}Q${3 * s} ${7 * s} 0 ${13 * s}Q${-3 * s} ${7 * s} ${-3.6 * s} -3Z`, m: `M${-4.4 * s} -2H${4.4 * s}L${3 * s} ${5 * s}L0 ${8 * s}L${-3 * s} ${5 * s}Z` }[k];
      return `<path transform="translate(${f1(x)} ${f1(up ? y : -y)}) rotate(${f1(up ? r : 180 - r)})" d="${p.replace(/-?\d+\.\d+/g, v => f1(+v))}" fill="${k === 'c' ? '#fffdf8' : '#f7f0e2'}"/>`;
    }).join('');
    const mouth = (up, lo, R, S) => `<ellipse rx="${R + 9}" ry="${R * 1.36 + 8}" fill="#e59f9b"/><ellipse rx="${R - 1}" ry="${R * 1.36 - 2}" fill="#96463f"/><path d="M${-R * 0.46} ${R * 0.75}C${-R * 0.5} ${-R * 0.1} ${R * 0.5} ${-R * 0.1} ${R * 0.46} ${R * 0.75}Q0 ${R * 1.1} ${-R * 0.46} ${R * 0.75}Z" fill="#d98a86"/><g transform="translate(0 ${-R * 0.33})">${arch(up, true, R, S)}</g><g transform="translate(0 ${R * 0.33})">${arch(lo, false, R, S)}</g>`;
    add('ctb-teeth', '320 262', 'ネコの は。こどもの はは 26ぽん、5から 7かげつで おとなの は 30ぽんに はえかわる', `
      ${room(262, 206, '#dfe9dc', '#d8bd97')}<ellipse cx="160" cy="232" rx="152" ry="20" fill="#c9b7dd"/>
      ${g(74, 48, 0.5, head(OR, 'mid'))}${g(246, 45, 0.64, head(OR, 'mid'))}
      <path d="M64 96L74 77L84 96ZM235 96L246 78L257 96Z" fill="#fffdf8"/>
      <g transform="translate(74 147)"><rect x="-50" y="-55" width="100" height="110" rx="16" fill="#fffdf8"/>${mouth(14, 12, 33, 0.78)}</g><g transform="translate(246 150)"><rect x="-59" y="-60" width="118" height="120" rx="16" fill="#fffdf8"/>${mouth(16, 14, 40, 0.92)}</g>
      ${arrow(178, 148, 90, 34, '#e09d62', 11)}
      ${tag(74, 219, 'こども 26ぽん', null, null, 13)}${tag(246, 224, 'おとな 30ぽん', null, null, 13)}${tag(160, 247, '5〜7かげつで はえかわる')}`);
  }

  // した
  {
    const sp = (x, y) => `<path d="M${x + 4} ${y + 3}Q${x + 2} ${y - 4} ${x - 6} ${y - 4}Q${x - 3} ${y} ${x - 3} ${y + 3}Z" fill="#fbe3dc"/>`;
    const pts = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) { const x = 34 + i * 13 + (r % 2) * 6.5, y = 54 + r * 11 + (x - 34) * 0.18; if (((x - 80) / 74) ** 2 + ((y - 82 - (x - 80) * 0.18) / 35) ** 2 < 0.9) pts.push(sp(f1(x), f1(y))); }
    add('ctb-tongue', '320 236', 'ネコの したの とげ。やく 300ぽんの とげの さきが くぼんで いて、つばを ためて けの おくへ はこぶ', `
      ${bg(236, '#dfe9dc')}<path d="M0 0H86Q60 26 44 30Q18 30 0 44Z" fill="#fbeedb"/><path d="M0 148Q90 132 180 146T320 140V236H0Z" fill="#e0a066"/>${ln([...Array(27)].map((_, i) => `M${4 + i * 12} ${168 + (i % 3) * 14}q6 -14 2 -${24 + (i % 2) * 5}`).join(''), '#c47f45', 2.6)}
      <path d="M0 34C34 20 110 40 146 78C164 100 156 128 132 132C96 136 40 126 0 118Z" fill="#e59f9b"/><path d="M0 104C50 118 110 128 150 116C146 126 140 131 132 132C96 136 40 126 0 118Z" fill="#cf817e"/>${pts.join('')}
      <path d="M128 78L212 34M128 92L206 146" stroke="#8a6449" stroke-width="1.600" stroke-dasharray="4 4"/><circle cx="128" cy="85" r="8" fill="none" stroke="#8a6449" stroke-width="2"/>
      <circle cx="240" cy="92" r="66" fill="#fff6e4" stroke="#8a6449" stroke-width="4"/><path d="M178 116A66 66 0 0 0 302 116Q240 124 178 116Z" fill="#f0b9a4"/>
      ${ln('M196 118Q190 90 200 62M210 120Q204 92 212 64M280 120Q288 92 278 62M292 116Q298 90 290 66M226 121Q222 106 226 92', '#c47f45', 3)}
      <path d="M262 33C268 60 262 88 236 108C234 94 238 84 234 74C230 60 224 48 220 36Q240 24 262 33Z" fill="#e7ddcf"/><path d="M262 33C268 60 262 88 236 108C250 86 254 60 250 30Z" fill="#cbbda9"/><path d="M236 107C234 94 239 86 237 76Q240 68 247 74C250 86 245 98 236 107Z" fill="#6a98bd"/><path d="M240 80Q242 76 245 78" stroke="#c4e0e8" stroke-width="2" fill="none" stroke-linecap="round"/>${drop(232, 116, 4)}
      ${tag(76, 164, '1なめで 300ぽん', 86, 98, 12)}${tag(240, 176, 'さきの くぼみに つば', 242, 90)}${tag(240, 212, 'けの おくへ はこぶ')}`);
  }

  // けづくろい
  add('ctb-groom', '320 236', 'ネコは 1にち やく 2じかんはん けづくろいを する。けに ついた つばが かわく とき、からだが ひんやり する', `
    ${room(236, 168, '#f3e6d6', '#d8bd97')}<ellipse cx="112" cy="198" rx="104" ry="17" fill="#4f7fa8"/><ellipse cx="112" cy="195" rx="94" ry="13" fill="#6a98bd"/>
    ${ln('M66 188C36 196 18 184 20 160', OR.a, 15)}${ln('M20 168L20 160', OR.d, 15)}
    <path d="M62 196C40 176 50 126 82 104C98 90 116 74 132 82C150 94 150 126 144 150L142 196Z" fill="${OR.a}"/><path d="M132 100C148 112 148 136 144 150L142 196H126C130 164 122 126 132 100Z" fill="${OR.l}"/>
    <path d="M60 194C48 168 66 146 88 152C106 158 110 178 104 196Z" fill="${OR.d}" opacity=".5"/><ellipse cx="98" cy="193" rx="22" ry="8" fill="${OR.l}"/><path d="M126 150H146L144 184Q154 186 154 197H126Z" fill="${OR.a}"/><path d="M126 186H146Q154 188 154 197H126Z" fill="${OR.l}"/>${ln('M62 128l15 7M54 146l15 5M74 112l14 9', OR.d, 5.4)}
    ${ln('M130 124Q156 142 178 116', OR.d, 19)}${ln('M130 120Q156 138 177 112', OR.a, 17)}<ellipse cx="180" cy="105" rx="11" ry="13" transform="rotate(18 180 105)" fill="${OR.l}"/>${ln('M178 95v6M185 97l-1 6', OR.d, 1.6)}
    ${g(138, 72, 1.12, prof({ ...OR, e: OR.a }, 0, `<path d="M9 -5Q14 -1 19 -6" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M22 9Q24 21 33 22Q36 18 31 8Z" fill="#e58f86"/>`), 12)}
    ${drop(58, 116, 3.4, 0)}${drop(44, 136, 3.4, 0)}${ln('M50 104q-6 -7 0 -14t0 -14M34 124q-6 -7 0 -14t0 -14M68 92q-6 -7 0 -14t0 -14', '#6a98bd', 3)}
    <circle cx="260" cy="62" r="41" fill="#8a6449"/><circle cx="260" cy="62" r="36" fill="${WHITE}"/><path d="M260 62V30A32 32 0 0 1 290.900 53.700Z" fill="#f0b27a"/>${ln([...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `M${f1(260 + 29 * Math.sin(a))} ${f1(62 - 29 * Math.cos(a))}L${f1(260 + 33 * Math.sin(a))} ${f1(62 - 33 * Math.cos(a))}`; }).join(''), '#8a7a69', 2)}${ln('M260 62V91M260 62L281 56.400', INK, 3)}<circle cx="260" cy="62" r="3.400" fill="${INK}"/>
    ${tag(260, 118, '1にち やく')}${tag(260, 141, '2じかんはん', null, null, 13)}${tag(112, 219, 'つばが かわいて ひんやり', null, null, 13)}`);

  // くるっと まわる
  {
    const c = OR;
    const twist = `${ln('M-60 -52C-84 -48 -92 -66 -84 -84', c.a, 10)}${g(0, -108, 1, `<g transform="scale(1 -1)">${hind(-36, c.d, c.d)}${hind(-54, c.a, c.l)}</g>`)}${leg(28, c.d, c.d)}${trunk(c)}${leg(46, c.a, c.l)}${g(66, -84, 1, prof(c))}`;
    const cr = `${ln('M-62 -48C-86 -50 -94 -70 -84 -88', c.a, 10)}<g transform="translate(0 14)">${trunk(c)}</g><path d="M-68 -44C-40 -50 -28 -32 -38 -18L-46 -8H-34V0H-58L-62 -16C-70 -26 -72 -36 -68 -44Z" fill="${c.a}"/><path d="M-59 -7H-34V0H-58Z" fill="${c.l}"/><path d="M26 -40H52L62 -20L56 -7H66V0H44L42 -18Z" fill="${c.a}"/><path d="M43 -7H66V0H44Z" fill="${c.l}"/>${g(66, -72, 1, prof(c))}`;
    add('ctb-righting', '320 262', 'ネコが おちる とき、みみの おくで うえと したを かんじて、からだを くるっと まわして あしから つく', `
      ${room(262, 214, '#e6dcea', '#d8bd97')}<rect x="250" y="62" width="50" height="56" rx="3" fill="${WHITE}"/><rect x="255" y="67" width="40" height="46" fill="#bfe0ea"/><ellipse cx="236" cy="238" rx="80" ry="13" fill="#5f9f7f"/><ellipse cx="236" cy="236" rx="70" ry="9.500" fill="#7fb898"/>
      <g transform="translate(62 28) scale(.56 -.56)">${walk(c)}</g>
      <g transform="translate(146 172) scale(.56)">${twist}</g>${shadow(236, 236, 48, 5)}<g transform="translate(234 236) scale(.62)">${cr}</g>
      ${ln('M108 88Q122 84 132 96', '#c9634e', 3.4)}<path d="M138 104L126 98L136 90Z" fill="#c9634e"/>${ln('M196 142Q214 142 224 154', '#c9634e', 3.4)}<path d="M230 163L218 157L229 149Z" fill="#c9634e"/>
      ${tag(222, 24, 'みみの おくで むきを かんじる', 97, 90, 11.5)}${tag(74, 226, 'あしから つく', 196, 234)}`);
  }

  // みてみよう
  add('ctb-look', '320 240', 'みてみよう。しゃしんや どうがで、ネコの あしの うらと ひとみの かたちを みる。しらない ネコには さわらない', `
    ${room(240, 186, '#cfe0dc', '#c9a07a')}
    <g transform="rotate(-3 66 74)"><rect x="17" y="20" width="102" height="96" rx="3" fill="#2a2924" opacity=".12"/><rect x="14" y="16" width="102" height="96" rx="3" fill="${WHITE}"/><rect x="21" y="23" width="88" height="74" fill="#a5c9b0"/>${g(65, 57, 0.95, paw)}</g>
    <g transform="rotate(3 254 74)"><rect x="207" y="20" width="102" height="96" rx="3" fill="#2a2924" opacity=".12"/><rect x="204" y="16" width="102" height="96" rx="3" fill="${WHITE}"/><rect x="211" y="23" width="88" height="74" fill="#f2dfa0"/>${g(255, 65, 0.62, head(OR, 'slit'))}</g>
    <circle cx="68" cy="18" r="4" fill="#c9634e"/><circle cx="252" cy="18" r="4" fill="#c9634e"/>
    ${shadow(160, 204, 32)}${person(160, 203, 2.5, { top: '#c9634e', bottom: '#4f6f8c', mouth: 'M-2 -28Q0 -25 2 -28', arm: ln('M-6 -21L-12 -27M6 -21L12 -27', '#c9634e', 3.6) + '<circle cx="-13" cy="-28" r="1.900" fill="#f3cfae"/><circle cx="13" cy="-28" r="1.900" fill="#f3cfae"/>' })}
    ${tag(66, 134, 'あしの うら', null, null, 13)}${tag(256, 134, 'ひとみの かたち')}${tag(160, 221, 'しらない ネコには さわらない', null, null, 13)}`);

  // ---------- めが ひかる わけ（よる） ----------
  const NIGHT = '#2f3d5f', GRD = '#48527a';
  const stars = a => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="#f2dc94"/>`).join('');
  const torch = `<rect x="-34" y="-6" width="26" height="12" rx="3" fill="#c9634e"/><path d="M-34 1H-8V6H-31Q-34 6 -34 3Z" fill="#a84d3b"/><path d="M-10 -6L0 -11V11L-10 6Z" fill="#a84d3b"/><path d="M0 -11Q4 0 0 11Z" fill="#fff0b8"/>`;
  const NP = { hair: '#3a3348' };

  add('ceg-not-emit', '320 226', 'ふたつの え。ひだりは ライトが ない まっくらな ところで、ネコの めは ひかって いない。みぎは ライトを あてると、めが みどりに ひかる', `
    <rect width="160" height="190" fill="#232a45"/><path d="M0 140Q80 132 160 140V190H0Z" fill="#2d3556"/><rect x="160" width="160" height="190" fill="${NIGHT}"/><path d="M160 140Q240 132 320 140V190H160Z" fill="${GRD}"/>
    ${stars([[22, 22], [52, 14], [136, 24], [182, 24], [222, 16], [304, 30]])}
    <path d="M200 117L300 0H320V150Q290 156 258 152Z" fill="#f2dc94" opacity=".3"/>
    ${g(78, 69, 0.6, sit(CDK, 'dark'))}${shadow(262, 157, 38)}${g(254, 69, 0.6, sit(CNI, 'glow'))}
    <g transform="translate(200 120) rotate(-18)">${torch}</g><path d="M160 134L176 124L184 134L160 152Z" fill="#4f6f8c"/><circle cx="180" cy="128" r="7" fill="#e0b99c"/>
    <rect x="158" width="4" height="190" fill="${WHITE}"/><rect y="190" width="320" height="36" fill="#dccdaa"/>
    ${tag(80, 172, 'ライト なし', null, null, 13)}${tag(240, 172, 'ライト あり', null, null, 13)}${T(160, 213, 'ひかりを はねかえして いるだけ', 14)}`);

  add('ceg-behind-light', '320 250', 'かいちゅうでんとうを もった ひとの めには、ネコの めから もどって きた ひかりが とどく。よこに いる ひとには とどかない', `
    ${bg(250, NIGHT)}${stars([[120, 24], [170, 44], [214, 18], [300, 30], [20, 60]])}<path d="M96 160V78H128V94H156V66H188V104H214V84H232V160Z" fill="#273253"/><rect x="164" y="76" width="7" height="8" fill="#e5c86a"/><path d="M0 156H320V250H0Z" fill="${GRD}"/><path d="M0 156H320V162H0Z" fill="#5a648e"/>
    <path d="M88 111L320 70V160H300Z" fill="#f2dc94" opacity=".28"/>
    ${shadow(42, 184, 26)}${person(42, 183, 2.1, { ...NP, skin: '#e0b99c', top: '#6a98bd', bottom: '#454f74', arm: ln('M-6 -21L-8.600 -13.500', '#6a98bd', 3.6) + ln('M6 -21L13 -26', '#6a98bd', 3.6) })}<g transform="translate(88 117) scale(.72)">${torch}</g><circle cx="69" cy="121" r="4.200" fill="#e0b99c"/>
    ${shadow(268, 186, 36)}${g(266, 108, 0.52, sit(CNI, 'glow'))}
    ${ln('M250 105L62 106', '#8fe08a', 3.4, 'stroke-dasharray="7 5"')}<path d="M54 106.500L66 100V113Z" fill="#8fe08a"/>
    ${shadow(160, 222, 24)}${person(160, 221, 1.8, { ...NP, skin: '#c9a596', top: '#8f7a9c', bottom: '#454f74', long: true, mouth: 'M-1.800 -27H1.800' })}
    ${tag(44, 76, 'みえる', null, null, 13)}${tag(246, 208, 'あまり みえない')}${tag(150, 236, 'ひかりは きた ほうへ もどる', null, null, 13)}`);

  // はんしゃばん
  add('ceg-reflector', '320 226', 'ひかりが きた ほうへ ひかりを かえす みかたは、じてんしゃの はんしゃばんにも つかえる', `
    ${bg(226, NIGHT)}${stars([[40, 20], [110, 34], [180, 18], [240, 36], [300, 20]])}<path d="M0 120V84H36V60H70V96H104V74H140V104H176V66H208V92H250V78H284V100H320V120Z" fill="#273253"/><path d="M0 116H320V226H0Z" fill="${GRD}"/><path d="M0 168H320V226H0Z" fill="#3c4569"/><path d="M0 166H320V170H0Z" fill="#7f88ac"/><path d="M20 212H70M110 212H160M200 212H250M290 212H320" stroke="#8d95b8" stroke-width="4"/>
    ${shadow(84, 164, 36)}${g(84, 90, 0.5, sit(CNI, 'glow'))}
    ${ln('M8 76H50', '#f2dc94', 4)}${next(49, 76, '#f2dc94')}${ln('M58 100H22', '#8fe08a', 4, 'stroke-dasharray="7 6"')}<path d="M12 100L24 93V107Z" fill="#8fe08a"/>
    ${[[208, 146], [286, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="none" stroke="#20253c" stroke-width="5"/><circle cx="${x}" cy="${y}" r="23" fill="none" stroke="#b7bdcc" stroke-width="1.600"/>${ln(`M${x - 22} ${y}h44M${x} ${y - 22}v44M${x - 15} ${y - 15}l30 30M${x + 15} ${y - 15}l-30 30`, '#8d95b8', 1)}<circle cx="${x}" cy="${y}" r="3.500" fill="#b7bdcc"/>`).join('')}
    ${ln('M208 146L226 108H272L242 146ZM242 146L222 98M286 146L268 94', '#7fb0cf', 5)}${ln('M268 94L272 84H284Q290 86 286 92', '#b7bdcc', 3.4)}<path d="M210 94Q222 88 236 95Q230 100 212 100Z" fill="#20253c"/><circle cx="242" cy="146" r="7" fill="#b7bdcc"/>${ln('M242 146l6 11h6', '#b7bdcc', 3)}<path d="M178 128A33 33 0 0 1 222 117" fill="none" stroke="#b7bdcc" stroke-width="3.400"/>
    <circle cx="182" cy="122" r="15" fill="#f08a78" opacity=".35"/><rect x="177" y="114" width="9" height="16" rx="2.500" fill="#f0705c"/><rect x="179" y="117" width="3.400" height="10" rx="1.500" fill="#ffd9cc"/>
    ${ln('M130 112H164', '#f2dc94', 4)}${next(163, 112, '#f2dc94')}${ln('M168 133H142', '#f08a78', 4, 'stroke-dasharray="7 6"')}<path d="M130 133L142 126V140Z" fill="#f08a78"/>
    ${tag(84, 34, 'ネコの め', 95, 87, 13)}${tag(238, 62, 'はんしゃばん', 181, 115, 13)}`);

  // めの だんめん
  add('ceg-reflect', '320 250', 'めの だんめん。ひかりが ひとみから はいって あみまくを とおりぬけ、うしろの タペタムで はねかえって もどって いく', `
    ${bg(250, NIGHT)}<path d="M100 250C92 210 96 190 104 168C92 140 92 90 106 62C112 40 128 16 150 0H320V250Z" fill="#7f83a8"/><path d="M150 0H320V60Q230 -10 128 22Q138 10 150 0Z" fill="#2c2d48"/><path d="M104 168C92 140 92 90 106 62L130 74V160Z" fill="#9da1c4"/>
    <circle cx="184" cy="118" r="81" fill="#e9e3d6"/><path d="M184 37A81 81 0 0 1 184 199A104 104 0 0 0 184 37Z" fill="#d6cdbc"/>
    <path d="M217.300 55.300A71 71 0 0 1 217.300 180.700" fill="none" stroke="#6cc492" stroke-width="8"/><path d="M219.200 51.800A75 75 0 0 1 219.200 184.200" fill="none" stroke="#a5e6b8" stroke-width="2"/>
    <circle cx="184" cy="118" r="67" fill="#d3e6ee"/><path d="M197.200 55.900A63.500 63.500 0 0 1 197.200 180.100" fill="none" stroke="#e8a3a6" stroke-width="7"/>
    <path d="M119 80Q86 118 119 156Q112 118 119 80Z" fill="#bfe0ea" stroke="#e6f3f6" stroke-width="2"/>
    <path d="M118 76L129 102L122 104Q113 90 118 76ZM118 160L129 134L122 132Q113 146 118 160Z" fill="#b9cf7a"/><ellipse cx="137" cy="118" rx="12" ry="26" fill="#f2f8fa"/><path d="M137 92A12 26 0 0 1 137 144A20 30 0 0 0 137 92Z" fill="#aacddb"/>
    <path d="M34 98L122 104H250V114H122L34 118Z" fill="#f2cf5b"/><path d="M256 109L240 98V120Z" fill="#f2cf5b"/>
    ${ln('M252 128H56', '#2e9a68', 4.4, 'stroke-dasharray="9 6"')}<path d="M44 128L58 120V136Z" fill="#5cc98e"/>${ln('M96 128H56', '#8fe08a', 4.400, 'stroke-dasharray="9 6"')}
    <g transform="translate(34 108)">${torch}</g>
    ${tag(34, 80, 'ライト')}${tag(36, 152, 'もどる')}${tag(92, 200, 'ひとみ', 122, 122)}${tag(252, 20, 'タペタム（かがみ）', 234.200, 67.800, 12)}${tag(276, 200, 'あみまく', 228.900, 162.900)}${tag(160, 234, 'あみまくの うしろで はねかえす', null, null, 13)}`);

  // 2かい とおる
  {
    const cell = (x, on) => `<rect x="${x - 9}" y="74" width="18" height="58" rx="8" fill="${on ? '#fff3c4' : '#fbe6e0'}"/><path d="M${x + 2} 74h-1q8 0 8 8V124q0 8 -8 8h1Q${x + 5} 104 ${x + 2} 74Z" fill="${on ? '#f0d98a' : '#eec5bf'}"/>${ln(`M${x - 5} 84h9M${x - 5} 91h9M${x - 5} 98h9M${x - 5} 105h9`, on ? '#e0b54a' : '#dba6a2', 1.8)}<circle cx="${x}" cy="121" r="5" fill="${on ? '#e09d62' : '#cf817e'}"/>`;
    add('ceg-second-chance', '320 246', 'あみまくの ひかりを かんじる さいぼうを、ひかりが いきと かえりで 2かい とおる', `
      ${bg(246, '#cfe2ea')}<rect y="62" width="320" height="82" fill="#e8a3a6"/><path d="M0 62H320V68H0Z" fill="#f3bdb9"/><rect y="144" width="320" height="38" fill="#6cc492"/><path d="M0 144H320V151H0Z" fill="#b5efc6"/>${[...Array(16)].map((_, i) => `<path d="M${6 + i * 20} 160l8 -4l8 4l-8 4zM${-4 + i * 20} 172l8 -4l8 4l-8 4z" fill="#8fdcae"/>`).join('')}<rect y="182" width="320" height="64" fill="#3f4a70"/>
      ${[22, 50, 78, 106, 214, 242, 270, 298].map(x => cell(x)).join('')}<circle cx="135" cy="103" r="26" fill="#f2cf5b" opacity=".35"/><circle cx="185" cy="103" r="26" fill="#8fe08a" opacity=".35"/>${cell(135, 1)}${cell(185, 1)}
      ${ln('M126 10L158 144', '#f2c23c', 6)}<path d="M160 150L149.500 136L164 132.500Z" fill="#f2c23c"/>${ln('M161 146L191 20', '#2e8a63', 5, 'stroke-dasharray="9 6"')}<path d="M194 7L184 20L198 23.500Z" fill="#2e8a63"/>
      <path d="M150 150l-9 8M160 153v11M170 150l9 8" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round"/>
      ${tag(82, 28, '1かいめ', null, null, 13)}${tag(242, 28, '2かいめ', null, null, 13)}${tag(278, 58, 'あみまく')}${tag(278, 163, 'タペタム')}${tag(36, 58, 'さいぼう', 50, 90)}
      ${T(160, 206, 'おなじ ひかりを', 14, '#fff')}${T(160, 229, 'もう いちど つかまえる', 14, '#fff')}`);
  }

  // あかるさ くらべ
  {
    const bulb = (x, y) => `<path d="M${x} ${y - 32}V${y - 14}" stroke="#8d95b8" stroke-width="1.600"/><circle cx="${x}" cy="${y}" r="17" fill="#f2dc94" opacity=".3"/><rect x="${x - 4}" y="${y - 16}" width="8" height="7" rx="1.500" fill="#a9b0c4"/><circle cx="${x}" cy="${y}" r="10.500" fill="#f8e39a"/><path d="M${x - 4} ${y + 2}l3 -5l2 5l3 -5" stroke="#d98a3f" stroke-width="1.500" fill="none"/>`;
    add('ceg-dim', '320 250', 'みえる ために いる あかるさの くらべっこ。ひとは でんきゅう 6こぶん、ネコは 1こぶんで みえる', `
      <rect width="320" height="106" fill="#6f6f8c"/><rect y="86" width="320" height="20" fill="#8a7568"/><rect y="106" width="320" height="4" fill="${WHITE}"/><rect y="110" width="320" height="140" fill="#2f3659"/><rect y="188" width="320" height="62" fill="#3f4468"/>
      ${shadow(40, 98, 18)}${person(40, 97, 1.9, { skin: '#ecc6a6', hair: '#4a3830', top: '#c9634e', bottom: '#4f5f84' })}
      ${[0, 1, 2, 3, 4, 5].map(i => bulb(98 + i * 39, 32)).join('')}${bulb(98, 142)}
      ${shadow(42, 206, 28)}${g(42, 148, 0.4, sit({ ...CNI, e: '#c9c75a' }, 'round'))}
      ${tag(196, 74, 'ひとは 6こぶん', null, null, 13)}${tag(212, 144, 'ネコは これで みえる', null, null, 13)}${tag(160, 230, 'ひとの やく 6ぶんの 1の あかるさ')}`);
  }

  // 7ばい ちかく（ひとの め x=58、ネコの め x=250、まと x=282 → 224 と 32）
  {
    const pic = y => `<path d="M288 ${y + 30}l-9 32M300 ${y + 30}l9 32" stroke="#8a6449" stroke-width="3"/><path d="M282 ${y - 26}L306 ${y - 32}V${y + 36}L282 ${y + 30}Z" fill="#a87b57"/><path d="M285 ${y - 22}L303 ${y - 27}V${y + 31}L285 ${y + 26}Z" fill="${WHITE}"/><path d="M294 ${y + 4}V${y + 24}" stroke="#5f9f7f" stroke-width="2.400"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${f1(294 + 5 * Math.sin(a * Math.PI / 180))}" cy="${f1(y - 3 - 6.5 * Math.cos(a * Math.PI / 180))}" r="3.800" fill="#c9634e"/>`).join('')}<circle cx="294" cy="${y - 3}" r="3" fill="#e5b844"/>`;
    const dim = (a, y) => ln(`M${a} ${y}H282M${a} ${y - 6}v12M282 ${y - 6}v12`, '#4f7fa8', 2.6);
    const manProf = `<path d="M-9 -23C-9 -25 5 -25 6 -20L6 -11H-9Z" fill="#5f9f7f"/><path d="M-8 -12H5L4 -1H0L-1.500 -8L-3 -1H-7Z" fill="#4f6f8c"/><path d="M-7 -1h5M0 -1h5" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-1 -20L-1 -12" stroke="#4d8a6c" stroke-width="3.600" stroke-linecap="round"/><circle cx="-1" cy="-11" r="1.900" fill="#f3cfae"/><path d="M-9 -32A8.500 8.500 0 0 1 8 -33L9.600 -29.500L8 -28.500C8 -25 4 -23 0 -23C-5 -23 -9 -27 -9 -32Z" fill="#f3cfae"/><path d="M8 -34C7 -42 -10 -44 -10 -31C-10 -27 -8 -25 -6 -25C-5 -31 -2 -34 8 -34Z" fill="#5a4334"/><circle cx="4.500" cy="-31" r="1.100" fill="${INK}"/><circle cx="3" cy="-28" r="1.500" fill="#e3aab2"/>`;
    add('ceg-blur', '320 262', 'おなじ くっきりさで みるには、ネコは ひとより やく 7ばい ちかくに よる ひつようが ある', `
      ${bg(262, '#f3e6d6')}<rect y="88" width="320" height="24" fill="#d8bd97"/><rect y="85" width="320" height="4" fill="${WHITE}"/><rect y="112" width="320" height="150" fill="#e4ecdf"/><rect y="196" width="320" height="66" fill="#c9a07a"/><rect y="193" width="320" height="4" fill="${WHITE}"/>
      ${shadow(50, 104, 20)}${shadow(294, 103, 18, 3)}${pic(40)}${g(49.4, 103, 1.9, manProf)}${dim(58, 66)}
      ${ln([1, 2, 3, 4, 5, 6].map(i => `M${58 + i * 32} 62v8`).join(''), '#4f7fa8', 1.8)}
      ${shadow(190, 214, 46, 5)}${shadow(294, 213, 18, 3)}${pic(150)}
      <g transform="translate(201.800 214) scale(.61)">${walk({ ...CAL, s: 0 }).replace(/<path d="M-26 -76[^>]*>/, `<path d="M-62 -70C-50 -80 -30 -79 -22 -77C-20 -60 -40 -50 -60 -56Z" fill="#4a433f"/><path d="M4 -76C20 -78 34 -84 46 -80C44 -62 18 -54 4 -76Z" fill="#d2995a"/>`)}</g>
      ${ln('M250 172H282M250 166v12M282 166v12', '#4f7fa8', 2.6)}
      ${tag(170, 46, 'ひと', null, null, 13)}${tag(204, 138, 'ネコ', null, null, 13)}${tag(160, 238, 'くっきり みるには やく 7ばい ちかくへ', null, null, 13)}`);
  }
})();
