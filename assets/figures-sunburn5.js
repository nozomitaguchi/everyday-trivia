// ひやけ（しるし）：SPFは なんばい → 2mg → わりあい → 50+ → PAの 4だんかい → くろみで はかる → にほん うまれ → ふだんの りょう → ぬりかた → きゅうしゅうざいと さんらんざい → ノンケミカル → たいすいせい → みてみよう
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

  const tubeC = (x, y, s = 1, fill = '#ffffff', l1 = '', l2 = '') => `<g transform="translate(${x} ${y}) scale(${s})">${shape('M-26 -84H26L16 0H-16Z', fill)}${shape('M-9 0H9V12H-9Z', '#e09d62')}
      ${l1 ? `<rect x="-21" y="-70" width="42" height="32" rx="3" style="fill:#f0e2b0"/><text class="tx-k" x="0" y="-57" text-anchor="middle" style="font-size:9px">${l1}</text><text class="tx-k" x="0" y="-44" text-anchor="middle" style="font-size:9px">${l2}</text>` : ''}</g>`;
  const bar = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${fill}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;

  // いちばん上：ラベルの SPF と PA
  F['sunburn-spf'] = {
    alt: 'ひやけどめの いれものの ラベル。SPFは あかく なる ひやけ（UV-B）を ふせぐ ちから、PAの ＋の かずは UV-Aを ふせぐ ちから',
    box: '0 0 320 190',
    svg: `${tubeC(90, 150, 1.4, '#ffffff', 'SPF50+', 'PA++++')}
      ${dash('M118 70L170 50')}${T(174, 46, 'SPF：UV-Bを ふせぐ', 'tx-s', 'start')}${T(174, 62, '（あかい ひやけ）', 'tx-s', 'start')}
      ${dash('M118 92L170 104')}${T(174, 104, 'PA：UV-Aを ふせぐ', 'tx-s', 'start')}${T(174, 120, '（くろい ひやけ）', 'tx-s', 'start')}`
  };

  F['hys-spf-ratio'] = {
    alt: 'SPFは、ひやけどめを ぬった ときに、ぬらない ときの なんばいの しがいせんで よくじつ かすかに あかく なるかを あらわす。SPF30なら 30ばいで やっと かすかに あかく なる',
    box: '0 0 320 186',
    svg: `${panel(8, 8, 148, 150)}${panel(164, 8, 148, 150)}
      ${T(82, 30, 'ぬらない', 'tx')}${T(238, 30, 'SPF30を ぬる', 'tx')}
      ${uvRay(82, 44, 82, 80)}${T(82, 98, '1の りょうで', 'tx-s')}
      ${skinCut(38, 110, 88, 12, 14)}<rect x="38" y="110" width="88" height="5" style="fill:#e7a08e"/>
      ${[0, 1, 2, 3, 4].map(i => uvRay(206 + i * 16, 44, 206 + i * 16, 80)).join('')}${T(238, 98, '30ばいの りょうで', 'tx-s')}
      <rect x="194" y="104" width="88" height="5" style="fill:#ffffff"/>${skinCut(194, 110, 88, 12, 14)}<rect x="194" y="110" width="88" height="5" style="fill:#e7a08e"/>
      ${T(160, 178, 'どちらも「かすかに あかく なる」まで', 'tx-s')}`
  };

  F['hys-2mg'] = {
    alt: 'SPFを はかる しけんでは、ひやけどめを はだ 1へいほうセンチあたり 2ミリグラム ぬる。たて10センチ よこ10センチなら 0.2グラム',
    box: '0 0 320 170',
    svg: `<rect x="40" y="30" width="100" height="100" style="fill:${C.skin}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="40" y="30" width="100" height="100"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${50 + i * 10} 30V130M40 ${40 + i * 10}H140" style="stroke:#c99a72;stroke-width:0.6"/>`).join('')}
      <rect x="40" y="30" width="10" height="10" style="fill:#ffffff"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="40" y="30" width="10" height="10"/>
      ${dash('M50 36L170 46')}${T(174, 50, '1cm²に 2mg', 'tx', 'start')}
      ${T(90, 150, '10cm × 10cm', 'tx-s')}${T(230, 110, 'ぜんぶで 0.2g', 'tx')}`
  };

  F['hys-percent'] = {
    alt: 'SPF15は はだに とどく しがいせんを 15ぶんの1に して やく93％を ふせぐ。SPF30は やく97％、SPF50は やく98％。かずが おおきく なっても ふせぐ わりあいは あまり かわらない',
    box: '0 0 320 180',
    svg: `${[['15', 93], ['30', 97], ['50', 98]].map((p, i) => `
        ${T(30, 52 + i * 44, 'SPF' + p[0], 'tx', 'start')}
        ${bar(100, 36 + i * 44, 180, 22, '#ffffff')}<rect x="100" y="${36 + i * 44}" width="${180 * p[1] / 100}" height="22" rx="3" style="fill:#8f83bf"/>
        ${T(190, 52 + i * 44, 'やく ' + p[1] + '％ ふせぐ', 'tx-k')}`).join('')}
      ${T(160, 170, 'ただしく ぬった ときの せつめい', 'tx-s')}`
  };

  F['hys-50plus'] = {
    alt: '50を こえる SPFは、まとめて「SPF50+」と かく。はかった ねの ばらつきを かんがえても 51いじょうと いえる とき',
    box: '0 0 320 150',
    svg: `${['SPF60', 'SPF80', 'SPF100'].map((s, i) => `${bar(20, 20 + i * 36, 90, 26, '#f0e2b0')}${T(65, 38 + i * 36, s, 'tx-k')}${A(`M116 ${33 + i * 36}L196 70`, C.arrow, 1.4)}`).join('')}
      ${bar(204, 52, 100, 36, '#e5b844')}${T(254, 76, 'SPF50+', 'tx-k')}
      ${T(254, 112, 'まとめて ひょうじ', 'tx-s')}`
  };

  F['hys-pa'] = {
    alt: 'PAは UV-Aを ふせぐ ちからを ＋の かずで 4だんかいに わける。UVAPFが 2から4で PA+、4から8で PA++、8から16で PA+++、16いじょうで PA++++',
    box: '0 0 320 170',
    svg: `${[['PA+', '2〜'], ['PA++', '4〜'], ['PA+++', '8〜'], ['PA++++', '16〜']].map((p, i) => `
        ${bar(16 + i * 75, 110 - i * 24, 66, 30 + i * 24, ['#e9e4f4', '#cfc6e6', '#b0a6d8', '#8f83bf'][i])}
        ${T(49 + i * 75, 160, p[0], 'tx')}${T(49 + i * 75, 132, p[1], 'tx-k')}`).join('')}
      ${T(16, 30, 'UV-Aを ふせぐ ちから', 'tx', 'start')}`
  };

  F['hys-ppd'] = {
    alt: 'PAの しけんでは、UV-Aを あてた あとに しばらく のこる くろみが はっきり でる りょうを、ぬった ときと ぬらない ときで くらべる',
    box: '0 0 320 170',
    svg: `${panel(8, 8, 148, 136)}${panel(164, 8, 148, 136)}
      ${T(82, 30, 'ぬらない', 'tx')}${T(238, 30, 'ぬる', 'tx')}
      ${uvRay(82, 44, 82, 80, C.uvD)}${skinCut(38, 90, 88, 14, 14)}<rect x="38" y="90" width="88" height="6" style="fill:${C.tan}"/>
      ${[0, 1, 2, 3].map(i => uvRay(214 + i * 16, 44, 214 + i * 16, 80, C.uvD)).join('')}${skinCut(194, 90, 88, 14, 14)}<rect x="194" y="90" width="88" height="6" style="fill:${C.tan}"/>
      ${T(82, 134, 'すこしで くろみ', 'tx-s')}${T(238, 134, 'たくさんで くろみ', 'tx-s')}
      ${T(160, 162, 'のこる くろみが でる りょうを くらべる', 'tx-s')}`
  };

  F['hys-pa-history'] = {
    alt: 'PAは にほんで うまれた ひょうじ。1995ねん11がつに きじゅんが きまり、1996ねん1がつから つかわれた。はじめは +++ までの 3だんかい、2013ねん1がつ1にちから PA++++ も つかえる',
    box: '0 0 320 140',
    svg: `${bar(14, 30, 90, 60, '#cfc6e6')}${T(59, 54, '1995〜96', 'tx-k')}${T(59, 74, 'PA+++まで', 'tx-k')}
      ${A('M110 60L200 60', C.arrow, 2)}
      ${bar(206, 30, 100, 60, '#8f83bf')}${T(256, 54, '2013ねん', 'tx-k')}${T(256, 74, 'PA++++', 'tx-k')}
      ${T(59, 112, 'せかいで さいしょ', 'tx-s')}${T(256, 112, '4だんかいに', 'tx-s')}`
  };

  F['hys-real'] = {
    alt: 'ふつうの ひとが ぬる りょうは 1へいほうセンチ あたり 0.5から1ミリグラムで、しけんの 2ミリグラムの はんぶんから 4ぶんの1。SPF70を 0.5ミリグラム ぬると じっさいの SPFは 19、SPF100なら 27',
    box: '0 0 320 186',
    svg: `${T(16, 24, 'ぬる りょう（1cm²あたり）', 'tx', 'start')}
      ${bar(16, 34, 200, 20, '#e5b844')}${T(226, 49, '2mg：しけん', 'tx-s', 'start')}
      ${bar(16, 62, 50, 20, '#f0e2b0')}${bar(66, 62, 50, 20, '#f6eccb')}${T(126, 77, '0.5〜1mg：ふだん', 'tx-s', 'start')}
      ${T(16, 116, '0.5mg ぬったら', 'tx', 'start')}
      ${bar(16, 126, 140, 22, '#ffffff')}${bar(16, 126, 38, 22, '#8f83bf')}${T(164, 142, 'SPF70 → 19', 'tx', 'start')}
      ${bar(16, 154, 140, 22, '#ffffff')}${bar(16, 154, 38, 22, '#8f83bf')}${T(164, 170, 'SPF100 → 27', 'tx', 'start')}`
  };

  F['hys-amount'] = {
    alt: 'かおに ぬるときは、クリームは パールつぶ 1こぶん、えきは 1えんだま 1こぶんを てのひらに とり、2かい ぬる。おちたと おもったら すぐ かさねて、そうでなくても 2、3じかん おきに ぬりなおす',
    box: '0 0 320 180',
    svg: `${shape('M30 120Q24 70 40 56Q60 48 80 56Q96 50 104 62Q120 70 116 120Z', C.skin)}
      <circle cx="58" cy="92" r="6" style="fill:#ffffff"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="58" cy="92" r="6"/>
      <circle cx="90" cy="92" r="10" style="fill:#f6f3ec"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="90" cy="92" r="10"/>
      ${T(44, 140, 'パールつぶ', 'tx-s')}${T(104, 140, '1えんだま', 'tx-s')}${T(72, 30, 'てのひらに とる', 'tx')}
      ${T(230, 50, '2かい ぬる', 'tx')}
      <circle cx="230" cy="104" r="28" style="fill:#ffffff"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="230" cy="104" r="28"/>
      <path d="M230 104V84M230 104L246 112" style="stroke:#33322e;stroke-width:2;stroke-linecap:round"/>
      ${T(230, 152, '2、3じかん おきに', 'tx-s')}${T(230, 168, 'ぬりなおす', 'tx-s')}`
  };

  F['hys-two-kinds'] = {
    alt: 'ひやけどめの 2しゅるい。しがいせん きゅうしゅうざいは せいぶん そのものが しがいせんを すいこむ。しがいせん さんらんざいは こまかい こなが しがいせんを すいこんだり ちらしたり する',
    box: '0 0 320 186',
    svg: `${panel(8, 8, 148, 150)}${panel(164, 8, 148, 150)}
      ${T(82, 30, 'きゅうしゅうざい', 'tx')}${T(238, 30, 'さんらんざい', 'tx')}
      ${uvRay(82, 44, 82, 84)}
      <rect x="38" y="90" width="88" height="10" style="fill:#f0e2b0" opacity="0.8"/>${skinCut(38, 100, 88, 12, 14)}
      ${T(82, 144, 'すいこむ', 'tx-s')}
      ${uvRay(230, 44, 236, 84)}${uvRay(244, 90, 280, 60, C.uvD)}${uvRay(232, 90, 200, 60, C.uvD)}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${200 + i * 11}" cy="${93 + (i % 2) * 4}" r="3.5" style="fill:#ffffff"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${200 + i * 11}" cy="${93 + (i % 2) * 4}" r="3.5"/>`).join('')}
      ${skinCut(194, 100, 88, 12, 14)}
      ${T(238, 144, 'こなが ちらす・すいこむ', 'tx-s')}
      ${T(160, 178, 'さんらんざい：さんかあえん・さんかチタン', 'tx-s')}`
  };

  F['hys-nonchemical'] = {
    alt: '「ノンケミカル」は しがいせん きゅうしゅうざいを つかわない と いう いみ。かがくぶっしつが はいって いない と いう いみでは ない',
    box: '0 0 320 160',
    svg: `${tubeC(80, 130, 1.1, '#ffffff')}<rect x="56" y="58" width="48" height="24" rx="3" style="fill:#cde2e8"/><text class="tx-k" x="80" y="74" text-anchor="middle" style="font-size:8px">ノンケミカル</text>
      ${T(150, 50, 'きゅうしゅうざい', 'tx', 'start')}${no(286, 46, 9)}
      ${T(150, 90, 'さんらんざい', 'tx', 'start')}${ok(286, 86, 9)}
      ${T(150, 136, '「かがくぶっしつ なし」では ない', 'tx-s', 'start')}`
  };

  F['hys-water'] = {
    alt: 'UVたいすいせいの ほし。みずに つかる じかんが 40ぷん（20ぷんを 2かい）で ききめが のこれば ほし1つ、80ぷん（20ぷんを 4かい）なら ほし2つ。2022ねん12がつから',
    box: '0 0 320 170',
    svg: `<path d="M10 70Q40 62 70 70T130 70T190 70T250 70T310 70V140H10Z" style="fill:${C.water}" opacity="0.45"/>
      ${[0, 1].map(i => `${T(82, 98 + i * 0, '', 'tx')}`).join('')}
      ${bar(26, 84, 112, 40, '#ffffff')}${T(82, 109, 'UVたいすいせい★', 'tx-k')}
      ${bar(182, 84, 124, 40, '#ffffff')}${T(244, 109, 'UVたいすいせい★★', 'tx-k')}
      ${T(82, 46, '40ぷん（20ぷん×2）', 'tx-s')}${T(244, 46, '80ぷん（20ぷん×4）', 'tx-s')}
      ${T(160, 160, '2022ねん12がつから あたらしい ひょうじ', 'tx-s')}`
  };

  F['hys-look'] = {
    alt: 'いえの ひやけどめを 2ほん ならべて、SPFの かず、PAの ＋の かず、UVたいすいせいの ほしを くらべる。どっちが UV-Bに、どっちが UV-Aに つよいか よそう してから よむ。なかみは ださない。くちや めに いれない。おとなと いっしょに みるだけ',
    box: '0 0 320 226',
    svg: `${tubeC(90, 130, 1.2, '#ffffff', 'SPF30', 'PA+++')}${tubeC(220, 130, 1.2, '#cde2e8', 'SPF50+', 'PA++')}
      ${T(155, 170, 'どっちが UV-Bに つよい？ UV-Aは？', 'tx')}
      ${no(24, 196, 8)}${T(38, 200, 'なかみを ださない', 'tx-s', 'start')}
      ${no(170, 196, 8)}${T(184, 200, 'くち・めに いれない', 'tx-s', 'start')}
      ${ok(24, 216, 8)}${T(38, 220, 'おとなと いっしょに みるだけ', 'tx-s', 'start')}`
  };

  F['hys-one-in-15'] = {
    alt: 'SPF15は、はだに くる しがいせんを 15ぶんの1に する。15ぽんの しがいせんの うち、とおるのは 1ぽん',
    box: '0 0 320 170',
    svg: `${Array.from({ length: 15 }, (_, i) => uvRay(22 + i * 19, 20, 22 + i * 19, 70)).join('')}
      <rect x="10" y="78" width="300" height="14" rx="4" style="fill:#f0e2b0"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="10" y="78" width="300" height="14" rx="4"/>
      ${uvRay(155, 96, 155, 122)}${skinCut(10, 124, 300, 12, 12)}
      ${T(300, 108, 'SPF15', 'tx-s', 'end')}${T(160, 162, '15ぽんの うち 1ぽんだけ とおる', 'tx-s')}`
  };

  F['hys-pa-name'] = {
    alt: 'PAは プロテクション・グレイド・オブ・UV-A の りゃく。UV-Aを ふせぐ ちからの だんかい',
    box: '0 0 320 130',
    svg: `${bar(20, 30, 130, 50, '#8f83bf')}${T(85, 61, 'PA', 'tx-k')}
      ${A('M156 55L180 55', C.arrow, 1.8)}
      ${T(188, 48, 'UV-Aを ふせぐ', 'tx', 'start')}${T(188, 68, 'ちからの だんかい', 'tx', 'start')}
      ${T(160, 112, '＋が おおいほど つよい', 'tx-s')}`
  };
})();
