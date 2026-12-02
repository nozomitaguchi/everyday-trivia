// パン（2）: パンの きほん（trivia/bread-basics.md）。
// 4つの ざいりょう → みずの りょう → ひらやき → 2つの たんぱくしつ → ライむぎ → こめこ → こむぎこの しゅるい → たんぱくしつ
// → ゆにゅう → イーストと おんど → つくる じゅんばん 6だん → なかだねほう → かわの おんど → ちゃいろの わけ → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, C, panel, arrow, f1, cross, check, shokupan, baguette, doughBlob, bowl, yeast, gas, alc, lens, thermo, glutenNet, sugarCube, ln } = window.AHA_BREAD;
  // こなの ふくろ
  const sack = (x, y, s = 1, label = 'こむぎこ', fill = '#fbf8f0') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -34h52l4 8-2 56c0 6-4 8-8 8h-40c-4 0-8-2-8-8l-2-56Z" style="fill:${fill};stroke:#8c8a80;stroke-width:1.4"/><path d="M-26 -34l-2 8h56l-2-8" style="fill:#e8e1cf;stroke:#8c8a80;stroke-width:1.2"/>${T(0, 10, label, 'tx-k')}</g>`;
  // コップの みず
  const cup = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 -24h32l-4 44h-24Z" style="fill:#ffffff;stroke:#8c8a80;stroke-width:1.4"/><path d="M-14 -10h28l-3 28h-22Z" style="fill:${C.water}"/></g>`;
  // しおの びん
  const salt = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="-20" width="24" height="38" rx="5" style="fill:#f2f2f2;stroke:#8c8a80;stroke-width:1.4"/><rect x="-12" y="-28" width="24" height="10" rx="3" style="fill:#c9634e"/>${[-5, 0, 5].map(d => `<circle cx="${d}" cy="-23" r="1.3" style="fill:#ffffff"/>`).join('')}</g>`;
  // むぎの ほ
  const ear = (x, y, s = 1, c = '#d9a94a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 30V-20" style="stroke:#9c7a3a;stroke-width:2"/>${[-16, -8, 0, 8].map(d => `<ellipse cx="-5" cy="${d}" rx="4" ry="7" transform="rotate(-25 -5 ${d})" style="fill:${c}"/><ellipse cx="5" cy="${d}" rx="4" ry="7" transform="rotate(25 5 ${d})" style="fill:${c}"/>`).join('')}<ellipse cx="0" cy="-24" rx="3.5" ry="6" style="fill:${c}"/></g>`;
  // ひらたい パン
  const flat = (x, y, rx = 40, ry = 12) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${C.crust}"/><ellipse cx="${x}" cy="${y - 2}" rx="${rx - 4}" ry="${ry - 4}" style="fill:#d9a46a"/>${[-18, 2, 16].map((d, i) => `<circle cx="${x + d}" cy="${y - 2 + (i - 1) * 2}" r="3" style="fill:${C.crustD}"/>`).join('')}`;
  // たきび
  const fire = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0c-4-14 6-18 6-30 8 8 6 14 10 18 2-6 6-8 6-14 8 10 8 20 2 26Z" style="fill:#e09d62"/><path d="M-6 0c-2-8 4-10 4-18 4 6 6 10 6 18Z" style="fill:#e5b844"/><path d="M-22 4h44" style="stroke:#8a6a4a;stroke-width:5;stroke-linecap:round"/></g>`;
  // パンがた（よこから）
  const tin = (cx, by, w, h, lid = false) => `<path d="M${cx - w / 2} ${by - h}L${cx - w / 2 + 4} ${by}H${cx + w / 2 - 4}L${cx + w / 2} ${by - h}" style="fill:none;stroke:#7d7b72;stroke-width:3;stroke-linejoin:round"/>${lid ? `<rect x="${cx - w / 2 - 4}" y="${by - h - 6}" width="${w + 8}" height="6" rx="2" style="fill:#7d7b72"/>` : ''}`;
  // きじ in かた
  const loafSide = (cx, by, w, h, kind = 'kaku', fill = C.crust) => kind === 'kaku'
    ? `<rect x="${cx - w / 2}" y="${by - h}" width="${w}" height="${h}" rx="6" style="fill:${fill}"/>`
    : `<path d="M${cx - w / 2} ${by}V${by - h * 0.7}c0-${h * 0.36} ${w * 0.25}-${h * 0.36} ${w * 0.25} 0c0-${h * 0.36} ${w * 0.25}-${h * 0.36} ${w * 0.25} 0c0-${h * 0.36} ${w * 0.25}-${h * 0.36} ${w * 0.25} 0c0-${h * 0.36} ${w * 0.25}-${h * 0.36} ${w * 0.25} 0V${by}Z" style="fill:${fill}"/>`;
  const oven = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#7d7b72"/><rect x="${x + 8}" y="${y + 10}" width="${w - 16}" height="${h - 20}" rx="4" style="fill:#3c3a34"/><path d="M${x + 14} ${y + 18}h${w - 28}M${x + 14} ${y + h - 18}h${w - 28}" style="stroke:#e09d62;stroke-width:3;stroke-linecap:round"/>`;
  const clock = (x, y, r = 14, t = '') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#ffffff;stroke:#5b5a52;stroke-width:1.6"/><path d="M${x} ${y}V${y - r + 4}M${x} ${y}L${x + r - 5} ${y}" style="stroke:#5b5a52;stroke-width:1.8;stroke-linecap:round"/>${t ? T(x, y + r + 14, t, 'tx-s') : ''}`;
  const tag = (x, y, w, t, fill = '#ffffff', c = 'tx') => `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="12" style="fill:${fill};stroke:#8c8a80;stroke-width:1.2"/>${T(x, y + 2, t, c)}`;
  const toast = (cx, cy, w, level = 0) => {
    const tone = ['#f7e9c8', '#ecc98a', '#d9a05a'][level];
    return `${shokupan(cx, cy, w, { holes: false })}<rect x="${f1(cx - w / 2 + w * 0.09)}" y="${f1(cy - w * 0.46)}" width="${f1(w * 0.82)}" height="${f1(w * 0.9)}" rx="${f1(w * 0.08)}" style="fill:${tone}"/>`;
  };
  window.AHA_BREAD2 = { sack, cup, salt, ear, flat, fire, tin, loafSide, oven, clock, tag, toast };

  // ── いちばん うえの え ──
  F['bread-basics'] = {
    alt: 'パンは こむぎこ・みず・イースト・しおを こねて、ふくらませて、やいた たべもの',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${sack(46, 70, 0.9)}${cup(104, 74, 0.9)}${yeast(150, 70, 11)}${salt(196, 72, 0.9)}
      ${T(46, 120, 'こむぎこ', 'tx-s')}${T(104, 120, 'みず', 'tx-s')}${T(150, 120, 'イースト', 'tx-s')}${T(196, 120, 'しお', 'tx-s')}
      ${arrow(222, 84, 246, 84)}
      ${shokupan(276, 90, 64, { seed: 3 })}
      ${T(160, 160, 'こねる → ふくらむ → やく', 'tx')}
      ${T(160, 184, 'パンの できあがり', 'tx-s')}`,
  };

  F['br-b-four'] = {
    alt: 'パンの きほんの ざいりょうは こむぎこ・みず・イースト・しおの 4つ。しょくパンは さとうや あぶらも くわえる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      <rect x="14" y="16" width="200" height="120" rx="10" style="fill:#ffffff;stroke:#e5b844;stroke-width:2.4"/>
      ${T(114, 36, 'きほんの 4つ', 'tx')}
      ${sack(42, 84, 0.75)}${cup(90, 88, 0.8)}${yeast(134, 84, 10)}${salt(180, 86, 0.8)}
      ${T(42, 126, 'こむぎこ', 'tx-s')}${T(90, 126, 'みず', 'tx-s')}${T(134, 126, 'イースト', 'tx-s')}${T(180, 126, 'しお', 'tx-s')}
      ${T(268, 36, '＋しょくパン', 'tx-s')}
      ${sugarCube(250, 74, 16)}${T(250, 102, 'さとう', 'tx-s')}
      <rect x="276" y="64" width="26" height="18" rx="3" style="fill:#f0e2b0;stroke:#b0a890"/>${T(289, 102, 'あぶら', 'tx-s')}
      ${T(114, 162, 'フランスパン：ほぼ 4つだけ', 'tx-s')}${T(114, 184, 'しょくパン：さとう・あぶらも', 'tx-s')}
      ${shokupan(268, 160, 50, { seed: 9 })}`,
  };

  F['br-b-water'] = {
    alt: 'こむぎこ 100に たいして みずは 60から 70。こなの はんぶんより おおく、おなじ ほどは いれない',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <rect x="60" y="40" width="70" height="110" rx="4" style="fill:#fbf8f0;stroke:#8c8a80;stroke-width:1.4"/>
      <rect x="190" y="73" width="70" height="77" rx="4" style="fill:${C.water};stroke:#8fbccb;stroke-width:1.4"/>
      <rect x="190" y="84" width="70" height="66" style="fill:${C.waterD}" opacity="0.35"/>
      <path d="M180 73h90M180 84h90" style="stroke:#5b5a52;stroke-width:1.4;stroke-dasharray:4 3"/>
      ${T(95, 100, '100', 'tx-b')}${T(225, 122, '60〜70', 'tx')}
      ${T(95, 172, 'こむぎこ', 'tx')}${T(225, 172, 'みず', 'tx')}
      ${T(160, 26, 'こなに たいする みずの りょう', 'tx-s')}`,
  };

  F['br-b-flat'] = {
    alt: 'パンの いちばん ふるい かたちは ひらやき。むぎを いしで くだき、みずで こねて うすく のばし、ひで やいた',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      ${ear(36, 70, 0.9)}${arrow(56, 70, 72, 70)}
      <ellipse cx="100" cy="86" rx="22" ry="8" style="fill:#a9a49a"/><ellipse cx="100" cy="70" rx="12" ry="8" style="fill:#c4bfb4;stroke:#8c8a80"/>${T(100, 112, 'いしで くだく', 'tx-s')}
      ${arrow(126, 74, 144, 74)}
      ${doughBlob(176, 72, 22, 16)}${T(176, 112, 'こねる', 'tx-s')}
      ${arrow(204, 74, 222, 74)}
      ${flat(262, 64, 38, 10)}${fire(262, 98, 1)}${T(262, 124, 'ひで やく', 'tx-s')}
      ${T(160, 158, 'ふくらまない「ひらやき」', 'tx')}`,
  };

  F['br-b-two-proteins'] = {
    alt: 'グルテニンは よく もどるが のびにくい。グリアジンは のびやすく ねばる。みずを くわえて こねると からみあって グルテンに なる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      <path d="M30 50c10-10 20 10 30 0s20 10 30 0" style="fill:none;stroke:${C.gluten};stroke-width:4;stroke-linecap:round"/>
      ${T(60, 30, 'グルテニン', 'tx-s')}${T(60, 80, 'もどる・のびにくい', 'tx-s')}
      <path d="M30 120c14 4 30-4 46 0s20 0 20 0" style="fill:none;stroke:${C.yeastD};stroke-width:4;stroke-linecap:round;stroke-dasharray:2 5"/>
      ${T(60, 104, 'グリアジン', 'tx-s')}${T(60, 146, 'のびる・ねばる', 'tx-s')}
      ${T(122, 92, '＋', 'tx-b')}${cup(146, 94, 0.7)}${arrow(166, 92, 190, 92)}
      <rect x="196" y="40" width="110" height="104" rx="10" style="fill:${C.dough}"/>
      ${glutenNet(204, 48, 94, 88, 4)}
      ${T(251, 166, 'グルテン（のびる あみ）', 'tx-s')}`,
  };

  F['br-b-rye'] = {
    alt: 'グルテニンと グリアジンの りょうほうを もつのは こむぎだけ。ライむぎは グリアジンしか ないので、こむぎこの ような きじが できない',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${ear(74, 62, 1, '#d9a94a')}${ear(226, 62, 1, '#9c8a6a')}
      ${T(74, 116, 'こむぎ', 'tx')}${T(226, 116, 'ライむぎ', 'tx')}
      ${tag(66, 142, 100, 'グルテニン', '#ffffff', 'tx-s')}${tag(66, 170, 100, 'グリアジン', '#ffffff', 'tx-s')}
      ${check(132, 142)}${check(132, 170)}
      ${tag(218, 142, 100, 'グルテニン', '#eeeeea', 'tx-s')}${tag(218, 170, 100, 'グリアジン', '#ffffff', 'tx-s')}
      ${cross(286, 140, 7)}${check(286, 170)}`,
  };

  F['br-b-rice'] = {
    alt: 'こむぎこの きじは グルテンの あみが ガスを とじこめて ふくらむ。こめこの きじには グルテンが ないので ガスが にげる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <rect x="20" y="40" width="120" height="96" rx="12" style="fill:${C.dough}"/>${glutenNet(28, 48, 104, 80, 7)}
      ${[[50, 70], [92, 90], [70, 112], [110, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:#ffffff;stroke:${C.gluten};stroke-width:2"/>${gas(x, y, 3)}`).join('')}
      <rect x="180" y="40" width="120" height="96" rx="12" style="fill:#f6f3ea"/>
      ${[[210, 80], [250, 100], [270, 66]].map(([x, y]) => `${gas(x, y, 3)}${arrow(x, y - 6, x + 4, y - 40, C.co2, 1.6)}`).join('')}
      ${T(80, 160, 'こむぎこ：とじこめる', 'tx-s')}${T(240, 160, 'こめこ：にげる', 'tx-s')}
      ${check(80, 24)}${cross(240, 24, 8)}`,
  };

  F['br-b-wheat-kinds'] = {
    alt: 'きょうりきこは こうしつこむぎ（おもに アメリカ・カナダ）から つくり パン むき。はくりきこは なんしつこむぎ（おもに アメリカ）から つくり ケーキや てんぷら むき',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${ear(40, 54, 0.8, '#c9944a')}${arrow(64, 54, 92, 54)}${sack(120, 56, 0.7, 'きょうりき')}${arrow(150, 54, 178, 54)}${shokupan(216, 54, 48, { seed: 6 })}
      ${T(40, 96, 'こうしつ', 'tx-s')}${T(216, 96, 'パン', 'tx-s')}
      ${ear(40, 140, 0.8, '#e5c27a')}${arrow(64, 140, 92, 140)}${sack(120, 142, 0.7, 'はくりき')}${arrow(150, 140, 178, 140)}
      <path d="M196 156l20-30 20 30Z" style="fill:#f3e3bd;stroke:#b0835a"/><path d="M196 156l20-30 20 30" style="fill:none;stroke:#e3aab2;stroke-width:4"/>
      ${T(40, 182, 'なんしつ', 'tx-s')}${T(216, 182, 'ケーキ', 'tx-s')}
      ${T(282, 60, 'アメリカ', 'tx-s')}${T(282, 76, 'カナダ', 'tx-s')}${T(282, 146, 'アメリカ', 'tx-s')}`,
  };

  F['br-b-protein'] = {
    alt: 'こうしつこむぎは たんぱくしつが おおく ねばりと だんりょくが つよい。なんしつこむぎは たんぱくしつが すくなく やわらかい',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      <rect x="40" y="60" width="90" height="70" rx="8" style="fill:#fbf8f0;stroke:#8c8a80"/>
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${54 + (i % 5) * 16}" cy="${74 + Math.floor(i / 5) * 18}" r="5" style="fill:${C.gluten}"/>`).join('')}
      <rect x="190" y="60" width="90" height="70" rx="8" style="fill:#fbf8f0;stroke:#8c8a80"/>
      ${Array.from({ length: 5 }, (_, i) => `<circle cx="${206 + (i % 3) * 26}" cy="${82 + Math.floor(i / 3) * 26}" r="5" style="fill:${C.gluten}"/>`).join('')}
      ${T(85, 44, 'こうしつ', 'tx')}${T(235, 44, 'なんしつ', 'tx')}
      ${T(85, 152, 'たんぱくしつ おおい', 'tx-s')}${T(235, 152, 'すくない', 'tx-s')}
      <circle cx="160" cy="166" r="5" style="fill:${C.gluten}"/>${T(170, 170, '＝たんぱくしつ', 'tx-s', 'start')}`,
  };

  F['br-b-import'] = {
    alt: 'にほんで たべる こむぎの やく 1わりが こくさん、やく 9わりが かいがい。ぎょうむようの こむぎこの うち パンようが 40パーセント',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${24 + i * 28}" y="44" width="22" height="40" rx="4" style="fill:${i === 0 ? '#2e8a63' : '#6a98bd'}"/>`).join('')}
      ${T(35, 32, 'こくさん', 'tx-s')}${T(184, 32, 'かいがい', 'tx-s')}
      ${T(35, 102, '1', 'tx')}${T(184, 102, '9', 'tx')}${T(184, 118, 'アメリカ・カナダ・オーストラリア など', 'tx-s')}
      <rect x="24" y="130" width="272" height="26" rx="4" style="fill:#eeeae0"/>
      <rect x="24" y="130" width="${f1(272 * 0.4)}" height="26" rx="4" style="fill:#e5b844"/>
      <rect x="${f1(24 + 272 * 0.4)}" y="130" width="${f1(272 * 0.33)}" height="26" style="fill:#e3aab2"/>
      ${T(78, 148, 'パン 40％', 'tx-k')}${T(f1(24 + 272 * 0.565), 148, 'めん 33％', 'tx-k')}
      ${T(160, 182, 'ぎょうむようの こむぎこの つかいみち', 'tx-s')}`,
  };

  F['br-b-yeast-temp'] = {
    alt: 'イーストは 1この さいぼうの ちいさな いきもの。とうを たべて たんさんガスと アルコールを だす。30どぜんごで いちばん げんき',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${sugarCube(40, 80, 14)}${arrow(54, 80, 80, 80)}
      ${yeast(112, 80, 24)}
      ${arrow(144, 70, 172, 56)}${arrow(144, 90, 172, 104)}
      ${gas(184, 50, 5)}${gas(196, 58, 4)}${T(214, 56, 'ガス', 'tx-s', 'start')}
      ${alc(184, 106, 5)}${alc(196, 98, 4)}${T(214, 108, 'アルコール', 'tx-s', 'start')}
      ${T(40, 112, 'とう', 'tx-s')}${T(112, 124, '1この さいぼう', 'tx-s')}
      ${thermo(290, 40, 90, 0.55, [[0.55, '30ど', '#c9634e']])}
      ${T(150, 170, '30どぜんごで いちばん げんき', 'tx')}`,
  };

  // ── つくる じゅんばん ──
  const stepHead = n => `<circle cx="28" cy="28" r="16" style="fill:#e5b844"/>${T(28, 34, String(n), 'tx-k')}`;
  F['br-b-step-mix'] = {
    alt: '1. こねる。ざいりょうを ぜんぶ いっしょに まぜて こねる やりかたを ストレートほうと いう',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}${stepHead(1)}
      ${T(170, 34, 'こねる（ミキシング）', 'tx')}
      ${sack(52, 104, 0.6)}${cup(52, 150, 0.5)}${yeast(92, 100, 8)}${salt(92, 146, 0.55)}
      ${arrow(112, 120, 140, 120)}
      ${bowl(200, 110, 90)}${doughBlob(200, 104, 30, 16)}
      <path d="M222 70l-14 40M234 74l-16 38" style="stroke:#8c8a80;stroke-width:3;stroke-linecap:round"/>
      ${T(200, 168, 'ぜんぶ いっしょに＝ストレートほう', 'tx-s')}`,
  };
  F['br-b-step-ferment'] = {
    alt: '2. いちじはっこう。28どで 60ぷん おいて、イーストに ガスを ださせる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}${stepHead(2)}
      ${T(170, 34, 'いちじ はっこう', 'tx')}
      ${bowl(110, 110, 100)}${doughBlob(110, 96, 40, 26, { n: 14, rmin: 2, rmax: 4, seed: 8 })}
      ${thermo(210, 60, 70, 0.5, [[0.5, '28ど', '#c9634e']])}
      ${clock(286, 96, 16, '60ぷん')}`,
  };
  F['br-b-step-bench'] = {
    alt: '3. わけて まるめ、ベンチタイムで 15ふん やすませる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}${stepHead(3)}
      ${T(170, 34, 'わけて まるめ、やすませる', 'tx')}
      <rect x="20" y="130" width="200" height="10" rx="3" style="fill:#d9c08a"/>
      ${[50, 100, 150, 200].map(x => `<ellipse cx="${x - 10}" cy="114" rx="20" ry="16" style="fill:${C.dough};stroke:${C.doughD}"/>`).join('')}
      ${clock(270, 104, 16, '15ふん')}
      ${T(120, 162, 'ベンチタイム', 'tx-s')}`,
  };
  F['br-b-step-shape'] = {
    alt: '4. かたちを ととのえて かたに つめる。しょくパンは きじを わけて のばし、まいてから いれる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}${stepHead(4)}
      ${T(170, 34, 'のばして まいて、かたへ', 'tx')}
      <rect x="20" y="90" width="80" height="24" rx="6" style="fill:${C.dough};stroke:${C.doughD}"/>${arrow(106, 102, 126, 102)}
      <circle cx="148" cy="102" r="16" style="fill:${C.dough};stroke:${C.doughD}"/><path d="M148 102m-10 0a10 10 0 1 0 10-10a6 6 0 1 0 6 6" style="fill:none;stroke:${C.doughD};stroke-width:1.6"/>
      ${arrow(170, 102, 190, 102)}
      ${tin(254, 146, 100, 56)}
      ${[222, 254, 286].map(x => `<ellipse cx="${x}" cy="128" rx="15" ry="16" style="fill:${C.dough};stroke:${C.doughD}"/>`).join('')}`,
  };
  F['br-b-step-proof'] = {
    alt: '5. ホイロ。38どで 45ふん おき、かたの なかで もう いちど ふくらませる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}${stepHead(5)}
      ${T(170, 34, 'ホイロ（さいごの はっこう）', 'tx')}
      ${tin(70, 150, 90, 56)}<rect x="27" y="104" width="86" height="44" rx="10" style="fill:${C.dough}"/>
      ${arrow(124, 120, 150, 120)}
      ${tin(200, 150, 90, 56)}<path d="M157 148V96c0-22 86-22 86 0v52Z" style="fill:${C.dough}"/>
      ${thermo(266, 60, 64, 0.62, [[0.62, '38ど', '#c9634e']])}
      ${T(286, 160, '45ふん', 'tx-s')}`,
  };
  F['br-b-step-bake'] = {
    alt: '6. やく。うえの ひ 180ど、したの ひ 220どで、しょくパンは 30ぷん やいた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}${stepHead(6)}
      ${T(170, 34, 'オーブンで やく', 'tx')}
      ${oven(40, 52, 170, 120)}
      ${tin(125, 152, 70, 40)}${loafSide(125, 150, 62, 50, 'yama')}
      ${T(254, 74, 'うえ 180ど', 'tx')}${T(254, 168, 'した 220ど', 'tx')}
      ${clock(254, 112, 18, '30ぷん')}`,
  };
  F['br-b-nakadane'] = {
    alt: 'なかだねほう。さきに こむぎこの 55から 75パーセントと みずと イーストで なかだねを つくって すうじかん はっこうさせ、のこりを まぜて もう いちど こねる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${sack(40, 66, 0.6)}${T(40, 108, '55〜75％', 'tx-s')}${cup(80, 70, 0.5)}${yeast(110, 64, 7)}
      ${arrow(124, 66, 146, 66)}
      ${bowl(186, 60, 70)}${doughBlob(186, 56, 24, 14, { n: 8, rmin: 1.6, rmax: 3, seed: 2 })}${T(186, 108, 'なかだね', 'tx-s')}
      ${clock(262, 60, 14, 'すうじかん')}
      ${arrow(186, 116, 186, 132)}
      ${sack(80, 156, 0.5, 'のこり')}${T(132, 160, '＋', 'tx-b')}
      ${bowl(200, 146, 70)}${doughBlob(200, 142, 24, 14)}${T(280, 140, 'もう いちど', 'tx-s')}${T(280, 158, 'こねる', 'tx-s')}`,
  };
  F['br-b-crust-temp'] = {
    alt: 'オーブンは やく 230ど。パンの ひょうめんは すぐ 100どに なり、みずが なくなると もっと あつく なって かわに なる。なかは 100どに なるまで じかんが かかる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      <rect x="30" y="40" width="150" height="130" rx="18" style="fill:${C.crust}"/>
      <rect x="44" y="54" width="122" height="102" rx="12" style="fill:${C.crumb}"/>
      ${arrow(14, 104, 30, 104, C.hot, 3)}${arrow(196, 104, 180, 104, C.hot, 3)}${arrow(105, 24, 105, 40, C.hot, 3)}
      ${T(105, 110, 'なか', 'tx')}
      ${arrow(190, 50, 172, 56, '#5b5a52', 1.6)}${T(194, 46, 'かわ：100どより うえ', 'tx-s', 'start')}
      ${T(194, 110, 'なか：100どまで', 'tx-s', 'start')}${T(194, 126, '（じかんが かかる）', 'tx-s', 'start')}
      ${T(160, 190, 'オーブン やく 230ど', 'tx-s')}`,
  };
  F['br-b-maillard'] = {
    alt: 'かわが ちゃいろく こうばしいのは、あつい ところで アミノさんと とうが むすびつく メーラードはんのうと、とうが こげる カラメルかが おきるから',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <rect x="22" y="56" width="38" height="24" rx="6" style="fill:#e3aab2"/>${T(41, 98, 'アミノさん', 'tx-s')}
      ${T(76, 74, '＋', 'tx-b')}${sugarCube(104, 68, 18)}${T(104, 98, 'とう', 'tx-s')}
      ${arrow(124, 68, 154, 68, C.hot, 2.6)}
      <rect x="164" y="48" width="56" height="40" rx="8" style="fill:#a8692f"/>${T(192, 104, 'ちゃいろ・かおり', 'tx-s')}
      ${T(100, 30, 'メーラードはんのう', 'tx')}
      ${sugarCube(70, 146, 18)}${arrow(90, 146, 120, 146, C.hot, 2.6)}<rect x="130" y="134" width="30" height="24" rx="6" style="fill:#8a5a2a"/>${T(120, 176, 'カラメルか（とうが こげる）', 'tx-s')}
      ${shokupan(268, 146, 48, { holes: false })}`,
  };
  F['br-b-look-crust'] = {
    alt: 'みてみよう：しょくパン 1まいの みみの そとがわと うちがわ、なかの しろい ところの いろを くらべる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${shokupan(110, 104, 140, { seed: 12 })}
      ${lens(214, 52, 20)}
      ${arrow(260, 96, 182, 70, C.red, 2)}${T(262, 100, 'そとがわ', 'tx-s', 'start')}
      ${arrow(260, 132, 168, 112, C.red, 2)}${T(262, 136, 'うちがわ', 'tx-s', 'start')}
      ${arrow(260, 166, 120, 140, C.red, 2)}${T(262, 170, 'なか', 'tx-s', 'start')}
      ${T(110, 192, 'どこが いちばん ちゃいろ？', 'tx-s')}`,
  };
  F['br-b-look-toast'] = {
    alt: 'みてみよう：やく まえと やいた あとの 1まいを くらべる。どこから ちゃいろく なるかを よそうする。やくのは おとな、トースターと やけた パンは さわらない',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${toast(80, 92, 100, 0)}${arrow(140, 92, 176, 92)}${toast(236, 92, 100, 2)}
      ${T(80, 162, 'やく まえ', 'tx-s')}${T(236, 162, 'やいた あと', 'tx-s')}
      ${T(158, 76, '？', 'tx-b')}
      ${T(160, 190, 'やくのは おとな・あついので さわらない', 'tx-s')}`,
  };
})();
