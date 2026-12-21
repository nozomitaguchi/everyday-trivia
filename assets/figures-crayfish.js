// ザリガニの絵（crb- きほん、crm- だっぴ、crj- ニホンザリガニ、crl- きまり、crh- れきし、crw- ことば）。部品は figures-kit2.js。
// 色の約束：アメリカザリガニ＝あか、こどもの アメリカザリガニ＝うすちゃ、ニホンザリガニ＝ちゃいろ、ウチダザリガニ＝こい みどり、
// みず＝みずいろ、カルシウム（いせき）＝しろ、きんし・だめ＝あかい ばつ、よい＝みどりの まる。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, ng, ok, chip, bar, say, sun, drop, box, flow, star } = window.AHA_KIT2;
  const RED = '#c9634e', REDD = '#9e4535', YOUNG = '#b9a06a', BROWN = '#8a6a4a', UCHI = '#4f6b4f', WATER = '#cde2e8', WATERD = '#8fb8d0', MUD = '#a98055', PLANT = '#2e8a63', CAL = '#f4f1ea';
  // うえから みた ザリガニ（みぎむき）。o.col: からだの いろ、o.thorn: はさみの とげ、o.noLegs
  const cray = (x, y, s = 1, o = {}) => {
    const col = o.col || RED, dk = o.dark || REDD;
    const legs = o.noLegs ? '' : [20, 12, 4, -4].map(lx => `<path d="M${lx} 10L${lx - 6} 28M${lx} -10L${lx - 6} -28" style="stroke:${dk};stroke-width:3;stroke-linecap:round"/>`).join('');
    const abd = [0, 1, 2, 3, 4].map(i => `<rect x="${-26 - i * 10}" y="${-(11 - i)}" width="11" height="${2 * (11 - i)}" rx="3" style="fill:${col};stroke:${dk};stroke-width:1"/>`).join('');
    const fan = `<path d="M-68 0L-84 -12L-86 0L-84 12Z" style="fill:${col};stroke:${dk};stroke-width:1"/>`;
    const claw = sg => `<path d="M30 ${sg * 10}L50 ${sg * 20}" style="stroke:${dk};stroke-width:5;stroke-linecap:round"/>
      <path d="M48 ${sg * 20}Q60 ${sg * 30} 86 ${sg * 26}L66 ${sg * 22}Z" style="fill:${col};stroke:${dk};stroke-width:1.2"/>
      <path d="M50 ${sg * 18}Q66 ${sg * 12} 86 ${sg * 20}L64 ${sg * 21}Z" style="fill:${col};stroke:${dk};stroke-width:1.2"/>
      ${o.thorn ? [56, 64, 72].map(tx => `<path d="M${tx} ${sg * 27}l2 ${sg * 4}l2 ${-sg * 3}" style="fill:none;stroke:${dk};stroke-width:1.2"/>`).join('') : ''}`;
    const ant = `<path d="M38 -4Q70 -20 100 -34M38 4Q70 20 100 34" style="fill:none;stroke:${dk};stroke-width:1.5"/><path d="M40 -2l14 -6M40 2l14 6" style="stroke:${dk};stroke-width:1.5"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${legs}${ant}${claw(-1)}${claw(1)}${abd}${fan}
      <ellipse cx="10" cy="0" rx="30" ry="14" style="fill:${col};stroke:${dk};stroke-width:1.2"/><path d="M38 -3L46 0L38 3Z" style="fill:${col}"/>
      <circle cx="36" cy="-7" r="2.6" class="coal"/><circle cx="36" cy="7" r="2.6" class="coal"/></g>`;
  };
  // よこから みた ザリガニ（みぎむき）
  const craySide = (x, y, s = 1, col = RED, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${-30 - i * 11}" y="${-12 + i}" width="12" height="${20 - i * 2}" rx="3" style="fill:${col};stroke:${REDD};stroke-width:1"/>`).join('')}
      <path d="M-84 -2L-98 -10L-98 10L-86 8Z" style="fill:${col};stroke:${REDD};stroke-width:1"/>
      ${o.swim ? [0, 1, 2, 3].map(i => `<path d="M${-36 - i * 11} 8l-3 10M${-33 - i * 11} 8l2 10" style="stroke:${REDD};stroke-width:2;stroke-linecap:round"/>`).join('') : ''}
      ${[-16, -6, 4, 14].map(lx => `<path d="M${lx} 10L${lx - 4} 26" style="stroke:${REDD};stroke-width:3;stroke-linecap:round"/>`).join('')}
      <path d="M26 2L44 10" style="stroke:${REDD};stroke-width:5;stroke-linecap:round"/><path d="M42 6Q58 0 76 8L56 14Z" style="fill:${col};stroke:${REDD};stroke-width:1.2"/><path d="M44 14Q60 20 76 10L56 12Z" style="fill:${col};stroke:${REDD};stroke-width:1.2"/>
      <path d="M-30 -12Q0 -22 34 -8L42 -2L34 4L-30 10Z" style="fill:${col};stroke:${REDD};stroke-width:1.2"/>
      <circle cx="32" cy="-8" r="2.6" class="coal"/><path d="M38 -6Q70 -30 100 -26" style="fill:none;stroke:${REDD};stroke-width:1.5"/></g>`;
  const water = (y = 40, h = 140) => `<rect x="0" y="${y}" width="320" height="${h}" style="fill:${WATER}"/>`;
  const weed = (x, y, h = 50, cut = false) => `<path d="M${x} ${y}q-8 ${-h / 3} 0 ${-h * 2 / 3}q8 ${-h / 6} 0 ${-h / 3}" style="fill:none;stroke:${PLANT};stroke-width:4;stroke-linecap:round"${cut ? ' stroke-dasharray="0"' : ''}/>${cut ? '' : `<ellipse cx="${x + 6}" cy="${y - h / 2}" rx="7" ry="3" style="fill:${PLANT}"/><ellipse cx="${x - 6}" cy="${y - h * 0.75}" rx="7" ry="3" style="fill:${PLANT}"/>`}`;
  const yearTag = (x, y, s, fill = C.pale) => { const w = s.length * 9 + 26; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const frog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="26" ry="16" style="fill:#7d8f4a"/><circle cx="-12" cy="-14" r="7" style="fill:#7d8f4a"/><circle cx="12" cy="-14" r="7" style="fill:#7d8f4a"/><circle cx="-12" cy="-15" r="3" class="coal"/><circle cx="12" cy="-15" r="3" class="coal"/><path d="M-10 2q10 6 20 0" style="fill:none;stroke:#4a5a2a;stroke-width:2"/></g>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0H40L30 16H-30Z" style="fill:${C.gray}"/><rect x="-16" y="-20" width="26" height="20" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="14" y="-30" width="7" height="30" style="fill:${C.red}"/></g>`;
  const signBoard = (x, y, lines) => `<rect x="${x - 70}" y="${y}" width="140" height="${lines.length * 20 + 16}" rx="6" style="fill:#ffffff;stroke:${C.brown};stroke-width:3"/><path d="M${x} ${y + lines.length * 20 + 16}V${y + lines.length * 20 + 46}" style="stroke:${C.brown};stroke-width:5"/>${lines.map((s, i) => T(x, y + 24 + i * 20, s, 'tx-s')).join('')}`;
  const shell = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="0.55">${cray(0, 0, 1, { col: '#e8d6c2', dark: '#b89c80' })}</g>`;

  // ---------- きほん（crb-） ----------
  F['crayfish-basics'] = {
    alt: 'ザリガニは エビや カニの なかま。まえに おおきな はさみが ふたつ ある',
    svg: `${cray(150, 92, 1.3)}${T(270, 40, 'はさみ', 'tx-s')}${T(60, 150, 'しっぽ（おなか）', 'tx-s')}
      ${cap('はさみの ある エビの なかま')}`,
  };
  F['crb-crustacean'] = {
    alt: 'ザリガニ・エビ・カニは あしが 10ぽんの じっきゃくもく。ダンゴムシも おなじ こうかくるいだが あしは 14ほん',
    svg: `<rect x="10" y="20" width="300" height="150" rx="16" style="fill:${C.grayL}"/>${T(160, 42, 'こうかくるい', 'tx')}
      <rect x="22" y="54" width="196" height="106" rx="12" style="fill:${C.pale}"/>${T(120, 74, 'じっきゃくもく（あし10ぽん）', 'tx-s')}
      ${cray(70, 118, 0.42)}${T(70, 152, 'ザリガニ', 'tx-s')}
      <path d="M130 112q20 -18 44 -4q-6 8 -18 10q-14 2 -26 -6z" style="fill:${C.orange}"/>${T(150, 152, 'エビ', 'tx-s')}
      <ellipse cx="196" cy="114" rx="14" ry="10" style="fill:${C.red}"/>${T(196, 152, 'カニ', 'tx-s')}
      <ellipse cx="266" cy="112" rx="22" ry="13" style="fill:${C.gray}"/>${[0, 1, 2, 3].map(i => `<path d="M${252 + i * 9} 101v22" style="stroke:#7a8588;stroke-width:1.5"/>`).join('')}${T(266, 140, 'ダンゴムシ', 'tx-s')}${T(266, 156, 'あし14ほん', 'tx-s')}
      ${cap('エビ・カニと おなじ なかま')}`,
  };
  F['crb-body'] = {
    alt: 'からだは あたまと むねが ひとつに なった とうきょうぶと、しっぽの ような ふくぶに わかれ、かたい からで おおわれる',
    svg: `${cray(170, 96, 1.4, { noLegs: true })}<path d="M142 60H226" style="stroke:${C.blue};stroke-width:3"/>${T(184, 50, 'とうきょうぶ', 'tx-s')}
      <path d="M48 60H138" style="stroke:${C.orange};stroke-width:3"/>${T(92, 50, 'ふくぶ', 'tx-s')}
      ${T(160, 160, 'ぜんぶ かたい からで おおわれる', 'tx-s')}
      ${cap('からだは 2つに わかれる')}`,
  };
  F['crb-claw'] = {
    alt: 'あしは 5つい。いちばん まえの 1ついが はさみ。うごく かどうしと うごかない ふかどうし',
    svg: `<path d="M40 110L110 110" style="stroke:${REDD};stroke-width:12;stroke-linecap:round"/>
      <path d="M106 112Q170 150 270 128L170 118Z" style="fill:${RED};stroke:${REDD};stroke-width:2"/>
      <path d="M110 104Q170 66 270 96L176 110Z" style="fill:${RED};stroke:${REDD};stroke-width:2"/>
      <path d="M118 106Q150 100 176 108" style="fill:none;stroke:${C.yellow};stroke-width:3;stroke-dasharray:5 3"/>
      ${A('M236 64Q246 76 240 92')}${T(222, 56, 'うごく ゆび', 'tx-s')}${T(210, 164, 'うごかない ゆび', 'tx-s')}${T(128, 92, 'すじ', 'tx-s')}
      ${cap('はさみも あしの なかま')}`,
  };
  F['crb-swimmerets'] = {
    alt: 'おなかの したには、ちいさな あし「ふくし」が ならぶ。メスは ふくしで たまごを かかえ、みずを おくる',
    svg: `${water(20, 160)}${craySide(180, 90, 1.3, RED, { swim: true })}<circle cx="92" cy="122" r="12" style="fill:none;stroke:${C.yellow};stroke-width:3"/>
      ${T(92, 156, 'ふくし', 'tx-s')}${[0, 1, 2].map(i => `<path d="M${70 + i * 12} 146q4 -6 0 -12" style="fill:none;stroke:${WATERD};stroke-width:2"/>`).join('')}
      ${cap('おなかの ちいさな あし')}`,
  };
  F['crb-antenna'] = {
    alt: 'あたまには みじかい だい1しょっかくと ながい だい2しょっかく、えの さきの め。えらは からの うちがわ',
    svg: `${cray(120, 100, 1.3)}<circle cx="168" cy="91" r="9" style="fill:none;stroke:${C.yellow};stroke-width:2.5"/>${T(160, 70, 'め', 'tx-s')}
      ${T(268, 40, 'ながい しょっかく', 'tx-s')}${T(222, 90, 'みじかい', 'tx-s')}
      <ellipse cx="128" cy="100" rx="22" ry="8" style="fill:none;stroke:${C.blue};stroke-width:2.5;stroke-dasharray:4 3"/>${T(116, 160, 'からの なかに えら', 'tx-s')}
      ${cap('しょっかく 2つい と えら')}`,
  };
  F['crb-three'] = {
    alt: 'にほんには 3しゅるい。ニホンザリガニ（もとから・ちいさい・ちゃいろ）、アメリカザリガニ（あか）、ウチダザリガニ（こい みどり）',
    svg: `${cray(50, 80, 0.34, { col: BROWN, dark: '#5e4630' })}${T(48, 128, 'ニホン', 'tx-s')}${T(48, 146, 'もとから', 'tx-s')}
      ${cray(158, 80, 0.5, { thorn: true })}${T(150, 128, 'アメリカ', 'tx-s')}${T(150, 146, '1927ねん〜', 'tx-s')}
      ${cray(264, 80, 0.5, { col: UCHI, dark: '#30442f' })}${T(250, 128, 'ウチダ', 'tx-s')}${T(250, 146, 'ほっかいどう', 'tx-s')}
      ${cap('にほんの 3しゅるい')}`,
  };
  F['crb-color'] = {
    alt: 'わかい アメリカザリガニは うすい ちゃいろや みどりっぽい いろ、おとなに なると あかく なる',
    svg: `${cray(70, 96, 0.6, { col: YOUNG, dark: '#7f6a3e' })}${T(66, 150, 'こども', 'tx-s')}${A('M130 96H170')}
      ${cray(222, 96, 0.85, { thorn: true })}${T(216, 160, 'おとな', 'tx-s')}
      ${cap('おとなに なると あかい')}`,
  };
  F['crb-food'] = {
    alt: 'アメリカザリガニは おちば、も、みずくさ、みずの むし、オタマジャクシ、さかなまで なんでも たべる',
    svg: `${cray(160, 100, 0.9)}
      <path d="M30 40q14 -12 28 0q-14 12 -28 0z" style="fill:${C.brown}"/>${T(44, 64, 'おちば', 'tx-s')}
      ${weed(110, 70, 40)}${T(110, 82, 'みずくさ', 'tx-s')}
      <ellipse cx="270" cy="40" rx="14" ry="7" style="fill:${C.blue}"/><path d="M256 40l-8 -6v12z" style="fill:${C.blue}"/>${T(266, 64, 'さかな', 'tx-s')}
      <ellipse cx="44" cy="150" rx="8" ry="6" style="fill:#5b4636"/><path d="M36 150q-12 4 -16 -2" style="fill:none;stroke:#5b4636;stroke-width:3"/>${T(56, 172, 'オタマジャクシ', 'tx-s')}
      ${chip(272, 150, 'むし', C.grayL, 18)}
      ${cap('なんでも たべる')}`,
  };
  F['crb-look'] = {
    alt: 'すいそうの ザリガニの はさみ 1ついと あるく あし 4ついを かぞえる。てを いれずに みるだけ',
    svg: `<rect x="30" y="30" width="200" height="130" rx="8" style="fill:${WATER};stroke:${C.gray};stroke-width:3"/>${cray(140, 100, 0.85)}
      ${[0, 1, 2, 3, 4].map(i => T(254 + (i % 2) * 22, 50 + i * 24, String(i + 1), 'tx-b')).join('')}
      ${cap('あしを かぞえよう（みるだけ）')}`,
  };

  // ---------- だっぴ（crm-） ----------
  F['crayfish-molt'] = {
    alt: 'ザリガニは ふるい からを ぬいで、ひとまわり おおきく なる',
    svg: `${shell(90, 96, 0.8)}${A('M150 96H176')}${cray(226, 96, 0.82)}
      ${T(84, 160, 'ぬけがら', 'tx-s')}${T(222, 166, 'おおきく なった', 'tx-s')}
      ${cap('からを ぬいで おおきく')}`,
  };
  F['crm-grow'] = {
    alt: 'からだの そとの からが ほねの かわり。からは のびないので、なかみだけ おおきく なれない',
    svg: `<rect x="70" y="60" width="180" height="70" rx="30" style="fill:none;stroke:${REDD};stroke-width:6"/><rect x="86" y="72" width="148" height="46" rx="20" style="fill:${C.pink}"/>
      ${A('M60 95H30')}${A('M260 95H290')}${ng(160, 40, 10)}
      ${T(160, 156, 'かたい からは のびない', 'tx-s')}
      ${cap('から＝そとがわの ほね')}`,
  };
  F['crm-newshell'] = {
    alt: 'だっぴの すこし まえ、ふるい からの うちがわで あたらしい からが できる',
    svg: `<path d="M40 70H280" style="stroke:${REDD};stroke-width:10"/>${T(160, 56, 'ふるい から', 'tx-s')}
      <path d="M40 92Q90 86 160 92T280 92" style="fill:none;stroke:${C.orange};stroke-width:6;stroke-dasharray:10 4"/>${T(160, 118, 'あたらしい から（しわしわ）', 'tx-s')}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${60 + i * 34}" cy="144" r="10" style="fill:${C.pink}"/>`).join('')}${T(160, 172, 'さいぼう', 'tx-s')}
      ${cap('うちがわで あたらしい から')}`,
  };
  F['crm-soft'] = {
    alt: 'ぬいだ すぐ あとの からは やわらかく のびる。かたまる まえに からだが ひとまわり おおきく なる',
    svg: `${cray(80, 92, 0.6, { col: '#e7b2a4', dark: '#c98878' })}${T(70, 150, 'ふにゃふにゃ', 'tx-s')}${A('M130 92H168')}
      ${cray(224, 92, 0.78, { col: '#e7b2a4', dark: '#c98878' })}<path d="M180 60L300 60M180 124L300 124" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 3"/>${T(236, 156, 'のびて おおきく', 'tx-s')}
      ${cap('やわらかい うちに おおきく')}`,
  };
  F['crm-gastrolith'] = {
    alt: 'だっぴの まえ、いの かべに できる 1ついの いせきに カルシウムを ためる',
    svg: `${craySide(160, 96, 1.4, '#e7c4b8')}<ellipse cx="170" cy="74" rx="34" ry="16" style="fill:#f8e9e0;stroke:${C.gray};stroke-width:2"/>
      <circle cx="156" cy="74" r="7" style="fill:${CAL};stroke:#b8b0a0;stroke-width:2"/><circle cx="184" cy="74" r="7" style="fill:${CAL};stroke:#b8b0a0;stroke-width:2"/>
      ${T(170, 44, 'い（いぶくろ）', 'tx-s')}${T(80, 160, 'いせき＝カルシウムの つぶ', 'tx-s', 'start')}
      ${cap('いの なかに カルシウムを ためる')}`,
  };
  F['crm-acc'] = {
    alt: 'いせきの カルシウムは けっしょうに なって いない ので とけやすく、すぐ つかえる',
    svg: `${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => `<rect x="${40 + c * 20}" y="${50 + r * 20}" width="16" height="16" style="fill:${C.blue}"/>`).join('')).join('')}${T(80, 148, 'けっしょう', 'tx-s')}${T(80, 166, 'とけにくい', 'tx-s')}
      ${[[200, 60], [232, 52], [262, 70], [214, 92], [250, 100], [196, 118], [236, 128], [270, 116]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:${CAL};stroke:#b8b0a0;stroke-width:2"/>`).join('')}${T(234, 148, 'いせき', 'tx-s')}${T(234, 166, 'とけやすい', 'tx-s')}
      ${cap('ばらばらで とけやすい')}`,
  };
  F['crm-dissolve'] = {
    alt: 'だっぴの あと、いせきは 2〜3にちで とけて、あたらしい からを かためる ざいりょうに なる',
    svg: `${flow(['いせき', 'とける', 'から'], 90, 60, 100, 34, [CAL, WATER, RED])}${T(110, 140, '2〜3にち', 'tx-s')}
      ${cap('とかして からを かためる')}`,
  };
  F['crm-count'] = {
    alt: 'ニホンザリガニの こどもは 1ねんに やく 9かい だっぴ。たまごを うめるまで やく 5ねん、じゅみょう やく 10ねん',
    svg: `${Array.from({ length: 9 }, (_, i) => `<circle cx="${40 + i * 30}" cy="70" r="11" style="fill:${BROWN}"/>${T(40 + i * 30, 75, String(i + 1), 'tx-w')}`).join('')}${T(160, 40, 'こどもは 1ねんに やく 9かい', 'tx-s')}
      ${bar(90, 110, 85, 18, C.orange, 'おとなまで', '5ねん')}${bar(90, 140, 170, 18, BROWN, 'じゅみょう', '10ねん')}
      ${cap('ニホンザリガニは ゆっくり')}`,
  };
  F['crm-red'] = {
    alt: 'アメリカザリガニは だっぴを くりかえして おとなに なると あかく なる。のがいの へいきん じゅみょうは 1ねん たらず',
    svg: `${cray(50, 90, 0.35, { col: YOUNG, dark: '#7f6a3e' })}${A('M84 90H100')}${cray(140, 90, 0.5, { col: '#c4874f', dark: '#8a5a30' })}${A('M186 90H200')}${cray(250, 90, 0.7, { thorn: true })}
      ${T(160, 150, 'だっぴの たびに あかく', 'tx-s')}
      ${cap('こどもから おとなへ')}`,
  };
  F['crm-compare'] = {
    alt: 'ダンゴムシは からだを はんぶんずつ ぬぐ。セミは せなかが われて おとなが でる',
    svg: `<ellipse cx="70" cy="80" rx="40" ry="20" style="fill:${C.gray}"/><path d="M70 60V100" style="stroke:#ffffff;stroke-width:3"/><ellipse cx="90" cy="80" rx="20" ry="20" style="fill:#e7e3dc" opacity="0.8"/>${T(70, 130, 'ダンゴムシ', 'tx-s')}${T(70, 148, 'はんぶんずつ', 'tx-s')}
      <ellipse cx="250" cy="80" rx="24" ry="36" style="fill:#c4935a"/><path d="M250 50V90" style="stroke:#ffffff;stroke-width:3"/>${T(250, 130, 'セミ', 'tx-s')}${T(250, 148, 'せなかが われる', 'tx-s')}
      ${shell(160, 80, 0.42)}${T(160, 130, 'ザリガニ', 'tx-s')}
      ${cap('ぬぎかたは いろいろ')}`,
  };
  F['crm-look'] = {
    alt: 'ぬけがらと ほんたいを ならべて おおきさを くらべる。だっぴした ばかりの ザリガニは さわらない',
    svg: `<rect x="20" y="30" width="280" height="130" rx="8" style="fill:${WATER};stroke:${C.gray};stroke-width:3"/>${shell(100, 96, 0.7)}${cray(226, 96, 0.8)}
      ${T(100, 150, 'ぬけがら', 'tx-s')}${T(226, 150, 'ほんたい', 'tx-s')}
      ${cap('どっちが おおきい？（みるだけ）')}`,
  };

  // ---------- ニホンザリガニ（crj-） ----------
  F['crayfish-nihon'] = {
    alt: 'ニホンザリガニは にほんに もとから いる、ちいさな ちゃいろの ザリガニ',
    svg: `${water(20, 160)}<ellipse cx="80" cy="150" rx="50" ry="18" style="fill:${C.gray}"/><path d="M200 156q14 -12 28 0q-14 12 -28 0z" style="fill:${C.brown}"/>
      ${cray(170, 96, 0.8, { col: BROWN, dark: '#5e4630' })}
      ${cap('にほんに もとから いる ザリガニ')}`,
  };
  F['crj-only'] = {
    alt: 'にほんに もとから いるのは ニホンザリガニ だけ。アメリカザリガニと ウチダザリガニは きたアメリカから',
    svg: `<path d="M196 30q20 10 14 30q-10 20 -30 40q-20 24 -50 34q-20 6 -28 -4q10 -10 30 -16q30 -14 44 -40q10 -24 20 -44z" style="fill:${C.green}" opacity="0.35"/>
      ${cray(190, 52, 0.35, { col: BROWN, dark: '#5e4630' })}${T(250, 56, 'ニホン', 'tx-s')}
      ${cray(60, 150, 0.32, { thorn: true })}${cray(60, 100, 0.34, { col: UCHI, dark: '#30442f' })}${T(60, 178, 'きたアメリカから', 'tx-s')}${A('M100 128Q130 140 150 120')}
      ${cap('もとから いるのは 1しゅ だけ')}`,
  };
  F['crj-cold'] = {
    alt: 'すむのは すいおん 20ど いかの つめたく すんだ かわの みなもとや わきみず',
    svg: `<path d="M0 60L80 30L150 70L230 20L320 60V200H0Z" style="fill:${C.green}" opacity="0.3"/><path d="M120 90Q150 120 170 140Q200 170 260 178" style="fill:none;stroke:${WATERD};stroke-width:16;stroke-linecap:round"/>
      ${drop(112, 84, 1.4)}${T(70, 110, 'わきみず', 'tx-s')}
      <rect x="210" y="74" width="14" height="50" rx="7" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="214" y="100" width="6" height="20" style="fill:${C.blue}"/>${T(232, 96, '20ど いか', 'tx-s', 'start')}
      ${cray(196, 150, 0.3, { col: BROWN, dark: '#5e4630' })}
      ${cap('つめたく きれいな みず')}`,
  };
  F['crj-compare'] = {
    alt: 'ニホンザリガニは 5〜7センチで ちゃいろ、とげが ない。アメリカザリガニは やく 10センチで あかく、はさみに とげ',
    svg: `${cray(70, 86, 0.55, { col: BROWN, dark: '#5e4630' })}${T(64, 140, 'ニホン', 'tx-s')}${T(64, 158, '5〜7cm とげ なし', 'tx-s')}
      ${cray(220, 86, 0.95, { thorn: true })}${T(214, 150, 'アメリカ', 'tx-s')}${T(214, 168, 'やく10cm とげ あり', 'tx-s')}
      ${cap('おおきさ・いろ・とげ')}`,
  };
  F['crj-leaf'] = {
    alt: 'かわぞこに たまった おちばと むしを たべる',
    svg: `${water(20, 160)}<rect x="0" y="150" width="320" height="30" style="fill:${MUD}"/>
      ${[[40, 146], [90, 150], [250, 148], [290, 152]].map(([x, y], i) => `<path transform="translate(${x} ${y}) rotate(${i * 20 - 20})" d="M-14 0q14 -12 28 0q-14 12 -28 0z" style="fill:${C.brown}"/>`).join('')}
      ${cray(170, 120, 0.6, { col: BROWN, dark: '#5e4630' })}<path d="M60 20q10 30 0 60" style="fill:none;stroke:${C.green};stroke-width:3"/><path d="M60 50q16 -4 22 8q-16 4 -22 -8z" style="fill:${C.green}"/>
      ${cap('もりの おちばを たべる')}`,
  };
  F['crj-eggs'] = {
    alt: 'あきに こうび、はるに メスが 40〜60この たまごを おなかに かかえ、ふくしで みずを おくる。6がつに こどもが かえる',
    svg: `${craySide(180, 80, 1.2, BROWN, { swim: true })}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${104 - (i % 4) * 10}" cy="${104 + Math.floor(i / 4) * 9}" r="5" style="fill:#3d3328"/>`).join('')}
      ${T(74, 150, '40〜60こ', 'tx-s')}${flow(['あき', 'はる', '6がつ'], 156, 140, 60, 22, [C.pale, C.pink, '#bfe0cf'])}
      ${cap('たまごを かかえて まもる')}`,
  };
  F['crj-life'] = {
    alt: 'ニホンザリガニの じゅみょうは やく 10ねん。アメリカザリガニは のがいで 1ねん たらず、たまごは 200〜1000こ',
    svg: `${bar(110, 54, 200, 22, BROWN, 'ニホン', '')}${T(210, 70, '10ねん', 'tx-w')}${bar(110, 90, 20, 22, RED, 'アメリカ', '1ねん たらず')}
      ${T(160, 140, 'たまご ニホン 40〜60こ ／ アメリカ 200〜1000こ', 'tx-s')}
      ${cap('すくなく うんで ながいき')}`,
  };
  F['crj-odate'] = {
    alt: 'あきたけん おおだてしは ニホンザリガニの すむ みなみの はし。1934ねんに くにの てんねんきねんぶつ',
    svg: `<path d="M180 20q30 10 24 40q-6 30 -30 60q-20 20 -44 30q-14 4 -18 -6q20 -16 36 -40q20 -30 22 -50q2 -24 10 -34z" style="fill:${C.green}" opacity="0.35"/>
      <path d="M150 40Q150 46 156 48" style="fill:none"/>${star(150, 70, 10, C.red)}${T(110, 74, 'おおだて', 'tx-s', 'end')}
      <path d="M90 86H220" style="stroke:${C.red};stroke-width:2;stroke-dasharray:6 4"/>${T(226, 90, 'みなみの はし', 'tx-s', 'start')}
      ${yearTag(160, 150, '1934ねん てんねんきねんぶつ')}
      ${cap('おおだては みなみの はし')}`,
  };
  F['crj-threat'] = {
    alt: 'かいはつや かわの こうじ、もりの ばっさい、みずの よごれ、とりすぎ、そとから きた ザリガニの カビの びょうきで へった',
    svg: `${cray(160, 70, 0.6, { col: BROWN, dark: '#5e4630' })}
      ${[['こうじ', 46, 126], ['きりたおし', 122, 144], ['よごれ', 200, 144], ['カビ', 274, 126]].map(([s, x, y]) => `${chip(x, y, s, C.grayL, 26)}${A(`M${x + (160 - x) * 0.25} ${y - 26}L${160 - (160 - x) * 0.3} 100`)}`).join('')}
      ${cap('すみかが へった')}`,
  };
  F['crj-redlist'] = {
    alt: '2000ねんに ぜつめつきぐ 2るい、2023ねんに うりかいが きせいされる しゅに なった',
    svg: `${yearTag(90, 70, '2000ねん', C.pale)}${T(90, 100, 'ぜつめつきぐ', 'tx-s')}${A('M150 80H180')}${yearTag(240, 70, '2023ねん', C.pale)}${T(240, 100, 'うりかい きんし', 'tx-s')}
      ${cray(160, 150, 0.35, { col: BROWN, dark: '#5e4630' })}
      ${cap('まもる きまり')}`,
  };
  F['crj-look'] = {
    alt: 'すいぞくかんや ずかんで、ニホンザリガニと アメリカザリガニの おおきさ・いろ・とげを くらべる',
    svg: `<rect x="20" y="24" width="280" height="140" rx="10" style="fill:#ffffff;stroke:${C.gray};stroke-width:3"/><path d="M160 24V164" style="stroke:${C.gray};stroke-width:2"/>
      ${cray(86, 92, 0.45, { col: BROWN, dark: '#5e4630' })}${cray(236, 92, 0.75, { thorn: true })}${T(86, 150, 'ニホン', 'tx-s')}${T(236, 150, 'アメリカ', 'tx-s')}
      ${cap('ならべて くらべよう')}`,
  };

  // ---------- きまり（crl-） ----------
  F['crayfish-rules'] = {
    alt: 'アメリカザリガニは いえで かうのは よいが、そとに にがすのは だめ',
    svg: `<rect x="20" y="40" width="120" height="100" rx="10" style="fill:${WATER};stroke:${C.gray};stroke-width:3"/>${cray(80, 92, 0.45)}${ok(80, 160, 12)}
      ${water(60, 80).replace('x="0"', 'x="180"').replace('width="320"', 'width="130"')}${cray(246, 100, 0.45)}${ng(246, 100, 26)}
      ${T(80, 30, 'かう', 'tx-s')}${T(246, 50, 'にがす', 'tx-s')}
      ${cap('かうのは よい、にがすのは だめ')}`,
  };
  F['crl-what'] = {
    alt: 'もとは にほんに いなかった いきもので、がいの おおきい ものを くにが とくていがいらいせいぶつに きめる',
    svg: `${ship(80, 80, 1)}${A('M130 80H170')}<rect x="180" y="40" width="120" height="80" rx="12" style="fill:${C.pale}"/>${T(240, 74, 'とくてい', 'tx-s')}${T(240, 94, 'がいらいせいぶつ', 'tx-s')}
      ${T(80, 130, 'そとから きた', 'tx-s')}${T(240, 140, 'かう・はこぶ・にがす', 'tx-s')}${T(240, 158, 'うる → だめ', 'tx-s')}
      ${cap('くにが きめた きまり')}`,
  };
  F['crl-date'] = {
    alt: '2023ねん 6がつ 1にちから じょうけんつき とくていがいらいせいぶつ',
    svg: `<rect x="100" y="30" width="120" height="110" rx="10" style="fill:#ffffff;stroke:${C.gray};stroke-width:3"/><rect x="100" y="30" width="120" height="30" rx="10" style="fill:${C.red}"/>
      ${T(160, 52, '2023ねん', 'tx-w')}${T(160, 112, '6/1', 'tx-b')}
      ${T(160, 168, 'じょうけんつき とくていがいらいせいぶつ', 'tx-s')}
      ${cap('2023ねんから')}`,
  };
  F['crl-keep'] = {
    alt: 'いえで ペットとして かうのは きょか なしで よい。つかまえて かうのも よい',
    svg: `<path d="M40 80L110 30L180 80V160H40Z" style="fill:${C.pale}"/><rect x="70" y="100" width="80" height="50" rx="6" style="fill:${WATER};stroke:${C.gray};stroke-width:2"/>${cray(110, 126, 0.3)}
      ${kid(240, 70, 0.9)}${ok(110, 60, 14)}
      ${cap('いえで かうのは よい')}`,
  };
  F['crl-ng'] = {
    alt: 'のがいに はなす・にがす、ゆにゅう、うる、かう（こうにゅう）、たくさんの ひとに くばるのは きんし',
    svg: `${[['にがす', 60, 50], ['ゆにゅう', 160, 50], ['うる', 260, 50], ['かう', 100, 122], ['くばる', 220, 122]].map(([s, x, y]) => `<circle cx="${x}" cy="${y}" r="22" style="fill:${C.grayL}"/>${ng(x, y, 13)}${T(x, y + 40, s, 'tx-s')}`).join('')}
      ${cap('この 5つは だめ')}`,
  };
  F['crl-give'] = {
    alt: 'たくさんの ひとに くばるのは だめ。ともだちに すこし ただで ゆずるのは よい',
    svg: `${kid(60, 50, 0.6)}${[0, 1, 2, 3, 4].map(i => `${face(140 + i * 34, 70, 0.5)}`).join('')}${A('M84 70H118')}${ng(210, 110, 14)}${T(210, 140, 'たくさんに くばる', 'tx-s')}
      ${cap('ともだちに ゆずるのは よい')}
      ${T(60, 140, 'ゆずる', 'tx-s')}${ok(60, 160, 10)}`,
  };
  F['crl-release'] = {
    alt: 'みずあそびで つかまえて その ばで すぐ はなすのは よい。いちど もちかえったら おなじ ばしょでも はなせない',
    svg: `${water(110, 70)}${kid(70, 30, 0.7)}${cray(110, 140, 0.3)}${A('M96 90Q100 116 106 128')}${ok(40, 150, 12)}
      <path d="M180 60L220 30L260 60V100H180Z" style="fill:${C.pale}"/>${A('M240 104Q250 120 246 136')}${cray(250, 150, 0.3)}${ng(250, 150, 20)}
      ${cap('その ばは よい、もちかえったら だめ')}`,
  };
  F['crl-why'] = {
    alt: '2020ねんに やく 65まん せたいで やく 540まんびき かわれて いた。ぜんぶ きんしだと たくさん すてられる おそれ',
    svg: `${Array.from({ length: 12 }, (_, i) => cray(40 + (i % 6) * 48, 50 + Math.floor(i / 6) * 40, 0.22)).join('')}${T(160, 120, 'やく 540まんびき（2020ねん）', 'tx-s')}
      ${say(80, 136, 160, 30, 'ぜんぶ だめ → すてられる？')}
      ${cap('だから すこし ゆるめた')}`,
  };
  F['crl-plants'] = {
    alt: 'アメリカザリガニが みずくさを きると、たまごを うむ ばしょや かくれがが なくなり、みずが にごる',
    svg: `${water(20, 160)}${weed(50, 170, 120)}${weed(90, 170, 100)}${T(70, 40, 'まえ', 'tx-s')}
      <path d="M200 170v-24M230 170v-20M260 170v-26" style="stroke:${PLANT};stroke-width:4"/><rect x="170" y="30" width="150" height="150" style="fill:${MUD}" opacity="0.35"/>${cray(240, 110, 0.5)}${T(240, 40, 'あと（にごる）', 'tx-s')}
      ${cap('みずくさが きられる')}`,
  };
  F['crl-eat'] = {
    alt: 'もとから いる みずの むし、カエル、さかな、かいを たべる。ニホンザリガニに びょうきを うつす おそれ',
    svg: `${cray(160, 96, 0.8)}${frog(46, 60, 0.6)}<ellipse cx="270" cy="56" rx="16" ry="8" style="fill:${C.blue}"/>${chip(46, 150, 'むし', C.grayL, 20)}<path d="M270 144a12 12 0 1 1 0.1 0z" style="fill:${C.brown}"/>${T(270, 176, 'かい', 'tx-s')}
      ${cap('もとから いる いきものを たべる')}`,
  };
  F['crl-uchida'] = {
    alt: 'ウチダザリガニは 2006ねんに とくていがいらいせいぶつ。いえで かう ことも できない',
    svg: `${cray(110, 96, 0.9, { col: UCHI, dark: '#30442f' })}${ng(250, 80, 24)}${T(250, 130, 'かうのも だめ', 'tx-s')}${yearTag(250, 40, '2006ねん')}
      ${cap('ウチダザリガニは もっと きびしい')}`,
  };
  F['crl-look'] = {
    alt: 'こうえんの いけの かんばんに「いきものを はなさないで」と かいて ないか さがす',
    svg: `${water(130, 50)}${signBoard(110, 26, ['いきものを', 'はなさないで'])}${adult(250, 50, 0.7)}${kid(206, 80, 0.55)}
      ${cap('かんばんを さがそう')}`,
  };

  // ---------- れきし（crh-） ----------
  F['crayfish-history'] = {
    alt: '1927ねん、アメリカザリガニは ふねで アメリカから にほんへ きた',
    svg: `<rect x="0" y="110" width="320" height="70" style="fill:${WATER}"/>${ship(160, 106, 1.6)}${cray(160, 64, 0.3)}
      ${T(40, 60, 'アメリカ', 'tx-s')}${T(290, 60, 'にほん', 'tx-s')}${A('M60 80H110')}${A('M210 80H262')}
      ${cap('1927ねん、ふねで にほんへ')}`,
  };
  F['crh-1918'] = {
    alt: '1918ねん、たべる ための おおきな カエル ウシガエルが アメリカから もちこまれ かくちで そだてられた',
    svg: `${frog(110, 100, 1.5)}${yearTag(240, 60, '1918ねん')}${T(240, 100, 'ウシガエル', 'tx-s')}${T(240, 120, 'たべる ため', 'tx-s')}
      ${cap('まず カエルが きた')}`,
  };
  F['crh-1927'] = {
    alt: '1927ねん 5がつ 12にち、ウシガエルの えさに する ため、アメリカザリガニが おおふなの ようしょくじょうへ',
    svg: `${frog(240, 110, 1)}${cray(90, 110, 0.6)}${A('M150 110H206')}${T(178, 98, 'えさ', 'tx-s')}${yearTag(160, 44, '1927ねん 5がつ 12にち')}
      ${cap('カエルの えさとして')}`,
  };
  F['crh-27'] = {
    alt: '100ぴき おくられたが とちゅうで ほとんど しに、ついたのは 27ひき（20ぴきの せつも）',
    svg: `${Array.from({ length: 100 }, (_, i) => `<circle cx="${24 + (i % 20) * 14}" cy="${40 + Math.floor(i / 20) * 16}" r="5" style="fill:${i < 27 ? RED : '#d9d4cc'}"/>`).join('')}
      ${T(160, 140, '100ぴき → 27ひき', 'tx')}
      ${cap('ついたのは ほんの すこし')}`,
  };
  F['crh-origin'] = {
    alt: 'ふるさとは アメリカ なんぶの ミシシッピがわの かこうの しっち。あつさや よごれた みずにも つよい',
    svg: `<path d="M120 20Q130 60 150 90Q170 120 160 150" style="fill:none;stroke:${WATERD};stroke-width:8"/><ellipse cx="160" cy="160" rx="60" ry="14" style="fill:${C.green}" opacity="0.4"/>
      ${star(160, 156, 9, C.red)}${T(90, 60, 'ミシシッピがわ', 'tx-s')}${T(250, 150, 'しっち', 'tx-s')}${sun(270, 50, 14)}
      ${cap('アメリカ なんぶの しっちから')}`,
  };
  F['crh-escape'] = {
    alt: 'ようしょくじょうが とじられ、ザリガニは ちかくの かわや たんぼ、ようすいろへ にげだした',
    svg: `<rect x="30" y="40" width="100" height="70" rx="6" style="fill:${C.pale};stroke:${C.gray};stroke-width:2"/>${T(80, 80, 'ようしょくじょう', 'tx-s')}${ng(80, 30, 10)}
      <rect x="160" y="120" width="150" height="50" style="fill:${C.green}" opacity="0.3"/><path d="M150 150H320" style="stroke:${WATERD};stroke-width:10"/>
      ${A('M110 110Q140 140 180 146')}${cray(240, 146, 0.3)}${T(240, 110, 'かわ・たんぼ', 'tx-s')}
      ${cap('にげだして ひろがる')}`,
  };
  F['crh-spread'] = {
    alt: '1930ねんだいに とうきょう・さいたま・ちば、あらかわぞいに 30ねんほどで きたかんとうへ',
    svg: `${chip(110, 140, 'おおふな', C.pale, 30)}${chip(150, 80, 'とうきょう', C.grayL, 30)}${chip(220, 60, 'さいたま', C.grayL, 30)}${chip(240, 130, 'ちば', C.grayL, 24)}
      ${A('M126 116L138 106')}${A('M178 72L190 68')}${A('M176 96L216 120')}${T(70, 50, '1930ねんだい', 'tx-s')}
      ${cap('かんとうに ひろがる')}`,
  };
  F['crh-1960'] = {
    alt: '1960ねんだいには ほっかいどう いがいの すべての とふけんに ひろがった',
    svg: `<path d="M240 20q20 4 22 20q-10 12 -30 8q-12 -14 8 -28z" style="fill:${C.gray}" opacity="0.5"/>
      <path d="M220 60q16 10 6 40q-14 30 -50 50q-40 20 -80 20q-30 0 -40 -10q30 -10 70 -26q50 -24 70 -54q10 -14 24 -20z" style="fill:${RED}" opacity="0.6"/>
      ${T(244, 66, 'ほっかいどう', 'tx-s')}${T(110, 120, 'ぜんぶの とふけん', 'tx-s')}${yearTag(80, 40, '1960ねんだい')}
      ${cap('ほっかいどう いがい ぜんぶへ')}`,
  };
  F['crh-pets'] = {
    alt: 'ペットショップや よみせで うられ、すてられたり、がっこうで そだてた ものが はなされたり した',
    svg: `<path d="M30 60L80 30L130 60Z" style="fill:${C.red}"/><rect x="36" y="60" width="88" height="60" style="fill:${C.pale}"/>${T(80, 96, 'よみせ', 'tx-s')}
      ${A('M134 100H170')}${water(120, 60).replace('x="0"', 'x="180"').replace('width="320"', 'width="130"')}${cray(246, 150, 0.35)}${kid(220, 50, 0.6)}
      ${cap('ひとが はこんで すてた')}`,
  };
  F['crh-walk'] = {
    alt: 'こうずいや つながった すいろ、りくを あるいても うつる。4かで 17キロ うごいた きろくも',
    svg: `<rect x="0" y="120" width="100" height="60" style="fill:${WATER}"/><rect x="220" y="120" width="100" height="60" style="fill:${WATER}"/><rect x="100" y="130" width="120" height="50" style="fill:#c9b98a"/>
      ${cray(160, 116, 0.4)}${A('M200 100H240')}${T(160, 60, '4かで 17キロ', 'tx')}
      ${cap('りくを あるいて うつる')}`,
  };
  F['crh-uchida'] = {
    alt: '1926〜1930ねんごろ、のうりんしょうが たべる ために ウチダザリガニを もちこみ、ましゅうこで ふえた',
    svg: `<ellipse cx="220" cy="110" rx="70" ry="40" style="fill:${WATERD}"/>${cray(220, 110, 0.5, { col: UCHI, dark: '#30442f' })}${T(220, 170, 'ましゅうこ', 'tx-s')}
      ${yearTag(80, 60, '1926〜1930ねん')}${T(80, 96, 'たべる ため', 'tx-s')}
      ${cap('ほっかいどうには ウチダザリガニ')}`,
  };
  F['crh-2023'] = {
    alt: '2023ねん 6がつ 1にち、じょうけんつき とくていがいらいせいぶつに なり、にがすのは きんし',
    svg: `${yearTag(160, 40, '2023ねん 6がつ 1にち')}${water(80, 90)}${cray(160, 130, 0.5)}${ng(160, 130, 30)}
      ${cap('にがさない きまり')}`,
  };
  F['crh-table'] = {
    alt: 'ねんぴょう：1918 ウシガエル、1927 アメリカザリガニ、1930ねんだい かんとう、1960ねんだい ぜんこく、2023 きまり',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:4"/>
      ${[['1918', 'カエル', 30], ['1927', 'ザリガニ', 90], ['1930〜', 'かんとう', 150], ['1960〜', 'ぜんこく', 210], ['2023', 'きまり', 280]].map(([y, s, x], i) => `<circle cx="${x}" cy="100" r="8" style="fill:${i === 4 ? C.green : RED}"/>${T(x, i % 2 ? 136 : 76, y, 'tx-s')}${T(x, i % 2 ? 154 : 58, s, 'tx-s')}`).join('')}
      ${cap('100ねんの あゆみ')}`,
  };
  F['crh-years'] = {
    alt: 'ひゃっかじてんには 1930ねんと かく ものも ある。かんきょうしょうと きろくを しらべた ろんぶんは 1927ねん',
    svg: `${box(30, 50, 110, 80, C.pale)}${T(85, 84, 'ひゃっかじてん', 'tx-s')}${T(85, 110, '1930ねん', 'tx')}
      ${box(180, 50, 110, 80, C.grayL)}${T(235, 84, 'きろく・くに', 'tx-s')}${T(235, 110, '1927ねん', 'tx')}${ok(235, 150, 12)}
      ${cap('しりょうで ちがう とき')}`,
  };
  F['crh-same'] = {
    alt: 'ひとが はこんで ひろがった いきものは ほかにも。ダンゴムシは めいじ じだい いこう、ヒアリは みなとの コンテナで',
    svg: `${cray(60, 90, 0.4)}<ellipse cx="160" cy="90" rx="24" ry="14" style="fill:${C.gray}"/>${[0, 1, 2, 3].map(i => `<path d="M${146 + i * 9} 77v26" style="stroke:#7a8588;stroke-width:1.5"/>`).join('')}
      <rect x="226" y="66" width="70" height="44" style="fill:${C.blue}"/><circle cx="262" cy="124" r="5" style="fill:#8a3b2a"/><circle cx="270" cy="124" r="4" style="fill:#8a3b2a"/>
      ${T(60, 140, 'ザリガニ', 'tx-s')}${T(160, 140, 'ダンゴムシ', 'tx-s')}${T(262, 150, 'ヒアリ', 'tx-s')}
      ${cap('もとから にほんに いた？')}`,
  };
  F['crh-look'] = {
    alt: 'いけや すいろで あかい アメリカザリガニを さがし、ダンゴムシも もとから いたか ずかんで しらべる',
    svg: `${water(100, 80)}${cray(90, 140, 0.4)}<rect x="190" y="40" width="100" height="70" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M240 40V110" style="stroke:${C.gray};stroke-width:1.5"/>${T(240, 30, 'ずかん', 'tx-s')}
      <ellipse cx="216" cy="78" rx="14" ry="8" style="fill:${C.gray}"/>${kid(40, 40, 0.5)}
      ${cap('どこから きたか しらべよう')}`,
  };

  // ---------- ことば（crw-） ----------
  F['crayfish-words'] = {
    alt: 'ザリガニは おなかを まげて うしろへ ピュッと さがる',
    svg: `${water(30, 150)}${cray(200, 100, 0.8)}${A('M110 100H60')}${A('M110 80H70')}${A('M110 120H70')}${T(70, 160, 'ピュッ', 'tx')}
      ${cap('うしろへ ピュッ')}`,
  };
  F['crw-izari'] = {
    alt: '「いざりがに」が なまって「ざりがに」に なったと いわれる',
    svg: `${box(20, 60, 130, 60, C.pale)}${T(85, 98, 'いざりがに', 'tx')}${A('M156 90H180')}${box(186, 60, 120, 60, C.grayL)}${T(246, 98, 'ざりがに', 'tx')}
      <path d="M38 76l24 0" style="stroke:${C.red};stroke-width:3"/>
      ${cap('「い」が とれた？')}`,
  };
  F['crw-izaru'] = {
    alt: '「いざる」は たちあがらずに ひざや おしりを ついた まま すすむ こと',
    svg: `<rect x="0" y="150" width="320" height="30" style="fill:#e7dcc8"/>${face(130, 110, 0.9)}<rect x="110" y="128" width="40" height="24" rx="10" style="fill:${C.blue}"/><path d="M110 148h-30" style="stroke:#5b4636;stroke-width:10;stroke-linecap:round"/>
      ${A('M180 130H240')}${T(210, 116, 'ずりずり', 'tx-s')}
      ${cap('すわった まま すすむ＝いざる')}`,
  };
  F['crw-back'] = {
    alt: 'おなかを まげて うしろへ さる くせ',
    svg: `${craySide(190, 90, 1.15)}<path d="M80 96Q60 120 80 136" style="fill:none;stroke:${C.yellow};stroke-width:4"/>${A('M150 150H70')}
      ${T(84, 70, 'おなかを まげる', 'tx-s')}
      ${cap('しっぽで うしろへ')}`,
  };
  F['crw-kanji'] = {
    alt: 'かんじでは「蝲蛄」や「躄蟹」。「躄」は いざると よむ',
    svg: `${T(90, 100, '蝲蛄', 'tx-b')}${T(230, 100, '躄蟹', 'tx-b')}${T(206, 136, 'いざる', 'tx-s')}${T(254, 136, 'カニ', 'tx-s')}
      ${cap('かんじも「いざる カニ」')}`,
  };
  F['crw-meiji'] = {
    alt: 'めいじの ほん（1900ねん）の はこだての きろくに「ザリカニ」と でて くる',
    svg: `<rect x="60" y="30" width="100" height="130" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:3"/>${T(110, 100, 'ザリカニ', 'tx')}
      ${cray(240, 90, 0.5, { col: BROWN, dark: '#5e4630' })}${T(240, 140, 'はこだて', 'tx-s')}
      ${cap('1900ねんの ほんに「ザリカニ」')}`,
  };
  F['crw-ebigani'] = {
    alt: 'アメリカザリガニは おおくの ちほうで「エビガニ」と よばれる。エビの からだに カニの はさみ',
    svg: `<path d="M30 100q30 -30 70 -8q-8 14 -28 16q-22 2 -42 -8z" style="fill:${C.orange}"/>${T(66, 140, 'エビ', 'tx-s')}${T(110, 100, '＋', 'tx-b')}
      <ellipse cx="160" cy="100" rx="22" ry="14" style="fill:${C.red}"/>${T(160, 140, 'カニ', 'tx-s')}${T(206, 100, '＝', 'tx-b')}${cray(270, 100, 0.35)}${T(266, 140, 'エビガニ', 'tx-s')}
      ${cap('エビガニとも よぶ')}`,
  };
  F['crw-crab'] = {
    alt: 'えいごの クレイフィッシュは ふるい フランスごの「カニの ちいさい もの」から',
    svg: `<ellipse cx="80" cy="96" rx="40" ry="26" style="fill:${C.red}"/>${T(80, 150, 'カニ', 'tx-s')}${A('M130 96H160')}<ellipse cx="200" cy="96" rx="20" ry="13" style="fill:${C.red}"/>${T(200, 150, 'ちいさい カニ', 'tx-s')}
      ${A('M226 96H250')}${cray(286, 96, 0.3)}
      ${cap('もとは「ちいさい カニ」')}`,
  };
  F['crw-fish'] = {
    alt: '16せいきに さかなの フィッシュに ひっぱられて いまの つづりに。ザリガニは さかなでは ない',
    svg: `<ellipse cx="70" cy="90" rx="34" ry="16" style="fill:${C.blue}"/><path d="M36 90l-16 -12v24z" style="fill:${C.blue}"/>${T(70, 140, 'フィッシュ（さかな）', 'tx-s')}
      ${A('M120 90H160')}${cray(240, 90, 0.6)}${T(240, 150, 'クレイフィッシュ', 'tx-s')}${ng(70, 90, 8)}
      ${cap('さかなじゃ ないのに')}`,
  };
  F['crw-crawfish'] = {
    alt: 'アメリカの クローフィッシュは「しりごみする」と いう いみにも。うしろへ さがる うごきから',
    svg: `${cray(210, 90, 0.7)}${A('M120 90H70')}${kid(50, 40, 0.55)}${say(120, 140, 120, 30, 'しりごみ')}
      ${cap('うしろへ さがる＝しりごみ')}`,
  };
  F['crw-look'] = {
    alt: 'すいそうで まえへ あるく ときと うしろへ さがる ときの はやさを くらべる。たたかずに みるだけ',
    svg: `<rect x="20" y="30" width="280" height="130" rx="8" style="fill:${WATER};stroke:${C.gray};stroke-width:3"/>${cray(160, 96, 0.6)}
      ${A('M230 70H280')}${T(256, 60, 'まえ', 'tx-s')}${A('M90 130H40')}${T(64, 150, 'うしろ', 'tx-s')}
      ${cap('どっちが はやい？（みるだけ）')}`,
  };
})();
