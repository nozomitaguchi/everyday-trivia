// ひやけ（きほん）：しがいせんは めに みえない ひかり → あつさは せきがいせん → すずしい ひも やける → やけどの なかま → かわが むける → UVインデックス → やま・みなみ → ガラス → め → あかちゃん → みてみよう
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

  // いちばん上：あつさは せきがいせん、ひやけは しがいせん
  F['sunburn-basics'] = {
    alt: 'たいようの ひかりには、めに みえる ひかりの ほかに、ぽかぽか あつく かんじる せきがいせんと、めに みえず ひやけの もとに なる しがいせんが まざって いる',
    box: '0 0 320 200',
    svg: `${sunIcon(48, 50, 18)}
      ${A('M78 40L170 40', '#e09d62', 3)}${T(248, 44, 'せきがいせん：ぽかぽか', 'tx-s')}
      ${A('M80 56L170 70', '#e5b844', 3)}${T(248, 74, 'みえる ひかり', 'tx-s')}
      ${uvRay(80, 70, 170, 102)}${T(248, 106, 'しがいせん：ひやけ', 'tx-s')}
      ${kid(160, 190, 0.8)}${T(70, 150, 'あつく なくても', 'tx')}${T(70, 168, 'しがいせんは とどく', 'tx')}`
  };

  // ひかりの ならび
  const spec = ['#7a5aa8', '#4f6fbf', '#6a98bd', '#2e8a63', '#e5b844', '#e09d62', '#c9634e'];
  F['hyb-spectrum'] = {
    alt: 'ひかりは なみの ながさで いろが かわる。にじの あかから むらさきまでが めに みえる ひかり。むらさきの さらに そとがわ、なみの みじかい ほうに しがいせん（UV-A、UV-B、UV-C）が ある。あかの そとがわは せきがいせん',
    box: '0 0 320 176',
    svg: `<rect x="20" y="40" width="70" height="44" style="fill:#e9e4f4"/>
      ${spec.map((c, i) => `<rect x="${100 + i * 20}" y="40" width="20" height="44" style="fill:${c}"/>`).join('')}
      <rect x="240" y="40" width="64" height="44" style="fill:#f6e3d3"/>
      <rect class="ln thin" vector-effect="non-scaling-stroke" x="20" y="40" width="284" height="44"/>
      ${T(55, 66, 'しがいせん', 'tx-k')}${T(170, 32, 'めに みえる ひかり', 'tx-s')}${T(272, 66, 'せきがい', 'tx-k')}
      ${T(55, 104, 'UV-C B A', 'tx-s')}
      ${T(95, 128, '400nm', 'tx-s')}${dash('M95 84V116')}
      ${A('M150 146L40 146', C.arrow, 1.8)}${T(160, 166, 'なみが みじかい', 'tx-s', 'end')}
      ${A('M170 146L290 146', C.arrow, 1.8)}${T(300, 166, 'ながい', 'tx-s', 'end')}`
  };

  // わりあい
  F['hyb-share'] = {
    alt: 'じめんに とどく たいようの ひかりの うち、UV-A は すう％ほど、UV-B は 0.1％ほどしか ない。その すこしの UV-B が、あかい ひやけの おもな もと',
    box: '0 0 320 170',
    svg: `${T(160, 24, 'たいようの ひかり ぜんぶ', 'tx')}
      <rect x="20" y="40" width="280" height="40" rx="6" style="fill:${C.sun}" opacity="0.55"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="20" y="40" width="280" height="40" rx="6"/>
      <rect x="20" y="40" width="14" height="40" style="fill:${C.uv}"/>
      <rect x="20" y="40" width="2" height="40" style="fill:${C.uvD}"/>
      ${dash('M27 80L60 108')}${T(64, 112, 'UV-A：すう％', 'tx-s', 'start')}
      ${dash('M21 80L30 136')}${T(34, 140, 'UV-B：0.1％ほど → あかい ひやけの もと', 'tx-s', 'start')}
      ${T(180, 66, 'みえる ひかり・せきがいせん など', 'tx-k')}`
  };

  // あつさと ひやけは べつ
  F['hyb-heat-vs-uv'] = {
    alt: 'ひなたで あついと かんじるのは せきがいせんの はたらき。ひやけは かんじる ことの できない しがいせんの はたらき。べつの ひかりの しわざ',
    box: '0 0 320 180',
    svg: `${panel(8, 8, 148, 164)}${panel(164, 8, 148, 164)}
      ${T(82, 30, 'あつい！', 'tx')}${T(238, 30, 'ひやけ', 'tx')}
      ${A('M40 52L70 90', '#e09d62', 3.2)}${A('M60 48L86 88', '#e09d62', 3.2)}
      ${thermo(112, 120, 0.8)}
      ${T(82, 150, 'せきがいせん', 'tx-s')}${T(82, 164, 'からだで かんじる', 'tx-s')}
      ${uvRay(200, 50, 222, 90)}${uvRay(222, 46, 244, 86)}
      ${skinCut(196, 96, 84, 14, 14)}<rect x="196" y="96" width="84" height="6" style="fill:#e7a08e" opacity="0.8"/>
      ${T(238, 150, 'しがいせん', 'tx-s')}${T(238, 164, 'かんじない', 'tx-s')}`
  };

  // すずしい ひも くもりの ひも
  F['hyb-cool-day'] = {
    alt: 'すずしい ひでも くもりの ひでも、しがいせんは とどく。しがいせんは きおんとは かんけいが ない。くもりの ひでも かいせいの やく 6わり',
    box: '0 0 320 180',
    svg: `${panel(8, 8, 148, 164)}${panel(164, 8, 148, 164)}
      ${T(82, 30, 'すずしい ひ', 'tx')}${T(238, 30, 'くもりの ひ', 'tx')}
      ${sunIcon(56, 64, 12)}${thermo(118, 96, 0.2, '#6a98bd')}
      ${uvRay(64, 80, 82, 118)}
      ${T(82, 150, 'きおんと かんけい なし', 'tx-s')}
      ${sunIcon(232, 56, 11)}${cloudIcon(238, 70, 1.1)}
      ${uvRay(232, 82, 232, 120)}${uvRay(256, 82, 262, 118)}
      ${T(238, 140, 'かいせいの', 'tx-s')}${T(238, 156, 'やく 6わり', 'tx-s')}`
  };

  // やけどの なかま
  F['hyb-burn'] = {
    alt: 'ひやけは やけどの なかま。1どは ひふが あかく なるだけ。2どは みずぶくれが できる。あかい ひやけは あたって すうじかん あとから でて くる',
    box: '0 0 320 176',
    svg: `${panel(8, 8, 148, 136)}${panel(164, 8, 148, 136)}
      ${T(82, 30, '1ど：あかく なる', 'tx')}${T(238, 30, '2ど：みずぶくれ', 'tx')}
      ${skinCut(24, 60, 116, 30, 40)}<rect x="24" y="60" width="116" height="10" style="fill:#e7a08e"/>
      ${skinCut(180, 60, 116, 30, 40)}<rect x="180" y="60" width="116" height="10" style="fill:#e7a08e"/>
      ${shape('M216 62Q238 30 260 62Z', '#e6f0f3')}
      ${T(160, 166, 'あたって すうじかん あとから でる', 'tx-s')}`
  };

  // サンバーン さいぼう
  F['hyb-sunburn-cell'] = {
    alt: 'UV-B を あびた ひょうひの さいぼうの なかには、じぶんから しんで いく ものが ある。サンバーン さいぼうと いう。24じかん あとごろに いちばん おおい。きずの おおきい さいぼうが きえるのは、ひふの がんを ふせぐ まもり',
    box: '0 0 320 180',
    svg: `${skinCut(16, 50, 288, 70, 20)}
      ${uvRay(60, 10, 80, 50)}${uvRay(180, 10, 196, 50)}
      ${cell(60, 74)}${cell(100, 74)}${cell(180, 74)}${cell(220, 74)}${cell(260, 74)}
      ${cell(80, 100)}${cell(120, 100)}${cell(240, 100)}
      <g opacity="0.45">${cell(140, 74)}</g>${no(140, 74, 7)}
      <g opacity="0.45">${cell(200, 100)}</g>${no(200, 100, 7)}
      ${T(160, 158, 'きずの おおきい さいぼうは じぶんで きえる', 'tx-s')}
      ${T(160, 174, '24じかん あとごろに いちばん おおい', 'tx-s')}`
  };

  // かわが むける
  F['hyb-peel'] = {
    alt: 'なんにちか すると、からだは いたんだ ひふの いちばん うえの そうを むいて なおす。ひやけした ところの かわが むける',
    box: '0 0 320 166',
    svg: `${skinCut(20, 70, 280, 40, 30)}
      ${shape('M150 70Q190 40 230 30Q250 40 250 52Q210 58 182 72Z', '#f3c9b4')}
      ${shape('M20 64H150L182 72H20Z', '#f3c9b4')}
      ${A('M240 70L270 54', C.arrow, 1.8)}
      ${T(90, 50, 'いたんだ いちばん うえ', 'tx-s')}${T(230, 98, 'したから あたらしい ひふ', 'tx-s')}
      ${T(160, 158, 'なんにちか あとに むける', 'tx')}`
  };

  // UVインデックスの ひょう
  const uviCol = ['#2e8a63', '#e5b844', '#e09d62', '#c9634e', '#8f83bf'];
  F['hyb-uvi'] = {
    alt: 'UVインデックスの めやす。1から2は よわい、3から5は ちゅうていど、6から7は つよい、8から10は ひじょうに つよい、11いじょうは きょくたんに つよい。3いじょうで しがいせんを ふせぐ くふうを する',
    box: '0 0 320 206',
    svg: `<g transform="translate(0 16)">${[['1〜2', 'よわい'], ['3〜5', 'ちゅうていど'], ['6〜7', 'つよい'], ['8〜10', 'ひじょうに'], ['11〜', 'きょくたん']].map((b, i) => `
        <rect x="${14 + i * 59}" y="${120 - i * 18}" width="54" height="${30 + i * 18}" rx="4" style="fill:${uviCol[i]}"/>
        ${T(41 + i * 59, 140, b[0], 'tx-k')}${T(41 + i * 59, 166, b[1], 'tx-s')}`).join('')}
      </g>${dash('M70 50V196')}${T(78, 50, '3から：かげ・ぼうし・ながそで', 'tx-s', 'start')}
      ${T(14, 24, 'しがいせんの つよさの すうじ', 'tx', 'start')}`
  };

  // たかさ
  F['hyb-altitude'] = {
    alt: 'たかさが 1000メートル あがる ごとに、しがいせんの りょうは 10から12％ ふえる。やまの うえでは しがいせんが つよい',
    box: '0 0 320 190',
    svg: `${shape('M10 180L120 50L170 110L210 70L310 180Z', '#b7c9a8')}
      ${shape('M104 70L120 50L136 70L128 66L120 72L112 66Z', '#ffffff')}
      ${sunIcon(270, 34, 12)}
      ${uvRay(250, 46, 140, 60, C.uvD)}${uvRay(250, 56, 80, 160)}
      ${kid(124, 66, 0.35)}${kid(40, 178, 0.35)}
      ${T(160, 30, '1000m ごとに +10〜12％', 'tx')}
      ${T(14, 60, 'うえ：つよい', 'tx-s', 'start')}${T(54, 178, 'ふもと', 'tx-s', 'start')}`
  };

  // みなみほど つよい
  F['hyb-latitude'] = {
    alt: 'にほんでは みなみに いくほど しがいせんが つよい。1ねんかんの しがいせんの りょうは、おきなわと ほっかいどうで 2ばいほど ちがう',
    box: '0 0 320 200',
    svg: `${shape('M232 24Q262 18 270 40Q262 60 240 56Q224 46 232 24Z', '#cfe0c4')}
      ${shape('M200 76Q222 70 226 90Q214 130 172 150Q150 154 140 142Q170 120 200 76Z', '#cfe0c4')}
      ${shape('M80 178Q86 172 92 178Q88 186 80 178Z', '#cfe0c4')}
      ${T(250, 14, 'ほっかいどう', 'tx-s')}${T(96, 196, 'おきなわ', 'tx-s', 'start')}
      <rect x="20" y="40" width="20" height="40" rx="3" style="fill:${C.uv}"/>${T(30, 96, '1', 'tx')}
      <rect x="54" y="0" width="20" height="80" rx="3" style="fill:${C.uvD}"/>${T(64, 96, '2', 'tx')}
      ${T(46, 116, 'しがいせんの りょう', 'tx-s')}${T(46, 130, '（きた：みなみ）', 'tx-s')}`
  };

  // ガラスと UV-B
  F['hyb-glass-uvb'] = {
    alt: 'たてものの まどガラスも くるまの ガラスも、UV-B の だいぶぶんを さえぎる。あかい ひやけの おもな もとは UV-B',
    box: '0 0 320 160',
    svg: `${sunIcon(36, 40, 12)}
      <rect x="150" y="16" width="12" height="130" style="fill:${C.sky}" opacity="0.8"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="150" y="16" width="12" height="130"/>
      ${T(156, 158, 'ガラス', 'tx-s')}
      ${uvRay(60, 50, 146, 60, C.uvD)}${no(176, 62, 9)}
      ${T(96, 44, 'UV-B', 'tx-s')}${T(240, 66, 'ほとんど とおらない', 'tx-s')}
      ${uvRay(60, 90, 290, 110)}${T(96, 122, 'UV-A', 'tx-s')}${T(240, 130, 'とおる（つぎの え）', 'tx-s')}`
  };

  // くるまの ガラスと UV-A
  F['hyb-car'] = {
    alt: 'くるまの まえの あわせガラスは UV-A を やく 98％ さえぎる。よこの まどの きょうかガラスは、UV-A を さいだい 79％ほど とおすと いう みつもりも ある。たてものの ふつうの ガラスは UV-A を やく 70％ とおす',
    box: '0 0 320 226',
    svg: `<g transform="translate(0 30)">${shape('M30 130Q40 96 90 86L130 56H220L262 90Q296 98 298 130V146H30Z', '#e3e6ea')}
      ${shape('M138 64L118 88H170V64Z', C.sky)}${shape('M180 64V88H244L218 64Z', C.sky)}
      <circle cx="90" cy="148" r="16" class="coal"/><circle cx="244" cy="148" r="16" class="coal"/>
      ${dash('M240 80L260 40')}${dash('M150 80L110 -10')}</g>${T(310, 56, 'まえ：あわせガラス', 'tx-s', 'end')}${T(310, 70, 'UV-A を やく 98％ カット', 'tx-s', 'end')}
      ${T(20, 22, 'よこ：きょうかガラス', 'tx-s', 'start')}${T(20, 36, 'UV-A を さいだい 79％ とおす', 'tx-s', 'start')}
      ${T(160, 216, 'たてものの ふつうの ガラス：UV-A を やく 70％ とおす', 'tx-s')}`
  };

  // ゆきめ
  F['hyb-eye'] = {
    alt: 'ゆきの うえでは、しがいせんが はねかえって めにも はいる。めの ひょうめんの かくまくに えんしょうが おきる「ゆきめ」。ゆきは しがいせんを 80％ほど はねかえす',
    box: '0 0 320 180',
    svg: `<rect x="10" y="130" width="300" height="40" rx="6" style="fill:#ffffff"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="10" y="130" width="300" height="40" rx="6"/>
      ${sunIcon(40, 36, 12)}${uvRay(56, 48, 150, 128)}${uvRay(160, 130, 214, 76, C.uvD)}
      ${T(150, 160, 'ゆき：80％ほど はねかえす', 'tx-s')}
      <ellipse cx="250" cy="66" rx="36" ry="22" style="fill:#ffffff"/><ellipse class="ln thin" vector-effect="non-scaling-stroke" cx="250" cy="66" rx="36" ry="22"/>
      <circle cx="250" cy="66" r="14" style="fill:#6b4a32"/><circle cx="250" cy="66" r="6" class="coal"/>
      <path d="M236 58Q250 48 264 58" style="fill:none;stroke:#c9634e;stroke-width:3;stroke-linecap:round"/>
      ${T(250, 112, 'かくまくに えんしょう', 'tx-s')}`
  };

  // あかちゃん
  F['hyb-baby'] = {
    alt: 'あかちゃんの ひふは おとなより うすく、しがいせんの えいきょうを うけやすい。つよい ひかりを ながい じかん あびせない',
    box: '0 0 320 160',
    svg: `${T(82, 26, 'おとなの ひふ', 'tx')}${T(238, 26, 'あかちゃんの ひふ', 'tx')}
      ${skinCut(24, 44, 116, 40, 50)}${skinCut(180, 44, 116, 20, 50)}
      ${dash('M144 44V84')}${T(146, 68, 'あつい', 'tx-s', 'start')}
      ${dash('M300 44V64')}${T(298, 100, 'うすい', 'tx-s', 'end')}
      ${T(160, 146, 'つよい ひかりを ながく あびせない', 'tx-s')}`
  };

  // みてみよう
  F['hyb-look'] = {
    alt: 'てんきよほうで きょうの UVインデックスを みる。はれの ひと くもりの ひの すうじを、よそうしてから くらべる。くもりでも 3を こえる ひは ある？ たいようを みない。ひなたで ながく ためさない',
    box: '0 0 320 210',
    svg: `${panel(20, 14, 280, 130, '#ffffff', 0.9)}
      ${T(160, 36, 'てんきよほう：UVインデックス', 'tx')}
      ${sunIcon(80, 76, 12)}${T(80, 122, 'はれ：？', 'tx')}
      ${cloudIcon(230, 80, 1)}${T(230, 122, 'くもり：？', 'tx')}
      ${T(160, 166, 'よそう してから くらべよう', 'tx')}
      ${no(30, 194, 8)}${T(44, 198, 'たいようを みない', 'tx-s', 'start')}
      ${no(170, 194, 8)}${T(184, 198, 'ひなたで ためさない', 'tx-s', 'start')}`
  };
})();
