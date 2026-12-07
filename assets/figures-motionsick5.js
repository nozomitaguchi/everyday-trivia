// のりものよい（ひみつ：うちゅうよいと えいぞうよい）：7わり → すうじつで おさまる → じせきが「した」を おしえられない
// → ちじょうと ちがう げんいん → からだの みずが あたまへ → うちゅうの コイ → くんれん → ガーン・スケール → ちきゅうに かえって
// → えいぞうよい → がめんの おくれ → ゲームが いちばん。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, C, ln, shape, panel, A, dash, no, ok, bubble, face, kidSit, kidStand, innerEar, headSide, brain, eyeIcon, mountain } = window.AHA_MS;

  const astronaut = (x, y, s = 1, mood = 'ok', rot = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})">
      ${shape('M-16 -40H16V0H-16Z', '#ffffff')}${shape('M-14 0H-2V16H-14Z', '#ffffff')}${shape('M2 0H14V16H2Z', '#ffffff')}
      ${shape('M-16 -34L-32 -22L-26 -16L-14 -24Z', '#ffffff')}${shape('M16 -34L32 -22L26 -16L14 -24Z', '#ffffff')}
      <circle cx="0" cy="-56" r="18" style="fill:#ffffff"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="0" cy="-56" r="18"/>
      <circle cx="0" cy="-56" r="12" style="fill:${mood === 'sick' ? C.sick : C.skin}"/>
      ${mood === 'sick' ? `<path d="M-6 -58q2 2 4 0M2 -58q2 2 4 0M-4 -50q2 -2 4 0t4 0" style="fill:none;stroke:#3d3a36;stroke-width:1.2"/>` : `<circle cx="-4" cy="-58" r="1.4" class="coal"/><circle cx="4" cy="-58" r="1.4" class="coal"/><path d="M-3 -51q3 2 6 0" style="fill:none;stroke:#b36a5e;stroke-width:1.2"/>`}
      <rect x="-6" y="-32" width="12" height="8" rx="1" style="fill:#c9634e"/></g>`;
  const station = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-50 -6H50V6H-50Z', '#d8d4ca')}${shape('M-14 -14H14V14H-14Z', '#ffffff')}
      ${[-46, -30, 30, 46].map(px => `<rect x="${px - 6}" y="-30" width="12" height="22" style="fill:#4f6d8a"/><rect x="${px - 6}" y="8" width="12" height="22" style="fill:#4f6d8a"/>`).join('')}</g>`;
  const stars = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" style="fill:#e5b844"/>`).join('');
  const koi = (x, y, s = 1, c = '#e09d62', rot = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})">
      ${shape('M-30 0Q-10 -16 18 -10Q30 -6 32 0Q30 6 18 10Q-10 16 -30 0Z', c)}${shape('M-30 0L-44 -12L-40 0L-44 12Z', c)}
      ${shape('M-6 -12L4 -22L10 -10Z', c)}<circle cx="22" cy="-3" r="2" class="coal"/></g>`;
  const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="10" style="fill:#e5b844"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<path d="M${x + 14 * Math.cos(r)} ${y + 14 * Math.sin(r)}L${x + 20 * Math.cos(r)} ${y + 20 * Math.sin(r)}" style="stroke:#e5b844;stroke-width:2;stroke-linecap:round"/>`; }).join('')}`;
  const goggles = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${shape('M-26 -10Q-26 -24 -12 -24H12Q26 -24 26 -10Q26 4 12 4H4L0 -2L-4 4H-12Q-26 4 -26 -10Z', '#4f6d8a')}</g>`;
  const stoneLayer = (x, y, w, float = false) => `<rect x="${x}" y="${y + 40}" width="${w}" height="12" style="fill:#e3aab2"/>
      ${Array.from({ length: 6 }, (_, i) => `<path d="M${x + 10 + i * (w - 20) / 5} ${y + 40}V${y + 24}" style="stroke:#b36a5e;stroke-width:2"/>`).join('')}
      <rect x="${x}" y="${y + 6}" width="${w}" height="20" rx="3" style="fill:${C.gel}"/>
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${x + 6 + i * (w - 20) / 5}" y="${float ? y - 10 - (i % 3) * 8 : y}" width="9" height="7" rx="2" style="fill:${C.stone};stroke:${C.stoneD};stroke-width:1"/>`).join('')}`;

  // いちばん うえ：うちゅうステーションで ふわふわ、のりものに のって いないのに よう
  F['motion-sickness-space'] = {
    alt: 'うちゅうステーションの なかで ういて いる うちゅうひこうし。ひとりは きもちが わるそう。のりものに のって いないのに よう',
    box: '0 0 320 210',
    svg: `<rect x="0" y="0" width="320" height="210" rx="10" style="fill:#2b3550"/>${stars([[20, 20], [60, 40], [290, 30], [250, 180], [30, 190], [300, 120], [150, 14]])}
      <rect x="40" y="40" width="240" height="130" rx="20" style="fill:#e6ecef"/>
      ${astronaut(110, 140, 0.9, 'sick', -20)}${astronaut(220, 130, 0.8, 'ok', 25)}
      ${T(160, 196, 'ゆれる みちも なみも ないのに', 'tx-w')}`
  };

  F['mss-seventy'] = {
    alt: 'うちゅうひこうし 10にんの うち 7にん ちかくが、ひこうの さいしょの すうじつに いくらか うちゅうよいに なる',
    box: '0 0 320 170',
    svg: `${Array.from({ length: 10 }, (_, i) => astronaut(30 + i * 29, 110, 0.55, i < 7 ? 'sick' : 'ok')).join('')}
      ${T(160, 24, '10にんに 7にん ちかく', 'tx')}
      <path d="M14 130H210" style="stroke:#8fae5e;stroke-width:4;stroke-linecap:round"/>
      ${T(112, 154, 'さいしょの すうじつに よう', 'tx-s')}`
  };

  F['mss-days'] = {
    alt: 'うちゅうよいは ずっとは つづかない。いちにちめ、ふつかめ、みっかめ と へって、すうじつで おさまる',
    box: '0 0 320 180',
    svg: `${ln('M30 140H300')}${ln('M30 140V30')}
      <path d="M40 40C80 44 100 70 130 100S220 136 290 136" style="fill:none;stroke:#8fae5e;stroke-width:3"/>
      ${[['1', 50], ['2', 110], ['3', 170], ['4', 230], ['5', 290]].map(([d, x]) => T(x, 160, d + 'にちめ', 'tx-s')).join('')}
      ${astronaut(70, 92, 0.42, 'sick')}${astronaut(270, 120, 0.42, 'ok')}
      ${T(36, 22, 'よい', 'tx-s', 'start')}${T(160, 178, 'のうが なれて おさまる', 'tx-s')}`
  };

  F['mss-otolith-zero'] = {
    alt: 'ちじょうでは じゅうりょくで じせきが ひっぱられ「した」が わかる。うちゅうでは じせきを ひっぱる てがかりが とどかず、「した」が わからない',
    box: '0 0 320 200',
    svg: `${panel(8, 8, 148, 184)}${panel(164, 8, 148, 184, '#dfe3ef', 0.8)}
      ${T(82, 30, 'ちじょう', 'tx')}${T(238, 30, 'うちゅう', 'tx')}
      ${stoneLayer(26, 70, 112)}${A('M82 136V166', C.stoneD, 2.4)}${T(82, 184, '「した」が わかる', 'tx-s')}
      ${stoneLayer(182, 70, 112, true)}${T(238, 160, '？', 'tx-b')}${T(238, 184, '「した」が わからない', 'tx-s')}`
  };

  F['mss-different'] = {
    alt: 'まえは うちゅうよいも ちじょうの のりものよいと おなじと かんがえられて いた。スカイラブや スペースシャトルの じだいの けんきゅうで、じせっきが かかわる ちがう げんいんと わかって きた',
    box: '0 0 320 180',
    svg: `${panel(8, 10, 148, 120)}${panel(164, 10, 148, 120)}
      ${T(82, 32, 'まえ', 'tx')}${T(238, 32, 'いま', 'tx')}
      ${T(82, 70, 'のりものよい', 'tx-s')}${T(82, 90, '＝', 'tx')}${T(82, 110, 'うちゅうよい', 'tx-s')}
      ${T(238, 64, 'のりものよい', 'tx-s')}${T(238, 84, '≠', 'tx')}${T(238, 104, 'うちゅうよい', 'tx-s')}
            ${T(160, 160, 'スカイラブ・スペースシャトルの けんきゅう', 'tx-s')}`
  };

  F['mss-fluid'] = {
    alt: 'うちゅうでは、からだの なかの みずが あたまの ほうへ うつる（たいえき シフト）。これも げんいんの ひとつ かもしれない',
    box: '0 0 320 210',
    svg: `${panel(8, 8, 148, 194)}${panel(164, 8, 148, 194, '#dfe3ef', 0.8)}
      ${T(82, 30, 'ちじょう', 'tx')}${T(238, 30, 'うちゅう', 'tx')}
      ${kidStand(82, 176, 1, 'ok', '#4f6d8a')}${kidStand(230, 176, 1, 'ok', '#4f6d8a')}
      ${[148, 158, 168].map(y => `<circle cx="82" cy="${y}" r="4" style="fill:#6a98bd"/>`).join('')}
      ${[98, 108, 118].map(y => `<circle cx="230" cy="${y}" r="4" style="fill:#6a98bd"/>`).join('')}
      ${A('M290 160V80', '#6a98bd', 2.4)}${T(82, 196, 'みずが したに', 'tx-s')}${T(238, 196, 'みずが うえへ', 'tx-s')}`
  };

  F['mss-koi'] = {
    alt: '1992ねんの じっけん。すいそうに 2ひきの コイ。1ぴきは ふつう、もう1ぴきは うちあげの 2かげつ まえに じせきを とりのぞいた。ひかりの あたる むきを かえて しらべた',
    box: '0 0 320 200',
    svg: `${panel(20, 30, 280, 130, '#cde2e8', 0.9)}
      ${koi(110, 96, 1.3, '#e09d62')}${koi(220, 100, 1.3, '#f0e2b0')}
      ${lamp(40, 48)}${lamp(280, 48)}
      ${T(110, 140, 'ふつう', 'tx-s')}${T(220, 140, 'じせきを とった', 'tx-s')}
      ${T(160, 190, 'ひかりの むきを かえて しらべる', 'tx-s')}`
  };

  F['mss-koi-result'] = {
    alt: 'さかなは ひかりの くる ほうに せなかを むける。ふつうの コイは うちあげから 3にちかん、この はんのうが ひどく みだれ、4にちめと 5にちめに もとに もどった',
    box: '0 0 320 262',
    svg: `${panel(8, 8, 148, 120)}${lamp(82, 30)}${koi(82, 88, 1, '#e09d62')}${A('M82 68V54', '#8a8f94', 1.6)}
      ${T(82, 120, 'ちじょう：せなかを ひかりへ', 'tx-s')}
      ${panel(164, 8, 148, 120, '#dfe3ef', 0.8)}${lamp(238, 30)}${koi(214, 84, 0.75, '#e09d62', 140)}${koi(266, 90, 0.75, '#e09d62', 60)}${T(238, 120, '1〜3にちめ：みだれる', 'tx-s')}
      ${panel(86, 136, 148, 120, '#dfe3ef', 0.8)}${lamp(160, 158)}${koi(160, 214, 1, '#e09d62')}
      ${T(160, 248, '4・5にちめ：もどる', 'tx-s')}`
  };

  F['mss-training'] = {
    alt: 'おなじ ひこうで、からだの はんのうを じぶんで おちつかせる くんれんで うちゅうよいを ふせぐ じっけんも した',
    box: '0 0 320 170',
    svg: `${astronaut(90, 140, 1, 'ok')}
      ${panel(170, 30, 140, 80)}<path d="M180 80l14 -20l12 30l14 -34l12 26l14 -10l20 0" style="fill:none;stroke:#2e8a63;stroke-width:2.4"/>
      ${A('M150 74H130', '#8a8f94', 1.6)}
      ${T(240, 132, 'じぶんで おちつく', 'tx-s')}${T(240, 150, 'くんれん', 'tx-s')}`
  };

  F['mss-garn'] = {
    alt: '1985ねん、ジェイク・ガーン じょういんぎいんが ひどい うちゅうよいに。いまも うちゅうひこうしは じょうだんで「ガーン・スケール（ものさし）」で よいの つよさを はかる',
    box: '0 0 320 190',
    svg: `${astronaut(70, 140, 1, 'sick', -10)}
      <rect x="140" y="60" width="160" height="30" rx="6" style="fill:#ffffff"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="140" y="60" width="160" height="30" rx="6"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${156 + i * 16} 60V${i % 2 ? 70 : 76}" style="stroke:#7a786f;stroke-width:1.4"/>`).join('')}
      <rect x="140" y="60" width="130" height="30" rx="6" style="fill:#8fae5e" opacity="0.6"/>
      ${T(220, 46, 'ガーン・スケール', 'tx')}
      ${T(220, 118, 'じょうだんの ものさし', 'tx-s')}
      ${T(160, 178, '1985ねん エスティーエス 51ディー', 'tx-s')}`
  };

  F['mss-return'] = {
    alt: 'ちきゅうに かえって くると、こんどは じゅうりょくの ある ちじょうに もういちど なれなおす。ふらふら する ことが ある',
    box: '0 0 320 190',
    svg: `<circle cx="70" cy="80" r="50" style="fill:#6a98bd"/><path d="M40 60q14 -10 26 4t24 -6M44 100q20 8 40 -4" style="fill:none;stroke:#2e8a63;stroke-width:6;stroke-linecap:round"/>
      ${A('M130 80H170')}
      ${kidStand(230, 170, 1.1, 'sick', '#ffffff')}<path d="M200 70q-8 10 0 20M262 70q8 10 0 20" style="fill:none;stroke:#9aa5ab;stroke-width:2"/>
      ${T(230, 186, 'ふらふら', 'tx-s')}${T(70, 156, 'じゅうりょくに', 'tx-s')}${T(70, 172, 'なれなおす', 'tx-s')}`
  };

  F['mss-readapt'] = {
    alt: 'かえって きた あと じゅうりょくに なれる めやす。たちくらみ 24じかん、バランスかんかく 7〜10にち、リハビリ 4〜6しゅうかん',
    box: '0 0 320 180',
    svg: `${[['たちくらみ', '24じかん', 30], ['バランス', '7〜10にち', 90], ['リハビリ', '4〜6しゅうかん', 220]].map(([n, d, w], i) => `
      ${T(80, 48 + i * 46, n, 'tx-s', 'end')}<rect x="90" y="${36 + i * 46}" width="${w}" height="18" rx="4" style="fill:${['#e3aab2', '#6a98bd', '#2e8a63'][i]}"/>${i === 2 ? T(84 + w, 50 + i * 46, d, 'tx-w', 'end') : T(96 + w, 50 + i * 46, d, 'tx-s', 'start')}`).join('')}
      ${T(160, 172, 'ジャクサの しりょう', 'tx-s')}`
  };

  F['mss-vims'] = {
    alt: 'えいぞうよい。からだは うごいて いないのに、めに はいる けしきだけが うごく。めは「うごいてる」、みみの おくは「とまってる」',
    box: '0 0 320 200',
    svg: `${kidSit(90, 186, 1.4, 'sick', '#2e8a63')}
      <rect x="170" y="40" width="140" height="90" rx="6" style="fill:${C.sky}"/>${mountain(176, 124, 60, 40)}${mountain(220, 124, 80, 60, C.hillD)}
      <rect class="ln thin" vector-effect="non-scaling-stroke" x="170" y="40" width="140" height="90" rx="6"/>
      ${A('M300 146H190', '#e09d62', 2.4)}
      ${bubble(8, 8, 150, 30, 70, 90)}${T(83, 28, 'め：うごいてる', 'tx-s')}
      ${T(240, 176, 'みみの おく：とまってる', 'tx-s')}`
  };

  F['mss-lag'] = {
    alt: 'あたまに かぶる がめんでは、あたまを うごかしてから けしきが かわるまで 0.06びょう いじょう おくれる ことが ある。みみの おくの かんじと めの けしきが ずれる',
    box: '0 0 320 190',
    svg: `${ln('M30 150H300')}
      ${T(36, 30, 'あたまの うごき', 'tx-s', 'start')}<path d="M40 110L90 110L120 50L300 50" style="fill:none;stroke:${C.canalL};stroke-width:3"/>
      <path d="M40 130L130 130L160 70L300 70" style="fill:none;stroke:#e09d62;stroke-width:3;stroke-dasharray:6 4"/>
      ${T(240, 94, 'がめんの けしき', 'tx-s')}
      ${A('M92 140H128', '#c9634e', 2)}${T(110, 170, '0.06びょう いじょう', 'tx-s')}
      ${goggles(270, 140, 0.7)}`
  };

  F['mss-vr-game'] = {
    alt: 'ブイアールの よいを しらべた けんきゅうの まとめ。ないようべつでは ゲームが いちばん よいの てんすうが たかい。だんじょの さは みつからなかった。10ぷんを すぎると ふえる',
    box: '0 0 320 190',
    svg: `${goggles(60, 70, 1.4)}
      <rect x="120" y="30" width="180" height="24" rx="4" style="fill:#c9634e"/>${T(130, 47, 'ゲーム いちばん たかい', 'tx-w', 'start')}
      <rect x="120" y="64" width="120" height="24" rx="4" style="fill:#c9c4b8"/>${T(130, 81, 'ほかの ないよう', 'tx-k', 'start')}
      ${T(84, 128, 'おとこ ＝ おんな（さが ない）', 'tx-s', 'start')}
      <circle cx="54" cy="160" r="14" style="fill:#fff"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="54" cy="160" r="14"/><path d="M54 160V150M54 160L62 164" style="stroke:#3d3a36;stroke-width:1.6"/>
      ${T(84, 166, '10ぷんを すぎると ふえる', 'tx-s', 'start')}`
  };

  F['mss-look'] = {
    alt: 'みてみよう。うちゅうステーションの しゃしんで、うちゅうひこうしの かみのけが「した」に たれずに ふわっと ひろがって いる。ちじょうの じぶんの かみと くらべる',
    box: '0 0 320 200',
    svg: `${panel(8, 8, 148, 160, '#dfe3ef', 0.8)}${panel(164, 8, 148, 160)}
      ${T(82, 30, 'うちゅう', 'tx')}${T(238, 30, 'ちじょう', 'tx')}
      <path d="M58 92Q40 50 66 52Q72 30 92 44Q118 36 112 64Q130 80 108 96" style="fill:#6b4f3a"/>
      ${face(84, 96, 22, 'ok', '#6b4f3a')}
      ${face(238, 96, 22, 'ok', '#6b4f3a')}<path d="M216 96Q212 130 220 140M260 96Q264 130 256 140" style="fill:none;stroke:#6b4f3a;stroke-width:6;stroke-linecap:round"/>
      ${T(82, 156, 'ふわっと ひろがる', 'tx-s')}${T(238, 156, 'したに たれる', 'tx-s')}
      ${T(160, 192, 'しゃしんや どうがで くらべる', 'tx-s')}`
  };
})();
