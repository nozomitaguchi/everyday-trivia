// ひやけ（れきし）：1801 リッター → 1820 ホームの くろい ぬの → シャルコー・ウィドマルク → フィンセン → くるびょう・ビタミンD → しろい はだから こむぎいろへ → ひやけどめと SPF → にほんの PA → オゾンそうの あな → ぼしてちょう → UVインデックス → みてみよう
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = {
    skin: '#f3d9c2', tan: '#c99a72', tanD: '#a8784f', epi: '#f8e8dc', derm: '#f2cfc6', uv: '#8f83bf', uvD: '#6f62a8',
    mel: '#6b4a32', melL: '#a8784f', nuc: '#6a98bd', nucL: '#cde2e8', vessel: '#c9634e', sun: '#e5b844', sky: '#cde2e8',
    hair: '#4a3b30', shirt: '#e09d62', pants: '#4f6d8a', grass: '#2e8a63', sand: '#f0e2b0', snow: '#ffffff', water: '#6a98bd',
    road: '#8a8f94', cloud: '#e6e3dc', arrow: '#8a8f94', hat: '#f0e2b0', pheo: '#d9824a'
  };
  const ln = d => `<path class="ln thin" vector-effect="non-scaling-stroke" d="${d}"/>`;
  const shape = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const panel = (x, y, w, h, fill = '#ffffff', o = 0.55) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const A = (d, c = C.arrow, w = 2.2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const dash = d => `<path d="${d}" style="fill:none;stroke:#7a786f;stroke-width:1.1;stroke-dasharray:2 3"/>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  const ok = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#2e8a63"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" style="fill:none;stroke:#fff;stroke-width:2"/>`;
  // しがいせんの なみ（x1,y1 → x2,y2）
  const uvRay = (x1, y1, x2, y2, c = C.uv) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), n = Math.max(2, Math.round(L / 12));
    const ux = dx / L, uy = dy / L, px = -uy * 3.5, py = ux * 3.5;
    let d = `M${x1} ${y1}`;
    for (let i = 1; i <= n; i++) { const t = i / n, s = i % 2 ? 1 : -1; d += `L${(x1 + dx * (t - 0.5 / n) + px * s).toFixed(1)} ${(y1 + dy * (t - 0.5 / n) + py * s).toFixed(1)}L${(x1 + dx * t).toFixed(1)} ${(y1 + dy * t).toFixed(1)}`; }
    return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:2;stroke-linejoin:round;stroke-linecap:round;marker-end:url(#ah)"/>`;
  };
  const sunIcon = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.sun}"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(x + Math.cos(a) * (r + 4)).toFixed(1)} ${(y + Math.sin(a) * (r + 4)).toFixed(1)}L${(x + Math.cos(a) * (r + 10)).toFixed(1)} ${(y + Math.sin(a) * (r + 10)).toFixed(1)}" style="stroke:${C.sun};stroke-width:2.4;stroke-linecap:round"/>`; }).join('')}`;
  // ひふの だんめん：うえ ひょうひ（e）、した しんぴ（d）
  const skinCut = (x, y, w, e = 44, d = 56) => `<rect x="${x}" y="${y}" width="${w}" height="${e}" style="fill:${C.epi}"/><rect x="${x}" y="${y + e}" width="${w}" height="${d}" style="fill:${C.derm}"/>${ln(`M${x} ${y + e}H${x + w}`)}<rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${e + d}"/>`;
  // ひふの さいぼう（かくつき）。cap: メラニンの ぼうし
  const cell = (x, y, w = 30, h = 22, cap = 0) => {
    let s = `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="7" style="fill:#fbf1e8"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="7"/>`;
    s += `<ellipse cx="${x}" cy="${y + 2}" rx="${w * 0.22}" ry="${h * 0.24}" style="fill:${C.nuc}"/>`;
    for (let i = 0; i < cap; i++) s += `<circle cx="${(x - w * 0.18 + (i % 4) * w * 0.12).toFixed(1)}" cy="${(y - h * 0.16 - Math.floor(i / 4) * 3).toFixed(1)}" r="1.8" style="fill:${C.mel}"/>`;
    return s;
  };
  // いろの さいぼう（メラノサイト）：まるい からだに うで
  const melano = (x, y, s = 1, dots = 6) => {
    let h = `<g transform="translate(${x} ${y}) scale(${s})">`;
    h += `<path d="M-6 -6Q-20 -22 -34 -24M6 -6Q20 -22 34 -26M-8 2Q-24 -2 -40 4M8 2Q24 -2 40 6M0 -9Q2 -26 0 -36" style="fill:none;stroke:${C.melL};stroke-width:3.4;stroke-linecap:round"/>`;
    h += `<ellipse cx="0" cy="0" rx="12" ry="10" style="fill:#e8cdb4"/><ellipse class="ln thin" vector-effect="non-scaling-stroke" cx="0" cy="0" rx="12" ry="10"/>`;
    for (let i = 0; i < dots; i++) h += `<circle cx="${-6 + (i % 3) * 6}" cy="${-3 + Math.floor(i / 3) * 6}" r="1.8" style="fill:${C.mel}"/>`;
    return h + '</g>';
  };
  // うで（よこ）。tan: そでの そとの いろ
  const arm = (x, y, w = 200, tan = C.skin, sleeve = 0.4) => {
    const sw = w * sleeve;
    return `${shape(`M${x} ${y}H${x + w}Q${x + w + 16} ${y + 15} ${x + w} ${y + 30}H${x}Z`, tan)}
      <rect x="${x}" y="${y}" width="${sw}" height="30" style="fill:${C.skin}"/>
      ${shape(`M${x - 8} ${y - 6}H${x + sw * 0.75}L${x + sw * 0.7} ${y + 36}H${x - 8}Z`, C.shirt)}`;
  };

  // こども（たちすがた）
  const kid = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-10 0L-8 -30H8L10 0Z', o.pants || C.pants)}${shape('M-14 -30Q-16 -58 -8 -64H8Q16 -58 14 -30Z', o.shirt || C.shirt)}
      ${shape('M-12 -60L-24 -38L-19 -35L-8 -52Z', o.skin || C.skin)}${shape('M12 -60L24 -38L19 -35L8 -52Z', o.skin || C.skin)}
      <circle cx="0" cy="-78" r="13" style="fill:${o.face || C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="0" cy="-78" r="13"/>
      <path d="M-13 -79Q-13 -93 0 -93Q13 -93 13 -79Q8 -86 0 -86Q-8 -86 -13 -79Z" style="fill:${C.hair}"/>
      <circle cx="-4.5" cy="-78" r="1.5" class="coal"/><circle cx="4.5" cy="-78" r="1.5" class="coal"/>
      ${o.hat ? shape('M-20 -88Q0 -96 20 -88Q0 -84 -20 -88Z', C.hat) + shape('M-11 -88Q-11 -100 0 -100Q11 -100 11 -88Z', C.hat) : ''}
    </g>`;
  const cloudIcon = (x, y, s = 1, f = C.cloud) => `<g transform="translate(${x} ${y}) scale(${s})">${shape('M-26 8Q-34 8 -34 0Q-34 -9 -24 -9Q-22 -20 -10 -20Q0 -26 10 -18Q22 -20 24 -8Q34 -8 34 1Q34 8 26 8Z', f)}</g>`;
  const thermo = (x, y, lv = 0.5, c = '#c9634e') => `<rect x="${x - 4}" y="${y - 40}" width="8" height="40" rx="4" style="fill:#fffdf8"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x - 4}" y="${y - 40}" width="8" height="40" rx="4"/>
      <rect x="${x - 2}" y="${y - 40 * lv}" width="4" height="${40 * lv}" style="fill:${c}"/><circle cx="${x}" cy="${y + 4}" r="6" style="fill:${c}"/>`;

  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));

  // むかしの ひと（はんしん）
  const man = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-24 0V-30Q-24 -46 0 -46Q24 -46 24 -30V0Z" style="fill:${o.coat || '#4d5b7a'}"/>
      <path d="M-6 -46L0 -32L6 -46" style="fill:#fff"/>
      <circle cx="0" cy="-62" r="15" style="fill:${C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="0" cy="-62" r="15"/>
      <path d="M-15 -64Q-14 -80 0 -80Q14 -80 15 -64Q8 -72 0 -72Q-8 -72 -15 -64Z" style="fill:${o.hair || '#6b5a48'}"/>
      <circle cx="-5" cy="-62" r="1.6" class="coal"/><circle cx="5" cy="-62" r="1.6" class="coal"/>
      ${o.beard ? `<path d="M-10 -54Q0 -40 10 -54Q0 -48 -10 -54Z" style="fill:#8a7a68"/>` : ''}
    </g>`;
  const spec = ['#7a5aa8', '#4f6fbf', '#6a98bd', '#2e8a63', '#e5b844', '#e09d62', '#c9634e'];
  const rainbow = (x, y, w = 14, h = 30) => spec.map((c, i) => `<rect x="${x + i * w}" y="${y}" width="${w}" height="${h}" style="fill:${c}"/>`).join('');
  const tube = (x, y, h = 70, label = '', fill = '#c9d7a8') => `<rect x="${x - 12}" y="${y}" width="24" height="${h}" rx="10" style="fill:${fill}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x - 12}" y="${y}" width="24" height="${h}" rx="10"/>${label ? T(x, y + h + 16, label, 'tx-s') : ''}`;
  const bottle = (x, y, fill = '#f0e2b0', lab = '') => `${shape(`M${x - 18} ${y}V${y - 50}Q${x - 18} ${y - 60} ${x - 8} ${y - 62}V${y - 74}H${x + 8}V${y - 62}Q${x + 18} ${y - 60} ${x + 18} ${y - 50}V${y}Z`, fill)}${lab ? T(x, y - 26, lab, 'tx-k') : ''}`;
  const tubeCream = (x, y, fill = '#ffffff', lab = '') => `${shape(`M${x - 22} ${y - 70}H${x + 22}L${x + 14} ${y}H${x - 14}Z`, fill)}${shape(`M${x - 8} ${y}H${x + 8}V${y + 10}H${x - 8}Z`, '#e09d62')}${lab ? T(x, y - 40, lab, 'tx-k') : ''}`;

  F['sunburn-history'] = TL([
    { y: '1801', t: 'むらさきの そとの みえない', t2: 'ひかり（リッター）', c: 'purple' },
    { y: '1820', t: 'くろい ぬのの したは', t2: 'あついのに やけない（ホーム）', c: 'gray' },
    { y: '1889', t: 'しがいせんで あかく なると', t2: 'じっけんで たしかめる', c: 'red' },
    { y: '1903', t: 'ひかりの ちりょうで', t2: 'ノーベルしょう（フィンセン）', c: 'yellow' },
    { y: '1946', t: 'ひやけどめ「グレッチャー', t2: '・クレーム」（グライター）', c: 'blue' },
    { y: '1985', t: 'なんきょくの オゾンそうの あな', c: 'glass' },
    { y: '1992', t: 'UVインデックス（カナダ）', c: 'orange' },
    { y: '1998', t: 'ぼしてちょうから', t2: '「にっこうよく」が きえる', c: 'pink' },
  ], 'ひやけが ひかりの しわざと わかって きた れきし：1801ねん リッターが しがいせんを みつける、1820ねん ホームの くろい ぬのの じっけん、1889ねん ウィドマルク、1903ねん フィンセンの ノーベルしょう、1946ねん グライターの ひやけどめ、1985ねん オゾンそうの あな、1992ねん UVインデックス、1998ねん ぼしてちょうから にっこうよくが きえる');

  F['hyh-people'] = {
    alt: 'ひやけの なぞに とりくんだ ひとたち。1801ねん リッター、1820ねん ホーム、1889ねん ウィドマルク、1903ねん フィンセン、1946ねん グライター',
    box: '0 0 320 160',
    svg: `${[['1801', 'リッター'], ['1820', 'ホーム'], ['1889', 'ウィドマルク'], ['1903', 'フィンセン'], ['1946', 'グライター']].map((p, i) => `
        ${man(34 + i * 63, 96, 0.75, { coat: ['#6f62a8', '#4d5b7a', '#8a5a4a', '#5a7a5a', '#4f6d8a'][i], beard: i === 2 || i === 3 })}
        ${T(34 + i * 63, 118, p[0], 'tx')}${T(34 + i * 63, i % 2 ? 150 : 134, p[1], 'tx-s')}`).join('')}`
  };

  F['hyh-herschel'] = {
    alt: '1800ねん、ハーシェルが にじの あかの そとに みえない ひかり（せきがいせん）を みつけた。リッターは「あかの そとに あるなら、むらさきの そとにも あるはず」と かんがえた',
    box: '0 0 320 170',
    svg: `${rainbow(90, 60)}
      <rect class="ln thin" vector-effect="non-scaling-stroke" x="90" y="60" width="98" height="30"/>
      ${T(139, 50, 'めに みえる ひかり', 'tx-s')}
      <rect x="196" y="60" width="70" height="30" rx="4" style="fill:#f6e3d3"/>${T(231, 80, 'せきがいせん', 'tx-k')}
      ${T(231, 112, '1800ねん ハーシェル', 'tx-s')}
      <rect x="12" y="60" width="70" height="30" rx="4" style="fill:#ffffff"/><rect class="ln thin s-soft" vector-effect="non-scaling-stroke" x="12" y="60" width="70" height="30" rx="4" style="stroke-dasharray:4 3"/>${T(47, 80, '？', 'tx-b')}
      ${T(47, 112, 'こっちにも？', 'tx-s')}
      ${T(160, 150, 'リッター：むらさきの そとにも あるはず', 'tx')}`
  };

  F['hyh-ritter'] = {
    alt: '1801ねん、リッターは ひかりで こわれて いく えんかぎんを、ひかりの いろごとに ならべ、どこで いちばん はやく こわれるかを はかった。いちばん はやかったのは、なにも みえない むらさきの そとがわ。この ひかりを かがくせんと よんだ',
    box: '0 0 320 186',
    svg: `${rainbow(110, 30)}<rect class="ln thin" vector-effect="non-scaling-stroke" x="110" y="30" width="98" height="30"/>
      <rect x="40" y="30" width="62" height="30" style="fill:#ece8f4"/>${T(71, 22, 'みえない', 'tx-s')}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const x = 50 + i * 20, k = [0.95, 0.85, 0.55, 0.4, 0.28, 0.2, 0.14, 0.1, 0.06][i]; return `<rect x="${x}" y="80" width="16" height="40" rx="3" style="fill:#f4f2ec"/><rect x="${x}" y="80" width="16" height="40" rx="3" style="fill:#33322e" opacity="${k}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="80" width="16" height="40" rx="3"/>`; }).join('')}
      ${T(200, 136, 'えんかぎん：くろく かわる はやさ', 'tx-s')}
      ${A('M58 152L58 126', C.arrow, 1.8)}${T(64, 160, 'いちばん はやい', 'tx-s', 'start')}
      ${T(160, 180, '1801ねん リッター：「かがくせん」', 'tx')}`
  };

  F['hyh-home'] = {
    alt: '1820ねん、ホームは かたほうの てに くろい ぬのを かけ、ぬのの したと そとに おんどけいを おいて ひに あてた。ぬのの したは かし91ど、そとは 85どで、ぬのの したの ほうが あつかったのに、やけたのは ぬのの ない てだけ だった',
    box: '0 0 320 200',
    svg: `${sunIcon(160, 30, 14)}${uvRay(146, 46, 90, 100)}${uvRay(174, 46, 230, 100)}
      ${shape('M40 140Q40 112 70 108H120Q136 112 134 128Q132 144 112 146H52Q40 146 40 140Z', '#e7a08e')}
      ${shape('M186 140Q186 112 216 108H266Q282 112 280 128Q278 144 258 146H198Q186 146 186 140Z', C.skin)}
      ${shape('M180 102H286L282 122H184Z', '#33322e')}
      ${T(88, 170, 'ぬのなし：やけた', 'tx')}${T(234, 170, 'くろい ぬの：やけない', 'tx')}
      ${T(88, 190, 'おんど 85ど', 'tx-s')}${T(234, 190, 'おんど 91ど（あつい）', 'tx-s')}
      ${thermo(146, 140, 0.55)}${thermo(296, 98, 0.75)}`
  };

  F['hyh-charcot'] = {
    alt: '1858ねん、シャルコーは でんきの アーク（2ほんの でんきょくの あいだに とぶ とても あかるい ひばな）の ひかりの じっけんから、ひふが いたむ じかの げんいんは しがいせんだと かんがえた',
    box: '0 0 320 160',
    svg: `<rect x="40" y="60" width="60" height="10" rx="3" class="coal"/><rect x="120" y="60" width="60" height="10" rx="3" class="coal"/>
      <path d="M100 65L106 58L110 72L114 58L120 65" style="fill:none;stroke:#e5b844;stroke-width:3;stroke-linejoin:round"/>
      <circle cx="110" cy="65" r="14" style="fill:#fff3c4" opacity="0.7"/>
      ${uvRay(124, 76, 210, 112)}${skinCut(214, 100, 90, 16, 16)}<rect x="214" y="100" width="90" height="5" style="fill:#e7a08e"/>
      ${T(110, 40, 'でんきの アークの ひかり', 'tx-s')}${T(259, 92, 'ひふ', 'tx-s')}
      ${T(160, 150, '1858ねん シャルコー：げんいんは しがいせん', 'tx')}`
  };

  F['hyh-widmark'] = {
    alt: '1889ねん、ウィドマルクは、しがいせんで ひふが あかく なり、やけどの ように なる ことを じっけんで しめした。ひやけは ねつでは なく ひかりの なかの しがいせんの はたらき',
    box: '0 0 320 170',
    svg: `${panel(8, 8, 148, 130)}${panel(164, 8, 148, 130)}
      ${T(82, 30, 'ねつ だけ', 'tx')}${T(238, 30, 'しがいせん', 'tx')}
      ${A('M50 50L70 82', '#e09d62', 3.2)}${A('M74 48L92 80', '#e09d62', 3.2)}
      ${skinCut(36, 90, 92, 14, 18)}${T(82, 130, 'あかく ならない', 'tx-s')}
      ${uvRay(214, 48, 228, 84)}${uvRay(240, 46, 254, 82)}
      ${skinCut(192, 90, 92, 14, 18)}<rect x="192" y="90" width="92" height="6" style="fill:#e7a08e"/>${T(238, 130, 'あかく なる', 'tx-s')}
      ${T(160, 160, '1889ねん ウィドマルクの じっけん', 'tx')}`
  };

  F['hyh-finsen'] = {
    alt: 'フィンセンは、レンズで あつめた しがいせんの ひかりで、ひふの けっかくの かんじゃを ちりょうした。1903ねんに ノーベルしょうを うけた',
    box: '0 0 320 170',
    svg: `${sunIcon(40, 50, 14)}
      ${A('M60 44L110 54', '#e5b844', 2.4)}${A('M60 60L110 64', '#e5b844', 2.4)}
      <ellipse cx="124" cy="60" rx="8" ry="30" style="fill:${C.sky}"/><ellipse class="ln thin" vector-effect="non-scaling-stroke" cx="124" cy="60" rx="8" ry="30"/>
      ${uvRay(134, 50, 200, 62)}${uvRay(134, 70, 200, 64)}
      ${man(240, 120, 0.9, { coat: '#5a7a5a' })}
      ${T(124, 108, 'レンズで あつめる', 'tx-s')}
      ${T(160, 150, '1895ねん ちりょう → 1903ねん ノーベルしょう', 'tx')}`
  };

  F['hyh-rickets'] = {
    alt: 'くるびょうは ほねが やわらかく なって まがる こどもの びょうき。すいぎんとうの しがいせんや、びょういんの おくじょうの にっこうで、ほねが よく なった（1921ねん ニューヨーク）',
    box: '0 0 320 176',
    svg: `${panel(8, 8, 148, 140)}${panel(164, 8, 148, 140)}
      ${T(82, 30, 'すいぎんとう', 'tx')}${T(238, 30, 'おくじょうの にっこう', 'tx')}
      <rect x="56" y="44" width="52" height="12" rx="6" style="fill:#e9e4f4"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="56" y="44" width="52" height="12" rx="6"/>
      ${uvRay(70, 60, 70, 94)}${uvRay(94, 60, 94, 94)}
      ${kid(82, 140, 0.5)}
      ${sunIcon(270, 54, 10)}${uvRay(258, 66, 240, 96)}${kid(232, 140, 0.5)}
      <rect x="184" y="140" width="110" height="4" style="fill:#8a8f94"/>
      ${T(160, 168, 'ほねが よく なった', 'tx')}`
  };

  F['hyh-windaus'] = {
    alt: 'ヴィンダウスは、ビタミンDが エルゴステロールと いう ものから しがいせんの はたらきで できる ことを しめし、1928ねんに ノーベルかがくしょうを うけた',
    box: '0 0 320 150',
    svg: `<rect x="8" y="56" width="114" height="40" rx="8" style="fill:#f0e2b0"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="8" y="56" width="114" height="40" rx="8"/>${T(65, 81, 'エルゴステロール', 'tx-k')}
      ${uvRay(160, 16, 160, 60)}${A('M126 76L204 76', C.arrow, 2.4)}
      <rect x="210" y="56" width="90" height="40" rx="8" style="fill:#e09d62"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="210" y="56" width="90" height="40" rx="8"/>${T(255, 81, 'ビタミンD', 'tx-k')}
      ${T(160, 132, '1928ねん ヴィンダウス：ノーベルかがくしょう', 'tx')}`
  };

  F['hyh-pale'] = {
    alt: 'れきしの ほとんどで、しろい はだは ゆたかさ・けんこう・うつくしさの しるしと された',
    box: '0 0 320 160',
    svg: `${kid(110, 130, 0.9, { shirt: '#8f83bf', skin: '#fbefe6', face: '#fbefe6' })}
      ${shape('M126 40Q154 20 182 40Z', '#e3aab2')}<path d="M154 30V112" style="stroke:#7a786f;stroke-width:2"/>
      ${T(230, 70, 'しろい はだ', 'tx')}${T(230, 90, '＝ゆたかさの しるし', 'tx-s')}
      ${T(160, 152, 'ながい あいだ、しろい はだが よいと された', 'tx-s')}`
  };

  F['hyh-chanel'] = {
    alt: '1920ねんだい、ひやけした はだは ヨットで りょこうできる ひとの しるしに なった。ココ・シャネルが ふなたびで ひやけしたのが きっかけ、と よく いわれるが、とし でんせつだと する しりょうも ある',
    box: '0 0 320 170',
    svg: `<path d="M10 120Q40 112 70 120T130 120T190 120T250 120T310 120V160H10Z" style="fill:${C.water}" opacity="0.5"/>
      ${shape('M70 116H210L190 132H90Z', '#ffffff')}<path d="M140 116V40" style="stroke:#7a786f;stroke-width:2"/>
      ${shape('M142 44L196 110H142Z', '#f0e2b0')}
      ${sunIcon(270, 36, 12)}
      ${kid(110, 116, 0.5, { skin: C.tan, face: C.tan, shirt: '#ffffff' })}
      ${T(160, 156, '1920ねんだい：ひやけが おしゃれに', 'tx-k')}
      ${T(250, 82, 'シャネルの はなしは', 'tx-s')}${T(250, 96, '「とし でんせつ」？', 'tx-s')}`
  };

  F['hyh-first-sunscreen'] = {
    alt: '1920ねんだいの おわり、アメリカで さいしょの かがくの ひやけどめ（にゅうえき）が でた。1935ねん、フランスの ロレアルが ひやけようの オイル「アンブル・ソレール」を うりだした',
    box: '0 0 320 160',
    svg: `${bottle(90, 120, '#ffffff', 'にゅうえき')}${bottle(230, 120, '#e09d62', 'オイル')}
      ${T(90, 142, '1920ねんだいの おわり', 'tx-s')}${T(90, 156, 'アメリカ', 'tx-s')}
      ${T(230, 142, '1935ねん フランス', 'tx-s')}${T(230, 156, 'アンブル・ソレール', 'tx-s')}`
  };

  F['hyh-greiter'] = {
    alt: '1938ねん、かがくしゃの グライターは アルプスの ピッツ・ブインさんに のぼって ひやけした。1946ねん、ひやけどめ「グレッチャー・クレーム（ひょうがの クリーム）」を つくった。いまの すうじで SPFは 2',
    box: '0 0 320 180',
    svg: `${shape('M10 150L80 50L110 90L140 60L210 150Z', '#b7c9a8')}${shape('M66 70L80 50L94 70L86 66L80 72L72 66Z', '#ffffff')}
      ${sunIcon(170, 30, 11)}${uvRay(160, 42, 104, 74)}
      ${T(100, 168, '1938ねん ピッツ・ブインさん', 'tx-s')}
      ${tubeCream(260, 120, '#ffffff', 'クリーム')}
      ${T(260, 150, '1946ねん', 'tx-s')}${T(260, 166, 'SPF 2', 'tx')}`
  };

  F['hyh-green'] = {
    alt: '1944ねん、だい2じ せかいたいせんで ひこうきに のって いた やくざいしの グリーンは、どうぶつようの あかい ワセリンを ひざしよけに ぬった。せんそうの あと、ココアバターと ココナッツオイルを まぜて つかいやすく した',
    box: '0 0 320 160',
    svg: `${shape('M30 70L150 60L160 70L150 80Z', '#8a8f94')}${shape('M80 64L100 30L112 62Z', '#8a8f94')}${shape('M80 76L100 104L112 78Z', '#8a8f94')}
      ${T(90, 128, '1944ねん ひこうきのり', 'tx-s')}
      <rect x="200" y="50" width="60" height="44" rx="8" style="fill:#c9634e"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="200" y="50" width="60" height="44" rx="8"/>${T(230, 77, 'ワセリン', 'tx-k')}
      ${T(230, 112, 'あかい ワセリン', 'tx-s')}${T(230, 128, '→ ココアバターを まぜる', 'tx-s')}`
  };

  F['hyh-spf-origin'] = {
    alt: 'SPFの はじまり。1956ねん シュルツェが ひとの はだで ききめを はかる ほうほうを はっぴょう。1962ねん グライターが SPFの かんがえを うんだと される。1974ねん「サン・プロテクション・ファクター」と いう ことばが ひろまる',
    box: '0 0 320 150',
    svg: `${[['1956', 'シュルツェ', 'はかりかた'], ['1962', 'グライター', 'かんがえ'], ['1974', 'グライター', 'ことば SPF']].map((p, i) => `
        <rect x="${14 + i * 102}" y="30" width="90" height="70" rx="8" style="fill:${['#cde2e8', '#f0e2b0', '#e3aab2'][i]}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${14 + i * 102}" y="30" width="90" height="70" rx="8"/>
        ${T(59 + i * 102, 54, p[0], 'tx-k')}${T(59 + i * 102, 74, p[1], 'tx-k')}${T(59 + i * 102, 92, p[2], 'tx-k')}`).join('')}
      ${A('M106 65L114 65', C.arrow, 1.6)}${A('M208 65L216 65', C.arrow, 1.6)}
      ${T(160, 130, 'だれが はじめたかは しりょうで ちがう', 'tx-s')}`
  };

  F['hyh-japan-std'] = {
    alt: 'にほんでは、1992ねん1がつに SPFの きじゅん、1995ねん11がつに UV-Aを ふせぐ ちからの きじゅん（PA）が きまった。PAは せかいで さいしょ',
    box: '0 0 320 150',
    svg: `<rect x="20" y="30" width="130" height="70" rx="8" style="fill:#f0e2b0"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="20" y="30" width="130" height="70" rx="8"/>
      ${T(85, 58, '1992ねん', 'tx-k')}${T(85, 80, 'SPF の きじゅん', 'tx-k')}
      <rect x="170" y="30" width="130" height="70" rx="8" style="fill:#8f83bf"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="170" y="30" width="130" height="70" rx="8"/>
      ${T(235, 58, '1995ねん', 'tx-k')}${T(235, 80, 'PA の きじゅん', 'tx-k')}
      ${T(235, 122, 'せかいで さいしょ', 'tx')}${T(85, 122, 'にほん', 'tx')}`
  };

  F['hyh-ozone'] = {
    alt: 'オゾンそうは そらの たかい ところで がいの ある しがいせんを すいこむ みえない たて。1984ねん、なんきょくの うえの オゾンそうは いぜんの 3ぶんの2ほどに うすく なって いた。1985ねんに はっぴょうされ、1987ねんの モントリオールぎていしょに つながった',
    box: '0 0 320 190',
    svg: `<circle cx="160" cy="120" r="56" style="fill:#cde2e8"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="160" cy="120" r="56"/>
      <path d="M160 64A56 56 0 0 1 216 120" style="fill:none;stroke:#8f83bf;stroke-width:8" opacity="0.6"/>
      <path d="M104 120A56 56 0 0 1 160 64" style="fill:none;stroke:#8f83bf;stroke-width:8" opacity="0.6"/>
      <circle cx="160" cy="172" r="1" />
      <path d="M104 120A56 56 0 0 0 216 120" style="fill:none;stroke:#8f83bf;stroke-width:8" opacity="0.6"/>
      <ellipse cx="160" cy="176" rx="22" ry="5" style="fill:#ffffff"/>
      <path d="M140 179A56 56 0 0 0 180 179" style="fill:none;stroke:#c9634e;stroke-width:4;stroke-dasharray:3 3"/>
      ${T(160, 124, 'ちきゅう', 'tx-k')}${T(270, 80, 'オゾンそう', 'tx-s')}
      ${dash('M176 176L250 150')}${T(254, 150, 'なんきょく：', 'tx-s', 'start')}${T(254, 164, 'うすく なった', 'tx-s', 'start')}
      ${T(160, 24, '1985ねん はっぴょう', 'tx')}${T(160, 44, '→ 1987ねん モントリオールぎていしょ', 'tx-s')}`
  };

  F['hyh-boshi'] = {
    alt: 'にほんでも 1980ねんだいに オゾンそうの はかいを きっかけに しがいせんの がいが ちゅうもくされ、1998ねん、ぼしけんこうてちょうから「にっこうよく」の こうもくが きえた',
    box: '0 0 320 170',
    svg: `${shape('M100 20H220V150H100Z', '#e3aab2')}${T(160, 50, 'ぼしけんこう', 'tx-k')}${T(160, 68, 'てちょう', 'tx-k')}
      <rect x="116" y="90" width="88" height="24" rx="4" style="fill:#ffffff"/>${T(160, 107, 'にっこうよく', 'tx-k')}
      <path d="M112 102H208" style="stroke:#c9634e;stroke-width:3"/>
      ${T(160, 166, '1998ねん：こうもくが きえた', 'tx-s')}`
  };

  F['hyh-uvindex'] = {
    alt: 'UVインデックスは 1992ねんに カナダかんきょうしょうの かがくしゃが つくった。1994ねんに せかい ほけん きかんなどが こくさいてきな しくみに した。にほんの きしょうちょうは 2005ねん5がつ17にちから しがいせんの じょうほうを はじめた',
    box: '0 0 320 150',
    svg: `${[['1992', 'カナダ'], ['1994', 'せかいへ'], ['2005', 'にほんの', 'きしょうちょう']].map((p, i) => `
        <circle cx="${55 + i * 105}" cy="62" r="34" style="fill:${['#c9634e', '#6a98bd', '#e5b844'][i]}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${55 + i * 105}" cy="62" r="34"/>
        ${T(55 + i * 105, 67, p[0], 'tx-k')}${T(55 + i * 105, 116, p[1], 'tx-s')}${p[2] ? T(55 + i * 105, 132, p[2], 'tx-s') : ''}`).join('')}
      ${A('M92 62L120 62', C.arrow, 1.6)}${A('M197 62L225 62', C.arrow, 1.6)}`
  };

  F['hyh-look'] = {
    alt: 'いえに ある ひやけどめの ラベルで「SPF」と「PA」の もじを さがす。SPFは 1950〜70ねんだいの ヨーロッパ、PAは 1995ねんの にほんで うまれた。なかみは ださない。おとなと いっしょに みるだけ',
    box: '0 0 320 200',
    svg: `${tubeCream(110, 140, '#ffffff')}
      <rect x="92" y="78" width="36" height="30" rx="3" style="fill:#f0e2b0"/>${T(110, 90, 'SPF', 'tx-k')}${T(110, 104, 'PA', 'tx-k')}
      ${dash('M130 88L190 60')}${T(194, 58, 'SPF：ヨーロッパ', 'tx-s', 'start')}
      ${dash('M130 102L190 100')}${T(194, 104, 'PA：にほん', 'tx-s', 'start')}
      ${T(230, 136, 'どっちが さき？', 'tx')}
      ${no(30, 186, 8)}${T(44, 190, 'なかみを ださない', 'tx-s', 'start')}
      ${ok(180, 186, 8)}${T(194, 190, 'おとなと みるだけ', 'tx-s', 'start')}`
  };
})();
