// かいの「うみの おと」: きこえるのは うみの おとでは なく、いま まわりに ある おと（trivia/seashell-sound.md）
// かいの なかで おとが はねかえり、ある たかさの おとだけ おおきく なる（きょうめい）。コップや ても おなじ。
// 色の約束：まわりの おと＝あお、おおきく なった おと＝オレンジ、かい＝うすい ももいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const f1 = v => Math.round(v * 10) / 10;
  const C = {
    snd: '#6a98bd', big: '#e09d62', ink: '#5b5a52', red: '#c9634e', green: '#2e8a63',
    skin: '#f2c9a5', skinD: '#d9a27c', hair: '#5a4636', shell: '#f3d9d2', shellD: '#c98b95',
    glass: '#cde2e8', white: '#fbfaf5', gray: '#c9c7bf', grayD: '#7d7b74', yellow: '#e5b844',
  };
  const arrow = (x1, y1, x2, y2, c = C.ink, w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${f1(x2)} ${f1(y2)}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z" style="fill:${c}"/>`;
  };
  // おとの なみ（cx,cy から むき deg に ひろがる こ）
  const waves = (cx, cy, deg, rs, c = C.snd, span = 60, w = 2.2) => rs.map(r => {
    const a0 = ((deg - span / 2) * Math.PI) / 180, a1 = ((deg + span / 2) * Math.PI) / 180;
    return `<path d="M${f1(cx + r * Math.cos(a0))} ${f1(cy + r * Math.sin(a0))}A${r} ${r} 0 0 1 ${f1(cx + r * Math.cos(a1))} ${f1(cy + r * Math.sin(a1))}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/>`;
  }).join('');
  // よこがおの あたま（みぎむき）。みみの いちを かえす
  const head = (x, y, r = 40) => {
    const ex = x - r * 0.05, ey = y + 2;
    return {
      svg: `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.skin};stroke:${C.ink};stroke-width:1.5"/>` +
        `<path d="M${f1(x - r)} ${f1(y - r * 0.1)}A${r} ${r} 0 0 1 ${f1(x + r * 0.7)} ${f1(y - r * 0.72)}Q${f1(x + r * 0.1)} ${f1(y - r * 0.5)} ${f1(x - r * 0.25)} ${f1(y - r * 0.15)}Q${f1(x - r * 0.6)} ${f1(y - r * 0.4)} ${f1(x - r)} ${f1(y - r * 0.1)}Z" style="fill:${C.hair}"/>` +
        `<circle cx="${f1(x + r * 0.55)}" cy="${f1(y - r * 0.15)}" r="${f1(r * 0.07)}" style="fill:${C.ink}"/>` +
        `<path d="M${f1(x + r * 0.5)} ${f1(y + r * 0.45)}q${f1(r * 0.15)} ${f1(r * 0.1)} ${f1(r * 0.3)} 0" style="fill:none;stroke:${C.ink};stroke-width:1.5;stroke-linecap:round"/>` +
        `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(r * 0.16)}" ry="${f1(r * 0.24)}" style="fill:${C.skin};stroke:${C.skinD};stroke-width:1.5"/>`,
      ex, ey,
    };
  };
  // まきがい（くちが ひだりむき）
  const shell = (x, y, s = 1) => {
    const P = (dx, dy) => `${f1(x + dx * s)} ${f1(y + dy * s)}`;
    return `<path d="M${P(-18, -14)}Q${P(0, -30)} ${P(26, -16)}Q${P(44, -6)} ${P(48, 0)}Q${P(44, 6)} ${P(26, 16)}Q${P(0, 30)} ${P(-18, 14)}Q${P(-8, 0)} ${P(-18, -14)}Z" style="fill:${C.shell};stroke:${C.shellD};stroke-width:1.6"/>` +
      `<path d="M${P(-18, -14)}Q${P(-26, 0)} ${P(-18, 14)}Q${P(-8, 0)} ${P(-18, -14)}Z" style="fill:${C.shellD};opacity:0.55"/>` +
      `<path d="M${P(8, -20)}Q${P(16, 0)} ${P(8, 20)}M${P(22, -16)}Q${P(29, 0)} ${P(22, 16)}M${P(35, -9)}Q${P(39, 0)} ${P(35, 9)}" style="fill:none;stroke:${C.shellD};stroke-width:1.3"/>`;
  };
  // コップ（くちが ひだり、よこむき）
  const cupSide = (x, y, w = 50, h = 34) => `<path d="M${x} ${y - h / 2}L${x + w} ${y - h / 2 + 6}L${x + w} ${y + h / 2 - 6}L${x} ${y + h / 2}Z" style="fill:${C.glass};stroke:${C.ink};stroke-width:1.5"/><path d="M${x + w} ${y - h / 2 + 6}v${h - 12}" style="stroke:${C.ink};stroke-width:3"/>`;
  // たてに おいた コップ
  const cupUp = (x, y, w, h) => `<path d="M${x - w / 2} ${y - h}L${x + w / 2} ${y - h}L${x + w * 0.38} ${y}L${x - w * 0.38} ${y}Z" style="fill:${C.glass};stroke:${C.ink};stroke-width:1.5"/>`;
  const zaa = (x, y, s = 'ザーッ', c = 'tx-b') => T(x, y, s, c);
  const ok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${C.green};stroke-width:3"/>`;
  const ng = (x, y, r = 10) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:${C.red};stroke-width:3;stroke-linecap:round"/>`;
  const fridge = (x, y) => `<rect x="${x}" y="${y}" width="30" height="50" rx="3" style="fill:${C.white};stroke:${C.ink};stroke-width:1.5"/><path d="M${x} ${y + 18}h30M${x + 24} ${y + 6}v8M${x + 24} ${y + 24}v12" style="stroke:${C.ink};stroke-width:1.5"/>`;
  const car = (x, y) => `<path d="M${x} ${y}h52v-12l-10 -12h-26l-10 12h-6Z" style="fill:${C.red};stroke:${C.ink};stroke-width:1.5"/><rect x="${x + 18}" y="${y - 22}" width="20" height="9" style="fill:${C.glass}"/><circle cx="${x + 12}" cy="${y}" r="6" style="fill:${C.ink}"/><circle cx="${x + 42}" cy="${y}" r="6" style="fill:${C.ink}"/>`;
  const person = (x, y, c = C.yellow) => `<circle cx="${x}" cy="${y}" r="9" style="fill:${C.skin};stroke:${C.ink};stroke-width:1.3"/><path d="M${x - 12} ${y + 30}q0 -18 12 -18q12 0 12 18Z" style="fill:${c};stroke:${C.ink};stroke-width:1.3"/>`;
  const tv = (x, y) => `<rect x="${x}" y="${y}" width="46" height="32" rx="3" style="fill:${C.ink}"/><rect x="${x + 4}" y="${y + 4}" width="38" height="24" style="fill:${C.glass}"/><path d="M${x + 16} ${y + 32}l-4 8M${x + 30} ${y + 32}l4 8" style="stroke:${C.ink};stroke-width:2"/>`;
  // なみせん（λ が ながいほど ひくい おと）
  const sine = (x, y, w, lam, amp, c) => {
    let d = `M${x} ${y}`;
    for (let t = 0; t <= w; t += 2) d += `L${f1(x + t)} ${f1(y - amp * Math.sin((2 * Math.PI * t) / lam))}`;
    return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:2.2"/>`;
  };
  // かおの むこうがわから みみへ：かいを みみの すぐ そとに、くちを みみに むけて おく
  const ear = (x, y, r = 40, s = 0.75) => {
    const h = head(x, y, r);
    const sx = h.ex - 6;
    return { svg: h.svg + `<g transform="translate(${f1(sx)} ${f1(h.ey)}) scale(-1 1)">${shell(0, 0, s)}</g>`, sx: sx - 48 * s, sy: h.ey };
  };

  F['seashell-sound'] = {
    alt: 'かいを みみに あてると、ザーッと なみのような おとが きこえる。これは うみの おと？',
    svg: (() => {
      const e = ear(190, 110, 52, 0.95);
      return `${e.svg}
        ${waves(e.sx, e.sy, 180, [14, 24, 34], C.big, 70)}
        ${zaa(70, 90)}
        ${T(70, 130, 'うみの おと？', 'tx')}`;
    })(),
  };

  F['shs-around'] = {
    alt: 'へやの れいぞうこ、そとの くるま、ひとの はなしごえ。まわりの いろいろな おとが、みみに あてた かいに はいる。',
    svg: (() => {
      const e = ear(250, 105, 34, 0.65);
      return `${fridge(20, 20)}${T(35, 88, 'れいぞうこ', 'tx-s')}
        ${car(14, 168)}${T(40, 190, 'くるま', 'tx-s')}
        ${person(120, 18)}${person(146, 22, C.green)}${T(133, 70, 'はなしごえ', 'tx-s')}
        ${e.svg}
        ${arrow(56, 50, e.sx - 4, e.sy - 8, C.snd)}
        ${arrow(70, 150, e.sx - 4, e.sy + 8, C.snd)}
        ${arrow(140, 76, e.sx - 2, e.sy - 2, C.snd)}
        ${T(250, 172, 'まわりの おとが', 'tx')}${T(250, 190, 'かいに はいる', 'tx')}`;
    })(),
  };

  F['shs-amplify'] = {
    alt: 'まわりの ちいさい おとが かいに はいると、おおきく なって みみに とどく。',
    svg: `
      ${waves(20, 100, 0, [12, 20], C.snd, 50, 1.8)}
      ${T(40, 150, 'ちいさい おと', 'tx')}
      ${arrow(60, 100, 110, 100, C.snd)}
      <g transform="translate(160 100)">${shell(-24, 0, 1.2)}</g>
      ${arrow(200, 100, 236, 100, C.big)}
      ${waves(236, 100, 0, [16, 30, 44], C.big, 60, 3)}
      ${T(270, 160, 'おおきく なる', 'tx')}
      ${T(160, 40, 'かい', 'tx-s')}`,
  };

  F['shs-noisy-quiet'] = {
    alt: 'にぎやかな ところでは かいの おとが おおきく、しずかな ところでは ちいさく きこえる。',
    svg: (() => {
      const a = ear(100, 120, 30, 0.6), b = ear(260, 120, 30, 0.6);
      return `<path d="M160 10v180" class="ln dash"/>
        ${T(80, 26, 'にぎやかな ところ', 'tx')}${T(240, 26, 'しずかな ところ', 'tx')}
        ${waves(10, 60, 30, [10, 18, 26], C.snd, 50)}${waves(10, 170, -30, [10, 18, 26], C.snd, 50)}${waves(20, 120, 0, [10, 18, 26], C.snd, 50)}
        ${a.svg}${zaa(66, 82, 'ザーッ！')}
        ${waves(180, 120, 0, [10], C.snd, 40, 1.4)}
        ${b.svg}${T(226, 90, 'さー', 'tx-s')}`;
    })(),
  };

  F['shs-resonance'] = {
    alt: 'かいの なかの くうどうで おとが はねかえり、ある たかさの おとだけが つよく なる。これが きょうめい。',
    svg: `
      <g transform="translate(150 105)">
        <path d="M-90 -34Q0 -90 90 -40Q130 -16 130 0Q130 16 90 40Q0 90 -90 34Q-60 0 -90 -34Z" style="fill:${C.shell};stroke:${C.shellD};stroke-width:2"/>
        <path d="M-80 -22Q0 -66 80 -28Q108 -12 108 0Q108 12 80 28Q0 66 -80 22Q-56 0 -80 -22Z" style="fill:${C.white};stroke:${C.shellD};stroke-width:1.4"/>
        <path d="M-70 -6L-30 -40L10 30L50 -30L80 16L100 -4" style="fill:none;stroke:${C.big};stroke-width:2.4;stroke-linejoin:round"/>
        ${arrow(-110, -6, -72, -6, C.snd)}
      </g>
      ${T(160, 26, 'なかで はねかえる', 'tx')}
      ${T(160, 190, 'ある たかさの おとが つよく なる', 'tx')}`,
  };

  F['shs-filter'] = {
    alt: 'まわりの おとには いろいろな たかさが まざっている。かいを とおると、かいに あう たかさの おとだけが おおきく なる。',
    svg: (() => {
      const hin = [30, 34, 28, 32, 30, 33, 29];
      const hout = [12, 20, 56, 62, 22, 12, 10];
      const bars = (x0, hs, col, hi) => hs.map((h, i) => `<rect x="${x0 + i * 14}" y="${150 - h}" width="10" height="${h}" style="fill:${hi && hi(i) ? C.big : col}"/>`).join('');
      return `${bars(14, hin, C.snd)}
        <path d="M10 150h104M200 150h104" class="ln thin"/>
        ${T(62, 168, 'ひくい　たかい', 'tx-s')}${T(252, 168, 'ひくい　たかい', 'tx-s')}
        ${T(62, 40, 'まわりの おと', 'tx')}${T(62, 190, 'いろいろな たかさ', 'tx-s')}
        <g transform="translate(160 110)">${shell(-14, 0, 0.6)}</g>
        ${arrow(112, 110, 126, 110, C.ink)}${arrow(180, 110, 198, 110, C.ink)}
        ${bars(204, hout, C.snd, i => i === 2 || i === 3)}
        ${T(252, 40, 'かいに あう', 'tx')}${T(252, 58, 'たかさだけ おおきく', 'tx')}${T(252, 190, 'ザーッ', 'tx-s')}`;
    })(),
  };

  F['shs-size'] = {
    alt: 'おおきい かいや コップほど、おおきく なる おとは ひくい。ちいさいと たかい。',
    svg: `
      <g transform="translate(70 70)">${shell(-30, 0, 1.3)}</g>
      ${sine(160, 70, 140, 70, 18, C.big)}
      ${T(230, 112, 'ひくい おと', 'tx')}
      <g transform="translate(70 150)">${shell(-14, 0, 0.6)}</g>
      ${sine(160, 150, 140, 18, 12, C.big)}
      ${T(230, 186, 'たかい おと', 'tx')}
      ${T(70, 120, 'おおきい', 'tx-s')}${T(70, 186, 'ちいさい', 'tx-s')}`,
  };

  F['shs-cup-hand'] = {
    alt: 'かいの ほかに、からの コップや、まるめた てを みみに あてても、ザーッと きこえる。',
    svg: `
      <g transform="translate(55 90)">${shell(-24, 0, 1)}</g>
      ${cupSide(130, 90, 56, 40)}
      <path d="M250 64q-30 0 -30 26q0 26 30 26q10 0 16 -6l-10 -6q-4 2 -6 2q-16 0 -16 -16q0 -16 16 -16q2 0 6 2l10 -6q-6 -6 -16 -6Z" style="fill:${C.skin};stroke:${C.ink};stroke-width:1.5"/>
      ${T(55, 140, 'かい', 'tx')}${T(158, 140, 'コップ', 'tx')}${T(248, 140, 'まるめた て', 'tx')}
      ${T(55, 40, 'ザーッ', 'tx-s')}${T(158, 40, 'ザーッ', 'tx-s')}${T(248, 40, 'ザーッ', 'tx-s')}
      ${T(160, 182, 'どれでも きこえる', 'tx')}`,
  };

  F['shs-not-sea'] = {
    alt: 'かいの なかに うみの おとが のこって いるのでは ない。きこえるのは、いま まわりに ある おと。',
    svg: `
      <path d="M160 10v180" class="ln dash"/>
      <g transform="translate(80 90)">${shell(-24, 0, 1.1)}</g>
      <path d="M56 92q8 -8 16 0t16 0t16 0" style="fill:none;stroke:${C.snd};stroke-width:2.4"/>
      ${ng(80, 140)}
      ${T(80, 176, 'うみの おとが', 'tx-s')}${T(80, 192, 'のこって いる', 'tx-s')}
      <g transform="translate(240 90)">${shell(-24, 0, 1.1)}</g>
      ${arrow(180, 50, 218, 80, C.snd)}${arrow(300, 50, 262, 76, C.snd)}
      ${ok(240, 140)}
      ${T(240, 176, 'いま まわりに', 'tx-s')}${T(240, 192, 'ある おと', 'tx-s')}`,
  };

  F['shs-blood'] = {
    alt: 'ちの ながれる おとが きこえる という せつも あるが、おもな しょうたいは まわりの おとと かんがえられて いる。',
    svg: `
      <path d="M160 10v180" class="ln dash"/>
      <path d="M80 110c-30 -20 -36 -46 -18 -54c10 -4 18 2 18 10c0 -8 8 -14 18 -10c18 8 12 34 -18 54Z" style="fill:${C.red};opacity:0.8"/>
      ${T(80, 36, 'ちの ながれる おと？', 'tx-s')}
      ${T(80, 150, 'おもな しょうたい', 'tx-s')}${T(80, 166, 'では ない', 'tx-s')}
      ${fridge(206, 40)}${car(250, 96)}
      ${waves(228, 92, 90, [10, 18], C.snd, 60)}
      ${ok(240, 148, 10)}
      ${T(240, 182, 'まわりの おと', 'tx')}`,
  };

  F['shs-anechoic'] = {
    alt: 'おとが はねかえらず、そとの おとも はいらない しずかな へやでは、かいを あてても ほとんど なにも きこえない。',
    svg: (() => {
      let wedges = '';
      for (let x = 20; x < 300; x += 20) wedges += `<path d="M${x} 20l10 14l10 -14Z" style="fill:${C.gray}"/><path d="M${x} 180l10 -14l10 14Z" style="fill:${C.gray}"/>`;
      for (let y = 20; y < 180; y += 20) wedges += `<path d="M20 ${y}l14 10l-14 10Z" style="fill:${C.gray}"/><path d="M300 ${y}l-14 10l14 10Z" style="fill:${C.gray}"/>`;
      const e = ear(200, 104, 34, 0.65);
      return `<rect x="20" y="20" width="280" height="160" style="fill:${C.white};stroke:${C.ink};stroke-width:1.5"/>${wedges}
        ${e.svg}
        ${T(100, 92, 'しーん', 'tx-b')}
        ${T(100, 120, 'なにも', 'tx')}${T(100, 138, 'きこえない', 'tx')}
        ${T(160, 160, 'おとの ない へや', 'tx-s')}`;
    })(),
  };

  F['shs-look'] = {
    alt: 'おなじ コップを、しずかな へやと テレビの ついた へやで みみに あてて くらべる。おおきい コップと ちいさい コップも くらべる。',
    svg: `
      <path d="M160 10v120M10 130h300" class="ln dash"/>
      ${T(80, 26, 'しずかな へや', 'tx')}${T(240, 26, 'テレビの へや', 'tx')}
      ${cupUp(80, 110, 40, 50)}${T(124, 92, '？', 'tx-b')}
      ${tv(190, 50)}${waves(236, 66, 0, [8, 14], C.snd, 60, 1.8)}
      ${cupUp(270, 120, 30, 38)}
      ${T(80, 158, 'おおきい コップと', 'tx-s')}${T(80, 176, 'ちいさい コップ', 'tx-s')}
      ${cupUp(190, 190, 46, 48)}${cupUp(250, 190, 26, 30)}
      ${T(268, 150, 'どっちが ひくい？', 'tx-s')}`,
  };
})();
