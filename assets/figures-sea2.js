// うみ (2): why the sea is blue — water absorbs red light, Raman's voyage, green/brown/turquoise seas, the Secchi disk.
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const SEA = '#9cc3d8', DEEP = '#4f7fa6', DEEPER = '#2f5878', SKY = '#eaf2f6', SAND = '#e8dcb5';
  const rect = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill}"/>`;
  const frame = (x, y, w, h, rx = 0) => `<rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:none"/>`;
  const wave = (x1, x2, y, c = '#5f8fae') => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 20) d += `q5 -4 10 0t10 0`; return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:1.2"/>`; };
  const sun = (x, y, r = 12) => {
    let d = '';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; d += `M${(x + Math.cos(a) * (r + 4)).toFixed(1)} ${(y + Math.sin(a) * (r + 4)).toFixed(1)}L${(x + Math.cos(a) * (r + 9)).toFixed(1)} ${(y + Math.sin(a) * (r + 9)).toFixed(1)}`; }
    return `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><path d="${d}" style="stroke:#e5b844;stroke-width:2;stroke-linecap:round;fill:none"/>`;
  };
  // rainbow ray bundle: colours red→blue
  const COLS = ['#c9634e', '#e09d62', '#e5b844', '#2e8a63', '#6a98bd'];
  const ray = (x1, y1, x2, y2, c, w = 3) => `<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${c};stroke-width:${w};stroke-linecap:round;fill:none"/>`;
  const eye = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 0Q0 -10 14 0Q0 10 -14 0Z" class="white"/><path class="ln thin" d="M-14 0Q0 -10 14 0Q0 10 -14 0Z"/><circle class="coal" cx="0" cy="0" r="4"/></g>`;
  const kid = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="brown" cx="0" cy="-30" r="8"/><circle class="ln thin" cx="0" cy="-30" r="8"/>
    <path class="${cls}" d="M-8 -21h16l2 18h-20Z"/><path class="ln thin" d="M-8 -21h16l2 18h-20Z"/></g>`;
  const glass = (x, y, fill, w = 44, h = 58) => `<path d="M${x} ${y}h${w}l-5 ${h}h-${w - 10}Z" style="fill:${fill}" /><path class="ln" d="M${x - 2} ${y - 12}h${w + 4}l-6 ${h + 12}h-${w - 8}Z" style="fill:none"/>`;
  const fish = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0Q-4 -10 10 0Q-4 10 -16 0ZM10 0l8 -7v14Z" style="fill:${c}"/><path class="ln thin" d="M-16 0Q-4 -10 10 0Q-4 10 -16 0ZM10 0l8 -7v14Z"/><circle class="coal" cx="-10" cy="-1" r="1.4"/></g>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="gray" d="M-50 0h100l-12 18h-76Z"/><path class="ln thin" d="M-50 0h100l-12 18h-76Z"/>
    <rect class="white" x="-30" y="-16" width="50" height="16"/><rect class="ln thin" x="-30" y="-16" width="50" height="16" style="fill:none"/>
    <rect class="red" x="-4" y="-32" width="12" height="16"/><rect class="ln thin" x="-4" y="-32" width="12" height="16" style="fill:none"/>
    ${[-24, -14, 0, 10].map(i => `<circle class="glass" cx="${i}" cy="-8" r="2.4"/>`).join('')}</g>`;

  // ================= いちばん上：コップは とうめい、うみは あお =================
  F['sea-blue'] = {
    alt: 'コップに くんだ みずは いろが ないのに、ふかい うみは あおく みえる',
    svg: `
      ${rect(0, 0, 320, 60, SKY)}
      ${rect(0, 60, 320, 130, SEA)}
      <path d="M0 110h320V190H0Z" style="fill:${DEEP}"/>
      <path d="M0 150h320V190H0Z" style="fill:${DEEPER}"/>
      ${wave(0, 320, 62)}
      ${sun(280, 28, 10)}
      <path d="M40 82h44l-5 60h-34Z" style="fill:#f4f8fa"/><path class="ln" d="M38 70h48l-6 74h-36Z" style="fill:none"/>
      ${T(62, 164, 'コップ', 'tx-w')}${T(62, 180, 'とうめい', 'tx-w')}
      ${T(214, 132, 'ふかい うみは あお', 'tx-w')}`,
    box: '0 0 320 190',
  };

  // ================= みずは あかい ひかりを すう（フィルター） =================
  F['sblue-filter'] = {
    alt: 'おひさまの ひかりには あか・だいだい・きいろ・みどり・あおが まざって いる。みずの なかを とおる うちに あかい がわから すわれて、あおが のこって めに とどく',
    svg: `
      ${sun(34, 40, 14)}
      ${rect(96, 20, 150, 120, SEA, 6)}${frame(96, 20, 150, 120, 6)}
      ${T(171, 156, 'ふかい みず', 'tx-s')}
      ${COLS.map((c, i) => ray(54, 30 + i * 6, 96, 30 + i * 6, c)).join('')}
      ${COLS.map((c, i) => { const len = [24, 46, 74, 108, 150][i]; return ray(96, 30 + i * 6, 96 + len, 30 + i * 6, c) + (i < 4 ? `<circle cx="${96 + len}" cy="${30 + i * 6}" r="2.6" style="fill:#fff;stroke:${c};stroke-width:1.2"/>` : ''); }).join('')}
      ${ray(246, 54, 276, 54, COLS[4], 4)}${eye(294, 54)}
      ${T(120, 92, 'あかから', 'tx-s', 'start')}${T(120, 108, 'すわれて いく', 'tx-s', 'start')}
      ${T(280, 86, 'あおが', 'tx-s')}${T(280, 102, 'のこる', 'tx-s')}`,
    box: '0 0 320 168',
  };

  // ================= みずの ぶんしの ふるえ =================
  F['sblue-vibration'] = {
    alt: 'みずの ぶんしは さんそ ひとつと すいそ ふたつ。つなぎめが ばねのように ふるえて いる。あかい ひかりの エネルギーが その ふるえを つよく するのに ちょうど あうので、あかが すわれる',
    svg: `
      <circle class="red" cx="160" cy="70" r="26"/><circle class="ln thin" cx="160" cy="70" r="26"/>${T(160, 76, 'さんそ', 'tx-w')}
      <path d="M140 88l-10 6 8 4-8 4 8 4-8 4 10 6M180 88l10 6-8 4 8 4-8 4 8 4-10 6" style="fill:none;stroke:#77736a;stroke-width:1.6"/>
      <circle class="white" cx="120" cy="134" r="16"/><circle class="ln thin" cx="120" cy="134" r="16"/>${T(120, 139, 'すいそ', 'tx-s')}
      <circle class="white" cx="200" cy="134" r="16"/><circle class="ln thin" cx="200" cy="134" r="16"/>${T(200, 139, 'すいそ', 'tx-s')}
      <path d="M96 126l-10-4M96 142l-10 4M224 126l10-4M224 142l10 4" class="ln thin"/>
      <path d="M20 40q8-10 16 0t16 0t16 0t16 0" style="fill:none;stroke:#c9634e;stroke-width:2.6"/>${A('M86 44l40 14')}
      ${T(52, 26, 'あかい ひかり', 'tx-s')}
      ${T(160, 184, 'ばねの ような ふるえを つよく する', 'tx-s')}`,
    box: '0 0 320 196',
  };

  // ================= おもい みずは いろが つかない =================
  F['sblue-heavy'] = {
    alt: 'ふつうの みずは なんメートルも とおすと あおく なる。おもい すいそで できた じゅうすいは、なんメートル とおしても いろが つかない',
    svg: `
      ${rect(20, 30, 130, 44, '#7fb0cc', 22)}${frame(20, 30, 130, 44, 22)}
      ${rect(170, 30, 130, 44, '#f4f8fa', 22)}${frame(170, 30, 130, 44, 22)}
      ${T(85, 57, 'ふつうの みず', 'tx-w')}${T(235, 57, 'じゅうすい', 'tx')}
      ${T(85, 96, 'なんメートルも とおすと', 'tx-s')}${T(85, 122, 'あおい', 'tx-b')}
      ${T(235, 96, 'なんメートル とおしても', 'tx-s')}${T(235, 122, 'いろが ない', 'tx-b')}
      ${T(235, 148, 'おもい すいそで ふるえが ゆっくり', 'tx-s')}`,
    box: '0 0 320 160',
  };

  // ================= コップと なんメートル =================
  F['sblue-glass'] = {
    alt: 'コップの みずでは あかい ひかりは ほとんど すわれず、いろが わからない。なんメートルも とおると あかが よわく なって、だんだん みずいろに なる',
    svg: `
      ${glass(26, 48, '#f4f8fa')}${T(48, 132, 'コップ', 'tx-s')}${T(48, 148, 'いろが ない', 'tx-s')}
      ${['#eef5f8', '#d3e6ee', '#b4d2e0', '#8fb8cf', '#6d9dbd', '#4f7fa6'].map((c, i) => rect(100 + i * 33.3, 48, 34, 40, c)).join('')}${frame(100, 48, 200, 40, 6)}
      ${A('M104 104H296')}${T(200, 122, 'なんメートルも とおると', 'tx-s')}
      ${T(120, 40, 'うすい', 'tx-s')}${T(280, 40, 'あお', 'tx-s')}
      ${T(200, 148, 'あかが へって あおが のこる', 'tx-s')}`,
    box: '0 0 320 160',
  };

  // ================= ゆきの あなの あお =================
  F['sblue-snow'] = {
    alt: 'つもった ゆきに あいた ふかい あなを のぞくと、なかから つよい あおが もどって くる。こおりや ゆきでも みずの いろが みえる',
    svg: `
      ${rect(0, 60, 320, 100, '#f7fafc')}
      <path d="M0 60q40-14 80 0t80 0t80 0t80 0" style="fill:#fff;stroke:#b8c6cf;stroke-width:1.2"/>
      <path d="M130 70q30-8 60 0l-6 70q-24 8-48 0Z" style="fill:#6a98bd"/>
      <path d="M140 76q20-6 40 0l-4 50q-16 6-32 0Z" style="fill:#4f7fa6"/>
      <path class="ln thin" d="M130 70q30-8 60 0l-6 70q-24 8-48 0Z"/>
      ${T(160, 182, 'ゆきの あなの なかが あおい', 'tx-s')}
      ${T(260, 110, 'ゆき', 'tx-s')}`,
    box: '0 0 320 194',
  };

  // ================= ふかさと いろの きえる じゅん =================
  F['sblue-depth'] = {
    alt: 'うみに もぐると、あか、だいだい、きいろ、みどりの じゅんに ひかりが きえて いき、あおが いちばん ふかくまで とどく',
    svg: `
      ${rect(70, 14, 240, 190, SEA)}
      <path d="M70 80h240v124H70Z" style="fill:#7fb0cc"/><path d="M70 140h240v64H70Z" style="fill:${DEEP}"/>
      ${frame(70, 14, 240, 190)}
      ${COLS.map((c, i) => { const len = [30, 60, 96, 140, 186][i]; return ray(110 + i * 40, 16, 110 + i * 40, 16 + len, c, 8); }).join('')}
      ${['あか', 'だいだい', 'きいろ', 'みどり', 'あお'].map((t, i) => T(116 + i * 40, [42, 72, 108, 150, 196][i], t, i >= 3 ? 'tx-w' : 'tx-s', 'start')).join('')}
      ${T(36, 26, 'あさい', 'tx-s')}${T(36, 198, 'ふかい', 'tx-s')}${A('M36 36V184')}`,
    box: '0 0 320 226',
  };

  // ================= ふかさの ひょう =================
  F['sblue-depth-table'] = {
    alt: '40メートルで あかい ひかりは ほとんど すわれる。100メートルで あかは とどかず、とどく ひかりは 100ぶんの 1ほどで ほとんど あお。200メートルまでが ひの ひかりが とどく そう',
    svg: `
      ${rect(80, 10, 150, 210, SEA)}
      <path d="M80 60h150v160H80Z" style="fill:#7fb0cc"/><path d="M80 110h150v110H80Z" style="fill:${DEEP}"/><path d="M80 170h150v50H80Z" style="fill:${DEEPER}"/>
      ${frame(80, 10, 150, 210)}
      <path class="ln thin" d="M74 60h162M74 110h162M74 170h162"/>
      ${T(68, 64, '40m', 'tx-s', 'end')}${T(68, 114, '100m', 'tx-s', 'end')}${T(68, 174, '200m', 'tx-s', 'end')}
      ${T(242, 56, 'あかが ほぼ', 'tx-s', 'start')}${T(242, 70, 'なくなる', 'tx-s', 'start')}
      ${T(242, 106, 'あかは ゼロ', 'tx-s', 'start')}${T(242, 120, 'ひかり 1%', 'tx-s', 'start')}
      ${T(242, 166, 'ここまで', 'tx-s', 'start')}${T(242, 180, 'ひかりが とどく', 'tx-s', 'start')}
      ${ray(155, 12, 155, 218, '#6a98bd', 6)}${ray(130, 12, 130, 58, '#c9634e', 6)}`,
    box: '0 0 320 228',
  };

  // ================= ふかい うみの あかい さかな =================
  F['sblue-redfish'] = {
    alt: 'あさい ところでは あかい さかなは あかく みえる。あかい ひかりが とどかない ふかさでは、あかい さかなは くらくて みえにくい',
    svg: `
      ${rect(0, 0, 320, 90, SEA)}${rect(0, 90, 320, 90, DEEPER)}
      ${fish(90, 46, '#c9634e', 1.6)}${T(200, 50, 'あさい：あかく みえる', 'tx-s')}
      ${fish(90, 136, '#3c3a40', 1.6)}${T(200, 140, 'ふかい：みえにくい', 'tx-w')}
      <path d="M0 90h320" style="stroke:#fff;stroke-dasharray:4 4"/>`,
    box: '0 0 320 180',
  };

  // ================= そらの うつりこみ だけでは ない =================
  F['sblue-sky'] = {
    alt: 'みずめんは そらを うつす。でも みずの なかの あおは、みず そのものが つくる',
    svg: `
      ${rect(0, 0, 320, 80, SKY)}${rect(0, 80, 320, 110, SEA)}<path d="M0 130h320V190H0Z" style="fill:${DEEP}"/>
      ${wave(0, 320, 82)}${sun(40, 30, 10)}
      ${ray(110, 20, 150, 80, '#6a98bd', 3)}${ray(150, 80, 190, 20, '#6a98bd', 3)}
      ${T(196, 26, 'そらが うつる', 'tx-s', 'start')}${T(150, 104, 'みずめん', 'tx-s')}
      ${ray(240, 168, 240, 92, '#4f7fa6', 4)}${A('M240 100V64')}
      ${T(150, 182, 'なかの あおは みずの いろ', 'tx-w')}`,
    box: '0 0 320 194',
  };

  // ================= ラマンの ふね =================
  F['sblue-raman-ship'] = {
    alt: '1921ねん9がつ、ラマンは イギリスから インドの ボンベイへ かえる ふね ナルクンダごうで、ちちゅうかいの こい あおを ながめ、ポケットの ぶんこうきと プリズムで みずを しらべた',
    svg: `
      ${rect(0, 0, 320, 90, SKY)}${rect(0, 90, 320, 80, DEEP)}${wave(0, 320, 92, '#fff')}
      ${ship(150, 80, 1.2)}
      ${kid(118, 61, 0.75, 'pale')}
      <path d="M122 44l12-6" class="ln"/><path class="purple" d="M134 34l8 4-6 6Z"/>
      ${T(160, 134, 'ナルクンダごう', 'tx-w')}${T(160, 154, 'ちちゅうかい', 'tx-w')}
      ${T(270, 30, '1921ねん', 'tx-s')}`,
    box: '0 0 320 170',
  };

  // ================= ニコルプリズムで うつりこみを けす =================
  F['sblue-nicol'] = {
    alt: 'ニコルプリズムを とおして みずめんを みると、むきの あわせかたで そらの うつりこみを けせる。うつりこみを けすと、みずの なかから でて くる ひかりが みえる',
    svg: `
      ${rect(0, 110, 320, 80, SEA)}<path d="M0 150h320V190H0Z" style="fill:${DEEP}"/>${wave(0, 320, 112)}
      ${ray(40, 20, 120, 110, '#9cb3c4', 3)}${ray(120, 110, 200, 60, '#9cb3c4', 3)}
      <path d="M200 60l-12 6" style="stroke:#c9634e;stroke-width:3"/>${T(110, 24, 'そらの うつりこみ', 'tx-s')}
      <path d="M190 44l20 -8 16 34 -20 8Z" class="glass"/><path class="ln thin" d="M190 44l20 -8 16 34 -20 8Z"/>
      ${T(260, 40, 'ニコル', 'tx-s')}${T(260, 54, 'プリズム', 'tx-s')}
      ${eye(250, 86)}
      ${ray(150, 170, 206, 76, '#4f7fa6', 4)}
      ${T(150, 186, 'みずの なかから くる ひかり', 'tx-w')}`,
    box: '0 0 320 194',
  };

  // ================= ラマンこうかと ノーベルしょう =================
  F['sblue-nobel'] = {
    alt: '1928ねん2がつ、ラマンは ものの なかで ひかりが ちらばる とき、いろが すこし かわる ことを みつけた。1930ねんに ノーベルぶつりがくしょう。インドでは 2がつ28にちが こくみん かがくの ひ',
    svg: `
      ${ray(20, 70, 120, 70, '#2e8a63', 5)}
      <rect class="glass" x="120" y="44" width="60" height="52" rx="6"/><rect class="ln thin" x="120" y="44" width="60" height="52" rx="6" style="fill:none"/>
      ${T(150, 112, 'えき', 'tx-s')}
      ${ray(180, 70, 290, 70, '#2e8a63', 5)}${ray(180, 66, 280, 34, '#e5b844', 3)}${ray(180, 74, 280, 106, '#6a98bd', 3)}
      ${T(70, 58, 'ひとつの いろ', 'tx-s')}${T(290, 26, 'すこし ちがう いろも', 'tx-s', 'end')}
      ${T(160, 142, '1928ねん ラマン こうか', 'tx')}
      <circle class="yellow" cx="70" cy="172" r="14"/><circle class="ln thin" cx="70" cy="172" r="14"/>
      ${T(160, 176, '1930ねん ノーベルしょう', 'tx-s')}`,
    box: '0 0 320 196',
  };

  // ================= みどり・ちゃいろ・エメラルド =================
  F['sblue-colors'] = {
    alt: 'しょくぶつ プランクトンが おおいと みどり、かわが はこんだ どろが おおいと ちゃいろ、あさくて すきとおって しろい すなの そこだと あかるい みずいろに みえる',
    svg: `
      ${rect(10, 20, 94, 110, '#6fa088', 6)}${rect(113, 20, 94, 110, '#b59a6c', 6)}${rect(216, 20, 94, 110, '#8fd0cf', 6)}
      ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${26 + (i % 3) * 30}" cy="${50 + Math.floor(i / 3) * 34}" r="5" style="fill:#2e8a63;stroke:#1f5c42;stroke-width:1"/>`).join('')}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${128 + (i % 4) * 22}" cy="${48 + Math.floor(i / 4) * 36}" r="3" style="fill:#7a5a32"/>`).join('')}
      <path d="M216 108q47-10 94 0v22h-94Z" style="fill:${SAND}"/>
      ${frame(10, 20, 94, 110, 6)}${frame(113, 20, 94, 110, 6)}${frame(216, 20, 94, 110, 6)}
      ${T(57, 152, 'みどり', 'tx')}${T(160, 152, 'ちゃいろ', 'tx')}${T(263, 152, 'みずいろ', 'tx')}
      ${T(57, 170, 'プランクトン', 'tx-s')}${T(160, 170, 'どろ', 'tx-s')}${T(263, 170, 'しろい すな', 'tx-s')}`,
    box: '0 0 320 182',
  };

  // ================= とうめいどばん =================
  F['sblue-secchi'] = {
    alt: 'ちょっけい 30センチの しろい えんばんを しずかに しずめ、みえなく なる ふかさと、ひきあげて みえはじめる ふかさを はかって へいきんする',
    svg: `
      ${rect(0, 50, 320, 150, SEA)}<path d="M0 130h320V200H0Z" style="fill:#7fb0cc"/>${wave(0, 320, 52)}
      ${ship(80, 46, 0.8)}
      <path d="M118 40V150" style="stroke:#77736a;stroke-width:1.2"/>
      ${[70, 90, 110, 130].map(y => `<path d="M114 ${y}h8" class="ln thin"/>`).join('')}
      <ellipse cx="118" cy="152" rx="18" ry="5" style="fill:#fff;stroke:#77736a;stroke-width:1.2"/>
      ${T(150, 156, 'しろい えんばん（30センチ）', 'tx-s', 'start')}
      ${T(150, 100, 'みえなく なる ふかさ', 'tx-s', 'start')}${A('M146 96h-20')}`,
    box: '0 0 320 200',
  };

  // ================= セッキの ふね =================
  F['sblue-secchi-history'] = {
    alt: '1865ねん4がつ、イタリアの てんもんがくしゃ セッキが、きょうこうの じょうきせんで、うみの すきとおりかたと いろを はかった',
    svg: `
      ${rect(0, 0, 320, 90, SKY)}${rect(0, 90, 320, 70, SEA)}${wave(0, 320, 92)}
      ${ship(150, 82, 1.1)}
      <path d="M200 96V130" style="stroke:#77736a;stroke-width:1.2"/><ellipse cx="200" cy="132" rx="12" ry="4" style="fill:#fff;stroke:#77736a"/>
      ${T(160, 156, '1865ねん セッキ', 'tx')}`,
    box: '0 0 320 166',
  };

  // ================= みてみよう：あさい ところと ふかい ところ =================
  F['sblue-look'] = {
    alt: 'みてみよう。うみの しゃしんで、あさい ところと おきの ふかい ところの いろを くらべる。うみの ちかくでは みずぎわに ちかづかず、みるだけ',
    svg: `
      ${rect(14, 14, 292, 140, '#fffdf8', 8)}
      ${rect(22, 22, 276, 50, SKY)}
      <path d="M22 72h276v74H22Z" style="fill:${DEEP}"/>
      <path d="M22 110q60-10 120 4t156 6v26H22Z" style="fill:#8fd0cf"/>
      <path d="M22 132q80-8 150 2t126 4v8H22Z" style="fill:${SAND}"/>
      ${frame(14, 14, 292, 140, 8)}
      <circle cx="210" cy="88" r="14" style="fill:none;stroke:#c9634e;stroke-width:2.2"/>
      <circle cx="70" cy="118" r="14" style="fill:none;stroke:#c9634e;stroke-width:2.2"/>
      ${T(236, 92, 'おき', 'tx-w', 'start')}${T(96, 122, 'あさい', 'tx-k', 'start')}
      ${T(160, 178, 'どっちが こい あおかな？', 'tx')}${T(160, 196, 'みずぎわには ちかづかない', 'tx-s')}`,
    box: '0 0 320 206',
  };

  // ================= みてみよう：ゆきの あな =================
  F['sblue-look-snow'] = {
    alt: 'みてみよう。ゆきの ひ、つもった ゆきに あいた ふかい あなの なかが、ふちより あおっぽく みえるか くらべる',
    svg: `
      ${rect(14, 14, 292, 130, '#f7fafc', 8)}${frame(14, 14, 292, 130, 8)}
      <path d="M120 60q40-10 80 0l-8 60q-32 8-64 0Z" style="fill:#7fb0cc"/>
      <path d="M134 66q26-6 52 0l-6 40q-20 6-40 0Z" style="fill:#4f7fa6"/>
      <path class="ln thin" d="M120 60q40-10 80 0l-8 60q-32 8-64 0Z"/>
      <circle cx="160" cy="90" r="26" style="fill:none;stroke:#c9634e;stroke-width:2"/>
      ${T(250, 70, 'ふち', 'tx-s')}${A('M240 76l-36-12')}
      ${T(160, 168, 'あなの なかは あおいかな？', 'tx')}`,
    box: '0 0 320 180',
  };
})();
