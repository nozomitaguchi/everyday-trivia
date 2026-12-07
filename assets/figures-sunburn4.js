// ひやけ（ことば）：ひやけの 3つの いみ → ひでり → はだ → いろあせ → ゆきやけ → こむぎいろ → しがいせん・せきがいせん → ウルトラ → サンバーン → タン → みてみよう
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

  const card = (x, y, w, h, fill, l1, l2, l3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>
      ${T(x + w / 2, y + 22, l1, 'tx-k')}${l2 ? T(x + w / 2, y + 42, l2, 'tx-k') : ''}${l3 ? T(x + w / 2, y + 60, l3, 'tx-k') : ''}`;
  const field = (x, y, w, dry = 0) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="4" style="fill:${dry ? '#d9c39a' : '#9cc0d6'}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="30" rx="4"/>
      ${dry ? `<path d="M${x + 10} ${y + 8}l10 8l-6 10M${x + w / 2} ${y + 4}l-8 12l10 10M${x + w - 20} ${y + 6}l8 10l-4 12" style="fill:none;stroke:#8a6a48;stroke-width:1.4"/>` : ''}`;
  const curtain = (x, y, faded) => `<rect x="${x}" y="${y}" width="60" height="100" style="fill:${faded ? '#a9c3d6' : '#4f7fa8'}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="60" height="100"/>
      <path d="M${x + 15} ${y}V${y + 100}M${x + 30} ${y}V${y + 100}M${x + 45} ${y}V${y + 100}" style="stroke:#33322e;stroke-width:0.6" opacity="0.3"/>`;

  // いちばん上：3つの いみ
  F['sunburn-words'] = {
    alt: '「ひやけ」には 3つの いみが ある。ひでりで たんぼの みずが かれる こと、はだが くろく なる こと、カーテンなどの いろが あせる こと',
    box: '0 0 320 170',
    svg: `${T(160, 24, 'ひやけ', 'tx-b')}${sunIcon(160, 58, 12)}
      ${A('M140 70L70 98', C.arrow, 1.8)}${A('M160 78L160 98', C.arrow, 1.8)}${A('M180 70L250 98', C.arrow, 1.8)}
      ${field(26, 110, 80, 1)}${T(66, 160, 'みずが かれる', 'tx-s')}
      ${shape('M134 140V112H186V140Z', C.tan)}${T(160, 160, 'はだが くろく', 'tx-s')}
      <rect x="224" y="106" width="22" height="40" style="fill:#a9c3d6"/><rect x="246" y="106" width="22" height="40" style="fill:#4f7fa8"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="224" y="106" width="44" height="40"/>
      ${T(246, 160, 'いろが あせる', 'tx-s')}`
  };

  F['hyw-three'] = {
    alt: 'にほんこくごだいじてんの「ひやけ」の 3つの いみと ふるい れい。①ひでりで みずが かれる（1499ねん）②はだが くろく なる（1590ねん）③いろが あせる（1911ねん）',
    box: '0 0 320 150',
    svg: `${card(8, 20, 96, 96, '#d9c39a', '① ひでり', 'みずが かれる', '1499ねん')}
      ${card(112, 20, 96, 96, '#c99a72', '② はだ', 'くろく なる', '1590ねん')}
      ${card(216, 20, 96, 96, '#a9c3d6', '③ いろ', 'あせる', '1911ねん')}
      ${A('M10 142L310 142', C.arrow, 1.6)}${T(160, 134, 'ふるい れいの じゅん', 'tx-s')}`
  };

  F['hyw-drought'] = {
    alt: 'いちばん ふるい れいは、1499ねんの くしゅう『ちくばきょうぎんしゅう』の「みずなすびさへ ひやけするなり」。ひでりで いけや たんぼの みずが かれる いみ',
    box: '0 0 320 170',
    svg: `${sunIcon(60, 40, 16)}
      ${field(110, 50, 180, 1)}${T(200, 100, 'ひでりで たんぼが からから', 'tx-s')}
      ${T(160, 136, '「みずなすびさへ ひやけするなり」', 'tx')}${T(160, 158, '1499ねん『ちくばきょうぎんしゅう』', 'tx-s')}`
  };

  F['hyw-skin'] = {
    alt: '1590ねんの『さごろもしたひも』は「ゆきやけ」を せつめいして「ぞくに ひやけと いう こころ なるべし」と かいた。はだの ひやけは、ゆきやけの いいかえとして きろくに でて くる',
    box: '0 0 320 160',
    svg: `${card(20, 30, 120, 60, '#ffffff', 'ゆきやけ')}
      ${A('M146 60L174 60', C.arrow, 2)}
      ${card(180, 30, 120, 60, C.tan, 'ひやけ')}
      ${T(160, 120, '「ぞくに ひやけと いう こころ」', 'tx')}${T(160, 142, '1590ねん『さごろもしたひも』', 'tx-s')}`
  };

  F['hyw-fade'] = {
    alt: 'ひに あたって いろが あせる ことも「ひやけ」。1911ねんの とくだ しゅうせいの しょうせつ『かび』に、きものの かたの あたりが「もう ひやけの した」と ある。いまも カーテンや ほんの せの いろが かわる ことを いう',
    box: '0 0 320 170',
    svg: `${sunIcon(40, 36, 12)}${A('M58 50L96 70', '#e5b844', 2.4)}
      ${curtain(100, 30, 1)}${curtain(180, 30, 0)}
      ${T(130, 150, 'ひの あたる おもて', 'tx-s')}${T(210, 150, 'うら', 'tx-s')}
      ${T(270, 70, '1911ねん', 'tx-s')}${T(270, 86, '『かび』', 'tx-s')}`
  };

  F['hyw-snow'] = {
    alt: '「ゆきやけ」は、へいあん じだいの『さごろも ものがたり』では さむさで できる しもやけの こと。1929ねんの こばやし たきじの しょうせつでは、ゆきに はねかえった しがいせんで はだが くろく なる こと',
    box: '0 0 320 170',
    svg: `${panel(8, 8, 148, 154)}${panel(164, 8, 148, 154)}
      ${T(82, 30, 'へいあん じだい', 'tx')}${T(238, 30, '1929ねん', 'tx')}
      ${shape('M50 120Q48 80 70 74H96Q112 80 110 120Z', '#f2c9c4')}
      <circle cx="70" cy="96" r="6" style="fill:#c9634e" opacity="0.6"/><circle cx="92" cy="104" r="5" style="fill:#c9634e" opacity="0.6"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="${30 + i * 30}" cy="${54 + (i % 2) * 8}" r="3" style="fill:#ffffff"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${30 + i * 30}" cy="${54 + (i % 2) * 8}" r="3"/>`).join('')}
      ${T(82, 144, 'さむさで しもやけ', 'tx-s')}
      <rect x="180" y="110" width="116" height="16" rx="4" style="fill:#ffffff"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="180" y="110" width="116" height="16" rx="4"/>
      ${uvRay(200, 50, 220, 108)}${uvRay(222, 110, 250, 70, C.uvD)}
      <circle cx="268" cy="62" r="12" style="fill:${C.tan}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="268" cy="62" r="12"/>
      ${T(238, 144, 'ゆきの てりかえしで', 'tx-s')}${T(238, 158, 'くろく なる', 'tx-s')}`
  };

  F['hyw-komugi'] = {
    alt: '「こむぎいろ」は こむぎの つぶのような、つやの ある うすい ちゃいろ。とくに けんこうそうに ひやけした はだの いろに いう。1926ねんの しょうせつには、こむぎいろの かおを おしろいで かくしたい と いう せりふが ある',
    box: '0 0 320 170',
    svg: `${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${40 + i * 16}" cy="${70 + (i % 2) * 10}" rx="7" ry="11" style="fill:#d8a868"/><ellipse class="ln thin" vector-effect="non-scaling-stroke" cx="${40 + i * 16}" cy="${70 + (i % 2) * 10}" rx="7" ry="11"/>`).join('')}
      ${T(72, 116, 'こむぎの つぶ', 'tx-s')}
      ${A('M126 76L160 76', C.arrow, 2)}
      <circle cx="210" cy="76" r="30" style="fill:#d8a868"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="210" cy="76" r="30"/>
      <circle cx="200" cy="74" r="2" class="coal"/><circle cx="220" cy="74" r="2" class="coal"/>
      ${T(210, 126, 'こむぎいろの はだ', 'tx-s')}
      ${T(160, 156, '1926ねん：おしろいで かくしたい？', 'tx')}`
  };

  F['hyw-shigaisen'] = {
    alt: '「しがいせん」は えいごの ultraviolet rays を やくした ことば。めいじには「かがくせん」「せいみせん」、たいしょうには「きんがいせん」とも よばれ、しょうわの はじめごろに「しがいせん」に おちついた',
    box: '0 0 320 160',
    svg: `${card(8, 30, 96, 60, '#e9e4f4', 'めいじ', 'かがくせん')}
      ${card(112, 30, 96, 60, '#d6cdea', 'たいしょう', 'きんがいせん')}
      ${card(216, 30, 96, 60, '#8f83bf', 'しょうわ', 'しがいせん')}
      ${A('M104 60L112 60', C.arrow, 1.4)}${A('M208 60L216 60', C.arrow, 1.4)}
      ${T(160, 124, 'しがい＝むらさきの そと', 'tx')}${T(160, 146, 'えいごの やくご', 'tx-s')}`
  };

  F['hyw-sekigaisen'] = {
    alt: '「せきがいせん」は えいごの infrared rays の やくご。1893ねんの れいが ある。めいじの なかごろまでは「ねっせん」と よばれて いた',
    box: '0 0 320 150',
    svg: `${card(30, 30, 110, 60, '#f6e3d3', 'めいじ なかごろ', 'ねっせん')}
      ${A('M146 60L174 60', C.arrow, 2)}
      ${card(180, 30, 110, 60, '#e09d62', '1893ねんの れい', 'せきがいせん')}
      ${T(160, 126, 'せきがい＝あかの そと', 'tx')}`
  };

  F['hyw-ultra'] = {
    alt: 'えいごの ultraviolet は 1840ねんからの ことばで、めに みえる ひかりの むらさきの はしを こえた と いう いみ。ultra は ラテンごの「こえて」',
    box: '0 0 320 150',
    svg: `${T(160, 30, 'ウルトラ ＋ バイオレット', 'tx-b')}
      ${T(90, 56, 'こえて', 'tx-s')}${T(220, 56, 'むらさき', 'tx-s')}
      <rect x="140" y="76" width="160" height="26" style="fill:#7a5aa8"/>${T(220, 94, 'むらさき', 'tx-w')}
      ${A('M140 89L30 89', C.uv, 2.4)}${T(80, 120, 'むらさきの はしを こえた', 'tx-s')}
      ${T(160, 142, '1840ねんからの ことば', 'tx-s')}`
  };

  F['hyw-sunburn'] = {
    alt: 'えいごの sunburn は sun（たいよう）と burn（やく、こがす）。1520ねんだいから「たいようで ひふを こがす」いみで つかわれて いる',
    box: '0 0 320 140',
    svg: `${card(20, 30, 110, 60, '#e5b844', 'サン', 'たいよう')}
      ${T(150, 66, '＋', 'tx-b')}
      ${card(170, 30, 130, 60, '#c9634e', 'バーン', 'やく・こがす')}
      ${T(160, 122, '1520ねんだいから', 'tx-s')}`
  };

  F['hyw-tan'] = {
    alt: 'えいごの tan は、どうぶつの かわを かわに かえる「なめし」の こと。もとは くだいた カシの きの かわ（tannum）。カシの かわは かわなめしに つかわれた。はだを ちゃいろに する いみは 1520ねんだいから',
    box: '0 0 320 170',
    svg: `${shape('M30 90Q30 40 60 30Q90 40 90 90Z', '#2e8a63')}<rect x="54" y="88" width="12" height="40" style="fill:#8a6a48"/>
      ${T(60, 146, 'カシの き', 'tx-s')}
      ${A('M96 80L126 80', C.arrow, 1.8)}
      ${[0, 1, 2, 3].map(i => `<path d="M${136 + i * 10} ${70 + (i % 2) * 8}l8 -4l2 8z" style="fill:#8a6a48"/>`).join('')}
      ${T(154, 108, 'くだいた かわ', 'tx-s')}
      ${A('M180 80L210 80', C.arrow, 1.8)}
      ${shape('M220 54Q250 46 290 54Q296 80 290 106Q250 114 220 106Q214 80 220 54Z', '#b0835a')}
      ${T(255, 84, 'かわ', 'tx-k')}${T(255, 132, 'なめした かわ＝タン', 'tx-s')}
      ${T(160, 162, 'はだを ちゃいろに：1520ねんだいから', 'tx-s')}`
  };

  F['hyw-look'] = {
    alt: 'いえの なかで「ひやけ」を さがす。まどぎわの カーテンの おもてと うら、ほんだなの ほんの せと、ほんと ほんの あいだに かくれて いた ところ。いろが ちがうかな？ みるだけに して、たかい ところの ほんを とりださない',
    box: '0 0 320 200',
    svg: `${curtain(20, 20, 1)}<rect x="80" y="20" width="30" height="100" style="fill:#4f7fa8"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="80" y="20" width="30" height="100"/>
      ${T(50, 138, 'おもて', 'tx-s')}${T(95, 138, 'うら', 'tx-s')}
      ${[0, 1, 2, 3].map(i => `<rect x="${170 + i * 30}" y="40" width="26" height="80" rx="2" style="fill:${i === 1 ? '#c9634e' : '#e9b9a8'}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${170 + i * 30}" y="40" width="26" height="80" rx="2"/>`).join('')}
      ${T(230, 138, 'ほんの せ', 'tx-s')}${dash('M213 40L230 26')}${T(312, 22, 'かくれて いた ほん', 'tx-s', 'end')}
      ${T(160, 164, 'いろが ちがう？ よそう してから', 'tx')}
      ${no(60, 188, 8)}${T(74, 192, 'たかい ところの ほんは とりださない', 'tx-s', 'start')}`
  };
})();
