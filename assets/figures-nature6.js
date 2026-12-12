// カメレオン（cm-）、ゾウの はな（el-）、ひまわり（sf-）、よつば（cl-）、さくら（sk-）、れいぞうこの バナナ（bf-）。部品は figures-kit2.js。
// 色の約束：カメレオン＝みどり（おちつき）/きいろ・あか（こうふん）、きんにく＝あかピンク、ひまわり＝きいろ、クローバー＝みどり、さくら＝ピンク、バナナ＝きいろ/くろ、つめたい＝みずいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, drop, star, dot, bug, ng, ok, sun, moon, clock, chip, bar, flow } = window.AHA_KIT2;
  const LEAF = '#5ea35a', LEAFD = '#3f7d3c', SAK = '#f3c1cc', SAKD = '#e48ca0', BAN = '#f1d54a', COLD = '#cde2e8', MUS = '#d98080';

  // ---------- カメレオン ----------
  const cham = (x, y, s = 1, col = '#6fae4f', col2 = '#a9d27a', flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <path d="M-60 10Q-80 10 -78 -6Q-76 -20 -64 -16Q-58 -12 -64 -6" style="fill:none;stroke:${col};stroke-width:7;stroke-linecap:round"/>
    <path d="M-56 10Q-50 -30 0 -30Q40 -30 52 -6Q60 10 40 16Q0 26 -56 10Z" style="fill:${col}"/><path d="M-40 4Q0 14 36 6" style="stroke:${col2};stroke-width:5;fill:none"/>
    <path d="M30 -28L44 -40L50 -20Z" style="fill:${col}"/><circle cx="40" cy="-10" r="9" style="fill:${col2}"/><circle cx="41" cy="-10" r="3.5" class="coal"/>
    <path d="M-30 14V30M-6 18V32M20 14V30" style="stroke:${col};stroke-width:6;stroke-linecap:round"/><path d="M-40 34H40" style="stroke:${C.brown};stroke-width:6;stroke-linecap:round"/></g>`;
  const lattice = (x, y, gap, col) => Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<circle cx="${x + c * gap}" cy="${y + r * gap}" r="4" style="fill:${col}"/>`).join('')).join('');
  F['chameleon-color'] = {
    alt: 'みどりの カメレオンと、きいろや あかに かわった カメレオン',
    svg: `${cham(90, 96, 1, '#6fae4f')}${A('M150 96H180')}${cham(250, 96, 1, '#e3a13a', '#d9573f')}
      ${cap('どうやって いろを かえるの？')}`,
  };
  F['cm-crystals'] = {
    alt: 'カメレオンの ひふの なかに、ちいさな つぶが きれいに ならんだ さいぼうが ある。ひかりの はねかえりで いろを つくる',
    svg: `<rect x="20" y="70" width="120" height="70" rx="8" style="fill:#d8ecc8"/><rect x="20" y="62" width="120" height="14" rx="6" style="fill:#6fae4f"/>${L('M80 100L170 70')}
      <circle cx="240" cy="90" r="60" style="fill:#ffffff;stroke:${C.gray};stroke-width:3"/>${lattice(210, 60, 20, '#7fb4d8')}
      ${T(80, 160, 'ひふ', 'tx-s')}${T(240, 172, 'ちいさな つぶ', 'tx-s')}
      ${cap('ひかりの はねかえりで いろ', 194)}`,
  };
  F['cm-lattice'] = {
    alt: 'おちついて いる ときは つぶの あいだが つまって あおを はねかえす。こうふんすると あいだが ひろがって きいろや あかを はねかえす',
    svg: `${box(20, 24, 130, 130, '#e4eef6')}${lattice(52, 56, 18, C.gray)}<path d="M140 40l-20 20" style="stroke:${C.blue};stroke-width:4"/>${T(85, 144, 'つまる → あお', 'tx-s')}
      ${box(170, 24, 130, 130, '#fbeed6')}${lattice(192, 46, 28, C.gray)}<path d="M296 40l-20 20" style="stroke:#e3a13a;stroke-width:4"/><path d="M296 54l-14 14" style="stroke:${C.red};stroke-width:4"/>${T(235, 144, 'ひろがる → きいろ・あか', 'tx-s')}
      ${cap('おちつき と こうふん')}`,
  };
  F['cm-rival'] = {
    alt: 'パンサーカメレオンの オスは、ライバルの オスと むきあうと いっぷんから にふんで いろを かえる',
    svg: `${cham(80, 96, 0.8, '#e3a13a', '#d9573f')}${cham(240, 96, 0.8, '#e07a3a', '#d9573f', -1)}${clock(160, 40, 18, 0, 2)}${T(160, 160, 'いっぷん〜にふんで かわる', 'tx-s')}
      ${cap('ライバルに あうと かわる')}`,
  };
  F['cm-infrared'] = {
    alt: 'ふかい ところの そうは、たいようの ねつを はこぶ めに みえない ひかりを はねかえして からだを まもる',
    svg: `${sun(50, 40, 18)}${A('M70 56L130 96')}<path d="M136 100l30 -40" style="stroke:${C.red};stroke-width:3;stroke-dasharray:5 4"/>
      <rect x="100" y="96" width="200" height="20" rx="4" style="fill:#d8ecc8"/>${T(310, 110, '', 'tx-s')}<rect x="100" y="116" width="200" height="30" rx="4" style="fill:#c6d6e6"/>
      ${T(200, 110, 'うえの そう', 'tx-s')}${T(200, 136, 'ふかい そう：ねつを はねかえす', 'tx-s')}
      ${cap('ねつから まもる？')}`,
  };
  F['cm-chess'] = {
    alt: 'チェスの いたの うえで チェックもように なる わけでは ない。できる いろは かぎられて いる',
    svg: `${Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${40 + c * 40}" y="${40 + r * 28}" width="40" height="28" style="fill:${(r + c) % 2 ? '#333' : '#fff'}"/>`).join('')).join('')}
      ${cham(160, 90, 0.8)}${ng(270, 60, 18)}
      ${cap('どんな もようにも なれない', 186)}`,
  };
  F['cm-signal'] = {
    alt: 'つよい オスは あざやかな いろを みせ、よわい オスは いろを けして まけを みとめる',
    svg: `${cham(90, 96, 0.8, '#e3a13a', '#d9573f')}${T(90, 150, 'つよい', 'tx-s')}${cham(240, 96, 0.8, '#7a8a6a', '#9aa58a', -1)}${T(240, 150, 'まけた', 'tx-s')}
      ${cap('いろで きもちを つたえる')}`,
  };
  F['cm-dark'] = {
    alt: 'くらい ところでは からだが くろっぽく なって みつかりにくい',
    svg: `${box(20, 20, 280, 140, C.night)}${moon(270, 46, 12)}${cham(150, 100, 1, '#3f5a3a', '#55704f')}
      ${cap('くらい ところでは くろっぽく')}`,
  };
  F['cm-look'] = {
    alt: 'シーディーの うらを ひかりに かざすと、ぬって いないのに にじいろが みえる',
    svg: `<circle cx="110" cy="96" r="64" style="fill:#e6eaee;stroke:${C.gray};stroke-width:2"/>${['#e57373', '#f3b45a', '#f1d54a', '#7cc47a', '#6a98bd', '#8f83bf'].map((c, i) => `<path d="M${110 + Math.cos((-60 + i * 12) * Math.PI / 180) * 30} ${96 + Math.sin((-60 + i * 12) * Math.PI / 180) * 30}L${110 + Math.cos((-60 + i * 12) * Math.PI / 180) * 62} ${96 + Math.sin((-60 + i * 12) * Math.PI / 180) * 62}" style="stroke:${c};stroke-width:6"/>`).join('')}<circle cx="110" cy="96" r="12" style="fill:#ffffff;stroke:${C.gray}"/>
      ${sun(260, 50, 16)}${A('M240 64L180 90')}${T(240, 140, 'ひかりの いろ', 'tx-s')}
      ${cap('シーディーで みて みよう')}`,
  };

  // ---------- ゾウ ----------
  const ele = (x, y, s = 1, trunk = 'M58 -4Q80 20 70 56') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-10" cy="10" rx="60" ry="40" style="fill:#a7adb4"/>
    <rect x="-56" y="30" width="18" height="40" rx="6" style="fill:#a7adb4"/><rect x="18" y="30" width="18" height="40" rx="6" style="fill:#a7adb4"/>
    <circle cx="44" cy="-14" r="28" style="fill:#a7adb4"/><ellipse cx="26" cy="-10" rx="18" ry="24" style="fill:#959ba3"/><circle cx="54" cy="-20" r="3" class="coal"/>
    <path d="${trunk}" style="fill:none;stroke:#a7adb4;stroke-width:14;stroke-linecap:round"/></g>`;
  F['elephant-trunk'] = {
    alt: 'ゾウの ながい はなの なかに、ほねは はいって いるのかな',
    svg: `${ele(130, 90, 1.2)}<path d="M206 82Q236 110 222 150" style="stroke:#ffffff;stroke-width:3;stroke-dasharray:4 5;fill:none"/>${T(270, 60, 'ほねは', 'tx')}${T(270, 84, 'ある？', 'tx')}
      ${cap('ゾウの はなに ほねは ある？')}`,
  };
  F['el-lip'] = {
    alt: 'ゾウの はなは、はなと うえの くちびるが あわさって のびたもの',
    svg: `${chip(70, 70, 'はな', C.grayL, 28)}${T(70, 116, '＋', 'tx-b')}${chip(70, 150, 'くちびる', '#f3d0c8', 32)}${A('M110 110H150')}
      ${ele(220, 80, 0.9)}
      ${cap('はなと うわくちびる', 196)}`,
  };
  F['el-size'] = {
    alt: 'きょうとしどうぶつえんの ゾウ トモの はなは ながさ ひゃくはちじゅうにセンチ、おもさ さんじゅうよんキロ',
    svg: `<path d="M40 70H280" style="stroke:#a7adb4;stroke-width:30;stroke-linecap:round"/>${A('M40 110H280')}${A('M280 110H40')}${T(160, 134, 'ながさ 182センチ', 'tx')}
      ${T(160, 160, 'おもさ 34キロ', 'tx-s')}
      ${cap('トモの はな', 192)}`,
  };
  F['el-muscles'] = {
    alt: 'ひとの からだ ぜんぶの きんにくは やく ろっぴゃくごじゅう、ゾウは はなだけで やく よんまん と いわれる',
    svg: `${kid(70, 40, 1.2)}${T(70, 160, 'ひと ぜんぶ：やく650', 'tx-s')}
      <path d="M170 40Q260 40 260 150" style="fill:none;stroke:#a7adb4;stroke-width:34;stroke-linecap:round"/>${Array.from({ length: 30 }, (_, i) => { const t = i / 29, a = t * Math.PI / 2; return `<path d="M${170 + Math.sin(a) * 90 - 8} ${40 + (1 - Math.cos(a)) * 110 - 2}l14 4" style="stroke:${MUS};stroke-width:2"/>`; }).join('')}
      ${T(230, 180, 'ゾウの はな：やく40000', 'tx-s')}
      ${cap('きんにくが いっぱい', 198)}`,
  };
  F['el-lift'] = {
    alt: 'ゾウの はなは きんにくの ちからで おもい ものも もちあげる',
    svg: `${ele(120, 90, 1, 'M58 -4Q90 0 100 -30')}<rect x="200" y="30" width="60" height="34" rx="4" style="fill:${C.brown}"/>${T(230, 52, 'まるた', 'tx-w')}
      ${cap('きんにくで もちあげる')}`,
  };
  F['el-bend'] = {
    alt: 'ひとの うでは かんせつで しか まがらない。ゾウの はなは どの むきにも まがる',
    svg: `<path d="M40 120L90 80L130 110" style="fill:none;stroke:${C.skin};stroke-width:14;stroke-linecap:round;stroke-linejoin:round"/>${dot(90, 80, 6, C.red)}${T(86, 150, 'かんせつで まがる', 'tx-s')}
      <path d="M190 60Q240 40 250 90T290 120" style="fill:none;stroke:#a7adb4;stroke-width:14;stroke-linecap:round"/><path d="M200 140Q230 120 270 150" style="fill:none;stroke:#a7adb4;stroke-width:14;stroke-linecap:round;opacity:.5"/>${T(240, 176, 'どこでも まがる', 'tx-s')}
      ${cap('ほねが ないから じゆう', 198)}`,
  };
  F['el-look'] = {
    alt: 'じぶんの うでを まげて、まがる ところを たしかめる。どうぶつえんで ゾウの はなの まがりかたを みる',
    svg: `${kid(80, 40, 1.3, { arms: 'up' })}${ele(230, 90, 0.8, 'M58 -4Q100 0 80 -40Q70 -60 50 -50')}
      ${cap('どこで まがるかな')}`,
  };

  // ---------- ひまわり ----------
  const sunf = (x, y, s = 1, dir = 0, stem = 60) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 ${stem}Q${-dir * 6} ${stem / 2} ${dir * 4} 0" style="stroke:${LEAFD};stroke-width:5;fill:none"/>
    <g transform="translate(${dir * 4} 0) scale(${dir === 0 ? 1 : 0.55} 1)">${Array.from({ length: 12 }, (_, i) => `<ellipse cx="0" cy="-20" rx="6" ry="12" transform="rotate(${i * 30})" style="fill:${C.yellow}"/>`).join('')}<circle r="13" style="fill:#7a5530"/></g></g>`;
  F['sunflower-east'] = {
    alt: 'ひまわりの はなが おひさまの ほうを むいて いる？',
    svg: `${sun(260, 40, 18)}${sunf(110, 80, 1.3, 0, 70)}${T(220, 110, 'ずっと', 'tx')}${T(220, 134, 'おいかける？', 'tx')}
      ${cap('ひまわりは おひさまを おう？', 194)}`,
  };
  F['sf-track'] = {
    alt: 'そだって いる ひまわりは、あさは ひがし、ひるに にしへ むきを かえ、よるの うちに ひがしへ もどる',
    svg: `${[['あさ', -1, C.pale], ['ひる', 0, C.pale], ['よる', -1, C.night]].map(([n, d, bg], i) => `${box(14 + i * 102, 20, 96, 130, bg)}${sunf(62 + i * 102, 84, 0.8, i === 1 ? 1 : -1, 60)}${T(62 + i * 102, 168, n, 'tx-s')}`).join('')}
      ${T(40, 40, 'ひがし', 'tx-s')}${T(190, 40, 'にし', 'tx-s')}${moon(290, 40, 8)}
      ${cap('ひるに おって よるに もどる', 192)}`,
  };
  F['sf-stem'] = {
    alt: 'ひるは くきの ひがしがわが よく のびて にしへ まがる。よるは にしがわが のびて ひがしへ もどる',
    svg: `<path d="M90 160Q90 100 120 50" style="stroke:${LEAFD};stroke-width:12;fill:none"/><path d="M80 150V80" class="arw" style="stroke:${C.red}"/>${T(70, 176, 'ひる：ひがしがわが のびる', 'tx-s')}
      <path d="M230 160Q230 100 200 50" style="stroke:${LEAFD};stroke-width:12;fill:none"/><path d="M244 150V80" class="arw" style="stroke:${C.blue}"/>${T(240, 176, 'よる：にしがわ', 'tx-s')}
      ${T(30, 40, 'ひがし', 'tx-s', 'start')}${T(290, 40, 'にし', 'tx-s', 'end')}
      ${cap('くきが かわりばんこに のびる', 198)}`,
  };
  F['sf-clock'] = {
    alt: 'ひまわりの からだの なかの とけいが、のびる ための ホルモンに はたらきかける',
    svg: `${sunf(90, 70, 1, 0, 90)}${clock(220, 80, 34, 6, 0)}${A('M180 80H130')}
      ${T(220, 140, 'からだの なかの とけい', 'tx-s')}
      ${cap('なかの とけいが うごかす')}`,
  };
  F['sf-stop'] = {
    alt: 'さききった ひまわりは うごかなく なって、ひがしを むいた まま とまる',
    svg: `${[60, 130, 200, 270].map(x => sunf(x, 80, 0.8, -1, 70)).join('')}${A('M120 40H40')}${T(160, 34, 'ひがし', 'tx-s')}
      ${cap('みんな ひがしを むく')}`,
  };
  F['sf-drone'] = {
    alt: 'ドローンで にせんはっぴゃくほんの ひまわりの むきを しらべたら、へいきんは ほぼ まひがし',
    svg: `<rect x="130" y="24" width="60" height="12" rx="4" style="fill:${C.gray}"/><path d="M120 24h20M180 24h20" style="stroke:${C.gray};stroke-width:3"/>
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${40 + (i % 7) * 40}" cy="${90 + Math.floor(i / 7) * 40}" r="10" style="fill:${C.yellow}"/><path d="M${40 + (i % 7) * 40} ${90 + Math.floor(i / 7) * 40}h${12 - (i % 3) * 3}" style="stroke:#7a5530;stroke-width:3"/>`).join('')}
      ${T(270, 60, 'ひがし →', 'tx-s')}
      ${cap('へいきんは ほぼ まひがし', 192)}`,
  };
  F['sf-bees'] = {
    alt: 'ひがしむきの はなは あさ はやく あたたまり、はなに くる むしが ごばい',
    svg: `${sunf(90, 80, 1, -1, 60)}${sun(30, 40, 12)}${[0, 1, 2, 3, 4].map(i => bug(130 + (i % 3) * 18, 50 + i * 12, 0.8, C.yellow)).join('')}${T(110, 170, 'ひがしむき', 'tx-s')}
      ${sunf(250, 80, 1, 1, 60)}${bug(290, 60, 0.8, C.yellow)}${T(250, 170, 'にしむき', 'tx-s')}
      ${cap('むしが ごばい')}`,
  };
  F['sf-morning'] = {
    alt: 'ごごより あさの ほうが はれやすい ところでは、ひがしを むくと ひかりを いちばん おおく うけられる',
    svg: `${box(20, 30, 130, 110, C.pale)}${sun(85, 80, 22)}${T(85, 130, 'あさ：はれ', 'tx-s')}
      ${box(170, 30, 130, 110, C.grayL)}<ellipse cx="235" cy="76" rx="40" ry="18" style="fill:#ffffff;stroke:${C.gray}"/>${T(235, 130, 'ごご：くもり', 'tx-s')}
      ${cap('あさの ひかりを たくさん')}`,
  };
  F['sf-look'] = {
    alt: 'ひまわりばたけで、はなが どっちを むいて いるか、あさ おひさまが でる ほうと くらべる。おひさまを ちょくせつ みない',
    svg: `${sun(40, 60, 14)}${[110, 160, 210].map(x => sunf(x, 80, 0.7, -1, 60)).join('')}${kid(270, 70, 0.9)}
      ${cap('どっちを むいて いるかな')}`,
  };

  // ---------- クローバー ----------
  const leafl = (x, y, a, r = 16, col = LEAF, n = 3) => { const w = r * Math.min(0.55, 2.2 / n); return `<g transform="translate(${x} ${y}) rotate(${a})"><circle cx="${-w * 0.5}" cy="${-r * 0.85}" r="${w * 0.62}" style="fill:${col}"/><circle cx="${w * 0.5}" cy="${-r * 0.85}" r="${w * 0.62}" style="fill:${col}"/><path d="M0 0L${-w * 1.05} ${-r * 0.8}L${w * 1.05} ${-r * 0.8}Z" style="fill:${col}"/></g>`; };
  const clover = (x, y, n = 3, r = 16, col = LEAF) => `<path d="M${x} ${y}v${r * 2.4}" style="stroke:${LEAFD};stroke-width:2.5"/>${Array.from({ length: n }, (_, i) => leafl(x, y, i * 360 / n + (n === 4 ? 45 : 0), r, col, n)).join('')}`;
  F['clover-four-leaf'] = {
    alt: 'みつばの クローバーの なかに、よつばの クローバーが いっぽんだけ ある',
    svg: `${Array.from({ length: 9 }, (_, i) => clover(40 + (i % 5) * 60 + (i > 4 ? 30 : 0), 60 + (i > 4 ? 60 : 0), 3, 12)).join('')}${clover(240, 120, 4, 14, '#3f9a4f')}<circle cx="240" cy="120" r="30" style="fill:none;stroke:${C.yellow};stroke-width:3"/>
      ${cap('よつばは どうして すくない？')}`,
  };
  F['cl-count'] = {
    alt: 'よつばは みつば やく ごせんほんに いっぽん という みつもりが ある',
    svg: `${Array.from({ length: 40 }, (_, i) => clover(30 + (i % 10) * 28, 40 + Math.floor(i / 10) * 30, 3, 7)).join('')}${clover(262, 130, 4, 8, '#3f9a4f')}<circle cx="262" cy="130" r="18" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${T(160, 172, 'やく ごせんほんに いっぽん', 'tx-s')}
      ${cap('みつかるのは ほんの すこし', 196)}`,
  };
  F['cl-gene'] = {
    alt: 'よつばに なる せいしつに かかわる いでんしの めじるしが みつかった',
    svg: `<path d="M60 40Q100 70 60 100T60 160M100 40Q60 70 100 100T100 160" style="fill:none;stroke:${C.purple};stroke-width:4"/>${[60, 80, 100, 120, 140].map(y => `<path d="M68 ${y}H92" style="stroke:${C.gray};stroke-width:2"/>`).join('')}<rect x="62" y="92" width="36" height="14" rx="4" style="fill:none;stroke:${C.red};stroke-width:3"/>
      ${A('M120 100H170')}${clover(230, 90, 4, 22, '#3f9a4f')}
      ${cap('いでんしの めじるし')}`,
  };
  F['cl-weather'] = {
    alt: 'いでんしが あっても、ひの ながさや おんどが あわないと よつばは でない',
    svg: `${sun(60, 60, 18)}${T(60, 110, 'ひの ながさ', 'tx-s')}<rect x="120" y="40" width="14" height="70" rx="7" style="fill:#ffffff;stroke:${C.gray}"/><rect x="123" y="70" width="8" height="38" rx="4" style="fill:${C.red}"/>${T(127, 130, 'おんど', 'tx-s')}
      ${A('M160 80H190')}${clover(250, 60, 4, 18, '#3f9a4f')}${T(250, 140, 'そろうと でる', 'tx-s')}
      ${cap('まわりの ようすも だいじ')}`,
  };
  F['cl-mystery'] = {
    alt: 'いでんしと まわりの ようすが どう くみあわさるかは、まだ わかって いない',
    svg: `${chip(80, 90, 'いでんし', '#e2dcf2', 34)}${T(160, 96, '＋', 'tx-b')}${chip(240, 90, 'まわり', C.pale, 34)}${T(160, 150, '？', 'tx-b')}
      ${cap('くみあわせは まだ なぞ')}`,
  };
  F['cl-more'] = {
    alt: 'ときには はっぱが ごまい、ろくまい、はちまいの クローバーも みつかる',
    svg: `${[5, 6, 8].map((n, i) => `${clover(70 + i * 90, 80, n, 16)}${T(70 + i * 90, 150, ['ごまい', 'ろくまい', 'はちまい'][i], 'tx-s')}`).join('')}
      ${cap('もっと おおい ことも')}`,
  };
  F['cl-look'] = {
    alt: 'はらっぱで よつばを さがし、はっぱの まいすうを そっと かぞえる。たくさん つまない',
    svg: `<rect x="20" y="110" width="280" height="50" rx="10" style="fill:#cfe6c0"/>${Array.from({ length: 6 }, (_, i) => clover(50 + i * 44, 120, i === 4 ? 4 : 3, 9)).join('')}${kid(110, 30, 0.9)}
      ${cap('かぞえて みよう', 192)}`,
  };

  // ---------- さくら ----------
  const blossom = (x, y, r = 8, col = SAK) => Array.from({ length: 5 }, (_, i) => `<circle cx="${x + Math.cos((i * 72 - 90) * Math.PI / 180) * r * 0.7}" cy="${y + Math.sin((i * 72 - 90) * Math.PI / 180) * r * 0.7}" r="${r * 0.55}" style="fill:${col}"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * 0.25}" style="fill:${SAKD}"/>`;
  const tree = (x, y, s = 1, bloom = 1, col = SAK) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 60V0M0 20L-20 -4M0 12L22 -8" style="stroke:${C.brown};stroke-width:7;stroke-linecap:round"/>${bloom ? `<ellipse cx="0" cy="-14" rx="44" ry="32" style="fill:${col}"/>` : ''}</g>`;
  F['sakura-bloom'] = {
    alt: 'まちの さくらの きが、いっせいに まんかいに なって いる',
    svg: `${[50, 120, 190, 260].map(x => tree(x, 80, 1)).join('')}${blossom(160, 30, 12)}
      ${cap('どうして いっせいに さく？', 190)}`,
  };
  F['sk-bud'] = {
    alt: 'はなの めは まえの としの なつに できて やすみ、ふゆの さむさで めを さまし、はるの あたたかさで そだって さく',
    svg: `${flow(['なつ', 'ふゆ', 'はる'], 70, 60, 100, 30, ['#fbe3b0', COLD, SAK])}${T(60, 130, 'めが できる', 'tx-s')}${T(160, 130, 'さむさで おきる', 'tx-s')}${T(260, 130, 'そだって さく', 'tx-s')}
      ${cap('なつに めが できる')}`,
  };
  F['sk-somei'] = {
    alt: 'ソメイヨシノは えどじだいの おわりごろ、そめいむらの うえきしょくにんが つくったと される。にほんの さくらの やく はちわり',
    svg: `${adult(80, 46, 1)}<path d="M50 50L40 40" style="stroke:${C.gray};stroke-width:3"/>${tree(200, 90, 1)}${T(80, 176, 'うえきしょくにん', 'tx-s')}${T(200, 176, 'ソメイヨシノ', 'tx-s')}
      ${cap('えどの おわりごろ', 196)}`,
  };
  F['sk-graft'] = {
    alt: 'ソメイヨシノは、ほかの きに えだを つなぐ つぎきで ふやす。だから みんな おなじ いでんしの コピー',
    svg: `${tree(60, 90, 0.9)}${A('M100 80H140')}<path d="M170 150V100" style="stroke:${C.brown};stroke-width:8"/><path d="M170 100L180 70" style="stroke:#8a5a3a;stroke-width:6"/><rect x="164" y="96" width="12" height="8" style="fill:#ffffff"/>${T(170, 168, 'つぎき', 'tx-s')}
      ${[230, 280].map(x => tree(x, 90, 0.6)).join('')}${T(255, 168, 'みんな おなじ', 'tx-s')}
      ${cap('えだを つないで ふやす', 194)}`,
  };
  F['sk-together'] = {
    alt: 'おなじ いでんしなので、きおんが そろうと どの きも いっせいに さいて いっせいに ちる',
    svg: `${[80, 145, 210, 275].map(x => tree(x, 80, 0.75)).join('')}<rect x="20" y="20" width="14" height="50" rx="7" style="fill:#ffffff;stroke:${C.gray}"/><rect x="23" y="40" width="8" height="28" rx="4" style="fill:${C.red}"/>
      ${T(160, 172, 'おなじ ひに さく', 'tx')}
      ${cap('いっせいに さく', 196)}`,
  };
  F['sk-yama'] = {
    alt: 'ヤマザクラは いっぽんずつ いでんしが ちがうので、さく じきも ばらばら',
    svg: `${tree(60, 80, 0.8, 1)}${tree(130, 80, 0.8, 0)}${tree(200, 80, 0.8, 1, '#f6dde2')}${tree(270, 80, 0.8, 0)}
      ${T(160, 168, 'ヤマザクラ', 'tx')}
      ${cap('さく ひが ばらばら', 196)}`,
  };
  F['sk-fall'] = {
    alt: 'さきはじめから まんかいまで やく いっしゅうかん、さきはじめから やく とおかで ちる',
    svg: `<path d="M40 120H280" style="stroke:${C.gray};stroke-width:3"/>${[[40, 'さく'], [150, 'まんかい'], [270, 'ちる']].map(([x, n]) => `${blossom(x, 96, 12, n === 'ちる' ? '#f6dde2' : SAK)}${T(x, 146, n, 'tx-s')}`).join('')}
      ${T(95, 76, 'やく なのか', 'tx-s')}${T(160, 172, 'さいて やく とおかで ちる', 'tx-s')}
      ${[200, 220, 240].map((x, i) => `<ellipse cx="${x}" cy="${60 + i * 14}" rx="4" ry="2.5" style="fill:${SAK}"/>`).join('')}
      ${cap('とおかで ちる', 196)}`,
  };
  F['sk-sample'] = {
    alt: 'きしょうだいは きめた ひょうほんぼくで、ご〜ろくりん さいたら かいか と する',
    svg: `${tree(100, 90, 1.1, 0)}${[[80, 60], [110, 50], [126, 70], [90, 76], [70, 44]].map(([x, y]) => blossom(x, y, 8)).join('')}<rect x="160" y="130" width="84" height="26" rx="4" style="fill:#ffffff;stroke:${C.gray}"/>${T(202, 148, 'ひょうほんぼく', 'tx-s')}${L('M160 140L120 130')}
      ${T(260, 70, 'ご〜ろくりん', 'tx-s')}${T(260, 90, '＝ かいか', 'tx-b')}
      ${cap('かいかの きまり')}`,
  };
  F['sk-look'] = {
    alt: 'ちかくの さくらを なんぼんか きめて、まいにち さいた はなを かぞえる',
    svg: `${tree(70, 90, 0.8)}${tree(150, 90, 0.8)}${kid(240, 50, 1)}<rect x="270" y="60" width="34" height="44" rx="3" style="fill:#ffffff;stroke:${C.gray}"/><path d="M276 72h22M276 82h18M276 92h20" class="ln thin"/>
      ${cap('まいにち かぞえて みよう')}`,
  };

  // ---------- バナナ ----------
  const ban = (x, y, s = 1, col = BAN, dots = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -4c10 10 60 10 78-6 4-4 8 2 4 8-16 18-70 20-86 4-4-4 0-10 4-6Z" style="fill:${col}"/><path d="M38 -10l6 -6" style="stroke:#5a4a2a;stroke-width:4;stroke-linecap:round"/>${Array.from({ length: dots }, (_, i) => `<circle cx="${-24 + i * 12}" cy="${4 + (i % 2) * 3}" r="2.2" style="fill:#6b4a2a"/>`).join('')}</g>`;
  const fridge = (x, y, w = 90, h = 130) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#f4f6f8;stroke:${C.gray};stroke-width:2"/><path d="M${x} ${y + h * 0.35}H${x + w}" style="stroke:${C.gray};stroke-width:2"/><rect x="${x + w - 14}" y="${y + 10}" width="5" height="20" rx="2" style="fill:${C.gray}"/>`;
  F['banana-fridge-black'] = {
    alt: 'きいろい バナナを れいぞうこに いれると、かわが まっくろに なる',
    svg: `${ban(70, 90, 1.1)}${A('M120 90H140')}${fridge(150, 30, 70, 110)}${A('M228 90H244')}${ban(280, 94, 0.8, '#3a2f26')}
      ${cap('どうして まっくろに なるの？')}`,
  };
  F['bf-ship'] = {
    alt: 'バナナは あたたかい くにの くだもの。ふねでは じゅうさん〜じゅうよん どに たもって はこぶ',
    svg: `<path d="M40 110H280L250 150H70Z" style="fill:${C.blue}"/><rect x="90" y="70" width="140" height="40" rx="4" style="fill:#ffffff;stroke:${C.gray}"/>${ban(130, 92, 0.6, '#9ac25a')}${ban(190, 92, 0.6, '#9ac25a')}
      <path d="M20 160q20 -8 40 0t40 0t40 0t40 0t40 0t40 0t40 0" style="stroke:${C.water};stroke-width:3;fill:none"/>${T(160, 50, '13〜14ど', 'tx-b')}
      ${cap('ふねでも あたたかく', 194)}`,
  };
  F['bf-cells'] = {
    alt: 'じゅうさんど より さむいと、かわの さいぼうが こわれて くろく なる',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${30 + i * 32}" y="60" width="28" height="40" rx="6" style="fill:${BAN};stroke:#c9a838"/>`).join('')}${T(90, 124, 'ふつう', 'tx-s')}
      ${A('M168 80H190')}${T(180, 60, 'さむい', 'tx-s')}
      ${[0, 1, 2].map(i => `<path d="M${204 + i * 34} 60h24l4 20l-6 20h-22l4 -18z" style="fill:#4a3a2a"/>`).join('')}${T(254, 124, 'こわれて くろく', 'tx-s')}
      ${cap('かわの さいぼうが こわれる')}`,
  };
  F['bf-fridge'] = {
    alt: 'れいぞうこの なかは、ふねの じゅうさん〜じゅうよんど より ずっと さむい',
    svg: `${fridge(40, 30, 90, 130)}${T(85, 110, 'つめたい', 'tx-s')}<rect x="190" y="40" width="20" height="110" rx="10" style="fill:#ffffff;stroke:${C.gray}"/><rect x="194" y="120" width="12" height="26" rx="6" style="fill:${C.blue}"/>
      <path d="M214 80H232" style="stroke:${C.red};stroke-width:2"/>${T(236, 84, 'バナナに いい', 'tx-s', 'start')}<path d="M214 130H232" style="stroke:${C.blue};stroke-width:2"/>${T(236, 134, 'れいぞうこ', 'tx-s', 'start')}
      ${cap('れいぞうこは さむすぎる')}`,
  };
  F['bf-inside'] = {
    alt: 'かわが くろくても、なかみは しろくて たべられる',
    svg: `${ban(110, 90, 1.3, '#3a2f26')}<path d="M150 70Q190 40 240 60Q200 70 170 90Z" style="fill:#fff6d8;stroke:#e8d9a0"/>${ok(250, 110, 18)}
      ${cap('なかみは だいじょうぶ')}`,
  };
  F['bf-green'] = {
    alt: 'みどりの バナナを れいぞうこに いれると じゅくさない。ちゃいろい てんが でたら たべごろ',
    svg: `${ban(70, 70, 0.9, '#9ac25a')}${fridge(140, 40, 50, 70)}${ng(165, 75, 18)}${T(110, 130, 'みどりは いれない', 'tx-s')}
      ${ban(260, 80, 0.9, BAN, 5)}${T(260, 130, 'てんが でたら', 'tx-s')}
      ${cap('じゅくしてから')}`,
  };
  F['bf-wrap'] = {
    alt: 'いれるなら いっぽんずつ しんぶんしで つつんで やさいしつへ',
    svg: `<rect x="40" y="70" width="110" height="40" rx="10" style="fill:#e8e4d8;stroke:${C.gray}"/><path d="M50 80h90M50 90h80M50 100h86" class="ln thin"/>${T(95, 130, 'しんぶんし', 'tx-s')}
      ${A('M160 90H190')}${fridge(200, 30, 90, 130)}<rect x="206" y="120" width="78" height="34" rx="4" style="fill:${COLD}"/>${T(245, 142, 'やさいしつ', 'tx-s')}
      ${cap('つつんで やさいしつ', 194)}`,
  };
  F['bf-look'] = {
    alt: 'いっぽんは れいぞうこ、いっぽんは へやに おいて、つぎの ひに かわと なかみの いろを くらべる',
    svg: `${fridge(40, 30, 80, 110)}${ban(80, 120, 0.5, '#3a2f26')}${T(80, 160, 'れいぞうこ', 'tx-s')}
      <rect x="180" y="110" width="110" height="10" rx="3" style="fill:${C.brown}"/>${ban(235, 100, 0.6)}${T(235, 160, 'へや', 'tx-s')}
      ${cap('つぎの ひに くらべよう', 192)}`,
  };
  F['bf-notfreeze'] = {
    alt: 'こおるほど さむく なくても、さむすぎると くだものは いたむ。これが ていおん しょうがい',
    svg: `${ban(90, 90, 1.1, BAN)}${T(90, 150, 'こおって いない', 'tx-s')}${A('M150 90H190')}${ban(250, 90, 1.1, '#5a4a30', 0)}${T(250, 150, 'でも くろく なる', 'tx-s')}${sub('さむすぎると いたむ', 190)}`,
  };
  F['sf-humanclock'] = {
    alt: 'からだの なかの とけいが 1にちの リズムを つくる みかたは、ひとの ねむりにも つかえる',
    svg: `${clock(80, 90, 40, 7, 0)}${T(80, 160, 'ひまわり：あさ ひがし', 'tx-s')}${clock(240, 90, 40, 21, 0)}${T(240, 160, 'ひと：よる ねむく', 'tx-s')}${sub('からだの なかの とけい', 192)}`,
  };
})();
