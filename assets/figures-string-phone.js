// いとでんわ: こえで コップの そこが ふるえ、その ふるえが ぴんと はった いとを つたわって、あいての コップの そこを ふるわせる。たるむと にげる、つまむと とまる。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const ok = (x, y, r = 12) => `<circle class="ln s-green" cx="${x}" cy="${y}" r="${r}" style="stroke-width:3"/>`;
  const ng = (x, y, r = 10) => `<path class="ln s-red" d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke-width:3"/>`;
  // よこむきの かみコップ。dir=1 は くちが ひだり・そこが みぎ、dir=-1 は ぎゃく。(x,y) は そこの まんなか
  const cup = (x, y, dir = 1, s = 1) => {
    const w = 34 * s, o = 20 * s, b = 12 * s, ox = x - dir * w;
    return `<path class="white" d="M${ox} ${y - o}L${x} ${y - b}L${x} ${y + b}L${ox} ${y + o}Z"/><path class="ln thin" d="M${ox} ${y - o}L${x} ${y - b}L${x} ${y + b}L${ox} ${y + o}"/><path class="ln" d="M${x} ${y - b}V${y + b}"/>`;
  };
  // かお。dir=1 は みぎむき
  const face = (x, y, dir = 1, mouth = true) => `<circle class="pale" cx="${x}" cy="${y}" r="20"/><circle class="ln thin" cx="${x}" cy="${y}" r="20"/><circle class="coal" cx="${x + dir * 7}" cy="${y - 5}" r="2.2"/>${mouth ? `<path class="ln thin" d="M${x + dir * 9} ${y + 8}q${dir * 4} 3 ${dir * 8} 0"/>` : ''}`;
  // こえの なみ ）））
  const waves = (x, y, dir = 1, n = 3, c = 's-red') => Array.from({ length: n }, (_, i) => { const r = 6 + i * 6; return `<path class="ln ${c}" d="M${x + dir * r * 0.5} ${y - r}q${dir * r * 0.9} ${r} 0 ${r * 2}" style="stroke-width:2"/>`; }).join('');
  // いとの ふるえ（ぎざぎざ）
  const zig = (x0, x1, y, amp = 4, step = 8, c = 's-red') => { let d = `M${x0} ${y}`, k = 1; for (let x = x0 + step / 2; x < x1; x += step / 2) { d += `L${x} ${y - amp * k}`; k = -k; } d += `L${x1} ${y}`; return `<path class="ln ${c}" d="${d}" style="stroke-width:1.6"/>`; };
  const str = (x0, x1, y) => L(`M${x0} ${y}H${x1}`, '');
  // ふるえる そこの しるし
  const buzz = (x, y, dir = 1) => `<path class="ln s-red" d="M${x + dir * 6} ${y - 14}v28M${x + dir * 11} ${y - 10}v20" style="stroke-width:1.6"/>`;
  const fingers = (x, y) => `<ellipse class="pale" cx="${x}" cy="${y - 9}" rx="6" ry="9"/><ellipse class="ln thin" cx="${x}" cy="${y - 9}" rx="6" ry="9"/><ellipse class="pale" cx="${x}" cy="${y + 9}" rx="6" ry="9"/><ellipse class="ln thin" cx="${x}" cy="${y + 9}" rx="6" ry="9"/>`;

  F['string-phone'] = {
    alt: 'ふたりが かみコップを いとで つないで おはなし している。いとで つないだ だけなのに、どうして こえが とどくの？',
    svg: `
      ${face(34, 92, 1)}${cup(88, 92, 1)}
      ${face(286, 92, -1, false)}${cup(232, 92, -1)}
      ${str(88, 232, 92)}
      ${waves(56, 92, 1, 2)}
      ${T(60, 50, 'もしもし', 'tx-s')}
      ${T(160, 160, 'いとで つないだ だけ', 'tx')}
      ${T(160, 184, 'なのに こえが とどく？', 'tx')}`,
  };
  F['sph-cup'] = {
    alt: 'こえを だすと、コップの なかの くうきが ふるえて、コップの そこが ふるえる',
    svg: `
      ${face(40, 100, 1)}
      ${cup(210, 100, 1, 2.6)}
      ${waves(70, 100, 1, 3)}
      ${buzz(210, 100, 1)}
      ${str(222, 310, 100)}
      ${T(100, 44, 'こえ', 'tx-s')}
      ${T(150, 168, 'なかの くうきが ふるえる', 'tx-s')}
      ${T(250, 44, 'そこが ふるえる', 'tx-s')}${L('M238 50L220 64')}`,
  };
  F['sph-relay'] = {
    alt: 'コップの そこの ふるえが いとに うつり、いとを つたわって、あいての コップの そこを ふるわせる',
    svg: `
      ${cup(70, 90, 1, 1.4)}${cup(250, 90, -1, 1.4)}
      ${buzz(70, 90, 1)}${buzz(250, 90, -1)}
      ${zig(70, 250, 90, 5, 10)}
      ${A('M100 126H220')}
      ${T(160, 156, 'ふるえが いとを つたわる', 'tx')}`,
  };
  F['sph-ear'] = {
    alt: 'あいての コップの そこが ふるえると、なかの くうきが また ふるえて、みみに こえが とどく',
    svg: `
      ${zig(10, 150, 96, 4, 10)}
      ${cup(150, 96, -1, 2.4)}${buzz(150, 96, -1)}
      ${Array.from({ length: 3 }, (_, i) => { const r = 6 + i * 6, x = 250 - i * 14; return `<path class="ln s-red" d="M${x} ${96 - r}q${r * 0.9} ${r} 0 ${r * 2}" style="stroke-width:2"/>`; }).join('')}
      ${face(286, 96, -1, false)}
      <path class="ln thin" d="M268 90q-6 6 0 12"/>
      ${T(150, 160, 'そこが ふるえて', 'tx-s')}
      ${T(150, 180, 'また くうきが ふるえる', 'tx-s')}
      ${T(286, 140, 'みみ', 'tx-s')}`,
  };
  F['sph-myth'] = {
    alt: 'こえの くうきが いとの なかを ながれて いるのでは ない。いと そのものが こまかく ふるえて いる',
    svg: `
      ${T(160, 26, 'こえは どうやって すすむ？', 'tx')}
      <rect class="glass" x="30" y="66" width="260" height="16" rx="8"/><rect class="ln thin" x="30" y="66" width="260" height="16" rx="8"/>
      ${[50, 80, 110, 140, 170, 200, 230, 260].map(x => `<circle class="blue" cx="${x}" cy="74" r="3"/>`).join('')}
      ${A('M60 98H250')}
      ${ng(300, 54)}
      ${T(160, 58, 'くうきが いとの なかを ながれる', 'tx-s')}
      ${zig(30, 290, 144, 5, 10)}
      ${ok(300, 130)}
      ${T(160, 124, 'いと そのものが ふるえる', 'tx-s')}
      ${T(160, 184, 'ふるえる のは いと', 'tx')}`,
  };
  F['sph-balloon'] = {
    alt: 'くらべると、いとでんわは いと そのものが ふるえる。ふうせんでんわは ふうせんの なかの くうきが ふるえる',
    svg: `
      ${cup(70, 56, 1)}${cup(250, 56, -1)}${zig(70, 250, 56, 4, 10)}
      ${T(160, 32, 'いとでんわ：いとが ふるえる', 'tx-s')}
      ${cup(70, 140, 1)}${cup(250, 140, -1)}
      <rect class="red" x="70" y="128" width="180" height="24" rx="12"/><rect class="ln thin" x="70" y="128" width="180" height="24" rx="12"/>
      ${[100, 130, 160, 190, 220].map(x => `<path class="ln white" d="M${x - 5} ${135}q5 5 0 10" style="stroke-width:1.6"/>`).join('')}
      ${T(160, 186, 'ふうせんでんわ：なかの くうきが ふるえる', 'tx-s')}`,
  };
  F['sph-air'] = {
    alt: 'くうきの なかでは こえは だんだん よわく なる。いとは くうきより よく おとを つたえる',
    svg: `
      ${face(34, 56, 1)}
      ${Array.from({ length: 5 }, (_, i) => { const r = 6 + i * 7, x = 60 + i * 22; return `<path class="ln ${i < 2 ? 's-red' : 's-soft'}" d="M${x} ${56 - r}q${r * 0.9} ${r} 0 ${r * 2}" style="stroke-width:${2 - i * 0.3}"/>`; }).join('')}
      ${T(250, 60, 'だんだん よわく', 'tx-s')}
      ${face(34, 150, 1)}${cup(84, 150, 1)}${zig(84, 280, 150, 4, 10)}
      ${T(190, 128, 'いとは よく つたえる', 'tx-s')}`,
  };
  F['sph-tight'] = {
    alt: 'いとを ぴんと はると、ふるえが つよく つたわって よく きこえる',
    svg: `
      ${cup(60, 90, 1, 1.4)}${cup(260, 90, -1, 1.4)}
      ${zig(60, 260, 90, 6, 10)}
      ${A('M40 136H10')}${A('M280 136H310')}
      ${T(160, 56, 'ぴん', 'tx-b')}
      ${ok(110, 164)}
      ${T(176, 170, 'よく きこえる', 'tx')}`,
  };
  F['sph-slack'] = {
    alt: 'いとが だらんと たるむと、ふるえが とちゅうで にげて、きこえにくく なる',
    svg: `
      ${cup(60, 70, 1, 1.4)}${cup(260, 70, -1, 1.4)}
      <path class="ln" d="M60 70Q160 170 260 70" style="fill:none"/>
      <path class="ln s-red" d="M64 76l6 2l2 6l6 2l2 6l6 2" style="fill:none;stroke-width:1.6"/>
      ${[[110, 112], [150, 124], [200, 116]].map(([x, y]) => `<path class="ln s-soft" d="M${x} ${y + 8}l-6 10M${x + 6} ${y + 10}l0 12M${x + 12} ${y + 8}l6 10" style="stroke-width:1.4"/>`).join('')}
      ${T(160, 40, 'だらん', 'tx-b')}
      ${T(160, 180, 'ふるえが にげる', 'tx')}`,
  };
  F['sph-pinch'] = {
    alt: 'いとの まんなかを ゆびで つまむと、ふるえが とまって こえが つたわらない',
    svg: `
      ${cup(50, 90, 1, 1.4)}${cup(270, 90, -1, 1.4)}
      ${zig(50, 154, 90, 6, 10)}${str(154, 270, 90)}
      ${fingers(160, 90)}
      ${T(160, 46, 'つまむ', 'tx')}
      ${T(230, 66, 'しーん', 'tx-s')}
      ${T(160, 160, 'ふるえが とまる', 'tx')}`,
  };
  F['sph-strings'] = {
    alt: 'どんな いとが いちばん よく きこえるかは、きまった こたえが みつからない。いろいろ くらべて みよう',
    svg: `
      ${cup(60, 44, 1, 0.8)}${cup(220, 44, -1, 0.8)}${str(60, 220, 44)}${T(276, 50, '？', 'tx-b')}
      ${cup(60, 94, 1, 0.8)}${cup(220, 94, -1, 0.8)}<path class="ln s-blue" d="M60 94H220" style="stroke-width:3"/>${T(276, 100, '？', 'tx-b')}
      ${cup(60, 144, 1, 0.8)}${cup(220, 144, -1, 0.8)}<path class="ln s-soft" d="M60 144H220" style="stroke-width:1"/>${T(276, 150, '？', 'tx-b')}
      ${T(160, 190, 'いろいろな いとで くらべる', 'tx')}`,
  };
  F['sph-electric'] = {
    alt: 'いえの でんわは おとを でんきに かえて おくる。いとでんわは でんきを つかわず、ふるえの まま はこぶ',
    svg: `
      <rect class="gray" x="20" y="34" width="44" height="30" rx="6"/><rect class="ln thin" x="20" y="34" width="44" height="30" rx="6"/>
      <rect class="gray" x="256" y="34" width="44" height="30" rx="6"/><rect class="ln thin" x="256" y="34" width="44" height="30" rx="6"/>
      ${L('M64 50H256', '')}
      <path class="yellow" d="M164 30l-14 22h10l-6 18l18 -26h-10l6 -14z"/><path class="ln thin" d="M164 30l-14 22h10l-6 18l18 -26h-10l6 -14z"/>
      ${T(160, 92, 'いえの でんわ：でんきに かえる', 'tx-s')}
      ${cup(64, 140, 1)}${cup(256, 140, -1)}${zig(64, 256, 140, 4, 10)}
      ${T(160, 186, 'いとでんわ：ふるえの まま', 'tx-s')}`,
  };
  F['sph-fast'] = {
    alt: 'おとは とても はやく すすむので、ちかい きょりの いとでんわでは、おくれは わからない',
    svg: `
      ${face(34, 90, 1)}${cup(84, 90, 1)}
      ${face(286, 90, -1, false)}${cup(236, 90, -1)}
      ${zig(84, 236, 90, 4, 10)}
      ${A('M110 124H210')}
      ${T(160, 156, 'すぐ とどく', 'tx')}
      ${T(160, 180, 'おくれは わからない', 'tx-s')}`,
  };
  F['sph-look'] = {
    alt: 'ぴんと はる、だらんと させる、ゆびで つまむ。どれが いちばん よく きこえるか くらべて みよう',
    svg: `
      ${cup(40, 40, 1, 0.8)}${cup(200, 40, -1, 0.8)}${str(40, 200, 40)}${T(256, 46, 'ぴん', 'tx')}
      ${cup(40, 94, 1, 0.8)}${cup(200, 94, -1, 0.8)}<path class="ln" d="M40 94Q120 134 200 94" style="fill:none"/>${T(256, 100, 'だらん', 'tx')}
      ${cup(40, 150, 1, 0.8)}${cup(200, 150, -1, 0.8)}${str(40, 200, 150)}${fingers(120, 150)}${T(256, 156, 'つまむ', 'tx')}
      ${T(160, 192, 'どれが よく きこえる？', 'tx')}`,
  };
})();
