// でんしゃの ガタンゴトン: レールの つなぎめの すきまに しゃりんが あたる おと。すきまは あつさで レールが のびる ぶん。ロングレールは つなぎめが すくなくて しずか。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const R = (x, y, w, h, c, rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const ok = (x, y, r = 12) => `<circle class="ln s-green" cx="${x}" cy="${y}" r="${r}" style="stroke-width:3"/>`;
  // よこから みた レール。gaps は すきまの x
  const rail = (x0, x1, y, gaps = [], g = 4) => {
    let segs = [], cur = x0;
    for (const gx of gaps) { segs.push([cur, gx - g / 2]); cur = gx + g / 2; }
    segs.push([cur, x1]);
    return segs.map(([a, b]) => `<rect class="gray" x="${a}" y="${y}" width="${b - a}" height="10"/><rect class="ln thin" x="${a}" y="${y}" width="${b - a}" height="10"/>`).join('');
  };
  const sleepers = (x0, x1, y, step = 24) => { let o = ''; for (let x = x0; x <= x1; x += step) o += `<rect class="brown" x="${x}" y="${y}" width="12" height="8"/>`; return o; };
  const wheel = (x, y, r = 16) => `<circle class="coal" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><circle class="gray" cx="${x}" cy="${y}" r="${r * 0.35}"/>`;
  const train = (x, y, w = 150) => `<rect class="blue" x="${x}" y="${y}" width="${w}" height="44" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="44" rx="8"/>${[0, 1, 2, 3].map(i => `<rect class="glass" x="${x + 12 + i * (w - 24) / 4}" y="${y + 8}" width="${(w - 24) / 4 - 8}" height="14" rx="2"/>`).join('')}${wheel(x + 24, y + 52, 10)}${wheel(x + 48, y + 52, 10)}${wheel(x + w - 48, y + 52, 10)}${wheel(x + w - 24, y + 52, 10)}`;
  const sound = (x, y, s) => `<path class="ln s-red" d="M${x - 12} ${y + 6}l-8 -8M${x} ${y}v-12M${x + 12} ${y + 6}l8 -8" style="stroke-width:2"/>${T(x, y - 18, s, 'tx-b')}`;

  F['train-rail-joint'] = {
    alt: 'でんしゃに のると きこえる ガタンゴトン。どこから なっている？',
    svg: `
      ${train(80, 70, 160)}
      ${sleepers(10, 310, 140)}${rail(0, 320, 130, [60, 260])}
      ${sound(160, 46, 'ガタンゴトン')}
      ${T(160, 186, 'この おとは どこから？', 'tx')}`,
  };
  F['rj-sound'] = {
    alt: 'ガタンゴトンは、レールと レールの つなぎめの すきまに しゃりんが あたる おと',
    svg: `
      ${rail(0, 320, 120, [160], 10)}${sleepers(10, 310, 130, 30)}
      ${wheel(150, 92, 28)}
      ${sound(160, 54, 'ガタン')}
      <circle class="ln s-red" cx="160" cy="124" r="14" style="stroke-width:2"/>
      ${T(160, 172, 'つなぎめの すきま', 'tx')}`,
  };
  F['rj-25m'] = {
    alt: 'ふつうの レールの ながさは 25メートル。だから 25メートルごとに つなぎめが ある',
    svg: `
      ${rail(10, 310, 110, [110, 210], 6)}${sleepers(14, 306, 120, 20)}
      ${[10, 110, 210].map(x => `${L(`M${x + 4} 92v10M${x + 96} 92v10`)}${A(`M${x + 20} 96h60`)}${T(x + 50, 86, '25メートル', 'tx-s')}`).join('')}
      ${[110, 210].map(x => `<circle class="ln s-red" cx="${x}" cy="115" r="9" style="stroke-width:2"/>`).join('')}
      ${T(160, 170, '25メートルごとに つなぎめ', 'tx')}`,
  };
  F['rj-speed'] = {
    alt: '25メートルの レールで、つなぎめの おとが 1びょうに 1かいなら、1びょうに 25メートル、じそく やく90キロ',
    svg: `
      ${rail(10, 310, 120, [60, 260], 6)}
      ${train(80, 52, 160)}
      ${A('M60 150H260')}${T(160, 170, '1びょうで 25メートル', 'tx')}
      ${T(60, 104, 'ガタン', 'tx-s')}${T(260, 104, 'ガタン', 'tx-s')}
      ${T(160, 194, 'じそく やく90キロ', 'tx-s')}`,
  };
  F['rj-gap'] = {
    alt: 'つなぎめの すきまは、あつさで レールが のびる ぶんを うけとめる ため',
    svg: `
      <rect class="gray" x="20" y="90" width="132" height="20"/><rect class="ln thin" x="20" y="90" width="132" height="20"/>
      <rect class="gray" x="168" y="90" width="132" height="20"/><rect class="ln thin" x="168" y="90" width="132" height="20"/>
      ${A('M120 140H148')}${A('M200 140H172')}
      ${T(160, 70, 'すきま', 'tx')}${L('M160 76V88')}
      ${T(160, 172, 'のびる ぶんを とっておく', 'tx')}`,
  };
  F['rj-expand'] = {
    alt: 'てつの レールは あたたまると のびる。1000メートルの レールなら、10ど あがるだけで 10センチ いじょう のびる',
    svg: `
      <rect class="gray" x="20" y="60" width="240" height="16"/><rect class="ln thin" x="20" y="60" width="240" height="16"/>
      <rect class="orange" x="20" y="110" width="270" height="16"/><rect class="ln thin" x="20" y="110" width="270" height="16"/>
      ${L('M260 50V136', 'thin dash')}${A('M262 140H288')}
      ${T(140, 48, 'つめたい', 'tx-s')}${T(140, 150, 'あたたかい：のびる', 'tx-s')}
      ${T(160, 186, '1000メートルで 10センチ いじょう（10ど）', 'tx-s')}`,
  };
  F['rj-summer-winter'] = {
    alt: 'なつは レールが のびて すきまが せまく、ふゆは ちぢんで すきまが ひろい',
    svg: `
      ${T(80, 40, 'なつ', 'tx')}
      <rect class="orange" x="10" y="70" width="66" height="16"/><rect class="ln thin" x="10" y="70" width="66" height="16"/>
      <rect class="orange" x="80" y="70" width="66" height="16"/><rect class="ln thin" x="80" y="70" width="66" height="16"/>
      ${T(78, 110, 'すきま せまい', 'tx-s')}
      ${T(240, 40, 'ふゆ', 'tx')}
      <rect class="glass" x="170" y="70" width="60" height="16"/><rect class="ln thin" x="170" y="70" width="60" height="16"/>
      <rect class="glass" x="248" y="70" width="60" height="16"/><rect class="ln thin" x="248" y="70" width="60" height="16"/>
      ${T(239, 110, 'すきま ひろい', 'tx-s')}
      ${T(160, 170, '25メートルで やく2.5ミリ（10ど）', 'tx-s')}`,
  };
  F['rj-long'] = {
    alt: 'レールを つないで 200メートル いじょうに した ロングレールは、つなぎめが すくなくて しずか',
    svg: `
      ${T(160, 30, 'ふつうの レール', 'tx-s')}${rail(10, 310, 44, [60, 110, 160, 210, 260], 4)}
      ${[60, 110, 160, 210, 260].map(x => `<circle class="ln s-red" cx="${x}" cy="49" r="7" style="stroke-width:2"/>`).join('')}
      ${T(160, 100, 'ロングレール（200メートル いじょう）', 'tx-s')}${rail(10, 310, 114, [])}
      ${ok(160, 160)}${T(160, 192, 'つなぎめが すくない＝しずか', 'tx-s')}`,
  };
  F['rj-hold'] = {
    alt: 'ながい レールは、のびようと する ちからを まくらぎに しっかり とめて おさえこむ',
    svg: `
      ${sleepers(10, 310, 120, 30)}${rail(0, 320, 108, [])}
      ${[22, 82, 142, 202, 262].map(x => `<path class="ln" d="M${x - 4} 106l6 10M${x + 12} 106l-6 10" style="stroke-width:2.5"/>`).join('')}
      ${A('M120 80H40')}${A('M200 80H280')}${T(160, 84, 'のびたい', 'tx-s')}
      ${T(160, 160, 'まくらぎに とめて おさえる', 'tx')}`,
  };
  F['rj-expansion-joint'] = {
    alt: 'ロングレールの はしには、のびちぢみを うけとめる ななめの つなぎめ「しんしゅくつぎめ」を おく',
    svg: `
      <path class="gray" d="M10 90H190L230 110H10Z"/><path class="ln thin" d="M10 90H190L230 110H10Z"/>
      <path class="gray" d="M150 116H310V136H190Z"/><path class="ln thin" d="M150 116H310V136H190Z"/>
      ${A('M100 70H150')}${A('M260 160H210')}
      ${T(160, 40, 'ななめに すれちがう', 'tx')}
      ${T(160, 186, 'しんしゅくつぎめ', 'tx-s')}`,
  };
  F['rj-look'] = {
    alt: 'でんしゃで ガタンゴトンを かぞえる。えきに ちかづいて おそく なると、あいだが ながく なる',
    svg: `
      ${[0, 1, 2, 3, 4, 5].map(i => `<circle class="red" cx="${30 + i * 26}" cy="70" r="7"/>`).join('')}
      ${T(90, 40, 'はやい', 'tx-s')}
      ${[0, 1, 2].map(i => `<circle class="red" cx="${200 + i * 50}" cy="70" r="7"/>`).join('')}
      ${T(250, 40, 'おそい', 'tx-s')}
      ${T(160, 130, 'ガタンゴトンを かぞえて くらべる', 'tx')}
      ${T(160, 170, 'せんろには はいらない', 'tx-s')}`,
  };
})();
