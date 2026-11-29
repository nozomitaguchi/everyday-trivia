// しびれ（3）：しびれと しんけいが わかって きた れきし（くだと せいき → カエルの あしと でんき → はやさを はかる →
// ふとい いとほど はやい → さやの きれめを とびとびに）と、「しびれる」と いう ことばの はなし。
// 色の約束：しんけい＝きいろ、あいず＝むらさき、ほん・じしょ＝うすき。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const C = { skin: '#f3d9c2', hair: '#4a3b30', top: '#2e8a63', pants: '#4f6d8a', blood: '#c9634e', nerve: '#e5b844', nerveL: '#a8862a', zap: '#8f83bf', bone: '#f0e2b0', mat: '#e9dcb8', frog: '#7fb069', sea: '#cde2e8', paper: '#fbf6e6' };
  const ln = d => `<path class="ln thin" d="${d}"/>`;
  const shape = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const panel = (x, y, w, h, fill = '#ffffff', o = 0.55) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const zap = (x, y, s = 1) => `<path d="M${x} ${y}l${4 * s} ${-6 * s}l${3 * s} ${6 * s}l${4 * s} ${-6 * s}l${3 * s} ${6 * s}" style="fill:none;stroke:${C.zap};stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/>`;
  const nerve = (d, w = 3.2) => `<path d="${d}" style="fill:none;stroke:${C.nerveL};stroke-width:${w + 1.6};stroke-linecap:round;stroke-linejoin:round"/><path d="${d}" style="fill:none;stroke:${C.nerve};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const head = (x, y, r = 16, o = {}) => {
    const { hair = C.hair, beard = false } = o;
    return `<g transform="translate(${x} ${y})">
    <circle r="${r}" style="fill:${C.skin}"/><circle class="ln thin" r="${r}"/>
    <path d="M${-r} ${-r * 0.1}Q${-r * 1.1} ${-r * 1.15} 0 ${-r * 1.1}Q${r * 0.85} ${-r * 1.1} ${r * 0.95} ${-r * 0.4}Q${r * 0.3} ${-r * 0.75} ${-r * 0.25} ${-r * 0.5}Q${-r * 0.5} ${-r * 0.1} ${-r} ${-r * 0.1}Z" style="fill:${hair}"/>
    ${beard ? `<path d="M${-r * 0.8} ${r * 0.3}Q0 ${r * 1.5} ${r * 0.8} ${r * 0.3}Q0 ${r * 0.8} ${-r * 0.8} ${r * 0.3}Z" style="fill:${hair}"/>` : ''}
    <circle cx="${-r * 0.35}" cy="${r * 0.05}" r="${r * 0.09}" class="coal"/><circle cx="${r * 0.35}" cy="${r * 0.05}" r="${r * 0.09}" class="coal"/></g>`;
  };
  // ひと（うえはんしん）。x,y は こし
  const person = (x, y, s = 1, o = {}) => {
    const { coat = C.top, hair, beard } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${shape('M-24 0Q-28 -42 -16 -56H16Q28 -42 24 0Z', coat)}${head(0, -72, 16, { hair, beard })}</g>`;
  };
  const book = (x, y, w = 60, h = 44, fill = C.bone) => `<path d="M${x} ${y}h${w / 2}v${h}h${-w / 2}Z" style="fill:${fill}"/><path d="M${x + w / 2} ${y}h${w / 2}v${h}h${-w / 2}Z" style="fill:${C.paper}"/>${ln(`M${x} ${y}h${w}v${h}h${-w}ZM${x + w / 2} ${y}v${h}`)}`;
  const frog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${shape('M-30 0Q-34 -22 -14 -26Q0 -34 14 -26Q34 -22 30 0Z', C.frog)}
    <circle cx="-12" cy="-28" r="7" style="fill:#fff"/><circle cx="12" cy="-28" r="7" style="fill:#fff"/>${ln('M-12 -28m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M12 -28m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0')}
    <circle cx="-12" cy="-28" r="3" class="coal"/><circle cx="12" cy="-28" r="3" class="coal"/>
    ${shape('M24 -4Q44 -2 46 14L56 16L54 22L40 20Q30 8 22 4Z', C.frog)}${shape('M-24 -4Q-44 -2 -46 14L-56 16L-54 22L-40 20Q-30 8 -22 4Z', C.frog)}</g>`;
  const car = (x, y, s = 1, fill = '#6a98bd') => `<g transform="translate(${x} ${y}) scale(${s})">${shape('M-40 0Q-40 -14 -28 -16L-16 -28H16L28 -16Q40 -14 40 0Z', fill)}<circle cx="-22" cy="2" r="7" class="coal"/><circle cx="22" cy="2" r="7" class="coal"/></g>`;
  const fiber = (x1, x2, y, w) => `<path d="M${x1} ${y}H${x2}" style="stroke:${C.nerveL};stroke-width:${w + 1.4};stroke-linecap:round"/><path d="M${x1} ${y}H${x2}" style="stroke:${C.nerve};stroke-width:${w};stroke-linecap:round"/>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  const eye = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0Q0 -11 14 0Q0 11 -14 0Z" style="fill:#fff"/>${ln('M-14 0Q0 -11 14 0Q0 11 -14 0Z')}<circle r="5" style="fill:#6a98bd"/><circle r="2.2" class="coal"/></g>`;

  // ---------- れきし ----------
  F['numb-history'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: '2せいき', t: 'ガレノス：しんけいは くだ', t2: 'なかを「せいき」が ながれる', c: 'gray' },
    { y: '1780ねんだい', t: 'ガルヴァーニ：カエルの あしと', t2: 'でんき（1791ねんに ほん）', c: 'green' },
    { y: '1850', t: 'ヘルムホルツ：あいずの はやさは', t2: '1びょうに やく 27メートル', c: 'yellow' },
    { y: '1920ねんだい', t: 'アーランガーと ガッサー：', t2: 'ふとい いとほど はやい', c: 'orange' },
    { y: '1939', t: 'たさき いちじ：さやの きれめを', t2: 'とびとびに すすむ', c: 'blue' },
    { y: '1942', t: 'ルイス：ちを とめると', t2: 'さわった かんじから きえる', c: 'red' },
    { y: '1944', t: 'アーランガーと ガッサーに', t2: 'ノーベルしょう', c: 'yellow' },
    { y: '2007', t: 'せいざの しびれを はかる', t2: '（やまなし だいがく）', c: 'purple' },
  ], 'しびれと しんけいが わかって きた れきしの ねんぴょう。2せいきの ガレノスの くだの かんがえから、カエルの あしと でんき、あいずの はやさ、ふとい いとほど はやい、さやを とびとびに すすむ、せいざの しびれを はかる まで');

  F['nh-galen-tube'] = {
    alt: 'むかしの いしゃ ガレノスは、しんけいは なかが からっぽの くだで、その なかを からだを うごかす「せいき」が ながれると かんがえた',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      ${person(56, 130, 1.05, { coat: '#e9dcb8', beard: true, hair: '#8a8578' })}
      <rect x="110" y="62" width="190" height="30" rx="15" style="fill:#fff"/><rect class="ln thin" x="110" y="62" width="190" height="30" rx="15"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${128 + i * 34} 77q6 -8 12 0t12 0" style="fill:none;stroke:#8f83bf;stroke-width:2;stroke-linecap:round"/>`).join('')}
      ${A('M150 110H260')}
      ${T(205, 50, 'からっぽの くだ（と かんがえた）', 'tx-s')}${T(205, 130, 'なかを「せいき」が ながれる', 'tx-s')}
      ${T(56, 164, 'ガレノス（2せいきごろ）', 'tx-s')}`,
  };
  F['nh-descartes'] = {
    alt: '17せいきの デカルトも、しんけいは なかが からっぽの くだだと かんがえて いた。しんけいと でんきが むすびつくのは 18せいきの おわりから',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 152, 140)}${panel(164, 6, 152, 140)}
      ${person(80, 126, 0.95, { coat: '#33322e', hair: '#4a3b30' })}
      <rect x="40" y="20" width="80" height="20" rx="10" style="fill:#fff"/><rect class="ln thin" x="40" y="20" width="80" height="20" rx="10"/>${T(80, 34, 'まだ くだ', 'tx-s')}
      <path d="M208 96l12 -24h-10l10 -26" style="fill:none;stroke:#e5b844;stroke-width:4;stroke-linecap:round;stroke-linejoin:round"/>
      ${fiber(230, 300, 96, 4)}
      ${T(80, 164, 'デカルト（17せいき）', 'tx-s')}${T(240, 120, 'でんきと つながるのは', 'tx-s')}${T(240, 136, '18せいきの おわり', 'tx-s')}`,
  };
  F['nh-charm'] = {
    alt: 'しくみが わからなかった ころ、しびれたら「しびれ しびれ きょうへ のぼれ」と となえて、おでこに 3ど つばを つける おまじないを した',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      ${person(80, 132, 1.1, { coat: '#6a98bd' })}
      <path d="M94 50Q104 44 104 34" style="fill:none;stroke:${C.skin};stroke-width:8;stroke-linecap:round"/>
      <circle cx="80" cy="44" r="3" style="fill:#cde2e8;stroke:#6a98bd"/>
      <rect x="140" y="34" width="166" height="56" rx="12" style="fill:#fff"/><rect class="ln thin" x="140" y="34" width="166" height="56" rx="12"/>
      ${T(223, 56, 'しびれ しびれ', 'tx')}${T(223, 78, 'きょうへ のぼれ', 'tx')}
      ${T(223, 120, 'おでこに 3ど つば', 'tx-s')}${T(160, 164, 'えどじだいの ほんに でて くる', 'tx-s')}`,
  };
  F['nh-galvani'] = {
    alt: '1780ねんだい、イタリアの いしゃ ガルヴァーニは、カエルの あしを つかって、でんきが きんにくや しんけいに どう はたらくかを しらべた',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      ${person(60, 130, 1, { coat: '#e9dcb8' })}
      ${frog(200, 100, 1.2)}
      <path d="M150 40l10 -18h-8l8 -16" style="fill:none;stroke:#e5b844;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round"/>
      ${A('M170 40L188 64')}
      ${[0, 1].map(i => `<path d="M${262 + i * 10} ${110 - i * 6}q6 4 0 10" style="fill:none;stroke:#7a786f;stroke-width:1.6"/>`).join('')}
      ${T(270, 40, 'ピクッ', 'tx-b')}${T(160, 164, 'ガルヴァーニ「どうぶつでんき」（1791ねん）', 'tx-s')}`,
  };
  F['nh-helmholtz'] = {
    alt: 'ミュラーは、あいずは ひかりくらい はやくて はかれないと かんがえた。1850ねん、ヘルムホルツは 1びょうに やく 27メートルと はかった',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 152, 150)}${panel(164, 6, 152, 150)}
      ${person(80, 112, 0.85, { coat: '#33322e', hair: '#8a8578' })}
      <rect x="18" y="122" width="124" height="22" rx="11" style="fill:#fff"/>${T(80, 137, 'ひかりくらい はやい？', 'tx-s')}
      ${person(240, 112, 0.85, { coat: '#4f6d8a', beard: true })}
      <rect x="178" y="122" width="124" height="22" rx="11" style="fill:#f0e2b0"/>${T(240, 137, '1びょうに 27メートル', 'tx-k')}
      ${T(80, 30, 'ミュラー', 'tx')}${T(240, 30, 'ヘルムホルツ', 'tx')}
      ${T(160, 174, '1850ねん、はじめて はかれた', 'tx-s')}`,
  };
  F['nh-speed-car'] = {
    alt: '1びょうに 27メートルは、じそく やく 97キロ。こうそくどうろの くるまくらいで、ひかりとは くらべものに ならないほど おそい',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      <path d="M16 96H304" style="stroke:#9a978c;stroke-width:3"/><path d="M16 110H304" style="stroke:#9a978c;stroke-width:1.5;stroke-dasharray:10 8"/>
      ${car(90, 90, 1.1)}
      ${fiber(150, 300, 76, 4)}${[0, 1, 2].map(i => `<circle cx="${180 + i * 40}" cy="76" r="5" style="fill:${C.zap}"/>`).join('')}
      ${T(90, 40, 'じそく やく 97キロ', 'tx')}${T(225, 56, 'しんけいの あいず', 'tx-s')}
      ${T(160, 136, 'ひかりより ずっと おそい', 'tx-s')}`,
  };
  F['nh-oscilloscope'] = {
    alt: 'アーランガーと ガッサーは、ブラウンかんを つかう「いんきょくせん オシロスコープ」で、はやくて ちいさい しんけいの でんきの へんかを みた',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      <rect x="110" y="30" width="110" height="84" rx="8" style="fill:#9a978c"/>${ln('M110 30h110v84h-110Z')}
      <rect x="122" y="40" width="70" height="56" rx="6" class="coal"/>
      <path d="M126 76H146L150 56L156 86L160 70H188" style="fill:none;stroke:#7fb069;stroke-width:2.2;stroke-linejoin:round"/>
      <circle cx="206" cy="54" r="6" style="fill:#e9dcb8"/><circle cx="206" cy="78" r="6" style="fill:#e9dcb8"/>
      ${person(46, 130, 0.8, { coat: '#fff' })}${person(274, 130, 0.8, { coat: '#fff' })}
      ${T(165, 136, 'オシロスコープ', 'tx-s')}${T(160, 162, 'セントルイス・ワシントンだいがく（1921ねん〜）', 'tx-s')}`,
  };
  F['nh-abc'] = {
    alt: 'しんけいの いとは ふとさで A・B・Cの 3しゅるいに わかれ、ふといほど はやい。さわった かんじは ふとい いと、いたいのは おもに ほそい いと',
    box: '0 0 320 190',
    svg: `${panel(4, 6, 312, 176)}
      ${fiber(26, 160, 44, 10)}${T(26, 28, 'A：ふとい（さわる など）', 'tx-s', 'start')}${T(300, 48, '5〜100メートル', 'tx', 'end')}
      ${fiber(26, 160, 94, 5)}${T(26, 78, 'B：なか', 'tx-s', 'start')}
      ${fiber(26, 160, 144, 2)}${T(26, 128, 'C：ほそい（いたい など）', 'tx-s', 'start')}${T(300, 148, '2メートルより おそい', 'tx', 'end')}
      ${T(300, 26, '1びょうに すすむ', 'tx-s', 'end')}${T(160, 176, '1944ねん ノーベルしょう', 'tx-s')}`,
  };
  F['nh-lewis'] = {
    alt: 'ルイスたちが うでの しんけいへの ちの ながれを とめると、てで さわった かんじは なくなるのに、あたたかい・つめたい・いたいは まだ わかった',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 312, 160)}
      ${shape('M16 70H132Q148 70 148 84Q148 98 132 98H16Z', C.skin)}
      <rect x="54" y="62" width="28" height="44" rx="4" style="fill:#6a98bd"/>${ln('M54 62h28v44h-28Z')}
      ${nerve('M20 84H142', 2.6)}
      ${T(68, 128, 'ちを とめる', 'tx-s')}
      ${[
        { y: 38, t: 'さわる', ok: false },
        { y: 70, t: 'あたたかい・つめたい', ok: true },
        { y: 102, t: 'いたい', ok: true },
      ].map(r => `${T(188, r.y + 5, r.t, 'tx-s', 'start')}${r.ok ? `<circle cx="172" cy="${r.y}" r="8" style="fill:none;stroke:#2e8a63;stroke-width:3"/>` : no(172, r.y, 8)}`).join('')}
      ${T(160, 160, 'さわった かんじから さきに きえる', 'tx')}`,
  };
  F['nh-link-seiza'] = {
    alt: 'せいざで あしの かんじが わからなく なっても、つねると いたいのは、ふとい いとが さきに やすみ、ほそい いとは まだ はたらいて いるから',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      <path d="M20 108H150" style="stroke:${C.mat};stroke-width:6"/>${shape('M30 106Q28 90 42 90H120V106Z', C.pants)}
      ${fiber(170, 300, 56, 9)}<path d="M260 44l12 24M272 44l-12 24" style="stroke:#c9634e;stroke-width:3"/>
      ${fiber(170, 300, 100, 2)}${[0, 1, 2].map(i => `<circle cx="${190 + i * 30}" cy="100" r="5" style="fill:${C.zap}"/>`).join('')}
      ${T(235, 36, 'ふとい：おやすみ', 'tx-s')}${T(235, 124, 'ほそい：まだ とどく', 'tx-s')}
      ${T(84, 76, 'せいざ', 'tx')}${T(160, 160, 'さわっても わからないけれど、いたいは わかる', 'tx-s')}`,
  };
  F['nh-tasaki'] = {
    alt: 'ふとい しんけいは、でんきを ほとんど とおさない「さや」で おおわれて いる。あいずは さやの きれめから きれめへ、とびとびに すすむ',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      ${fiber(20, 300, 90, 4)}
      ${[0, 1, 2, 3].map(i => `<rect x="${30 + i * 70}" y="76" width="56" height="28" rx="14" style="fill:#fff"/><rect class="ln thin" x="${30 + i * 70}" y="76" width="56" height="28" rx="14"/>`).join('')}
      ${[0, 1, 2].map(i => `<path d="M${36 + i * 70} 70Q${73 + i * 70} 30 ${106 + i * 70} 70" class="arw"/>`).join('')}
      ${[0, 1, 2, 3].map(i => `<circle cx="${23 + i * 70}" cy="90" r="5" style="fill:${C.zap}"/>`).join('')}
      ${T(58, 124, 'さや', 'tx-s')}${T(93, 140, 'きれめ', 'tx-s')}${A('M93 128V100')}
      ${T(160, 26, 'ピョン ピョンと とびうつる', 'tx')}${T(250, 140, 'たさき いちじ（1939ねん）', 'tx-s')}`,
  };
  F['nh-seiza-study'] = {
    alt: '2007ねん、やまなし だいがくの けんきゅうで、せいざを やめて 3ぷんごに ジンジン・ピリピリが いちばん つよく なった',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 150)}
      ${ln('M40 30V126H300')}
      <path d="M40 120Q90 118 110 118Q130 40 140 40Q170 46 200 100Q240 122 300 124" style="fill:none;stroke:#8f83bf;stroke-width:3"/>
      <path d="M110 30V126" style="stroke:#7a786f;stroke-dasharray:3 3"/>
      ${T(106, 144, 'やめる', 'tx-s', 'end')}${T(136, 144, '3ぷん', 'tx-s', 'start')}${T(210, 144, '10ぷん', 'tx-s')}
      ${T(150, 32, 'ジンジン いちばん', 'tx-s', 'start')}${T(30, 40, 'つよさ', 'tx-s', 'end')}`,
  };
  F['nh-people'] = {
    alt: 'しびれと しんけいを すこしずつ あきらかに した ひとたち。ガレノス、ガルヴァーニ、ヘルムホルツ、アーランガーと ガッサー、たさき いちじ、ルイス、さとうさんと なかむらさん',
    box: '0 0 320 290',
    svg: `${[
        { t: 'ガレノス', c: '#e9dcb8', b: true, h: '#8a8578' },
        { t: 'ガルヴァーニ', c: '#e9dcb8' },
        { t: 'ヘルムホルツ', c: '#4f6d8a', b: true },
        { t: 'アーランガー', c: '#fff' },
        { t: 'ガッサー', c: '#fff' },
        { t: 'たさき いちじ', c: '#6a98bd' },
        { t: 'ルイス', c: '#33322e' },
        { t: 'さとう・なかむら', c: '#e3aab2' },
      ].map((p, i) => { const x = 56 + (i % 3) * 104, y = 80 + Math.floor(i / 3) * 96; return `${person(x, y - 14, 0.6, { coat: p.c, beard: p.b, hair: p.h })}${T(x, y + 6, p.t, 'tx-s')}`; }).join('')}`,
  };
  F['nh-look-cord'] = {
    alt: 'でんきの コードは、どうの せんの まわりを でんきを とおしにくい おおいが つつんで いる。しんけいの さやと くらべて みる。コンセントや こわれた コードには さわらない',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 152, 150)}${panel(164, 6, 152, 150)}
      <circle cx="80" cy="76" r="40" style="fill:#e6e4dc"/><circle class="ln thin" cx="80" cy="76" r="40"/>
      ${[[-10, -8], [8, -10], [0, 8], [-12, 10], [12, 8]].map(([dx, dy]) => `<circle cx="${80 + dx}" cy="${76 + dy}" r="6" style="fill:#e09d62"/>`).join('')}
      <circle cx="240" cy="76" r="40" style="fill:#fff"/><circle class="ln thin" cx="240" cy="76" r="40"/>
      <circle cx="240" cy="76" r="14" style="fill:${C.nerve};stroke:${C.nerveL};stroke-width:1.4"/>
      ${T(80, 136, 'コード：どうと おおい', 'tx-s')}${T(240, 136, 'しんけい：いとと さや', 'tx-s')}
      ${eye(160, 30, 0.8)}${T(160, 174, 'みるだけ。コンセントに さわらない', 'tx-s')}`,
  };

  // ---------- ことば ----------
  F['numb-words'] = {
    alt: '「しびれる」は 500ねんより まえの ほんにも でて くる ふるい ことば。もとの かたちは「しびる」',
    box: '0 0 320 170',
    svg: `${book(14, 40, 150, 80)}
      ${T(51, 74, 'しびる', 'tx-k')}${T(51, 96, '1458ねん〜', 'tx-k')}
      ${A('M168 80H184')}
      <rect x="190" y="52" width="110" height="56" rx="12" style="fill:#fff"/><rect class="ln thin" x="190" y="52" width="110" height="56" rx="12"/>
      ${T(245, 86, 'しびれる', 'tx-b')}
      ${T(160, 152, 'ふるい ことばが いまも つかわれて いる', 'tx-s')}`,
  };
  F['nw-oldest'] = {
    alt: 'にほんこくごだいじてんで いちばん ふるい れいは、1458〜60ねんの『かんじょれつでんちくとうしょう』の「ひは しびるる やまいぞ」',
    box: '0 0 320 160',
    svg: `${panel(4, 6, 312, 130)}
      ${book(24, 30, 100, 76)}
      ${[0, 1, 2, 3].map(i => `<path d="M${80 + i * 10} 40V96" style="stroke:#9a978c;stroke-width:1.5"/>`).join('')}
      <rect x="140" y="40" width="166" height="56" rx="10" style="fill:#fff"/><rect class="ln thin" x="140" y="40" width="166" height="56" rx="10"/>
      ${T(223, 64, '「ひは しびるる', 'tx')}${T(223, 84, 'やまいぞ」', 'tx')}
      ${T(160, 154, '1458〜60ねんの ほん（むろまちじだい）', 'tx-s')}`,
  };
  F['nw-three-meanings'] = {
    alt: '「しびれる」の 3つの いみ。からだの かんじが なくなる（あしが しびれる）、でんきで びりびり ふるえる、こころを うばわれて うっとり する',
    box: '0 0 320 170',
    svg: `${[0, 1, 2].map(i => panel(4 + i * 106, 6, 100, 120)).join('')}
      <path d="M22 96H86" style="stroke:${C.mat};stroke-width:6"/>${shape('M30 94Q28 80 40 80H78V94Z', C.pants)}${zap(38, 70, 0.9)}
      <path d="M150 50l12 -16h-10l12 -16" style="fill:none;stroke:#e5b844;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round"/>
      ${person(160, 108, 0.55)}${zap(172, 66, 0.8)}
      ${person(266, 108, 0.55, { coat: '#e3aab2' })}<path d="M284 40q4 -10 10 -2q6 -8 10 2q-4 10 -10 12q-6 -2 -10 -12Z" style="fill:#e3aab2"/><path d="M234 44v-14l12 -4v14" style="fill:none;stroke:#7a786f;stroke-width:2"/>
      ${T(56, 146, 'からだ', 'tx')}${T(160, 146, 'でんき', 'tx')}${T(266, 146, 'こころ', 'tx')}
      ${T(160, 166, 'みんな「しびれる」', 'tx-s')}`,
  };
  F['nw-body-to-heart'] = {
    alt: 'からだの かんじを あらわす ことばが、こころの うごきを あらわす ことばにも つかわれる ように なった。1719ねんの じょうるりでは、こわさで みが すくむ いみ',
    box: '0 0 320 150',
    svg: `${panel(4, 6, 130, 110)}${panel(186, 6, 130, 110)}
      ${zap(48, 66)}${zap(64, 54)}
      <path d="M232 56q8 -16 18 -4q10 -12 18 4q-6 18 -18 22q-12 -4 -18 -22Z" style="fill:#e3aab2"/>${ln('M232 56q8 -16 18 -4q10 -12 18 4q-6 18 -18 22q-12 -4 -18 -22Z')}
      ${A('M140 60H180')}
      ${T(69, 100, 'からだ', 'tx')}${T(251, 100, 'こころ', 'tx')}
      ${T(160, 140, '1719ねん「ぞっと みも しびれ」', 'tx-s')}`,
  };
  F['nw-kireru'] = {
    alt: '「しびれが きれる」には 2つの いみ。ながく すわって あしの かんじが なくなる（1603ねんの じしょ）と、まちくたびれて がまん できなく なる',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 152, 140)}${panel(164, 6, 152, 140)}
      <path d="M20 106H140" style="stroke:${C.mat};stroke-width:6"/>${shape('M40 104Q38 90 52 90H118V104Z', C.pants)}${zap(44, 80)}
      ${person(240, 108, 0.75)}<circle cx="294" cy="76" r="14" style="fill:#fff"/><circle class="ln thin" cx="294" cy="76" r="14"/>${ln('M294 76V67M294 76l6 4')}
      <path d="M214 42q-6 -10 2 -14" style="fill:none;stroke:#6a98bd;stroke-width:2"/>
      ${T(80, 30, '① あしが しびれる', 'tx-s')}${T(240, 30, '② まちくたびれる', 'tx-s')}
      ${T(80, 134, '1603〜04ねんの じしょ', 'tx-s')}${T(240, 134, 'もう まてない', 'tx-s')}`,
  };
  F['nw-order'] = {
    alt: '「しびりを きらす」の れいを ねんだいで ならべると、あしが しびれる いみ（1638ねん）が さきで、まちくたびれる いみ（1734ねん）が あと',
    box: '0 0 320 140',
    svg: `${ln('M30 70H290')}
      <circle cx="90" cy="70" r="8" style="fill:#e5b844"/><circle class="ln thin" cx="90" cy="70" r="8"/>
      <circle cx="230" cy="70" r="8" style="fill:#8f83bf"/><circle class="ln thin" cx="230" cy="70" r="8"/>
      ${T(90, 48, '1638ねん', 'tx')}${T(90, 100, 'あしが しびれる', 'tx-s')}
      ${T(230, 48, '1734ねん', 'tx')}${T(230, 100, 'まちくたびれる', 'tx-s')}
      ${A('M120 120H200')}${T(160, 136, 'からだ → きもち', 'tx-s')}`,
  };
  F['nw-charm'] = {
    alt: '「しびれ しびれ きょうへ のぼれ」と となえて、しびれを とおくの きょうへ おいはらう ことばの かたち。ほんとうに なおる ことは たしかめられて いない',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 150)}
      <path d="M20 120H120" style="stroke:${C.mat};stroke-width:6"/>${shape('M30 118Q28 104 42 104H100V118Z', C.pants)}
      ${zap(140, 90)}${zap(170, 76)}${zap(200, 62)}
      ${A('M150 104Q210 90 250 56')}
      <path d="M252 60L268 40L284 60Z" style="fill:#c9634e"/>${ln('M252 60L268 40L284 60Z')}<rect x="256" y="60" width="24" height="18" style="fill:#e9dcb8"/>${ln('M256 60h24v18h-24Z')}
      ${T(268, 98, 'きょう', 'tx')}
      ${T(160, 30, 'しびれ しびれ きょうへ のぼれ', 'tx')}${T(160, 150, '1678ねん・1796ねんごろの ほんに でる', 'tx-s')}`,
  };
  F['nw-kanji'] = {
    alt: 'かんじの「ひ（しびれる）」は、びょうきを あらわす やまいだれと、おとを あらわす「ひ（卑）」の くみあわせ',
    box: '0 0 320 160',
    svg: `${panel(4, 6, 312, 130)}
      <text x="54" y="100" class="tx-b" text-anchor="middle" style="font-size:56px">疒</text>
      ${T(108, 84, '＋', 'tx-b')}
      <text x="162" y="100" class="tx-b" text-anchor="middle" style="font-size:56px">卑</text>
      ${T(216, 84, '＝', 'tx-b')}
      <text x="270" y="100" class="tx-b" text-anchor="middle" style="font-size:56px">痺</text>
      ${T(54, 126, 'びょうき', 'tx-s')}${T(162, 126, 'おと「ひ」', 'tx-s')}${T(270, 126, 'しびれる', 'tx-s')}
      ${T(160, 154, 'もとは ウズラの めすの じだった', 'tx-s')}`,
  };
  F['nw-seiza-word'] = {
    alt: '「せいざ」と いう ことばは、めいじじだいまで ほとんど つかわれて いなかったと いう。1882ねんが さいしょ、1941ねんに ことばとして さだまった、と いう かんがえが ある',
    box: '0 0 320 160',
    svg: `${ln('M30 70H290')}
      ${[
        { x: 70, y: 'えど', t: 'ほとんど', t2: 'つかわれない', c: '#e6e4dc' },
        { x: 170, y: '1882', t: 'さいしょの', t2: 'れい？', c: '#e5b844' },
        { x: 260, y: '1941', t: 'ことばとして', t2: 'さだまる？', c: '#e09d62' },
      ].map(e => `<circle cx="${e.x}" cy="70" r="8" style="fill:${e.c}"/><circle class="ln thin" cx="${e.x}" cy="70" r="8"/>${T(e.x, 50, e.y, 'tx')}${T(e.x, 98, e.t, 'tx-s')}${T(e.x, 114, e.t2, 'tx-s')}`).join('')}
      ${T(160, 148, '「せいざ」は めいじからの ことば', 'tx')}`,
  };
  F['nw-ray'] = {
    alt: 'シビレエイは、からだに でんきを おこす「はつでんきかん」が あるので この なまえ。さわると しびれる',
    box: '0 0 320 170',
    svg: `<rect x="4" y="6" width="312" height="140" rx="8" style="fill:${C.sea}"/>
      <path d="M160 52Q220 50 236 88Q220 124 160 122Q100 124 84 88Q100 50 160 52Z" style="fill:#c9a27a"/>${ln('M160 52Q220 50 236 88Q220 124 160 122Q100 124 84 88Q100 50 160 52Z')}
      <path d="M160 120Q166 134 186 140L190 132" style="fill:none;stroke:#9a7a58;stroke-width:5;stroke-linecap:round"/>
      <ellipse cx="128" cy="88" rx="16" ry="20" style="fill:#e5b844" opacity="0.6"/><ellipse cx="192" cy="88" rx="16" ry="20" style="fill:#e5b844" opacity="0.6"/>
      <circle cx="150" cy="70" r="3" class="coal"/><circle cx="170" cy="70" r="3" class="coal"/>
      ${zap(70, 60)}${zap(240, 60)}
      ${T(270, 120, 'はつでんきかん', 'tx-s')}${A('M248 110L206 94')}
      ${T(160, 164, 'シビレエイ', 'tx')}`,
  };
  F['nw-torpedo'] = {
    alt: 'ラテンごの「しびれる（トルペーレ）」から、シビレエイの なまえ「トーピード」が うまれ、のちに じぶんで すすむ ぶき「ぎょらい」の なまえに なった',
    box: '0 0 320 190',
    svg: `${[
        { y: 30, t: 'ラテンご「しびれる」', s: 'トルペーレ' },
        { y: 86, t: 'シビレエイ', s: 'トーピード（1520ねんごろ〜）' },
        { y: 142, t: 'ぎょらい', s: 'トーピード（1866ねん〜）' },
      ].map(r => `<rect x="20" y="${r.y}" width="180" height="40" rx="10" style="fill:#fff"/><rect class="ln thin" x="20" y="${r.y}" width="180" height="40" rx="10"/>${T(110, r.y + 18, r.t, 'tx')}${T(110, r.y + 33, r.s, 'tx-s')}`).join('')}
      ${A('M110 72V82')}${A('M110 128V138')}
      <path d="M226 106Q250 86 274 106Q250 124 226 106Z" style="fill:#c9a27a"/>${ln('M226 106Q250 86 274 106Q250 124 226 106Z')}
      <path d="M220 162H286Q300 162 300 156Q300 150 286 150H220Z" style="fill:#9a978c"/>${ln('M220 162H286Q300 162 300 156Q300 150 286 150H220Z')}<path d="M220 150l-8 -6v24l8 -6" style="fill:#9a978c"/>`,
  };
  F['nw-asleep'] = {
    alt: 'えいごでは、しびれた あしを「ねむって いる（アスリープ）」と いう。しびれた あとの ジンジンは「ピンと はり（ピンズ アンド ニードルズ）」',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 152, 140)}${panel(164, 6, 152, 140)}
      ${shape('M30 90H110Q124 90 124 104V112H30Z', C.skin)}
      ${T(96, 70, 'スヤスヤ', 'tx')}${T(80, 134, 'あしが ねむる', 'tx-s')}
      ${[0, 1, 2].map(i => `<path d="M${200 + i * 24} 64l14 30" style="stroke:#7a786f;stroke-width:2.4;stroke-linecap:round"/><circle cx="${200 + i * 24}" cy="62" r="4" style="fill:#c9634e"/>`).join('')}
      ${T(240, 134, 'ピンと はり', 'tx-s')}
      ${T(80, 30, 'アスリープ', 'tx')}${T(240, 30, 'ピンズ アンド ニードルズ', 'tx-s')}`,
  };
  F['nw-look-dict'] = {
    alt: 'こくごじてんで「しびれる」を ひく まえに、いみが いくつ あるか、どの じゅんばんか よそうしてから みる。すいぞくかんでは シビレエイの せつめいばんを よむ',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 152, 140)}${panel(164, 6, 152, 140)}
      ${book(26, 40, 108, 72)}
      ${T(53, 66, '①？', 'tx-k')}${T(53, 86, '②？', 'tx-k')}${T(107, 66, '③？', 'tx-k')}
      <rect x="180" y="34" width="120" height="70" rx="6" style="fill:${C.sea}"/>${ln('M180 34h120v70h-120Z')}
      <path d="M240 56Q262 56 268 72Q262 88 240 88Q218 88 212 72Q218 56 240 56Z" style="fill:#c9a27a"/>
      <rect x="206" y="108" width="68" height="12" rx="3" style="fill:#fff"/>${ln('M206 108h68v12h-68Z')}
      ${T(80, 134, 'いくつ？ どの じゅん？', 'tx-s')}${T(240, 138, 'ガラスごしに みる', 'tx-s')}`,
  };
})();
