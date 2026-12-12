// セミのれきし（ピルグリム、カルム、バネカー、ファーブルの大砲、芭蕉の蝉、学名、加藤正世）と、セミのことば（せみ・せび、蟬、うつせみ、鳴き声の名前、季語、cicada）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const ln = (d, cls = 'ln thin') => `<path class="${cls}" d="${d}"/>`;
  const C = { body: '#3d3a30', belly: '#6b5f45', wing: '#e6f0f3', vein: '#5f6b66', brownw: '#a07a52', bark: '#9a7652', bark2: '#7d5d3f', soil: '#b08c62', soil2: '#8f6d48', root: '#d9bf8f', leaf: '#5e9b6e', sky: '#cde2e8', night: '#3b4a6b', air: '#dceef4', muscle: '#d07a68', sap: '#6a98bd' };
  const fill = c => `style="fill:${c}"`;

  // a cicada seen from the side, facing left; (x, y) = middle of the body. wing: 'clear' or 'brown'
  const cicada = (x, y, s = 1, flip = false, wing = 'clear') => {
    const wf = wing === 'brown' ? `fill:${C.brownw};fill-opacity:.92` : `fill:${C.wing};fill-opacity:.85`;
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <path d="M-14 8l-6 12M-6 9l-2 13M2 9l6 12" style="fill:none;stroke:${C.body};stroke-width:1.6;stroke-linecap:round"/>
      <ellipse cx="14" cy="2" rx="22" ry="9" ${fill(C.body)}/>
      <path d="M2 -5v14M10 -6v16M18 -6v16M26 -4v12" style="stroke:${C.belly};stroke-width:1.2"/>
      <ellipse cx="-12" cy="-1" rx="12" ry="11" ${fill(C.body)}/>
      <path d="M-30 -4c-4 4-4 10 2 12l4-2" ${fill(C.body)}/>
      <ellipse cx="-27" cy="1" rx="7" ry="8" ${fill(C.body)}/>
      <circle cx="-29" cy="-4" r="3.6" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1"/>
      <path d="M-26 8l10 7" style="stroke:${C.body};stroke-width:2;stroke-linecap:round"/>
      <path d="M-14 -10C10 -24 50 -20 62 -6C46 2 14 2 -12 -3Z" style="${wf};stroke:${C.vein};stroke-width:1.1"/>
      <path d="M-8 -8C14 -14 38 -14 56 -7M6 -12l4 8M24 -15l2 10M40 -14l0 9" style="fill:none;stroke:${C.vein};stroke-width:.8"/>
    </g>`;
  };
  // a cicada on a trunk seen from above, head up; (x, y) = middle
  const cicadaTop = (x, y, s = 1, wing = 'clear') => {
    const wf = wing === 'brown' ? `fill:${C.brownw};fill-opacity:.92` : `fill:${C.wing};fill-opacity:.85`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="8" rx="9" ry="20" ${fill(C.body)}/>
      <path d="M-2 -10C-16 0 -18 30 -9 46C-4 38 -2 18 -1 -6Z" style="${wf};stroke:${C.vein};stroke-width:1"/>
      <path d="M2 -10C16 0 18 30 9 46C4 38 2 18 1 -6Z" style="${wf};stroke:${C.vein};stroke-width:1"/>
      <ellipse cx="0" cy="-14" rx="11" ry="9" ${fill(C.body)}/>
      <ellipse cx="0" cy="-25" rx="12" ry="5" ${fill(C.body)}/>
      <circle cx="-12" cy="-25" r="4" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1"/><circle cx="12" cy="-25" r="4" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1"/>
      <path d="M-8 -12l-12 -6M8 -12l12 -6M-8 -4l-13 4M8 -4l13 4" style="stroke:${C.body};stroke-width:1.6;stroke-linecap:round"/>
    </g>`;
  };
  // a cicada larva (nymph), side view facing left; (x, y) = middle
  const larva = (x, y, s = 1, flip = false, c = '#a8794a') => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <path d="M-10 8l-8 8M-2 9l-3 10M6 9l5 9" style="fill:none;stroke:#6e4c2c;stroke-width:2;stroke-linecap:round"/>
      <path d="M-8 9l-12 2l-4 -4" style="fill:none;stroke:#6e4c2c;stroke-width:2.6;stroke-linecap:round"/>
      <ellipse cx="10" cy="2" rx="16" ry="9" ${fill(c)}/>
      <path d="M4 -6v15M11 -7v17M18 -5v14" style="stroke:#7a5532;stroke-width:1"/>
      <ellipse cx="-8" cy="0" rx="11" ry="9" ${fill(c)}/>
      <ellipse cx="-20" cy="2" rx="6" ry="7" ${fill(c)}/>
      <circle cx="-21" cy="-1" r="2.2" style="fill:#3d2b1a"/>
    </g>`;
  const note = (x, y, s = 1, c = '#e09d62') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="5" ry="4" transform="rotate(-20)" style="fill:${c}"/><path d="M4 -1v-16l7 4" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/></g>`;
  const waves = (x, y, n = 3, dir = 1, c = '#e09d62') => Array.from({ length: n }, (_, i) => {
    const r = 8 + i * 7;
    return `<path d="M${x + dir * r * 0.5} ${y - r}q${dir * r * 0.9} ${r} 0 ${2 * r}" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/>`;
  }).join('');
  const trunk = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${fill(C.bark)}/><path d="M${x + w * 0.3} ${y + 8}v${h * 0.3}M${x + w * 0.7} ${y + h * 0.4}v${h * 0.35}M${x + w * 0.5} ${y + h * 0.15}v${h * 0.2}" style="stroke:${C.bark2};stroke-width:2;stroke-linecap:round"/>`;
  const crown = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" ${fill(C.leaf)}/><circle cx="${x - r * 0.7}" cy="${y + r * 0.3}" r="${r * 0.7}" ${fill(C.leaf)}/><circle cx="${x + r * 0.7}" cy="${y + r * 0.3}" r="${r * 0.7}" ${fill(C.leaf)}/>`;
  const sun = (x, y, r = 11) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `<path d="M${(x + c * (r + 3)).toFixed(1)} ${(y + s * (r + 3)).toFixed(1)}L${(x + c * (r + 8)).toFixed(1)} ${(y + s * (r + 8)).toFixed(1)}" style="stroke:#e5b844;stroke-width:2;stroke-linecap:round"/>`; }).join('')}`;
  const moon = (x, y, r = 10) => `<path d="M${x} ${y - r}a${r} ${r} 0 1 0 ${r * 0.9} ${r * 1.4}a${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.9} ${-r * 1.4}Z" style="fill:#f0e2b0"/>`;
  const kid = (x, y, s = 1, shirt = 'yellow', hair = 'short') => `<g transform="translate(${x} ${y}) scale(${s})">
    ${hair === 'pony' ? `<path d="M12 -70c10 2 12 12 8 20" style="fill:none;stroke:#3a2e24;stroke-width:5;stroke-linecap:round"/>` : ''}
    <circle class="pale" cx="0" cy="-62" r="16"/><path d="M-16 -64c2 -14 30 -14 32 0c-6 -6 -24 -8 -32 0Z" style="fill:#3a2e24"/><circle class="ln thin" cx="0" cy="-62" r="16"/>
    <path class="ln thin" d="M-6 -60h1M5 -60h1M-4 -54c3 2 5 2 8 0"/>
    <path class="${shirt}" d="M-18 -44h36l6 44h-48Z"/><path class="ln thin" d="M-18 -44h36l6 44h-48Z"/></g>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r / 2} ${y}l${r / 3} ${r / 3}l${r / 1.6} ${-r / 1.6}" style="fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round"/>`;
  const no = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l${-r / 1.2} ${r / 1.2}" style="stroke:#fff;stroke-width:2.4;stroke-linecap:round"/>`;
  const ground = (y, w = 320, h = 60) => `<rect x="0" y="${y}" width="${w}" height="${h}" ${fill(C.soil)}/>${[30, 90, 150, 210, 270].map((gx, i) => `<circle cx="${gx}" cy="${y + 14 + (i % 2) * 22}" r="2.2" ${fill(C.soil2)}/>`).join('')}`;

  const person = (x, y, s = 1, coat = 'blue', hat = '') => `<g transform="translate(${x} ${y}) scale(${s})">
    ${hat === 'tall' ? `<rect x="-12" y="-96" width="24" height="20" style="fill:#33322e"/><rect x="-18" y="-78" width="36" height="4" style="fill:#33322e"/>` : ''}
    ${hat === 'wide' ? `<ellipse cx="0" cy="-74" rx="24" ry="5" style="fill:#5c4630"/><rect x="-12" y="-90" width="24" height="16" rx="6" style="fill:#5c4630"/>` : ''}
    <circle class="pale" cx="0" cy="-60" r="14"/><circle class="ln thin" cx="0" cy="-60" r="14"/>
    <path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -54c3 2 5 2 8 0"/>
    <path class="${coat}" d="M-16 -44h32l6 44h-44Z"/><path class="ln thin" d="M-16 -44h32l6 44h-44Z"/></g>`;
  const book = (x, y, w = 46, h = 34, c = 'pale') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="${c}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="ln thin" d="M${x + w / 2} ${y}v${h}"/>${[8, 16, 24].map(d => `<path d="M${x + 5} ${y + d}h${w / 2 - 9}M${x + w / 2 + 4} ${y + d}h${w / 2 - 9}" style="stroke:#8a8676;stroke-width:1"/>`).join('')}`;
  const cannon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0L-6 -34H6L10 0Z" style="fill:#5b5a52"/><rect x="-16" y="0" width="32" height="8" rx="2" style="fill:#7d5d3f"/><ellipse cx="0" cy="-34" rx="6" ry="2.4" style="fill:#33322e"/></g>`;
  const bang = (x, y, r = 22) => `<path d="${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, rr = i % 2 ? r * 0.55 : r; return `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; }).join('')}Z" class="yellow"/>`;
  const plane = (x, y, s = 1) => `${crown(x, y, 30 * s)}${trunk(x - 7 * s, y + 10 * s, 14 * s, 70 * s)}`;
  const card = (x, y, w, h, c = 'pale') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${c}"/>`;

  // ---------- れきし：いちばん上 ----------
  F['cicada-history'] = {
    alt: 'むかしの ひとは つちの なかの ようちゅうを みられず、セミは なぞの おおい むしだった。いまは きろくと じっけんで、すこしずつ わかって きた',
    box: '0 0 320 200',
    svg: `${trunk(130, 0, 60, 150)}${ground(150, 320, 50)}
      ${cicadaTop(160, 60, 0.8)}
      ${larva(160, 178, 0.7, false, '#e6cfa0')}
      ${T(196, 184, '？', 'tx-b')}
      ${book(28, 40)}${T(51, 96, 'きろく', 'tx')}
      ${person(270, 140, 0.8, 'green')}<circle cx="290" cy="80" r="12" style="fill:none;stroke:#5b5a52;stroke-width:3"/><path d="M298 88l10 10" style="stroke:#5b5a52;stroke-width:4;stroke-linecap:round"/>
      ${T(270, 30, 'しらべる', 'tx')}`,
  };

  F['ch-bradford'] = {
    alt: 'プリマスの ブラッドフォードは、じめんの あなから でて くる たくさんの「おおきな ハエ」を かきとめた。もりじゅうが ひびいた',
    box: '0 0 320 200',
    svg: `${ground(150, 320, 50)}
      ${[40, 90, 150, 210].map((x, i) => `<ellipse cx="${x}" cy="156" rx="7" ry="3" style="fill:#5c4630"/>${cicada(x + 10, 120 - (i % 2) * 30, 0.42, i % 2 === 0)}`).join('')}
      ${person(280, 150, 0.85, 'gray', 'tall')}
      ${book(212, 96, 40, 28)}
      ${T(120, 30, 'もりじゅうが ひびく', 'tx')}
      ${waves(60, 70, 2, 1)}${waves(180, 60, 2, -1)}
      ${T(150, 192, 'じめんの あなから', 'tx-k')}`,
  };

  F['ch-locust'] = {
    alt: 'いっせいに でて きた セミを、イナゴの たいぐんと まちがえた。いまも えいごで「17ねん イナゴ」と よぶ ことが あるが、まちがいの なまえ',
    box: '0 0 320 180',
    svg: `${ln('M160 16V164', 'ln thin s-soft dash')}
      ${[0, 1, 2, 3, 4].map(i => cicada(40 + (i % 3) * 40, 60 + Math.floor(i / 3) * 40, 0.4)).join('')}
      ${T(80, 150, 'ほんとうは セミ', 'tx')}${ok(80, 24, 9)}
      <g transform="translate(240 80)"><ellipse cx="0" cy="0" rx="34" ry="9" style="fill:#8fbf6a"/><circle cx="-34" cy="-2" r="8" style="fill:#8fbf6a"/><path d="M-6 0C10 -30 30 -20 40 10" style="fill:none;stroke:#5d8a3e;stroke-width:3"/></g>
      ${T(240, 150, 'イナゴ と まちがえた', 'tx')}${no(240, 24, 9)}`,
  };

  F['ch-kalm'] = {
    alt: 'スウェーデンの カルムは 1749ねんに アメリカで セミの たいぐんを みて、およそ 17ねんごとに くると かき、1756ねんに はっぴょうした',
    box: '0 0 320 180',
    svg: `${person(60, 150, 0.85, 'blue', 'wide')}
      ${book(110, 60, 52, 38)}
      ${T(136, 120, '1756ねん', 'tx')}
      ${A('M176 80H200')}
      <circle cx="250" cy="80" r="44" style="fill:#fffdf8;stroke:#5b5a52;stroke-width:1.4"/>
      ${T(250, 74, 'およそ', 'tx')}${T(250, 96, '17ねんごと', 'tx')}
      ${T(60, 24, '1749ねん', 'tx-b')}`,
  };

  F['ch-banneker'] = {
    alt: 'バネカーは 1749ねん、1766ねん、1783ねんに セミの たいぐんを みて、17ねんの しゅうきに きづき、1800ねんに また でると あてた',
    box: '0 0 320 170',
    svg: `${ln('M20 90H300', 'ln')}
      ${[[40, '1749'], [110, '1766'], [180, '1783'], [256, '1800']].map(([x, y], i) => `<circle class="${i === 3 ? 'orange' : 'yellow'}" cx="${x}" cy="90" r="10"/>${T(x, 124, y + 'ねん', 'tx')}${cicada(x, 56, 0.34)}`).join('')}
      ${[[40, 110], [110, 180], [180, 256]].map(([a, b]) => `<path d="M${a + 8} 74q${(b - a) / 2 - 8} -24 ${b - a - 16} 0" style="fill:none;stroke:#e09d62;stroke-width:1.6;stroke-dasharray:4 3"/>`).join('')}
      ${T(145, 152, '17ねんごと', 'tx-b')}${T(256, 152, 'あてた', 'tx-s')}`,
  };

  F['ch-count'] = {
    alt: '1ねんに 2かい はを おとして また はを だす きで そだてると、ようちゅうは 16ねんで でて きた。きの きせつの くりかえしを かぞえて いるらしい',
    box: '0 0 320 190',
    svg: `${[0, 1].map(k => { const x = k ? 230 : 80; return `${trunk(x - 6, 50, 12, 70)}${ground(120, 0, 0)}
        ${k ? `<circle cx="${x - 16}" cy="40" r="16" ${fill(C.leaf)}/><path d="M${x + 6} 40l14 -10M${x + 6} 46l16 0M${x + 6} 52l14 10" style="stroke:#7d5d3f;stroke-width:2"/>` : `<circle cx="${x}" cy="40" r="22" ${fill(C.leaf)}/>`}`; }).join('')}
      <rect x="0" y="120" width="320" height="70" ${fill(C.soil)}/>
      ${larva(80, 150, 0.6, false, '#e6cfa0')}${larva(230, 150, 0.6, false, '#e6cfa0')}
      ${T(80, 182, 'ふつう：17ねん', 'tx-k')}${T(230, 182, '16ねんで でた', 'tx-k')}
      ${T(230, 16, '1ねんに 2かい はが かわる', 'tx-s')}
      ${T(80, 16, '1ねんに 1かい', 'tx-s')}`,
  };

  F['ch-fabre-cannon'] = {
    alt: 'ファーブルは むらの おまつりの たいほうを 2つ かりて、いえの まえの プラタナスの きの したに おいた。まどガラスが われないように まどを あけた',
    box: '0 0 320 210',
    svg: `${plane(110, 50, 1)}${plane(200, 50, 1)}
      ${cannon(110, 150, 1)}${cannon(200, 150, 1)}
      ${bang(110, 108, 18)}${bang(200, 108, 18)}
      <rect x="250" y="60" width="64" height="100" class="pale"/><rect class="ln thin" x="250" y="60" width="64" height="100"/>
      <rect x="262" y="80" width="18" height="26" style="fill:#cde2e8;stroke:#5b5a52"/><path d="M262 80l-10 6v26l10 -6" style="fill:#cde2e8;stroke:#5b5a52"/>
      ${ln('M0 158H320', 'ln')}
      ${T(282, 50, 'まどは あける', 'tx-s')}
      ${T(155, 186, 'おまつりの たいほう 2つ', 'tx')}
      ${T(155, 204, 'プラタナスの した', 'tx-s')}`,
  };

  F['ch-fabre-result'] = {
    alt: 'たいほうを うつ まえと あとで、なく セミの かず、リズム、おとの おおきさは かわらなかった。ファーブルは「とても みみが とおい」と かいた',
    box: '0 0 320 190',
    svg: `${[[80, 'うつ まえ'], [240, 'うった あと']].map(([x, t], i) => `${cicada(x, 70, 0.8)}${waves(x - 40, 66, 3, -1)}${T(x, 116, t, 'tx')}${i ? bang(x + 40, 40, 14) : ''}`).join('')}
      ${T(160, 74, '＝', 'tx-b')}
      ${T(160, 150, 'かず・リズム・おおきさ おなじ', 'tx')}
      ${T(160, 178, '「とても みみが とおい」', 'tx-s')}`,
  };

  F['ch-tymbal'] = {
    alt: '1995ねん、おなかの まく（ティンバル）が きんにくに ひかれて うちがわへ へこむと カチッと おとが でる ことが たしかめられた',
    box: '0 0 320 170',
    svg: `<ellipse cx="110" cy="86" rx="70" ry="44" ${fill(C.air)}/><ellipse cx="110" cy="86" rx="70" ry="44" style="fill:none;stroke:${C.body};stroke-width:4"/>
      <path d="M50 64q16 22 0 44" style="fill:#f0e2b0;stroke:#b8962f;stroke-width:3"/>
      <path d="M56 86H120" style="stroke:${C.muscle};stroke-width:10;stroke-linecap:round"/>${A('M150 86H128')}
      ${T(36, 30, 'まく', 'tx')}${T(110, 150, 'きんにくが ひく', 'tx-s')}
      <path d="M30 70l-12 -6M28 86h-14M30 102l-12 6" style="stroke:#e09d62;stroke-width:2.2;stroke-linecap:round"/>
      ${T(250, 76, 'カチッ', 'tx-b')}${T(250, 104, '1995ねん', 'tx')}`,
  };

  F['ch-basho'] = {
    alt: '1689ねん、まつお ばしょうは やまでらで「しずかさや いわに しみいる せみの こえ」と よんだ',
    box: '0 0 320 200',
    svg: `<path d="M0 170L60 80L110 120L170 40L240 110L320 70V200H0Z" style="fill:#b5b0a0"/>
      <path d="M150 64h40l-6 -10h-28Z" class="red"/><rect x="156" y="64" width="28" height="18" class="pale"/>
      ${person(70, 186, 0.8, 'gray')}
      ${crown(260, 120, 20)}
      ${T(200, 150, 'しずかさや', 'tx-w')}${T(200, 170, 'いわに しみいる', 'tx-w')}${T(200, 190, 'せみの こえ', 'tx-w')}
      ${T(60, 24, '1689ねん', 'tx-b')}${T(60, 44, 'やまでら', 'tx')}`,
  };

  F['ch-debate'] = {
    alt: '1927ねん、さいとう もきちは アブラゼミだと いい、こみや とよたかは ニイニイゼミだと はんろんした',
    box: '0 0 320 190',
    svg: `${person(70, 170, 0.85, 'blue')}${person(250, 170, 0.85, 'green')}
      ${card(14, 20, 120, 40)}${T(74, 46, 'アブラゼミ！', 'tx-k')}
      ${card(186, 20, 120, 40)}${T(246, 46, 'ニイニイゼミ！', 'tx-k')}
      ${T(70, 186, 'もきち', 'tx-s')}${T(250, 186, 'こみや', 'tx-s')}
      ${T(160, 110, '1927ねん', 'tx-b')}`,
  };

  F['ch-survey'] = {
    alt: '1930ねん 7がつ はじめに やまでらで セミを つかまえると、ほとんどが ニイニイゼミで、アブラゼミは ほんの わずかだった',
    box: '0 0 320 180',
    svg: `${Array.from({ length: 9 }, (_, i) => cicada(40 + (i % 5) * 46, 52 + Math.floor(i / 5) * 40, 0.4, false, 'clear')).join('')}
      ${cicada(270, 92, 0.4, false, 'brown')}
      ${T(120, 140, 'ニイニイゼミ ほとんど', 'tx')}
      ${T(270, 140, 'アブラゼミ', 'tx-s')}${T(270, 154, 'わずか', 'tx-s')}
      ${T(160, 20, '1930ねん 7がつ はじめ', 'tx')}`,
  };

  F['ch-names'] = {
    alt: 'にほんの よく みる セミの がくめいは、1794ねんから 1892ねんまでに つけられた ものが おおい。かとう まさよが エゾゼミに なまえを つけたのは 1925ねん',
    box: '0 0 320 150',
    svg: `${ln('M20 80H300', 'ln')}
      ${[[30, '1794'], [100, '1850'], [130, '1858'], [175, '1866'], [220, '1892'], [280, '1925']].map(([x, y], i) => `<circle class="${i === 5 ? 'orange' : 'yellow'}" cx="${x}" cy="80" r="7"/>${T(x, i % 2 ? 112 : 60, y, 'tx-s')}`).join('')}
      ${T(120, 140, 'がいこくの がくしゃ', 'tx-s')}
      ${T(280, 140, 'かとう まさよ', 'tx-s')}
      ${T(160, 24, 'セミに がくめいが ついた とし', 'tx')}`,
  };

  F['ch-kato'] = {
    alt: 'かとう まさよは、じたくに けんきゅうじょと「せみるい はくぶつかん」を ひらいた。ひょうほんは いま とうきょうだいがくが ほかん して いる',
    box: '0 0 320 190',
    svg: `<rect x="40" y="70" width="140" height="90" class="pale"/><rect class="ln thin" x="40" y="70" width="140" height="90"/><path d="M30 74L110 30L190 74" class="ln"/>
      ${[0, 1, 2].map(i => `<rect x="${56 + i * 40}" y="96" width="30" height="40" style="fill:#fffdf8;stroke:#5b5a52"/>${cicadaTop(71 + i * 40, 116, 0.3)}`).join('')}
      ${T(110, 182, 'せみるい はくぶつかん', 'tx')}
      ${person(250, 160, 0.85, 'brown')}
      ${T(250, 182, 'かとう まさよ', 'tx-s')}`,
  };

  F['ch-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: '1633〜34', t: 'ブラッドフォード', t2: 'じめんから でる たいぐん', c: 'gray' },
    { y: '1749〜56', t: 'カルム', t2: '17ねんごとに くる' },
    { y: '1800', t: 'バネカー', t2: '17ねんで つぎを あてる' },
    { y: '1897', t: 'ファーブル', t2: 'たいほうでも なきやまない', c: 'orange' },
    { y: '1930', t: 'やまでらの ちょうさ', t2: 'ばしょうの セミは ニイニイ', c: 'green' },
    { y: '1995', t: 'ヤング たち', t2: 'まくが へこんで カチッ', c: 'blue' },
    { y: '2000', t: 'カーバン たち', t2: 'きの きせつを かぞえる', c: 'purple' },
  ], 'セミが わかって きた れきし：1633ねんの きろくから 2000ねんの じっけんまで');

  F['ch-look'] = {
    alt: 'セミが ないて いる ときに、おおきな くるまが とおったら、こえが とまるか きいて みる。どうろには ちかづかない',
    box: '0 0 320 190',
    svg: `${crown(70, 50, 34)}${trunk(62, 60, 16, 90)}${waves(100, 60, 3, 1)}
      <rect x="0" y="150" width="320" height="40" class="gray"/><path d="M0 170h320" style="stroke:#fffdf8;stroke-width:3;stroke-dasharray:16 12"/>
      <rect x="190" y="118" width="100" height="36" rx="6" class="blue"/><circle cx="210" cy="156" r="8" class="coal"/><circle cx="270" cy="156" r="8" class="coal"/>
      ${kid(150, 136, 0.6, 'yellow', 'pony')}<path d="M110 146h80M116 134v14M136 134v14M156 134v14M176 134v14M110 136h80" style="stroke:#7d5d3f;stroke-width:2.4"/>
      ${T(230, 40, 'こえは とまる？', 'tx')}
      ${T(230, 60, 'かわらない？', 'tx')}
      ${T(150, 32, '', 'tx-s')}`,
  };

  F['ch-look-basho'] = {
    alt: '7がつ はじめ、「チー」と きこえる ニイニイゼミか、「ジージー」と きこえる アブラゼミか、ききわける',
    box: '0 0 320 160',
    svg: `${cicada(80, 70, 0.8)}${cicada(240, 70, 0.8, false, 'brown')}
      ${T(80, 120, 'ニイニイゼミ', 'tx')}${T(80, 140, '「チー」', 'tx-s')}
      ${T(240, 120, 'アブラゼミ', 'tx')}${T(240, 140, '「ジージー」', 'tx-s')}
      ${T(160, 22, 'どっちの こえ？', 'tx')}`,
  };

  // ---------- ことば ----------
  F['cicada-words'] = {
    alt: '「セミ」と いう なまえ。かんじの おとから か、なきごえから か。しゅるいの なまえは なきごえから ついた ものが おおい',
    box: '0 0 320 190',
    svg: `${cicadaTop(160, 104, 1.1)}
      ${card(14, 20, 110, 40)}${T(69, 46, 'せみ', 'tx-b')}
      ${card(196, 20, 110, 40)}${T(251, 46, 'ミーンミン', 'tx-k')}
      ${card(14, 130, 110, 40)}${T(69, 156, 'カナカナ', 'tx-k')}
      ${card(196, 130, 110, 40)}${T(251, 156, 'ツクツクボーシ', 'tx-k')}`,
  };

  F['cw-two'] = {
    alt: '「せみ」の ゆらいは、かんじ「蝉」の おとが かわった と いう せつと、なきごえを まねた と いう せつが ある',
    box: '0 0 320 180',
    svg: `${card(10, 20, 140, 70)}${T(80, 50, 'かんじ 蝉', 'tx-k')}${T(80, 74, 'よみ「セン」', 'tx-k')}
      ${card(170, 20, 140, 70)}${T(240, 50, 'なきごえを', 'tx-k')}${T(240, 74, 'まねた', 'tx-k')}
      ${A('M80 96L140 132')}${A('M240 96L180 132')}
      ${T(160, 156, 'せみ', 'tx-b')}
      ${T(160, 176, 'じしょは どちらとも きめて いない', 'tx-s')}`,
  };

  F['cw-sebi'] = {
    alt: '898〜901ねんごろの じしょ『しんせんじきょう』には、「蝉」の よみとして「世比（せび）」と かいて ある',
    box: '0 0 320 170',
    svg: `<rect x="40" y="20" width="110" height="130" style="fill:#efe3c2;stroke:#8a6d2c;stroke-width:1.4"/>
      ${T(95, 60, '蝉', 'tx-b')}${T(95, 92, '世比', 'tx-b')}
      ${A('M160 84H200')}
      ${T(250, 76, 'せび', 'tx-b')}${T(250, 104, '900ねん ごろ', 'tx-s')}
      ${T(95, 166, 'しんせんじきょう', 'tx-s')}`,
  };

  F['cw-semi-kana'] = {
    alt: 'むかしは「背美」「背見」などと かいた。かんじ「蟬」の おとを あらわしたもの と かんがえられて いる',
    box: '0 0 320 150',
    svg: `${card(20, 30, 120, 60)}${T(80, 68, '背美', 'tx-b')}
      ${card(180, 30, 120, 60)}${T(240, 68, '背見', 'tx-b')}
      ${T(160, 120, 'どちらも「せみ」と よむ', 'tx')}`,
  };

  F['cicada-cw-kanji'] = {
    alt: 'かんじ「蟬」は、いみを あらわす「虫」と、おとを あらわす「單」を くみあわせた じ',
    box: '0 0 320 160',
    svg: `${card(20, 40, 70, 70)}${T(55, 84, '虫', 'tx-b')}${T(55, 132, 'いみ（むし）', 'tx-s')}
      ${T(110, 84, '＋', 'tx-b')}
      ${card(130, 40, 70, 70)}${T(165, 84, '單', 'tx-b')}${T(165, 132, 'おと', 'tx-s')}
      ${T(220, 84, '＝', 'tx-b')}
      ${card(240, 40, 70, 70, 'yellow')}${T(275, 84, '蟬', 'tx-b')}`,
  };

  F['cw-utsusemi'] = {
    alt: '「うつせみ」には「このよに いきて いる ひと」と「セミの ぬけがら」の ふたつの いみが ある',
    box: '0 0 320 180',
    svg: `${person(80, 140, 0.9, 'green')}
      <g transform="translate(240 92) rotate(90) scale(1.2)">${larva(0, 0, 1, false, '#c4955c')}</g>
      ${T(80, 166, 'このよの ひと', 'tx')}${T(240, 166, 'ぬけがら', 'tx')}
      ${T(160, 30, 'うつせみ', 'tx-b')}${A('M140 40L100 60')}${A('M180 40L220 60')}`,
  };

  F['cw-utsusemi-change'] = {
    alt: '「うつしおみ」から「うつそみ」、「うつせみ」と かわったと かんがえられて きた。あとから「空蝉」の じが あてられた',
    box: '0 0 320 170',
    svg: `${[[50, 'うつしおみ'], [160, 'うつそみ'], [270, 'うつせみ']].map(([x, t]) => `${card(x - 48, 40, 96, 36)}${T(x, 63, t, 'tx-k')}`).join('')}
      ${A('M100 58H110')}${A('M210 58H220')}
      ${A('M270 82V112')}
      ${card(222, 116, 96, 36, 'yellow')}${T(270, 140, '空蝉', 'tx-b')}
      ${T(110, 136, 'あとから じを あてた', 'tx-s')}
      ${T(160, 24, 'こう かわったと いう せつ（ぎもんも ある）', 'tx-s')}`,
  };

  F['cw-calls'] = {
    alt: 'しゅるいの なまえと なきごえ。ミンミンゼミは ミーンミン、ツクツクボウシは つくつくおーし、ヒグラシは カナカナ、アブラゼミは ジリジリ',
    box: '0 0 320 200',
    svg: [['ミンミンゼミ', 'ミーンミン', 'clear'], ['ツクツクボウシ', 'つくつくおーし', 'clear'], ['ヒグラシ', 'カナカナ', 'clear'], ['アブラゼミ', 'ジリジリ', 'brown']].map(([n, c, w], i) => {
      const y = 30 + i * 46;
      return `${cicada(36, y, 0.42, false, w)}${T(74, y + 5, n, 'tx', 'start')}${card(196, y - 15, 116, 28)}${T(254, y + 4, c, 'tx-k')}`;
    }).join(''),
  };

  F['cw-tsukutsuku'] = {
    alt: 'ツクツクボウシは へいあんじだいには「クツクツボウシ」と よばれて いたらしい',
    box: '0 0 320 170',
    svg: `${card(14, 40, 130, 44)}${T(79, 68, 'クツクツボウシ', 'tx-k')}${T(79, 106, 'へいあんじだい', 'tx-s')}
      ${A('M150 62H170')}
      ${card(176, 40, 130, 44, 'yellow')}${T(241, 68, 'ツクツクボウシ', 'tx-k')}${T(241, 106, 'いま', 'tx-s')}
      ${T(160, 150, 'きこえかたが かわって きた', 'tx')}`,
  };

  F['cw-higurashi'] = {
    alt: 'ヒグラシは まんようしゅうにも でて くる。あさと ゆうがた、くもりの ひに「カナカナ」と なく',
    box: '0 0 320 190',
    svg: `<rect x="0" y="0" width="320" height="140" style="fill:#f2c9a8"/>${sun(270, 110, 12)}
      <path d="M0 140L80 70L150 110L220 60L320 120V140Z" style="fill:#8f83bf"/>
      ${crown(70, 110, 22)}${cicada(70, 104, 0.4)}
      ${T(170, 34, '「カナカナ」', 'tx-b')}
      <rect x="0" y="140" width="320" height="50" class="pale"/>
      ${T(160, 160, 'ゆうされば ひぐらし きなく', 'tx-k')}${T(160, 180, 'いこまやま（まんようしゅう）', 'tx-k')}`,
  };

  F['cw-kuma'] = {
    alt: 'クマゼミは がんじょうで くろく、つやが ある。その とくちょうから なまえが ついた',
    box: '0 0 320 170',
    svg: `${cicada(110, 80, 1.6)}
      <path d="M90 66q10 -4 20 0" style="stroke:#fffdf8;stroke-width:2;opacity:.7"/>
      ${T(250, 50, 'くろい', 'tx')}${T(250, 80, 'がんじょう', 'tx')}${T(250, 110, 'つやが ある', 'tx')}
      ${T(110, 150, 'クマゼミ', 'tx-b')}`,
  };

  F['cw-kigo'] = {
    alt: 'はいくの きごでは「せみ」「うつせみ」「あぶらぜみ」は なつ、「ひぐらし」「つくつくぼうし」は あき',
    box: '0 0 320 180',
    svg: `${card(10, 20, 145, 140, 'yellow')}${card(165, 20, 145, 140, 'orange')}
      ${T(82, 48, 'なつ', 'tx-b')}${T(237, 48, 'あき', 'tx-b')}
      ${['せみ', 'うつせみ', 'あぶらぜみ', 'せみしぐれ'].map((t, i) => T(82, 80 + i * 22, t, 'tx-k')).join('')}
      ${['ひぐらし', 'つくつくぼうし'].map((t, i) => T(237, 80 + i * 22, t, 'tx-k')).join('')}`,
  };

  F['cw-shigure'] = {
    alt: 'たくさんの セミが いっせいに なく こえを、ふっては やむ あめ「しぐれ」の おとに みたてて「せみしぐれ」',
    box: '0 0 320 170',
    svg: `${ln('M160 16V154', 'ln thin s-soft dash')}
      ${[30, 60, 90, 120].map((x, i) => `<path d="M${x} ${40 + (i % 2) * 20}l-6 18" style="stroke:#6a98bd;stroke-width:2.4;stroke-linecap:round"/>`).join('')}
      ${T(80, 130, 'しぐれ（あめ）', 'tx')}
      ${[190, 230, 270].map((x, i) => cicada(x, 50 + (i % 2) * 30, 0.36)).join('')}
      ${note(300, 40, 0.7)}${note(206, 100, 0.7)}
      ${T(240, 130, 'セミの こえ', 'tx')}
      ${T(160, 160, '＝ せみしぐれ', 'tx-s')}`,
  };

  F['cw-english'] = {
    alt: 'えいごの シケイダは、ラテンごの cicada から きた ことば。14せいきから つかわれて いる',
    box: '0 0 320 150',
    svg: `${card(14, 40, 120, 50)}${T(74, 64, 'cicada', 'tx-b')}${T(74, 82, 'ラテンご', 'tx-s')}
      ${A('M140 64H180')}
      ${card(186, 40, 120, 50, 'yellow')}${T(246, 64, 'cicada', 'tx-b')}${T(246, 82, 'えいご（シケイダ）', 'tx-s')}
      ${T(246, 118, '14せいきから', 'tx')}`,
  };

  F['cw-locust'] = {
    alt: 'アメリカでは しゅうきゼミを まちがえて「17ねん イナゴ」と よぶ ことが ある',
    box: '0 0 320 150',
    svg: `${cicada(70, 70, 0.9)}${T(70, 120, 'しゅうきゼミ', 'tx')}
      ${card(150, 40, 160, 50)}${T(230, 62, '17-year locust', 'tx-k')}${T(230, 80, '（17ねん イナゴ）', 'tx-s')}
      ${no(300, 40, 9)}${T(230, 120, 'まちがった なまえ', 'tx-s')}`,
  };

  F['cw-look'] = {
    alt: 'なつの おわり、ツクツクボウシの こえが どう きこえるか、じぶんの みみで たしかめて、かぞくと くらべる',
    box: '0 0 320 180',
    svg: `${crown(160, 40, 28)}${trunk(154, 52, 12, 70)}${cicada(160, 70, 0.4)}
      ${kid(70, 170, 0.75, 'yellow')}${kid(250, 170, 0.75, 'green', 'pony')}
      ${card(4, 50, 110, 30)}${T(59, 70, 'ツクツクボーシ？', 'tx-k')}
      ${card(206, 50, 110, 30)}${T(261, 70, 'オーシツクツク？', 'tx-k')}`,
  };

  F['cw-look-evening'] = {
    alt: 'ゆうがたの ヒグラシの「カナカナ」と、ひるの アブラゼミの「ジリジリ」を くらべる',
    box: '0 0 320 170',
    svg: `<rect x="0" y="0" width="156" height="130" style="fill:#f6ecc8"/><rect x="164" y="0" width="156" height="130" style="fill:#f2c9a8"/>
      ${sun(30, 26, 9)}${sun(290, 100, 9)}
      ${cicada(80, 70, 0.7, false, 'brown')}${cicada(240, 70, 0.7)}
      ${T(78, 150, 'ひる「ジリジリ」', 'tx')}${T(242, 150, 'ゆうがた「カナカナ」', 'tx')}`,
  };
})();
