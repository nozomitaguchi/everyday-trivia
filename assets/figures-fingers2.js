// ゆび (2): しもん（すじ・あせの でぐち・おなかの なかで できる・なみ・ふたご・3つの かた・なんの ため）と れきし（しもんで ひとを みわける ように なるまで）。
// すじは ちゃいろの せん、あせは あお。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const BR = '#9a6d44';
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  const q = (x, y) => `<circle class="yellow" cx="${x}" cy="${y}" r="11"/><circle class="ln thin" cx="${x}" cy="${y}" r="11"/>${T(x, y + 4, '？', 'tx-k')}`;
  const timeline = window.AHA_TIMELINE;
  const rid = d => `<path d="${d}" style="fill:none;stroke:${BR};stroke-width:1.6;stroke-linecap:round"/>`;

  // ゆびさきの もよう。kind: 'loop' | 'whorl' | 'arch'。cx,cy は まんなか、s は おおきさ
  const RX = 34, RY = 44;
  const hw = y => Math.max(0, RX * Math.sqrt(Math.max(0, 1 - (y / RY) ** 2)) - 3);
  const print = (cx, cy, kind = 'loop', s = 1, cls = 'pale') => {
    let r = '';
    if (kind === 'whorl') {
      for (let k = 0; k < 6; k++) r += `<ellipse cx="0" cy="2" rx="${4 + k * 5}" ry="${5 + k * 6.3}" style="fill:none;stroke:${BR};stroke-width:1.6"/>`;
    } else if (kind === 'arch') {
      for (let y = -34; y <= 38; y += 6.5) { const h = hw(y); const up = 12 * (1 - Math.abs(y - 4) / 48); r += rid(`M${(-h).toFixed(1)} ${y.toFixed(1)}Q0 ${(y - up * 2).toFixed(1)} ${h.toFixed(1)} ${y.toFixed(1)}`); }
    } else {
      for (let k = 1; k <= 4; k++) { const rr = k * 6; const yt = -4 - rr, yb = -4 + rr; r += rid(`M${(-hw(yt)).toFixed(1)} ${yt}H4a${rr} ${rr} 0 0 1 0 ${rr * 2}H${(-hw(yb)).toFixed(1)}`); }
      for (let y = 30; y <= 40; y += 6) { const h = hw(y); r += rid(`M${(-h).toFixed(1)} ${y}Q0 ${y - 6} ${h.toFixed(1)} ${y}`); }
      for (let y = -38; y <= -34; y += 5) { const h = hw(y); r += rid(`M${(-h).toFixed(1)} ${y}Q0 ${y - 4} ${h.toFixed(1)} ${y}`); }
    }
    return `<g transform="translate(${cx} ${cy}) scale(${s})"><ellipse class="${cls}" cx="0" cy="0" rx="${RX}" ry="${RY}"/>${r}<ellipse class="ln thin" cx="0" cy="0" rx="${RX}" ry="${RY}"/></g>`;
  };
  // すじの だんめん（よこから）
  const ridgesSide = (x, y, w, n = 6, pores = false) => {
    const step = w / n;
    let d = `M${x} ${y + 10}`;
    for (let i = 0; i < n; i++) d += `q${step / 4} -14 ${step / 2} 0t${step / 2} 0`;
    let s = `<path class="pale" d="${d}V${y + 70}H${x}Z"/><path class="ln thin" d="${d}"/>`;
    if (pores) for (let i = 0; i < n; i++) { const px = x + step * i + step / 4; s += `<path class="glass" d="M${px - 3} ${y + 4}h6v52h-6Z"/><path class="ln thin" d="M${px - 3} ${y + 6}v50M${px + 3} ${y + 6}v50"/><ellipse class="blue" cx="${px}" cy="${y + 60}" rx="8" ry="6"/>`; }
    return s;
  };
  const baby = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="pink" cx="0" cy="0" rx="60" ry="64" opacity=".35"/><ellipse class="ln thin" cx="0" cy="0" rx="60" ry="64"/>
    <circle class="pale" cx="-6" cy="-22" r="20"/><circle class="ln thin" cx="-6" cy="-22" r="20"/><path class="pale" d="M-20 -6q-10 30 10 44h26q14-20 4-44Z"/><path class="ln thin" d="M-20 -6q-10 30 10 44h26q14-20 4-44Z"/></g>`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="13"/><circle class="ln thin" cx="0" cy="-60" r="13"/><path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -55c3 2 5 2 8 0"/><path class="${cls}" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-8 -4v30M8 -4v30"/></g>`;
  const paper = (x, y, w = 70, h = 90) => `<path class="white" d="M${x} ${y}h${w - 14}l14 14v${h - 14}h${-w}Z"/><path class="ln thin" d="M${x} ${y}h${w - 14}l14 14v${h - 14}h${-w}Z"/>${[0, 1, 2, 3].map(i => L(`M${x + 10} ${y + 24 + i * 12}h${w - 24}`, 'thin s-soft')).join('')}`;
  const pot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M-40 -60q-6 30 6 60q8 14 34 14t34-14q12-30 6-60q-40 -8 -80 0Z"/><path class="ln thin" d="M-40 -60q-6 30 6 60q8 14 34 14t34-14q12-30 6-60q-40 -8 -80 0Z"/>
    <path d="M-30 -40q30 8 60 0M-32 -24q32 8 64 0M-30 -8q30 8 60 0" style="fill:none;stroke:#7a5636;stroke-width:1.4"/></g>`;

  // ---------- しもん ----------
  F['finger-prints'] = {
    alt: 'ゆびさきの はらには、こまかい すじが ながれるように ならんで いる。これが しもん',
    box: '0 0 320 200',
    svg: `${print(90, 100, 'loop', 1.7)}${print(230, 100, 'whorl', 1.7)}`,
  };
  F['fp-ridges'] = {
    alt: 'しもんの すじは、てのひらと あしの うらの ひふに ある もりあがった せん。ものを しっかり つかむのを たすけると される',
    box: '0 0 320 190',
    svg: `
      ${ridgesSide(20, 60, 180, 7)}
      ${T(110, 40, 'もりあがった せん（すじ）', 'tx-s')}
      ${print(258, 80, 'loop', 0.8)}
      ${T(258, 140, 'つかむのを', 'tx-s')}${T(258, 156, 'たすける', 'tx-s')}
      ${T(110, 172, 'てのひら・あしの うら', 'tx-s')}`,
  };
  F['fp-pores'] = {
    alt: 'すじの うえには あせの でぐちが ならんで いる。てのひらと あしの うらの あせの くだは、からだの どこよりも おおきく、かずも おおい',
    box: '0 0 320 190',
    svg: `
      ${ridgesSide(20, 50, 240, 6, true)}
      ${T(282, 40, 'あせの', 'tx-s')}${T(282, 56, 'でぐち', 'tx-s')}${L('M266 52h-20', 'thin s-soft')}
      ${T(140, 150, 'すじの うえに ならぶ', 'tx')}
      ${T(140, 176, 'みずが しみこむのも ここから と かんがえられて いる', 'tx-s')}`,
  };
  F['fp-step-pad'] = {
    alt: 'にんしん 6しゅうごろ、てのひらの ゆびの つけねあたりに ふくらみが あらわれる',
    box: '0 0 320 190',
    svg: `
      <path class="pale" d="M110 170V90q0-40 50-40t50 40v80Z"/><path class="ln thin" d="M110 170V90q0-40 50-40t50 40v80"/>
      ${[130, 150, 170, 190].map(x => `<path class="pale" d="M${x - 8} 60q0-22 8-22t8 22Z"/><path class="ln thin" d="M${x - 8} 60q0-22 8-22t8 22"/>`).join('')}
      ${[140, 160, 180].map(x => `<ellipse class="pink" cx="${x}" cy="76" rx="9" ry="7"/><ellipse class="ln thin" cx="${x}" cy="76" rx="9" ry="7"/>`).join('')}
      ${T(260, 70, 'ふくらみ', 'tx-s')}${L('M240 74h-48', 'thin s-soft')}
      ${T(160, 20, 'にんしん 6しゅう ごろ', 'tx')}`,
  };
  F['fp-step-ridge'] = {
    alt: 'にんしん 10しゅうはん ごろ、ひふの したに すじが でき はじめる',
    box: '0 0 320 190',
    svg: `
      ${baby(80, 100, 0.9)}
      <circle class="pale" cx="230" cy="95" r="60"/><circle class="ln thin" cx="230" cy="95" r="60"/>
      ${[0, 1, 2].map(k => rid(`M${196 - k * 8} ${120 + k * 10}q34 -${36 + k * 10} 68 0`)).join('')}
      ${L('M110 110l60 -10', 'thin s-soft')}
      ${T(230, 180, 'にんしん 10しゅうはん ごろ', 'tx-s')}`,
  };
  F['fp-step-set'] = {
    alt: 'にんしん 16しゅうごろまでに、ふくらみは しぼみ、すじの こまかい かたち（わかれめや きれめ）が きまる',
    box: '0 0 320 200',
    svg: `
      ${print(110, 100, 'loop', 1.8)}
      <circle cx="98" cy="62" r="10" style="fill:none;stroke:#c9634e;stroke-width:2.5"/>
      <circle cx="130" cy="140" r="10" style="fill:none;stroke:#c9634e;stroke-width:2.5"/>
      ${T(250, 70, 'わかれめ', 'tx-s')}${L('M226 66l-118 -4', 'thin s-soft')}
      ${T(250, 140, 'きれめ', 'tx-s')}${L('M230 140h-88', 'thin s-soft')}
      ${T(250, 190, 'にんしん 16しゅう ごろ', 'tx')}`,
  };
  F['fp-step-grow'] = {
    alt: 'そのあと しもんは なんばいにも おおきく なるが、すじの ならびかたは いっしょう かわらない',
    box: '0 0 320 200',
    svg: `
      ${print(60, 110, 'whorl', 0.6)}${A('M90 110h26')}${print(160, 110, 'whorl', 1.1)}${A('M206 110h20')}${print(262, 104, 'whorl', 1.6)}
      ${T(60, 170, 'うまれる まえ', 'tx-s')}${T(160, 178, 'こども', 'tx-s')}${T(262, 190, 'おとな', 'tx-s')}
      ${T(160, 26, 'おおきく なるだけ・ならびは おなじ', 'tx-s')}`,
  };
  F['fp-waves'] = {
    alt: 'すじは、ゆびの はらの まんなか、つめの した、ゆびさきに いちばん ちかい かんせつの しわ、の 3かしょから なみのように ひろがって できる',
    box: '0 0 320 210',
    svg: `
      <path class="pale" d="M110 200V70q0-50 50-50t50 50v130Z"/><path class="ln thin" d="M110 200V70q0-50 50-50t50 50v130"/>
      ${L('M114 170h92', 'thin s-soft')}
      ${[0, 1, 2].map(k => `<circle cx="160" cy="100" r="${8 + k * 10}" style="fill:none;stroke:#c9634e;stroke-width:1.6;opacity:${1 - k * 0.25}"/>`).join('')}
      ${[0, 1, 2].map(k => `<path d="M${140 - k * 10} 26q20 ${16 + k * 10} 40 0" style="fill:none;stroke:#6a98bd;stroke-width:1.6;opacity:${1 - k * 0.25}"/>`).join('')}
      ${[0, 1].map(k => `<path d="M${124 + k * 0} ${166 - k * 10}q36 -${14 + k * 8} 72 0" style="fill:none;stroke:#2e8a63;stroke-width:1.6"/>`).join('')}
      ${T(260, 40, 'つめの した', 'tx-s')}${L('M234 38h-44', 'thin s-soft')}
      ${T(262, 104, 'はらの まんなか', 'tx-s')}${L('M222 102h-30', 'thin s-soft')}
      ${T(262, 168, 'かんせつの しわ', 'tx-s')}${L('M224 166h-26', 'thin s-soft')}
      ${T(56, 110, '3かしょから', 'tx-s')}${T(56, 126, 'なみが ひろがる', 'tx-s')}`,
  };
  F['fp-waves-meet'] = {
    alt: 'なみが どこから はじまり、どこで ぶつかるかで、すじの かたちが きまる。だから おなじ ひとでも ゆびごとに かたちが ちがう',
    box: '0 0 320 180',
    svg: `
      ${[0, 1, 2, 3].map(k => `<circle cx="100" cy="90" r="${10 + k * 14}" style="fill:none;stroke:#c9634e;stroke-width:1.6"/>`).join('')}
      ${[0, 1, 2, 3].map(k => `<circle cx="220" cy="90" r="${10 + k * 14}" style="fill:none;stroke:#6a98bd;stroke-width:1.6"/>`).join('')}
      <path class="yellow" d="M160 40v100" style="stroke:#e5b844;stroke-width:4;fill:none;opacity:.7"/>
      ${T(160, 30, 'ぶつかる ところ', 'tx-s')}
      ${T(160, 170, 'はじまりと ぶつかりかたで かたちが かわる', 'tx-s')}`,
  };
  F['fp-twins'] = {
    alt: 'いちらんせいの ふたごは おなじ いでんしを もつが、しもんは しばしば まったく ちがう かたちに なる',
    box: '0 0 320 210',
    svg: `
      ${person(80, 110, 1, 'green')}${person(240, 110, 1, 'green')}
      ${print(80, 168, 'loop', 0.75)}${print(240, 168, 'whorl', 0.75)}
      ${T(160, 30, 'おなじ いでんし', 'tx-s')}
      ${T(160, 172, 'ちがう！', 'tx')}`,
  };
  F['fp-twins-machine'] = {
    alt: 'いちらんせいの ふたご 83くみの しもんで ためすと、コンピューターは ふたごを すこし みわけにくかったが、それでも みわけられた',
    box: '0 0 320 190',
    svg: `
      ${print(50, 80, 'loop', 0.7)}${print(110, 80, 'loop', 0.7)}
      ${box(170, 40, 120, 80, 'gray', 8)}${box(184, 52, 92, 50, 'white', 4)}
      ${T(230, 84, 'べつの ひと', 'tx-s')}
      ${A('M140 80h26')}
      ${ok(290, 40)}
      ${T(80, 140, 'ふたご 83くみ', 'tx-s')}
      ${T(160, 176, 'すこし みわけにくいが みわけられる', 'tx-s')}`,
  };
  F['fp-types'] = {
    alt: 'しもんの 3つの かた。アーチ（やまの かたち）、ループ（ユーターン）、うずまき。ループが いちばん おおい',
    box: '0 0 320 200',
    svg: `
      ${print(55, 90, 'arch', 1.05)}${print(160, 90, 'loop', 1.05)}${print(265, 90, 'whorl', 1.05)}
      ${T(55, 160, 'アーチ', 'tx')}${T(160, 160, 'ループ', 'tx')}${T(265, 160, 'うずまき', 'tx')}
      ${T(55, 180, 'のこりの すこし', 'tx-s')}${T(160, 180, 'やく 65%', 'tx-s')}${T(265, 180, 'やく 30%', 'tx-s')}`,
  };
  F['fp-friction'] = {
    alt: 'つるつるの いたに ふれる ひふの めんせきは、すじが あるぶん、つるつるの ゆびより 33パーセント ちいさい。まさつは ふれる めんせきに ひれいするので、すべりやすく なる',
    box: '0 0 320 200',
    svg: `
      ${L('M20 120H300', '')}
      <path class="glass" d="M20 120h280v20H20Z"/>
      <path class="pale" d="M40 120q0-60 60-60t60 60Z"/><path class="ln thin" d="M40 120q0-60 60-60t60 60"/>
      <path d="M44 120H156" style="stroke:#c9634e;stroke-width:4"/>
      <path class="pale" d="M180 120q0-60 60-60t60 60Z"/>
      ${(() => { let d = 'M184 120'; for (let i = 0; i < 8; i++) d += 'q7 -10 14 0'; return `<path class="pale" d="${d}"/><path class="ln thin" d="M180 120q0-60 60-60t60 60"/><path class="ln thin" d="${d}"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${184 + i * 14} 120h3" style="stroke:#c9634e;stroke-width:4"/>`).join('')}`; })()}
      ${T(100, 164, 'つるつるの ゆび', 'tx-s')}${T(240, 164, 'すじの ある ゆび', 'tx-s')}
      ${T(240, 186, 'ふれる ところ 33% すくない', 'tx-s')}${T(100, 50, 'アクリルの いたで', 'tx-s')}`,
  };
  F['fp-other-ideas'] = {
    alt: 'ほかの かんがえ。ざらざらの めんを つかむ、みずを にがす、ひふを のびちぢみ しやすく する、さわった かんじを するどく する。どれが ほんとうかは まだ きまって いない',
    box: '0 0 320 210',
    svg: `
      ${[['き の かわを つかむ', 'brown'], ['みずを にがす', 'blue'], ['のびちぢみ', 'pale'], ['さわった かんじ', 'yellow']].map(([s, c], i) => `${box(20 + (i % 2) * 150, 30 + Math.floor(i / 2) * 70, 130, 50, c, 10)}${T(85 + (i % 2) * 150, 60 + Math.floor(i / 2) * 70, s, c === 'pale' || c === 'yellow' ? 'tx-s' : 'tx-w')}`).join('')}
      ${q(160, 186)}${T(200, 190, 'まだ きまって いない', 'tx-s', 'start')}`,
  };
  F['fp-vibration'] = {
    alt: 'すじの まは やく 0.5ミリ。1びょうに 10〜15センチの はやさで なぞると、すじが 1びょうに やく 200〜300かい ふるえる。ふるえを かんじる しんけい（パチニしょうたい）が いちばん かんじやすいのは やく 250かい',
    box: '0 0 320 210',
    svg: `
      ${(() => { let d = 'M20 80'; for (let i = 0; i < 12; i++) d += 'q6 -12 12 0'; return `<path class="pale" d="${d}V110H20Z"/><path class="ln thin" d="${d}"/>`; })()}
      <path class="gray" d="M20 110h180v12H20Z"/>
      ${A('M60 140h100')}${T(110, 160, 'なぞる 1びょうに 10〜15センチ', 'tx-s')}
      ${L('M32 60h12', 'thin')}${T(38, 52, 'やく 0.5ミリ', 'tx-s')}
      <path d="M220 80q8-24 16 0t16 0t16 0t16 0" style="fill:none;stroke:#c9634e;stroke-width:2"/>
      ${T(252, 120, '1びょうに', 'tx-s')}${T(252, 136, '200〜300かい', 'tx')}
      <ellipse class="yellow" cx="252" cy="174" rx="20" ry="12"/><ellipse class="ln thin" cx="252" cy="174" rx="20" ry="12"/>
      ${T(252, 204, 'パチニしょうたい（250かいが すき）', 'tx-s')}`,
  };
  F['fp-no-print'] = {
    alt: 'うまれつき しもんの ない ひとたちが いる。スイスの おおかぞくで しらべ、ひふだけで はたらく いでんしの かわりめが げんいんと わかった。あせの くだも すくなかった',
    box: '0 0 320 190',
    svg: `
      ${print(90, 90, 'loop', 1.3)}
      <g transform="translate(230 90) scale(1.3)"><ellipse class="pale" cx="0" cy="0" rx="34" ry="44"/><ellipse class="ln thin" cx="0" cy="0" rx="34" ry="44"/></g>
      ${T(90, 170, 'ふつう', 'tx-s')}${T(230, 170, 'すじが ない', 'tx-s')}`,
  };
  F['fp-look'] = {
    alt: 'じぶんの りょうての ゆびさきを みて、10ぽん それぞれが アーチ・ループ・うずまきの どれかを しらべる。みぎてと ひだりての おなじ ゆびも くらべる',
    box: '0 0 320 200',
    svg: `
      ${[0, 1, 2, 3, 4].map(i => print(36 + i * 62, 60, ['loop', 'whorl', 'loop', 'loop', 'arch'][i], 0.55)).join('')}
      ${[0, 1, 2, 3, 4].map(i => `${box(16 + i * 62, 100, 40, 26, 'white', 6)}${T(36 + i * 62, 118, '？', 'tx')}`).join('')}
      ${T(160, 160, 'どれが いちばん おおい？', 'tx')}
      ${T(160, 184, 'みぎての おなじ ゆびと くらべる', 'tx-s')}`,
  };

  // ---------- れきし ----------
  F['finger-history'] = {
    alt: 'しもんで ひとを みわける ように なったのは 19せいきの おわり。むかしの つちの うつわの ゆびの あとが きっかけの ひとつに なった',
    box: '0 0 320 200',
    svg: `
      ${pot(90, 130, 1.1)}
      ${print(78, 100, 'loop', 0.3, 'brown')}
      ${A('M150 110h30')}
      ${print(240, 100, 'loop', 1.4)}
      ${T(90, 186, 'つちの うつわの ゆびの あと', 'tx-s')}${T(240, 186, 'ひとを みわける しるし', 'tx-s')}`,
  };
  F['fh-702'] = {
    alt: 'じが かけない ひとは、なまえの かわりに ゆびを つかった。にほんでは 702ねんの ほうが、じの かけない おっとは、じぶんの ひとさしゆびで しょめいする と さだめていた',
    box: '0 0 320 200',
    svg: `
      ${paper(40, 40, 110, 130)}
      <rect class="red" x="98" y="128" width="12" height="26" rx="6" opacity=".7"/>
      ${T(104, 186, 'ひとさしゆびで しょめい', 'tx-s')}
      ${T(240, 70, '702ねん', 'tx-b')}${T(240, 96, 'にほんの ほう', 'tx-s')}
      ${T(240, 136, 'しんの じだい', 'tx-s')}${T(240, 152, 'ての あとが しょうこに', 'tx-s')}`,
  };
  F['fh-bertillon'] = {
    alt: 'しもんを つかう まえ、フランスの けいさつは つかまえた ひとの からだの あちこちの ながさを はかって きろくした。ベルティヨンの じんたいそくていほう',
    box: '0 0 320 210',
    svg: `
      ${person(110, 160, 1.6, 'gray')}
      ${L('M140 30v46', 's-red')}${T(134, 40, 'あたま', 'tx-s', 'end')}
      ${L('M60 110h100', 's-red')}${T(30, 104, 'うで', 'tx-s', 'start')}
      ${box(210, 120, 90, 70, 'white', 4)}${[0, 1, 2, 3].map(i => L(`M220 ${136 + i * 12}h70`, 'thin s-soft')).join('')}
      ${T(255, 110, 'きろく', 'tx-s')}
      ${T(255, 40, '1882ねん ごろ', 'tx')}${T(255, 60, 'パリ', 'tx-s')}`,
  };
  F['fh-west'] = {
    alt: 'からだの ながさも かおも そっくりな ふたりが しもんで だけ みわけられた、という ゆうめいな はなしは、おおげさに されて いる',
    box: '0 0 320 200',
    svg: `
      ${person(70, 130, 1.1, 'gray')}${person(150, 130, 1.1, 'gray')}
      ${T(110, 30, 'そっくりな ふたり？', 'tx-s')}
      ${print(70, 172, 'loop', 0.4)}${print(150, 172, 'whorl', 0.4)}
      ${box(200, 70, 110, 70, 'yellow', 10)}${T(255, 100, 'おおげさに', 'tx-k')}${T(255, 118, 'された はなし', 'tx-k')}
      ${T(255, 164, 'ほんとうの かんけいは', 'tx-s')}${T(255, 180, 'わからない', 'tx-s')}`,
  };
  F['fh-grew'] = {
    alt: '1684ねん、イギリスの グルーが、てと あしの うらの すじと あせの でぐちを くわしく かいた',
    box: '0 0 320 190',
    svg: `
      <path class="white" d="M40 20h140v150H40Z"/><path class="ln thin" d="M40 20h140v150H40Z"/>
      <g transform="translate(110 96) scale(0.9)"><path class="pale" d="M-40 60V-10q0-50 40-50t40 50v70Z"/><path class="ln thin" d="M-40 60V-10q0-50 40-50t40 50v70"/>
      ${[0, 1, 2, 3, 4, 5].map(k => rid(`M${-34 + k * 2} ${46 - k * 14}q${34 - k * 2} -12 ${68 - k * 4} 0`)).join('')}${[0, 1, 2, 3, 4].map(k => `<circle class="blue" cx="${-10 + k * 6}" cy="${40 - k * 14}" r="1.6"/>`).join('')}</g>
      ${T(250, 80, '1684ねん', 'tx-b')}${T(250, 106, 'グルー', 'tx')}${T(250, 126, 'イギリス', 'tx-s')}`,
  };
  F['fh-malpighi'] = {
    alt: '1687ねん、イタリアの マルピーギが、すじの ある ひふは ものとの まさつを おおきく する と かいた',
    box: '0 0 320 180',
    svg: `
      ${(() => { let d = 'M30 100'; for (let i = 0; i < 10; i++) d += 'q7 -12 14 0'; return `<path class="pale" d="${d}V140H30Z"/><path class="ln thin" d="${d}"/>`; })()}
      <path class="gray" d="M30 74h140v14H30Z"/>${A('M60 60h80')}
      ${T(100, 164, 'すじで まさつが おおきく？', 'tx-s')}
      ${T(250, 70, '1687ねん', 'tx-b')}${T(250, 96, 'マルピーギ', 'tx')}${T(250, 116, 'イタリア', 'tx-s')}`,
  };
  F['fh-purkinje'] = {
    alt: '1823ねん、プルキニェが しもんの かたちを 9つに わけて なまえを つけた',
    box: '0 0 320 230',
    svg: `
      ${Array.from({ length: 9 }, (_, i) => print(40 + (i % 3) * 56, 46 + Math.floor(i / 3) * 66, ['arch', 'loop', 'whorl', 'loop', 'whorl', 'arch', 'whorl', 'loop', 'whorl'][i], 0.62)).join('')}
      ${T(250, 90, '1823ねん', 'tx-b')}${T(250, 116, 'プルキニェ', 'tx')}${T(250, 136, '9つに わける', 'tx-s')}`,
  };
  F['fh-herschel'] = {
    alt: '1858ねん、インドで はたらいて いた イギリスの やくにん ハーシェルが、けいやくしょの うらに みぎての てがたを おさせた',
    box: '0 0 320 200',
    svg: `
      ${paper(40, 30, 130, 150)}
      <g transform="translate(105 140) scale(0.6)"><path class="coal" d="M-44 0V-66q0-6 6-6h76q6 0 6 6V0q0 10-10 10h-68q-10 0-10-10Z" opacity=".7"/>${[-33, -11, 11, 33].map((x, i) => `<path class="coal" d="M${x - 9} -68V${-68 - [66, 74, 68, 54][i] + 9}a9 9 0 0 1 18 0V-68Z" opacity=".7"/>`).join('')}<g transform="translate(-38 -18) rotate(-48)"><path class="coal" d="M-10 0V-44a10 10 0 0 1 20 0V0Z" opacity=".7"/></g></g>
      ${T(250, 70, '1858ねん', 'tx-b')}${T(250, 96, 'ハーシェル', 'tx')}${T(250, 116, 'インド', 'tx-s')}
      ${T(250, 156, 'てがたの けいやくしょ', 'tx-s')}`,
  };
  F['fh-faulds-pottery'] = {
    alt: 'とうきょう・つきじで はたらいた いしゃの フォールズは、おおもりかいづかから でた じょうもんどきの ひょうめんに のこった ゆびの あとに めを とめた',
    box: '0 0 320 210',
    svg: `
      ${pot(100, 140, 1.3)}
      <circle cx="96" cy="104" r="16" style="fill:none;stroke:#c9634e;stroke-width:2.5"/>
      ${print(96, 104, 'loop', 0.25, 'brown')}
      ${person(250, 170, 1.1, 'gray')}
      ${T(250, 40, 'フォールズ', 'tx')}${T(250, 60, 'つきじの いしゃ', 'tx-s')}
      ${T(100, 200, 'おおもりかいづかの じょうもんどき', 'tx-s')}`,
  };
  F['fh-faulds-nature'] = {
    alt: 'フォールズは 1880ねん 10がつ 28にちごうの ざっし『ネイチャー』に、てのひらの すじに ついての ろんぶんを かいた',
    box: '0 0 320 200',
    svg: `
      ${box(60, 30, 110, 150, 'white', 4)}${T(115, 60, 'ネイチャー', 'tx-s')}
      ${[0, 1, 2, 3, 4, 5].map(i => L(`M72 ${84 + i * 14}h86`, 'thin s-soft')).join('')}
      ${print(115, 152, 'loop', 0.3)}
      ${T(240, 80, '1880ねん', 'tx-b')}${T(240, 106, '10がつ 28にちごう', 'tx-s')}
      ${T(240, 140, 'ゆびの あとに', 'tx-s')}${T(240, 156, 'ちゅうもく', 'tx-s')}`,
  };
  F['fh-galton'] = {
    alt: '1892ねん、イギリスの ガルトンが ほん『しもん』を だし、しもんを アーチ・ループ・うずまきの 3つに わけた。2にんの しもんが まるごと おなじに なる みこみは やく 640おくぶんの 1と みつもった',
    box: '0 0 320 210',
    svg: `
      ${print(55, 70, 'arch', 0.8)}${print(160, 70, 'loop', 0.8)}${print(265, 70, 'whorl', 0.8)}
      ${T(55, 126, 'アーチ', 'tx-s')}${T(160, 126, 'ループ', 'tx-s')}${T(265, 126, 'うずまき', 'tx-s')}
      ${T(160, 160, '1892ねん ガルトン', 'tx')}
      ${T(160, 186, 'おなじに なる みこみ やく 640おくぶんの 1', 'tx-s')}`,
  };
  F['fh-rojas'] = {
    alt: '1892ねん、アルゼンチンの じけんで、げんばに のこった ゆびの あとが はんにんの しもんと いっちした。しもんで かいけつした さいしょの さつじんじけんと される',
    box: '0 0 320 190',
    svg: `
      ${box(30, 40, 90, 120, 'brown', 4)}<circle class="yellow" cx="104" cy="104" r="5"/>
      ${print(70, 90, 'whorl', 0.4)}
      ${A('M134 90h30')}
      ${print(210, 90, 'whorl', 0.7)}
      ${ok(260, 50)}
      ${T(75, 180, 'げんばの ゆびの あと', 'tx-s')}${T(210, 150, 'いっち', 'tx')}
      ${T(260, 180, '1892ねん アルゼンチン', 'tx-s')}`,
  };
  F['fh-henry'] = {
    alt: 'インドの けいさつで ヘンリーが、ハクと ボースの たすけで たくさんの しもんを せいりする ぶんるいほうを つくった。1901ねん、ロンドンけいしちょうに しもんの ぶしょが できた',
    box: '0 0 320 200',
    svg: `
      ${[0, 1, 2].map(i => `${box(30 + i * 34, 60 - i * 6, 60, 110, ['white', 'pale', 'white'][i], 4)}`).join('')}
      ${[0, 1, 2, 3].map(i => print(118, 80 + i * 22, ['loop', 'whorl', 'arch', 'loop'][i], 0.22)).join('')}
      ${T(90, 190, 'ひきだしで せいり', 'tx-s')}
      ${T(240, 70, 'ヘンリー・ハク・ボース', 'tx-s')}
      ${T(240, 120, '1901ねん', 'tx-b')}${T(240, 146, 'ロンドンけいしちょう', 'tx-s')}`,
  };
  F['fh-1908'] = {
    alt: '1908ねん（めいじ41ねん）10がつ 16にち、しほうしょうが かんごくで しもんを とるように めいじた',
    box: '0 0 320 170',
    svg: `
      ${box(40, 40, 110, 100, 'gray', 6)}${[0, 1, 2, 3, 4].map(i => L(`M${58 + i * 18} 40v100`, '')).join('')}
      ${T(230, 70, '1908ねん', 'tx-b')}${T(230, 96, 'めいじ41ねん', 'tx-s')}
      ${T(230, 126, 'かんごくで しもん', 'tx-s')}`,
  };
  F['fh-1911'] = {
    alt: '1911ねん（めいじ44ねん）4がつ 1にち、けいしちょうの けいじかに、にほんの けいさつで はじめて しもんの しごとを する かんしきがかりが できた',
    box: '0 0 320 190',
    svg: `
      ${person(80, 150, 1.2, 'blue')}
      <rect class="white" x="110" y="70" width="40" height="50" rx="4"/><rect class="ln thin" x="110" y="70" width="40" height="50" rx="4"/>
      ${print(130, 95, 'loop', 0.35)}
      ${T(240, 70, '1911ねん', 'tx-b')}${T(240, 96, 'めいじ44ねん', 'tx-s')}
      ${T(240, 130, 'けいしちょうに', 'tx-s')}${T(240, 146, 'かんしきがかり', 'tx-s')}`,
  };
  F['fingers-fh-people'] = timeline([
    { y: '1684', t: 'グルー', t2: 'すじと あせの でぐち' },
    { y: '1823', t: 'プルキニェ', t2: '9つに わける' },
    { y: '1858', t: 'ハーシェル', t2: 'けいやくしょに てがた' },
    { y: '1880', t: 'フォールズ', t2: 'どきの ゆびの あと', c: 'red' },
    { y: '1892', t: 'ガルトン', t2: '3つの かた' },
    { y: '1892', t: 'ブセティッチ', t2: 'しもんで じけん かいけつ' },
    { y: '1901', t: 'ヘンリー', t2: 'ロンドンけいしちょう' },
    { y: '1911', t: 'けいしちょう', t2: 'にほんの けいさつで はじめて', c: 'red' },
  ], 'しもんの れきし。1684ねん グルー、1823ねん プルキニェ、1858ねん ハーシェル、1880ねん フォールズ、1892ねん ガルトンと ブセティッチ、1901ねん ヘンリー、1911ねん けいしちょう');
  F['fh-look-pottery'] = {
    alt: 'はくぶつかんで じょうもんどきを みたら、ガラスごしに ひょうめんに ゆびの あとや ゆびで なでた あとが のこって いないか さがす',
    box: '0 0 320 210',
    svg: `
      <path class="glass" d="M40 30h200v160H40Z" opacity=".5"/><path class="ln thin" d="M40 30h200v160H40Z"/>
      ${pot(140, 150, 1.3)}
      <circle cx="150" cy="110" r="20" style="fill:none;stroke:#c9634e;stroke-width:2.5;stroke-dasharray:4 3"/>
      ${T(282, 70, 'ゆびの', 'tx-s')}${T(282, 86, 'あと', 'tx-s')}${T(282, 102, 'ある？', 'tx-s')}
      ${T(140, 206, 'ガラスごしに みる', 'tx-s')}`,
  };
})();
