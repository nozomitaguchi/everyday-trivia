// ミキサーしゃの絵（mxb- きほん、mxd- まわる しくみ、mxm- はこびかた、mxs- いそぐ わけ、mxh- れきし、mxw- ことば）。部品は figures-kit2.js。
// 色の約束：ドラム＝しろに だいだいの もよう、なまコン＝はいいろ、じゃり＝ちゃいろ、みず＝みずいろ、うんてんせき＝あお、ドラムの はね＝こい あお。くるまは ひだりが まえ、みぎが うしろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, chip, bar, ok, ng, clock, say, sun, drop, flow } = window.AHA_KIT2;
  const CON = '#a8a49b', COND = '#8a867d', GRAV = '#b0835a', DRUM = '#f6f2e8', STRIPE = '#e09d62', CAB = '#6a98bd', BLADE = '#3f6f99', DARK = '#4a4a4a';
  const wheel = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#3b3b3b"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" style="fill:#a9a9a9"/>`;
  // ドラムの かたち（ドラムの なかの ざひょう。ひだりが まえ、みぎが うしろの くち）
  const DPTS = [[-62, -18], [-60, -30], [-48, -36], [-34, -38], [-20, -38], [22, -32], [62, -14], [62, 14], [22, 32], [-20, 38], [-34, 38], [-48, 36], [-60, 30], [-62, 18]];
  const DRUMP = 'M-62 -18C-64 -34 -40 -38 -20 -38L22 -32L62 -14L62 14L22 32L-20 38C-40 38 -64 34 -62 18Z';
  // くるくる まわる むきの やじるし（ドラムの まんなかに）
  const spinArrow = (dir) => dir === 'rev'
    ? `<path class="arw" d="M-14 44Q-36 0 -14 -44" style="stroke:${C.red};stroke-width:3"/>`
    : `<path class="arw" d="M-14 -44Q-36 0 -14 44" style="stroke:${C.green};stroke-width:3"/>`;
  // なかが みえる ドラム（はね と なまコン）。o.fill: 0〜1 なかみの たかさ、o.flow: 'fwd'|'rev'|''
  const drumInside = (o = {}) => {
    const lvl = o.level === undefined ? 0.5 : o.level;
    const y0 = 38 - 76 * lvl;
    const below = yc => { const out = []; const n = DPTS.length;
      for (let i = 0; i < n; i++) { const [x1, y1] = DPTS[i], [x2, y2] = DPTS[(i + 1) % n];
        if (y1 >= yc) out.push([x1, y1]);
        if ((y1 >= yc) !== (y2 >= yc)) out.push([x1 + (x2 - x1) * (yc - y1) / (y2 - y1), yc]); }
      return out.length ? 'M' + out.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z' : ''; };
    const conc = lvl > 0 ? (o.sep ? `<path d="${below(y0)}" style="fill:${C.waterL}"/><path d="${below(y0 + 14)}" style="fill:${CON}"/><path d="${below(y0 + 34)}" style="fill:${GRAV}"/>` : `<path d="${below(y0)}" style="fill:${CON}"/>`) : '';
    const blades = [-50, -26, -2, 22, 46].map(u => `<path d="M${u} -34Q${u + 12} 0 ${u + 4} 34" style="fill:none;stroke:${BLADE};stroke-width:3.5;stroke-linecap:round"/>`).join('');
    const fl = o.flow === 'fwd' ? `<path class="arw" d="M40 ${y0 + 12}H-30" style="stroke:${C.green};stroke-width:3"/>` : o.flow === 'rev' ? `<path class="arw" d="M-30 ${y0 + 12}H54" style="stroke:${C.red};stroke-width:3"/>` : '';
    return `<path d="${DRUMP}" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${conc}${blades}${fl}<ellipse cx="62" cy="0" rx="4" ry="14" style="fill:${DARK}"/>`;
  };
  const drumOut = (o = {}) => `<path d="${DRUMP}" style="fill:${o.drum || DRUM};stroke:${C.gray};stroke-width:2"/>
      <path d="M-34 -37Q-22 0 -38 37" style="fill:none;stroke:${STRIPE};stroke-width:7"/><path d="M4 -35Q16 0 0 35" style="fill:none;stroke:${STRIPE};stroke-width:7"/><path d="M38 -25Q46 0 36 25" style="fill:none;stroke:${STRIPE};stroke-width:6"/>
      <ellipse cx="62" cy="0" rx="4" ry="14" style="fill:${DARK}"/>`;
  // ミキサーしゃ（よこから）。x,y は まえの したの はし。おおきさ ぜんぶで よこ 250、たて 125 くらい
  const mtruck = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="16" y="-36" width="222" height="11" rx="2" style="fill:#555"/>
      <path d="M12 -26V-68L24 -92H68V-26Z" style="fill:${o.cab || CAB};stroke:#4f7a9c;stroke-width:1.5"/><path d="M18 -68L28 -86H50V-68Z" style="fill:${C.waterL}"/>
      <rect x="74" y="-66" width="16" height="30" rx="5" style="fill:${o.hlWater ? C.water : C.waterL};stroke:${C.gray};stroke-width:1.5"/>
      <rect x="92" y="-70" width="12" height="34" rx="2" style="fill:#7a7a7a"/>
      <path d="M190 -36L203 -70M226 -36L214 -70" style="stroke:#666;stroke-width:5"/>
      <g transform="translate(152 -74) rotate(-12)">${o.inside ? drumInside(o) : drumOut(o)}${o.spin ? spinArrow(o.spin) : ''}</g>
      <path d="M198 -114H236L222 -94H212Z" style="fill:${o.hlHopper ? C.yellow : '#9aa5a9'};stroke:#666;stroke-width:1.5"/>
      <path d="M216 -80L246 -52" style="stroke:${o.hlChute ? C.yellow : '#8f8f8f'};stroke-width:7;stroke-linecap:round"/>
      ${o.pour ? `<path d="M246 -52Q252 -36 250 -2" style="fill:none;stroke:${CON};stroke-width:9;stroke-linecap:round"/>` : ''}
      ${wheel(42, -13)}${wheel(176, -13)}${wheel(205, -13)}</g>`;
  const ground = (y = 170, x0 = 0, x1 = 320) => `<path d="M${x0} ${y}H${x1}" style="stroke:${C.gray};stroke-width:2"/>`;
  // ダンプカー（よこから）
  const dump = (x, y, s = 1, load = true) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="16" y="-36" width="200" height="11" rx="2" style="fill:#555"/>
      <path d="M12 -26V-68L24 -92H68V-26Z" style="fill:${C.green}"/><path d="M18 -68L28 -86H50V-68Z" style="fill:${C.waterL}"/>
      ${load ? `<path d="M78 -76Q140 -100 210 -76Z" style="fill:${CON}"/>` : ''}<path d="M74 -76H214V-38H74Z" style="fill:${C.yellow};stroke:#b08a2a;stroke-width:1.5"/>
      ${wheel(42, -13)}${wheel(170, -13)}${wheel(198, -13)}</g>`;
  // いちりんしゃ
  const barrow = (x, y, s = 1, load = true) => `<g transform="translate(${x} ${y}) scale(${s})">${load ? `<path d="M-30 -30Q0 -44 30 -30Z" style="fill:${CON}"/>` : ''}<path d="M-34 -30H34L22 -10H-22Z" style="fill:${C.green}"/><path d="M-22 -10L-50 -24M22 -10L26 0" style="stroke:#666;stroke-width:3"/>${wheel(26, 0, 9)}</g>`;
  // スコップ
  const shovel = (x, y, rot = -30) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0V-46" style="stroke:${C.brown};stroke-width:4"/><path d="M-9 0H9L6 18Q0 24 -6 18Z" style="fill:#8f8f8f"/></g>`;
  // なまコン の やま
  const heap = (x, y, w = 60, h = 26, col = CON) => `<path d="M${x - w / 2} ${y}Q${x} ${y - h * 2} ${x + w / 2} ${y}Z" style="fill:${col}"/>`;
  // こうじょう（プラント）
  const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-120" width="80" height="70" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:1.5"/>
      <rect x="-56" y="-150" width="22" height="100" rx="8" style="fill:#e8ebec;stroke:${C.gray};stroke-width:1.5"/><rect x="34" y="-150" width="22" height="100" rx="8" style="fill:#e8ebec;stroke:${C.gray};stroke-width:1.5"/>
      <path d="M-40 -50V0M40 -50V0" style="stroke:#777;stroke-width:5"/><path d="M-14 -50H14L6 -34H-6Z" style="fill:#777"/>${T(0, -82, 'こうじょう', 'tx-s')}</g>`;
  // ポンプしゃ
  const pumpTruck = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="-36" width="200" height="11" rx="2" style="fill:#555"/>
      <path d="M188 -26V-68L176 -92H132V-26Z" style="fill:${C.yellow};stroke:#b08a2a;stroke-width:1.5"/><path d="M182 -68L172 -86H150V-68Z" style="fill:${C.waterL}"/>
      <rect x="10" y="-60" width="40" height="24" rx="3" style="fill:#8f8f8f"/><path d="M28 -60V-90L110 -150L170 -150" style="fill:none;stroke:${C.yellow};stroke-width:7;stroke-linejoin:round"/>
      <path d="M170 -150V-110" style="stroke:#555;stroke-width:4"/>${wheel(30, -13)}${wheel(58, -13)}${wheel(160, -13)}</g>`;
  // スランプコーン
  const cone = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-15 -60H15L30 0H-30Z" style="fill:#c9cfd2;stroke:#666;stroke-width:2"/>`;
  const slumped = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-40 0Q-36 -26 -12 -34Q0 -40 12 -34Q36 -26 40 0Z" style="fill:${CON}"/>`;
  // おんどけい
  const thermo = (x, y, lvl = 0.7, col = C.red) => `<g transform="translate(${x} ${y})"><rect x="-7" y="-70" width="14" height="70" rx="7" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="-3" y="${-66 + 60 * (1 - lvl)}" width="6" height="${60 * lvl}" style="fill:${col}"/><circle cx="0" cy="4" r="10" style="fill:${col}"/></g>`;
  // うま
  const horse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-40" rx="30" ry="14" style="fill:${C.brown}"/><path d="M-24 -46L-40 -74L-30 -78L-14 -52Z" style="fill:${C.brown}"/><ellipse cx="-40" cy="-76" rx="12" ry="7" style="fill:${C.brown}"/><circle cx="-44" cy="-78" r="1.6" class="coal"/><path d="M-20 -30V0M-10 -30V0M14 -30V0M24 -30V0" style="stroke:${C.brown};stroke-width:5"/><path d="M30 -44Q42 -40 40 -24" style="fill:none;stroke:#6b4f33;stroke-width:4"/></g>`;
  const look = (x, y) => `<g transform="translate(${x} ${y})"><circle r="11" style="fill:none;stroke:${C.ink || '#555'};stroke-width:3"/><path d="M8 8L18 18" style="stroke:#555;stroke-width:4;stroke-linecap:round"/></g>`;
  const ring = (x, y, r = 16, col = C.red) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${col};stroke-width:3;stroke-dasharray:5 4"/>`;
  const label = (x, y, s, w) => `<rect x="${x - (w || s.length * 12 + 12) / 2}" y="${y - 14}" width="${w || s.length * 12 + 12}" height="20" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1"/>${T(x, y + 1, s, 'tx-s')}`;
  const walk = `<rect x="0" y="176" width="320" height="6" style="fill:#e0dcd2"/>`;

  // ---------- きほん（mxb-） ----------
  F['mixer-truck-basics'] = {
    alt: 'ミキサーしゃを よこから みた ところ。せなかに ななめの おおきな つつ（ドラム）が ある',
    svg: `${ground(168)}${mtruck(30, 168, 1.02, { spin: 'fwd' })}${cap('つつを まわしながら なまコンを はこぶ')}`,
  };
  F['mxb-what'] = {
    alt: 'セメント・みず・すな・じゃりを こうじょうで まぜた なまコンを、ミキサーしゃが げんばへ はこぶ',
    svg: `${chip(34, 40, 'セメント', '#d9d6cf', 24)}${chip(34, 96, 'みず', C.waterL, 24)}${chip(84, 40, 'すな', C.pale, 24)}${chip(84, 96, 'じゃり', '#dcc2a3', 24)}
      ${A('M112 68H130')}${heap(162, 92, 58, 26)}${T(162, 112, 'なまコン', 'tx-s')}${A('M196 68H214')}${mtruck(214, 132, 0.4)}${T(266, 150, 'げんばへ', 'tx-s')}
      ${cap('まだ かたまって いない コンクリート')}`,
  };
  F['mxb-hopper'] = {
    alt: 'ドラムの うしろの うえに、じょうごの ような いれぐち「ホッパ」が ある',
    svg: `${ground(168)}${mtruck(10, 168, 1, { hlHopper: true })}${ring(230, 56, 26)}${label(232, 20, 'ホッパ')}${cap('うえの いれぐち「ホッパ」')}`,
  };
  F['mxb-drum'] = {
    alt: 'ドラムの なかには、ねじの やまの ように つづく 2ほんの らせんの はねが ある',
    svg: `<g transform="translate(160 92) rotate(-8) scale(1.7)">${drumInside({ level: 0, id: 'b' })}</g>${label(70, 24, 'まえ')}${label(262, 30, 'うしろの くち')}
      ${cap('なかに 2ほんの らせんの はね')}`,
  };
  F['mxb-chute'] = {
    alt: 'うしろの くちから したへ のびる すべりだい「シュート」から なまコンを だす',
    svg: `${ground(168)}${mtruck(-10, 168, 1, { hlChute: true, pour: true, spin: 'rev' })}${heap(240, 168, 50, 12)}${label(270, 96, 'シュート')}${cap('うしろの すべりだい「シュート」')}`,
  };
  F['mxb-water'] = {
    alt: 'うんてんせきの うしろに みずの タンクが ある。だしおわったら この みずで あらう',
    svg: `${ground(168)}${mtruck(30, 168, 1, { hlWater: true })}${ring(112, 116, 22, C.blue)}${label(112, 34, 'みずの タンク')}${A('M112 44V88')}${cap('あらう みずを つんで いる')}`,
  };
  F['mxb-power'] = {
    alt: 'エンジンの ちからで あぶらの ポンプを まわし、あぶらの ちからで モーターを まわし、ゆっくりに して ドラムへ',
    svg: `${flow(['エンジン', 'ポンプ', 'モーター', 'ドラム'], 80, 44, 77, 30, [C.grayL, C.pale, C.pale, DRUM])}
      ${T(121, 130, 'あぶらの ちから', 'tx-s')}${L('M84 118H158', 'thin')}${T(237, 130, 'ゆっくりに する', 'tx-s')}
      ${cap('エンジンの ちからを あぶらで つたえる')}`,
  };
  F['mxb-half'] = {
    alt: 'おおきい ミキサーしゃの ドラムは 10.2りっぽうメートル。なかみは 5.2りっぽうメートルまでで、はんぶんほど',
    svg: `<g transform="translate(160 86) rotate(-8) scale(1.6)">${drumInside({ level: 0.5, id: 'h' })}</g>
      ${T(70, 24, 'ドラム 10.2', 'tx-s')}${T(250, 160, 'なかみ 5.2', 'tx-s')}${T(80, 160, '（りっぽうメートル）', 'tx-s')}
      ${cap('はんぶんほどしか いれない')}`,
  };
  F['mxb-weight'] = {
    alt: 'なまコン 1りっぽうメートルは やく 2400キログラム。5.2りっぽうメートルで やく 12.5トン',
    svg: `<rect x="36" y="70" width="60" height="60" style="fill:${CON}"/>${T(66, 150, '1りっぽうメートル', 'tx-s')}${T(66, 60, 'やく 2.4トン', 'tx-s')}
      ${T(130, 106, '×5.2', 'tx-b')}${mtruck(160, 140, 0.56)}${T(232, 60, 'なかみ やく 12.5トン', 'tx-s')}
      ${cap('なかみだけで やく 12.5トン')}`,
  };
  F['mxb-sizes'] = {
    alt: 'ちいさい ミキサーしゃは 0.9りっぽうメートル から、おおきい ものは 5.2りっぽうメートル まで ある',
    svg: `${ground(150)}${mtruck(20, 150, 0.42)}${mtruck(146, 150, 0.66)}${T(72, 170, '0.9', 'tx')}${T(228, 170, '5.2', 'tx')}${T(160, 30, 'まぜながら はこべる りょう（りっぽうメートル）', 'tx-s')}
      ${cap('いろいろな おおきさが ある')}`,
  };
  F['mxb-tilt'] = {
    alt: 'いまの ミキサーしゃは ドラムを ななめに のせた「けいどうがた」。とっくりの ような かたち',
    svg: `${ground(168)}${mtruck(20, 168, 1)}<path d="M80 108L250 72" style="stroke:${C.red};stroke-width:2;stroke-dasharray:6 5"/>
      <g transform="translate(286 70)"><path d="M-8 -30H8V-18Q22 -8 22 10V30H-22V10Q-22 -8 -8 -18Z" style="fill:#f0e2b0;stroke:${C.gray};stroke-width:1.5"/></g>${T(286, 116, 'とっくり', 'tx-s')}
      ${cap('ななめの「けいどうがた」')}`,
  };
  F['mxb-hilo'] = {
    alt: 'むかしの ハイローがたは ドラムを たかく もちあげて かたむけた。ちからが やく 4ばい いった',
    svg: `${ground(160)}<g transform="translate(40 160) scale(0.82)"><rect x="16" y="-36" width="200" height="11" style="fill:#555"/><path d="M12 -26V-68L24 -92H68V-26Z" style="fill:${CAB}"/>
      <path d="M150 -36L190 -120" style="stroke:#666;stroke-width:6"/><g transform="translate(160 -120) rotate(-30)">${drumOut()}</g>${wheel(42, -13)}${wheel(176, -13)}</g>
      ${T(270, 70, 'ちから', 'tx-s')}${T(270, 92, 'やく 4ばい', 'tx')}${cap('むかしの「ハイローがた」')}`,
  };
  F['mxb-look'] = {
    alt: 'ほどうから みるだけ。ホッパ、シュート、みずの タンクの 3つを さがす',
    svg: `${walk}${mtruck(10, 160, 0.9)}${ring(206, 58, 20)}${ring(228, 120, 18)}${ring(84, 118, 16, C.blue)}${kid(292, 92, 0.8)}
      ${T(206, 24, 'ホッパ', 'tx-s')}${T(252, 148, 'シュート', 'tx-s')}${T(70, 80, 'みず', 'tx-s')}${cap('ほどうから 3つ さがそう')}`,
  };

  // ---------- まわる しくみ（mxd-） ----------
  F['mxd-slow'] = {
    alt: 'はこぶ あいだ ドラムは 1ぷんに やく 1.5かいてん。10びょうで 4ぶんの1かいほど',
    svg: `<g transform="translate(90 96)"><circle r="56" style="fill:${DRUM};stroke:${C.gray};stroke-width:2"/><path d="M0 0V-56" style="stroke:${STRIPE};stroke-width:7"/><path d="M0 0H56" style="stroke:${STRIPE};stroke-width:3;stroke-dasharray:4 4"/>
      <path class="arw" d="M10 -68A68 68 0 0 1 68 -10" style="stroke:${C.green};stroke-width:3"/></g>${clock(236, 80, 30, 0, 10)}${T(236, 132, '10びょうで', 'tx-s')}${T(236, 150, '4ぶんの1かい', 'tx')}
      ${cap('1ぷんに やく 1.5かいてん')}`,
  };
  F['mxd-separate'] = {
    alt: 'まわさないと、おもい じゃりが したに、みずが うえに わかれて しまう',
    svg: `<g transform="translate(84 92) scale(1.05)">${drumInside({ level: 0.6, id: 's1', sep: false })}${spinArrow('fwd')}</g>${T(84, 40, 'まわす', 'tx')}
      <g transform="translate(240 92) scale(1.05)">${drumInside({ level: 0.6, id: 's2', sep: true })}</g>${T(240, 40, 'とめる', 'tx')}${T(240, 160, 'うえに みず、したに じゃり', 'tx-s')}
      ${cap('とめると わかれて しまう')}`,
  };
  F['mxd-fast'] = {
    alt: 'ドラムの なかで なまコンを ねる ときは 1ぷんに 13かいてんの はやさで まわす',
    svg: `${bar(110, 64, 14, 26, C.green, 'はこぶ', '1.5')}${bar(110, 110, 160, 26, C.red, 'ねる', '13')}${T(160, 40, '1ぷんの かいてんすう', 'tx-s')}
      ${cap('ねる ときは 13かいてん')}`,
  };
  F['mxd-blades'] = {
    alt: 'らせんの はねは ねじの やまと おなじ。まわすと なかみが らせんに そって すすむ',
    svg: `<g transform="translate(110 92) scale(1.3)">${drumInside({ level: 0, id: 'bl' })}</g>
      <g transform="translate(270 92)"><rect x="-8" y="-60" width="16" height="110" style="fill:#d8d8d8"/>${[-50, -30, -10, 10, 30].map(v => `<path d="M-14 ${v}L14 ${v + 10}" style="stroke:#666;stroke-width:3"/>`).join('')}<rect x="-18" y="-72" width="36" height="14" style="fill:#bdbdbd"/></g>${T(270, 172, 'ねじ', 'tx-s')}
      ${cap('ねじの やまと おなじ らせん')}`,
  };
  F['mxd-forward'] = {
    alt: 'せいてん（うしろから みて ひだりまわり）では、はねが なかみを おく（まえ）へ おくる',
    svg: `<g transform="translate(160 100) rotate(-8) scale(1.45)">${drumInside({ level: 0.45, id: 'f', flow: 'fwd' })}</g>${label(56, 30, 'まえ')}${label(276, 30, 'うしろ')}
      ${cap('せいてん：おくへ おくって まぜる')}`,
  };
  F['mxd-reverse'] = {
    alt: 'ぎゃくてんでは、おなじ はねが なかみを うしろの くちへ おくりだす',
    svg: `<g transform="translate(146 100) rotate(-8) scale(1.45)">${drumInside({ level: 0.45, id: 'r', flow: 'rev' })}</g>${label(56, 30, 'まえ')}${label(276, 30, 'うしろ')}
      <path d="M240 96Q262 120 266 166" style="fill:none;stroke:${CON};stroke-width:8;stroke-linecap:round"/>${cap('ぎゃくてん：うしろへ おくりだす')}`,
  };
  F['mxd-chute'] = {
    alt: 'くちから でた なまコンは シュートを くだって かたわくへ ながれる',
    svg: `${ground(170)}${mtruck(-60, 170, 1.05, { pour: true, hlChute: true, spin: 'rev' })}<rect x="222" y="150" width="90" height="20" style="fill:none;stroke:${C.brown};stroke-width:3"/>${heap(246, 170, 40, 10)}${T(266, 142, 'かたわく', 'tx-s')}
      ${cap('シュートを くだって かたわくへ')}`,
  };
  F['mxd-auto'] = {
    alt: 'むかしは エンジンが はやく まわると ドラムも はやく まわった。1982ねんに じどうで ちょうせつ',
    svg: `${T(80, 36, 'むかし', 'tx')}${chip(50, 80, 'エンジン', C.grayL, 28)}${A('M80 80H96')}${chip(124, 80, 'ドラム', DRUM, 26)}${T(86, 128, 'はやく ⇒ はやく', 'tx-s')}
      ${T(240, 36, '1982ねん', 'tx')}${chip(210, 80, 'エンジン', C.grayL, 28)}${A('M240 80H256')}${chip(284, 80, 'ドラム', DRUM, 26)}${T(246, 128, 'じどうで いつも おなじ', 'tx-s')}
      ${cap('ドラムの はやさを じどうで ととのえる')}`,
  };
  F['mxd-battery'] = {
    alt: 'エンジンを とめて いる あいだも、バッテリーと モーターで ドラムを まわせる くるまが ある',
    svg: `${ground(168)}${mtruck(20, 168, 0.9, { spin: 'fwd' })}<rect x="96" y="150" width="30" height="16" rx="2" style="fill:${C.green}"/>${T(111, 162, '＋', 'tx-w')}
      ${say(10, 30, 120, 30, 'エンジン おやすみ')}${cap('バッテリーと モーターで まわす')}`,
  };
  F['mxd-mayo'] = {
    alt: 'ドレッシングは おいて おくと うえと したに わかれる。マヨネーズは わかれない。ミキサーしゃは まぜつづけて ふせぐ',
    svg: `<g transform="translate(60 60)"><rect x="-22" y="0" width="44" height="90" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="-20" y="10" width="40" height="34" style="fill:${C.yellow}"/><rect x="-20" y="44" width="40" height="44" rx="6" style="fill:#e7d7b6"/><rect x="-8" y="-12" width="16" height="12" style="fill:${C.red}"/></g>${T(60, 170, 'わかれる', 'tx-s')}
      <g transform="translate(150 60)"><path d="M-20 90V20Q-20 0 0 0Q20 0 20 20V90Z" style="fill:#fbf3d6;stroke:${C.gray};stroke-width:2"/><rect x="-8" y="-14" width="16" height="14" style="fill:${C.red}"/></g>${T(150, 170, 'つつむ', 'tx-s')}
      ${mtruck(196, 150, 0.46, { spin: 'fwd' })}${T(254, 170, 'まぜつづける', 'tx-s')}
      ${cap('わかれる ものを どう ふせぐ？')}`,
  };
  F['mxd-look'] = {
    alt: 'ドラムの もようを めじるしに、10 かぞえる あいだに どれだけ まわるか ほどうから みる',
    svg: `${walk}${mtruck(10, 160, 0.9, { spin: 'fwd' })}${ring(150, 80, 30)}${kid(292, 92, 0.8)}${say(196, 10, 90, 28, '1、2、3…')}
      ${cap('もようが どこまで まわるかな')}`,
  };

  // ---------- はこびかた（mxm-） ----------
  F['mixer-truck-making'] = {
    alt: 'なまコンは こうじょうで ねって、ミキサーしゃで はこび、げんばで たしかめて から ながしこむ',
    svg: `${ground(160)}${plant(56, 160, 0.66)}${A('M92 124H106')}${mtruck(108, 160, 0.42, { spin: 'fwd' })}${A('M214 120H230')}${cone(262, 154, 0.7)}${T(262, 172, 'たしかめる', 'tx-s')}
      ${cap('こうじょう → はこぶ → たしかめる')}`,
  };
  F['mxm-weigh'] = {
    alt: 'セメント・みず・すな・じゃりを、ちゅうもんどおりに おもさで はかる。1930ねんの まなべ たけおの けいりょうき から',
    svg: `${[['セメント', '#d9d6cf'], ['みず', C.waterL], ['すな', C.pale], ['じゃり', '#dcc2a3']].map(([s, c], i) => `<g transform="translate(${46 + i * 76} 0)"><rect x="-26" y="50" width="52" height="40" rx="6" style="fill:${c}"/>${T(0, 76, s, 'tx-s')}<path d="M-30 110H30M0 90V110" style="stroke:#666;stroke-width:3"/><rect x="-18" y="110" width="36" height="12" style="fill:#ffffff;stroke:#666"/>${T(0, 120, '0.0', 'tx-s')}</g>`).join('')}
      ${T(160, 30, 'おもさで はかる', 'tx-s')}${cap('はかりかたは 1930ねんから')}`,
  };
  F['mxm-plant'] = {
    alt: 'こうじょうの おおきな ミキサで ねる。1949ねんの にほん はじめての こうじょうは 1にちに 150りっぽうメートル',
    svg: `${ground(170)}${plant(90, 170, 1)}<g transform="translate(90 112)"><circle r="16" style="fill:${CON};stroke:#666;stroke-width:2"/><path class="arw" d="M-10 -22A24 24 0 0 1 22 -6"/></g>
      ${T(236, 80, '1949ねん', 'tx')}${T(236, 108, '1にちに', 'tx-s')}${T(236, 130, '150りっぽうメートル', 'tx-s')}${cap('こうじょうの ミキサで ねる')}`,
  };
  F['mxm-load'] = {
    alt: 'こうじょうの したに とまった ミキサーしゃの ホッパへ、うえから なまコンを ながしこむ',
    svg: `${ground(176)}<g transform="translate(250 176) scale(0.9)"><rect x="-60" y="-190" width="90" height="70" style="fill:#c9cfd2;stroke:${C.gray}"/><path d="M-60 -120V0M30 -120V0" style="stroke:#777;stroke-width:5"/><path d="M-30 -120H0L-8 -104H-22Z" style="fill:#777"/></g>
      <path d="M237 84V110" style="stroke:${CON};stroke-width:8"/>${mtruck(10, 176, 0.98, { hlHopper: true, spin: 'fwd' })}${cap('ホッパから つむ（せいてん）')}`,
  };
  F['mxm-transit'] = {
    alt: 'アメリカには、ざいりょうだけ つんで、はしる あいだに トラックで ねる やりかたも ある',
    svg: `${chip(40, 70, 'セメント', '#d9d6cf', 22)}${chip(40, 124, 'じゃり', '#dcc2a3', 22)}${chip(90, 70, 'すな', C.pale, 22)}${chip(90, 124, 'みず', C.waterL, 22)}${A('M118 98H134')}
      ${ground(150, 136, 320)}${mtruck(136, 150, 0.68, { spin: 'fwd' })}${T(226, 40, 'はしりながら ねる', 'tx-s')}${cap('ざいりょうを つんで はしりながら ねる')}`,
  };
  F['mxm-drive'] = {
    alt: 'ドラムを まわしながら はしる。ねりはじめから つくまで 1.5じかん いない',
    svg: `${ground(160)}${mtruck(6, 160, 0.76, { spin: 'fwd' })}${clock(278, 56, 28, 1, 30)}${T(278, 106, '1.5じかん', 'tx')}${T(278, 124, 'いないに つく', 'tx-s')}
      ${cap('まわしながら はこぶ')}`,
  };
  F['mxm-sample'] = {
    alt: '30びょう はやく まわして から、さいしょの 50〜100リットルは すてて、その あとから とる',
    svg: `${ground(170)}${mtruck(-60, 170, 0.7, { pour: true, spin: 'rev' })}${heap(115, 170, 40, 10)}${T(150, 150, 'すてる', 'tx-s')}${ng(150, 124, 10)}
      <path d="M232 170V140H284V170" style="fill:${CON};stroke:#666;stroke-width:2"/>${T(258, 128, 'しらべる', 'tx-s')}${ok(258, 104, 10)}
      ${cap('さいしょの ぶんは すてて とる')}`,
  };
  F['mxm-slump'] = {
    alt: 'つつ（スランプコーン）に つめて ぬき、やまが どれだけ さがったかを センチメートルで はかる',
    svg: `${ground(160)}${cone(70, 160, 1.4)}${T(70, 64, 'つめる', 'tx-s')}${A('M120 120H150')}
      <path d="M200 76H232L248 160H184Z" style="fill:none;stroke:#999;stroke-width:1.5;stroke-dasharray:4 4"/>${slumped(216, 160, 1.2)}
      <path d="M268 76V116" style="stroke:${C.red};stroke-width:3"/><path d="M262 76H274M262 116H274" style="stroke:${C.red};stroke-width:2"/>${T(290, 100, 'スランプ', 'tx-s')}
      ${cap('どれだけ さがったか ＝ やわらかさ')}`,
  };
  F['mxm-tolerance'] = {
    alt: 'スランプ 8〜18センチメートルの なまコンなら、きめた あたいから プラスマイナス 2.5センチメートル まで',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/><rect x="110" y="84" width="100" height="32" rx="6" style="fill:#d6ecdc"/>
      ${T(160, 72, 'きめた あたい', 'tx-s')}<path d="M160 80V120" style="stroke:${C.green};stroke-width:3"/>${T(110, 140, '−2.5', 'tx')}${T(210, 140, '＋2.5', 'tx')}${ng(60, 100, 10)}${ng(260, 100, 10)}
      ${cap('ずれて よいのは ±2.5センチ まで')}`,
  };
  F['mxm-air'] = {
    alt: 'くうきの りょうは 4.5パーセント プラスマイナス 1.5、しおは 1りっぽうメートルに 0.30キログラム いか',
    svg: `<g transform="translate(80 100)"><rect x="-40" y="-50" width="80" height="80" rx="8" style="fill:${CON}"/>${[[-20, -24], [12, -30], [-6, 0], [20, 8], [-24, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:#ffffff"/>`).join('')}</g>${T(80, 156, 'くうき 4.5％', 'tx-s')}
      <g transform="translate(236 100)"><rect x="-40" y="-50" width="80" height="80" rx="8" style="fill:${CON}"/>${[[-14, -20], [10, 0], [-4, 18]].map(([x, y]) => `<path d="M${x - 4} ${y - 4}h8v8h-8z" style="fill:#ffffff;stroke:#777"/>`).join('')}</g>${T(236, 156, 'しお 0.30 いか', 'tx-s')}
      ${cap('くうきと しおの りょうも はかる')}`,
  };
  F['mxm-cylinder'] = {
    alt: 'つよさを しらべる まるい はしら（きょうしたい）を つくり、かたまってから おしつぶす。3ぼんの へいきんで みる',
    svg: `${[60, 110, 160].map(x => `<rect x="${x - 18}" y="70" width="36" height="72" rx="4" style="fill:${CON}"/><ellipse cx="${x}" cy="70" rx="18" ry="6" style="fill:#c4c0b8"/>`).join('')}${T(110, 166, '3ぼんの へいきん', 'tx-s')}
      <g transform="translate(252 0)"><rect x="-36" y="40" width="72" height="16" style="fill:#666"/><path class="arw" d="M0 22V36"/><rect x="-18" y="62" width="36" height="66" rx="4" style="fill:${CON}"/><path d="M-10 80l8 14l-6 12" style="fill:none;stroke:#555;stroke-width:2"/><rect x="-36" y="130" width="72" height="12" style="fill:#666"/></g>${T(252, 166, 'おしつぶす', 'tx-s')}
      ${cap('かたまったら つよさを しらべる')}`,
  };
  F['mxm-pump'] = {
    alt: 'ポンプしゃは ミキサーしゃから なまコンを うけとって、うでの くだで おくる',
    svg: `${ground(176)}${pumpTruck(124, 176, 0.78)}${mtruck(-30, 176, 0.62, { spin: 'rev', hlChute: true })}${ring(130, 140, 16)}
      ${cap('ポンプしゃが うけとって おくる')}`,
  };
  F['mxm-look'] = {
    alt: 'ほどうから みるだけ。ミキサーしゃが ポンプしゃの うしろに おしりを つけて いる ところ',
    svg: `${walk}${pumpTruck(114, 166, 0.7)}${mtruck(-26, 166, 0.56, { spin: 'rev' })}${ring(122, 132, 16)}${say(16, 12, 130, 28, 'どこに つながる？')}
      ${cap('すべりだいの さきを みよう')}`,
  };

  // ---------- いそぐ わけ（mxs-） ----------
  F['mixer-truck-time'] = {
    alt: 'ミキサーしゃは とけいと きょうそう。ねりはじめから 1.5じかん いないに げんばへ',
    svg: `${ground(166)}${mtruck(14, 166, 0.88, { spin: 'fwd' })}${clock(274, 60, 32, 1, 30)}${T(274, 116, '1.5じかん', 'tx')}${cap('とけいと きょうそう')}`,
  };
  F['mxs-react'] = {
    alt: 'コンクリートは かわいて かたまるのでは ない。セメントが みずと はんのうして かたまる',
    svg: `${chip(56, 80, 'セメント', '#d9d6cf', 30)}${T(104, 86, '＋', 'tx-b')}${chip(150, 80, 'みず', C.waterL, 30)}${A('M186 80H210')}<rect x="216" y="50" width="70" height="60" rx="4" style="fill:${COND}"/>${T(251, 86, 'かちかち', 'tx-w')}
      ${T(160, 140, 'かわくのでは なく はんのう', 'tx-s')}${cap('みずと くっついて かたまる')}`,
  };
  F['mxs-norotate'] = {
    alt: 'ドラムを まわすのは わかれるのを ふせぐため。まわして いても かたまる はんのうは すすむ',
    svg: `<g transform="translate(110 92) scale(1.2)">${drumInside({ level: 0.55, id: 'n' })}${spinArrow('fwd')}</g>${clock(262, 70, 28, 1, 0)}${A('M262 108V132')}${T(262, 152, 'すこしずつ かたく', 'tx-s')}
      ${cap('まわしても はんのうは すすむ')}`,
  };
  F['mxs-clock'] = {
    alt: 'JIS の きまり：こうじょうが ねりはじめて から、げんばに つくまで 1.5じかん いない',
    svg: `${ground(150)}${plant(40, 150, 0.6)}${mtruck(110, 150, 0.4, { spin: 'fwd' })}<rect x="250" y="112" width="40" height="38" style="fill:none;stroke:${C.brown};stroke-width:3"/>${T(270, 104, 'げんば', 'tx-s')}
      <path d="M40 44H270" style="stroke:${C.red};stroke-width:3"/><path d="M40 36V52M270 36V52" style="stroke:${C.red};stroke-width:3"/>${T(155, 30, '1.5じかん いない', 'tx')}${T(40, 70, 'ねりはじめ', 'tx-s')}${T(270, 70, 'つく', 'tx-s')}
      ${cap('ねりはじめから つくまで 1.5じかん')}`,
  };
  F['mxs-2014'] = {
    alt: '2014ねんの かいせいで「1.5じかんで おろせるように」から「1.5じかんで つくまで」に かわった',
    svg: `${box(20, 40, 130, 90, C.grayL)}${T(85, 66, '〜2014ねん', 'tx-s')}${T(85, 94, 'おろせるように', 'tx')}${A('M156 86H172')}${box(176, 40, 130, 90, '#d6ecdc')}${T(241, 66, '2014ねん〜', 'tx-s')}${T(241, 94, 'つくまで', 'tx')}
      ${cap('2014ねんに ことばを かきかえた')}`,
  };
  F['mxs-hot'] = {
    alt: 'ねりまぜから ながしこみおわるまで：きおん 25ど いかなら 2じかん、25ど を こえたら 1.5じかん',
    svg: `${chip(46, 76, '25ど いか', '#dbe8f1', 30)}${bar(90, 64, 160, 24, C.blue, '', '2じかん')}${chip(46, 140, '25ど こえ', '#f3d6cf', 30)}${bar(90, 128, 120, 24, C.red, '', '1.5じかん')}${cap('あつい ひは じかんが みじかい')}`,
  };
  F['mxs-35'] = {
    alt: 'あつい ひは、ながしこむ ときの なまコンの おんどを 35ど いかに する',
    svg: `${sun(60, 56, 20)}${thermo(160, 150, 0.7, C.red)}<path d="M176 108H220" style="stroke:${C.red};stroke-width:2;stroke-dasharray:4 4"/>${T(258, 112, '35ど', 'tx')}${heap(160, 170, 90, 8)}
      ${cap('なまコンは 35ど いかで ながす')}`,
  };
  F['mxs-water'] = {
    alt: 'みずの りょうが せっけいより 20キログラム いじょう ずれたら、その くるまの なまコンは もちかえり',
    svg: `${drop(64, 86, 3)}${T(64, 140, 'みずの りょう', 'tx-s')}${T(140, 80, 'せっけいより', 'tx-s')}${T(140, 100, '±20キロ こえ', 'tx')}${A('M120 116H160')}
      ${ground(150, 170, 320)}${mtruck(180, 150, 0.46)}<g transform="translate(240 50)">${ng(0, 0, 12)}</g>${T(240, 170, 'もちかえり', 'tx-s')}
      ${cap('みずが ずれたら つかわない')}`,
  };
  F['mxs-wash'] = {
    alt: 'だしおわったら、くるまの みずの タンクの みずで ドラムの なかを すぐ あらう',
    svg: `${ground(168)}${mtruck(10, 168, 1, { hlWater: true, spin: 'fwd' })}<path d="M100 104Q150 40 214 56" style="fill:none;stroke:${C.water};stroke-width:4;stroke-dasharray:3 6"/>${[0, 1, 2].map(i => drop(256 + i * 12, 130 + i * 8, 1.1)).join('')}
      ${cap('だしたら すぐ みずで あらう')}`,
  };
  F['mxs-chip'] = {
    alt: 'それでも ドラムの うちがわに こびりつく。ねんに 1〜2かい てさぎょうで けずりおとす',
    svg: `<g transform="translate(130 96) scale(1.6)"><path d="${DRUMP}" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M-56 22Q-20 34 20 28L54 12" style="fill:none;stroke:${COND};stroke-width:6"/><path d="M-50 -18Q-20 -30 20 -26" style="fill:none;stroke:${COND};stroke-width:4"/></g>
      <g transform="translate(270 90) rotate(30)"><rect x="-4" y="-40" width="8" height="50" style="fill:${C.brown}"/><path d="M-10 10H10L0 26Z" style="fill:#777"/></g>${T(270, 150, 'ねんに 1〜2かい', 'tx-s')}
      ${cap('こびりつきは てで けずる')}`,
  };
  F['mxs-leftover'] = {
    alt: 'のこった なまコンは ぎょうかい ぜんたいで 1ねんに やく 130まんトン。しゅっかは やく 8548まん りっぽうメートル（2018ねんど）',
    svg: `${heap(80, 120, 110, 40)}${T(80, 144, 'のこり', 'tx-s')}${T(80, 162, 'やく 130まんトン', 'tx')}${mtruck(170, 120, 0.52)}${T(226, 144, 'しゅっか（2018ねんど）', 'tx-s')}${T(226, 162, 'やく 8548まん りっぽうメートル', 'tx-s')}
      ${cap('1ねんで のこる なまコン')}`,
  };
  F['mxs-sludge'] = {
    alt: 'のこった なまコンは みずで とかして じゃりや すなを とりだす。セメントの まざった みず（スラッジすい）が たくさん でる',
    svg: `${heap(50, 120, 60, 24)}${A('M86 108H110')}<rect x="114" y="74" width="80" height="60" rx="6" style="fill:${C.waterL};stroke:${C.gray}"/>${T(154, 108, 'とかす', 'tx-s')}
      ${A('M198 90L224 70')}${chip(256, 62, 'じゃり', '#dcc2a3', 24)}${A('M198 120L224 136')}${chip(256, 140, 'にごった みず', '#cfd3d0', 30)}
      ${cap('じゃりは つかいなおす')}`,
  };
  F['mxs-look'] = {
    alt: 'ほどうから、げんばに はいる ときと でる ときの シュートの ようすを くらべる',
    svg: `${walk}${mtruck(4, 112, 0.5)}${T(60, 130, 'くる とき', 'tx-s')}${mtruck(156, 112, 0.5)}${[0, 1].map(i => drop(280 + i * 8, 92 + i * 10, 0.8)).join('')}${T(222, 130, 'かえる とき', 'tx-s')}
      ${cap('シュートは ぬれて いるかな')}`,
  };

  // ---------- れきし（mxh-） ----------
  F['mixer-truck-history'] = {
    alt: 'げんばで ねって いちりんしゃで はこんだ むかしから、まわしながら はこぶ ミキサーしゃへ',
    svg: `${ground(160)}${barrow(60, 160, 1)}${A('M108 130H140')}${mtruck(148, 160, 0.62, { spin: 'fwd' })}${T(60, 100, 'むかし', 'tx-s')}${T(226, 60, 'いま', 'tx-s')}
      ${cap('いちりんしゃから ミキサーしゃへ')}`,
  };
  F['mxh-before'] = {
    alt: 'むかしは げんばに ミキサを おいて ねり、スコップで いちりんしゃに すくって はこんだ',
    svg: `${ground(166)}<g transform="translate(70 166)"><rect x="-24" y="-20" width="48" height="10" style="fill:#666"/><g transform="translate(0 -46) rotate(-20)"><ellipse rx="34" ry="24" style="fill:#d7c4a5;stroke:#8a6d45;stroke-width:2"/></g>${wheel(-16, -6, 8)}${wheel(16, -6, 8)}</g>${T(70, 74, 'げんばの ミキサ', 'tx-s')}
      ${adult(150, 86, 0.74, { shirt: C.blue })}${shovel(176, 126, 40)}${barrow(240, 166, 1)}
      ${cap('スコップで すくって いちりんしゃ')}`,
  };
  F['mxh-wheelbarrow'] = {
    alt: 'ねった コンクリートを いちりんしゃで ごろごろ はこぶ',
    svg: `${ground(166)}${adult(110, 82, 0.74, { shirt: C.blue })}${barrow(170, 166, 1.2)}<path d="M240 150h40M248 138h30" style="stroke:${C.gray};stroke-width:2"/>${cap('ねこぐるまで ごろごろ')}`,
  };
  F['mxh-1903'] = {
    alt: '1903ねん、ドイツで はじめて こうじょうで ねって はこぶ なまコンが つくられた',
    svg: `${ground(160)}${plant(90, 160, 0.9)}${A('M144 120H178')}${heap(230, 160, 70, 24)}${T(230, 110, 'なまコン', 'tx-s')}${T(240, 50, '1903ねん ドイツ', 'tx')}
      ${cap('こうじょうで ねって はこぶ')}`,
  };
  F['mxh-1909'] = {
    alt: '1909ねんの アメリカ。うまが ひく くるまの しゃりんの ちからで、なかの はねを まわした',
    svg: `${ground(164)}${horse(60, 164, 1)}<path d="M98 120H128" style="stroke:#6b4f33;stroke-width:3"/><rect x="128" y="86" width="110" height="48" rx="10" style="fill:#d7c4a5;stroke:#8a6d45;stroke-width:2"/>
      ${wheel(160, 148, 16)}${wheel(214, 148, 16)}<path d="M214 148L200 110" style="stroke:${C.red};stroke-width:3"/>${A('M200 104Q190 96 176 104')}${T(270, 70, '1909ねん', 'tx')}
      ${cap('しゃりんで はねを まわす')}`,
  };
  F['mxh-1916'] = {
    alt: '1916ねん、ステパニアンが エンジンの ついた トラックに ミキサーを のせる くるまを かんがえた',
    svg: `${ground(160)}<g transform="translate(40 160) scale(0.9)"><rect x="10" y="-30" width="200" height="10" style="fill:#555"/><path d="M10 -22V-76H56V-22Z" style="fill:${C.green}"/><path d="M18 -70H48V-50H18Z" style="fill:${C.waterL}"/><g transform="translate(140 -60)"><ellipse rx="56" ry="30" style="fill:#d7c4a5;stroke:#8a6d45;stroke-width:2"/></g>${wheel(36, -10, 12)}${wheel(176, -10, 12)}</g>
      ${T(260, 40, '1916ねん', 'tx')}${cap('エンジンで まわす ミキサー')}`,
  };
  F['mxh-patent'] = {
    alt: 'さいしょの とっきょの もうしこみは「トラックが おもさに たえられる？」と うたがわれた。1920ねんに とっきょ',
    svg: `${box(40, 40, 100, 120, '#ffffff')}<rect x="40" y="40" width="100" height="120" rx="10" style="fill:none;stroke:${C.gray}"/>${[64, 84, 104].map(y => `<path d="M56 ${y}H124" style="stroke:${C.gray};stroke-width:2"/>`).join('')}${ng(90, 132, 14)}${T(90, 176, 'さいしょ', 'tx-s')}
      ${box(180, 40, 100, 120, '#ffffff')}<rect x="180" y="40" width="100" height="120" rx="10" style="fill:none;stroke:${C.gray}"/>${[64, 84, 104].map(y => `<path d="M196 ${y}H264" style="stroke:${C.gray};stroke-width:2"/>`).join('')}${ok(230, 132, 14)}${T(230, 176, '1920ねん', 'tx-s')}
      ${say(84, 2, 150, 28, 'おもさに たえられる？')}`,
    box: '0 0 320 200',
  };
  F['mxh-1920'] = {
    alt: '1920ねんの アッカートの とっきょ。エンジンの ちからを チェーンで ドラムに つたえ、はしりながら ねる',
    svg: `${ground(160)}<g transform="translate(30 160) scale(0.9)"><rect x="10" y="-30" width="220" height="10" style="fill:#555"/><path d="M10 -22V-76H56V-22Z" style="fill:${C.green}"/><g transform="translate(150 -62)"><ellipse rx="60" ry="32" style="fill:#d7c4a5;stroke:#8a6d45;stroke-width:2"/><circle cx="-56" cy="0" r="10" style="fill:#777"/></g>
      <path d="M40 -30L94 -62" style="stroke:${C.red};stroke-width:3;stroke-dasharray:3 3"/>${wheel(36, -10, 12)}${wheel(196, -10, 12)}</g>${T(70, 66, 'チェーン', 'tx-s')}${T(270, 40, '1920ねん', 'tx')}
      ${cap('はしりながら ねる とっきょ')}`,
  };
  F['mxh-1949'] = {
    alt: '1949ねん 11がつ 15にち、とうきょう・なりひらばしの こうじょうから はじめて しゅっか。いまは「なまコンクリートの ひ」',
    svg: `${ground(160)}${plant(80, 160, 0.9)}<g transform="translate(236 70)"><rect x="-44" y="-30" width="88" height="80" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="-44" y="-30" width="88" height="22" rx="8" style="fill:${C.red}"/>${T(0, -14, '11がつ', 'tx-w')}${T(0, 30, '15', 'tx-b')}</g>
      ${T(236, 150, 'なまコンクリートの ひ', 'tx-s')}${T(236, 22, '1949ねん とうきょう', 'tx-s')}${cap('にほん はじめての なまコン こうじょう')}`,
  };
  F['mxh-1950'] = {
    alt: '1950ねんごろ、ダンプや てつの おけを のせた トラックで はこんだ。はこぶ あいだ まぜられない',
    svg: `${ground(150)}${dump(10, 150, 0.6)}${T(80, 170, 'ダンプ', 'tx-s')}<g transform="translate(170 150) scale(0.6)"><rect x="16" y="-36" width="200" height="11" style="fill:#555"/><path d="M12 -26V-68L24 -92H68V-26Z" style="fill:${C.green}"/><path d="M90 -36V-90H200V-36Z" style="fill:#8f8f8f"/>${wheel(42, -13)}${wheel(180, -13)}</g>${T(240, 170, 'てつの おけ', 'tx-s')}
      ${T(160, 40, '1950ねんごろ', 'tx')}${cap('はこぶ あいだ まぜられない')}`,
  };
  F['mxh-1951'] = {
    alt: '1951ねんごろ、いぬづか せいさくしょが ドラムを ななめに のせた こくさん はじめての けいどうがたを つくった',
    svg: `${ground(166)}${mtruck(30, 166, 1)}${T(50, 40, '1951ねん', 'tx')}${cap('こくさん はじめての けいどうがた')}`,
  };
  F['mxh-hilo'] = {
    alt: 'ハイローがたは 1953ねんに 37だい ゆにゅう、1955ねんから こくさんで 2512だい。ちからが 4ばい いり 1971ねんごろ おわる',
    svg: `${ground(150)}<g transform="translate(20 150) scale(0.7)"><rect x="16" y="-36" width="200" height="11" style="fill:#555"/><path d="M12 -26V-68L24 -92H68V-26Z" style="fill:${CAB}"/><path d="M150 -36L190 -120" style="stroke:#666;stroke-width:6"/><g transform="translate(160 -120) rotate(-30)">${drumOut()}</g>${wheel(42, -13)}${wheel(176, -13)}</g>
      ${T(250, 60, '1953ねん 37だい', 'tx-s')}${T(250, 84, '1955ねん〜 2512だい', 'tx-s')}${T(250, 108, '1971ねんごろ おわり', 'tx-s')}${cap('もちあげて だす ハイローがた')}`,
  };
  F['mxh-1982'] = {
    alt: '1982ねん、ドラムの さきに ゆうせいはぐるまの げんそくきを つけ、じどうで まわす はやさを ととのえる。いまの かたち',
    svg: `<g transform="translate(90 100)"><circle r="44" style="fill:#e6e6e6;stroke:#777;stroke-width:3"/><circle r="14" style="fill:${C.yellow};stroke:#777;stroke-width:2"/>${[0, 120, 240].map(a => `<circle cx="${26 * Math.cos(a * Math.PI / 180)}" cy="${26 * Math.sin(a * Math.PI / 180)}" r="11" style="fill:${C.blue};stroke:#777;stroke-width:2"/>`).join('')}</g>${T(90, 166, 'ゆうせいはぐるま', 'tx-s')}
      ${ground(150, 150, 320)}${mtruck(150, 150, 0.6, { spin: 'fwd' })}${T(230, 40, '1982ねん', 'tx')}${cap('いまの きほんの かたち')}`,
  };
  F['mxh-2004'] = {
    alt: '2004ねん、でんしで ととのえる ミキサーしゃ。ねんりょうは へいきんで やく 14パーセント へり、おとも しずかに',
    svg: `${ground(150)}${mtruck(10, 150, 0.7, { spin: 'fwd' })}${bar(220, 60, 80, 18, C.gray, '', '')}${bar(220, 86, 69, 18, C.green, '', '')}${T(212, 74, 'まえ', 'tx-s', 'end')}${T(212, 100, '2004', 'tx-s', 'end')}${T(260, 130, 'ねんりょう −14％', 'tx-s')}
      ${cap('しずかで ねんりょうも すくなく')}`,
  };
  F['mxh-table'] = {
    alt: 'ねんぴょう：1903 ドイツ、1909 うまの くるま、1916〜1920 エンジンの トラック、1949 にほんの こうじょう、1951 こくさん、1982 いまの かたち',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>${[['1903', 'ドイツ'], ['1909', 'うま'], ['1916', 'トラック'], ['1949', 'にほん'], ['1951', 'こくさん'], ['1982', 'いま']].map(([y, s], i) => `<circle cx="${34 + i * 50}" cy="100" r="7" style="fill:${i === 5 ? C.green : STRIPE}"/>${T(34 + i * 50, 80, y, 'tx-s')}${T(34 + i * 50, i % 2 ? 140 : 126, s, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの かたちに')}`,
  };
  F['mxh-look'] = {
    alt: 'ほどうから ダンプカーと ミキサーしゃの にだいを くらべる。どちらが まぜながら はこべるかな',
    svg: `${walk}${dump(0, 112, 0.6)}${mtruck(160, 112, 0.6)}${T(66, 136, 'ダンプ', 'tx-s')}${T(236, 136, 'ミキサーしゃ', 'tx-s')}
      ${cap('にだいの かたちを くらべよう')}`,
  };

  // ---------- ことば（mxw-） ----------
  F['mixer-truck-words'] = {
    alt: 'ミキサーは えいごの ミックス（まぜる）に「〜する もの」を つけた ことば',
    svg: `${label(70, 76, 'ミックス', 90)}${T(70, 106, 'まぜる', 'tx-s')}${T(132, 82, '＋', 'tx-b')}${label(186, 76, 'アー', 60)}${T(186, 106, '〜する もの', 'tx-s')}${T(236, 82, '＝', 'tx-b')}${label(284, 76, 'ミキサー', 64)}
      ${cap('「まぜる もの」')}`,
  };
  F['mxw-mixer'] = {
    alt: 'ミックスは ラテンごの ミスケーレ（まぜる）から。ミキサーは 1610ねんだいに「まぜる ひと」、1876ねんから「まぜる きかい」',
    svg: `${T(160, 40, 'ラテンご ミスケーレ（まぜる）', 'tx-s')}${A('M160 50V66')}${adult(90, 92, 0.5, { shirt: C.blue })}${T(90, 172, '1610ねんだい', 'tx-s')}${T(90, 154, 'まぜる ひと', 'tx-s')}
      ${A('M134 120H170')}<g transform="translate(230 120)"><rect x="-30" y="-34" width="60" height="50" rx="6" style="fill:${DRUM};stroke:${C.gray}"/><path class="arw" d="M-14 -10A16 16 0 1 1 10 4"/></g>${T(230, 172, '1876ねん', 'tx-s')}${T(230, 154, 'まぜる きかい', 'tx-s')}`,
    box: '0 0 320 200',
  };
  F['mxw-agitator'] = {
    alt: 'かきまぜながら はこぶ くるまは「アジテーターしゃ」とも いう',
    svg: `${ground(160)}${mtruck(20, 160, 0.84, { spin: 'fwd' })}${say(150, 10, 160, 30, 'アジテーター')}${cap('かきまぜながら はこぶ くるま')}`,
  };
  F['mxw-agere'] = {
    alt: 'アジテートは ラテンごの アギターレ（うごかしつづける）から。もとの アゲレは「うごかす、はしらせる」。アギタトルは ぎょしゃ',
    svg: `${label(60, 50, 'アゲレ', 80)}${T(60, 80, 'うごかす', 'tx-s')}${A('M104 50H130')}${label(176, 50, 'アギターレ', 90)}${T(176, 80, 'うごかしつづける', 'tx-s')}
      ${horse(90, 170, 0.7)}<rect x="130" y="128" width="50" height="22" style="fill:#d7c4a5"/>${wheel(156, 156, 10)}${adult(160, 104, 0.32, { shirt: C.red })}${T(250, 150, 'ぎょしゃ', 'tx-s')}
      ${cap('もとは「うごかしつづける」')}`,
  };
  F['mxw-two'] = {
    alt: 'つくる くるまが ミキサーしゃ、まぜながら はこぶ くるまが アジテーターしゃ。いまは ほぼ おなじ いみ',
    svg: `${chip(70, 80, 'つくる', C.pale, 34)}${T(70, 136, 'ミキサーしゃ', 'tx-s')}${T(160, 86, '≒', 'tx-b')}${chip(250, 80, 'はこぶ', C.waterL, 34)}${T(250, 136, 'アジテーターしゃ', 'tx-s')}
      ${cap('いまは ほぼ おなじ いみ')}`,
  };
  F['mxw-concrete'] = {
    alt: 'コンクリートは ラテンごの コンクレトゥス から。コン（いっしょに）＋クレスケレ（そだつ）＝ いっしょに そだって かたまった',
    svg: `${label(60, 50, 'コン', 60)}${T(60, 78, 'いっしょに', 'tx-s')}${T(110, 56, '＋', 'tx-b')}${label(170, 50, 'クレスケレ', 90)}${T(170, 78, 'そだつ', 'tx-s')}
      <g transform="translate(160 128)">${[[-30, 0], [-10, -8], [12, 2], [30, -6], [-20, 14], [4, 16], [24, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:${GRAV}"/>`).join('')}<rect x="-46" y="-22" width="92" height="50" rx="10" style="fill:none;stroke:${COND};stroke-width:3"/></g>
      ${cap('いっしょに そだって かたまった')}`,
  };
  F['mxw-1834'] = {
    alt: '「かたまり」の いみは 1650ねんだい から、たてものの ざいりょうの いみは 1834ねん から',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/><circle cx="80" cy="100" r="8" style="fill:${STRIPE}"/><circle cx="240" cy="100" r="8" style="fill:${C.green}"/>
      ${T(80, 80, '1650ねんだい', 'tx-s')}${T(80, 130, 'かたまり', 'tx')}${T(240, 80, '1834ねん', 'tx-s')}${T(240, 130, 'たてものの ざいりょう', 'tx-s')}
      ${cap('ざいりょうの いみは 1834ねんから')}`,
  };
  F['mxw-kanji'] = {
    alt: 'かんじの「混凝土」は あてじ。セメントは こなで、みず・すな・じゃりを まぜた ものが コンクリート',
    svg: `${box(40, 40, 110, 60, '#ffffff')}<rect x="40" y="40" width="110" height="60" rx="10" style="fill:none;stroke:${C.gray}"/>${T(95, 78, '混凝土', 'tx-b')}${T(95, 120, 'あてじ', 'tx-s')}
      ${chip(196, 70, 'こな', '#d9d6cf', 24)}${T(196, 110, 'セメント', 'tx-s')}${T(232, 76, '＋', 'tx')}<rect x="248" y="34" width="62" height="74" rx="10" style="fill:${C.pale}"/>${T(279, 56, 'みず', 'tx-s')}${T(279, 76, 'すな', 'tx-s')}${T(279, 96, 'じゃり', 'tx-s')}
      ${cap('「混凝土」は あてじ')}`,
  };
  F['mxw-ready'] = {
    alt: 'きかくの なまえは「レディーミクストコンクリート」。レディーミクストは「もう ねりまぜて ある」',
    svg: `${label(160, 50, 'レディー ミクスト', 160)}${T(160, 80, 'もう ねりまぜて ある', 'tx-s')}${plant(90, 170, 0.6)}${A('M130 140H160')}${mtruck(166, 170, 0.5, { spin: 'fwd' })}
      ${cap('こうじょうで ねって ある')}`,
  };
  F['mxw-look'] = {
    alt: 'ミキサーしゃの ドラムや しゃたいに かいて ある かいしゃの なまえを、ほどうから よむ',
    svg: `${walk}${mtruck(10, 160, 0.9)}<rect x="110" y="70" width="90" height="22" rx="4" transform="rotate(-11 155 81)" style="fill:#ffffff;stroke:${C.gray}"/>${T(155, 86, '〇〇なまコン', 'tx-s')}${kid(292, 92, 0.8)}
      ${cap('なんて かいて あるかな')}`,
  };
})();
