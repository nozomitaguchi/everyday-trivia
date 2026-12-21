// トンボの絵（dfb- きほん、dfy- ヤゴ、dff- とぶ、dfr- あかとんぼ、dfh- れきし、dfw- ことば）。部品は figures-kit2.js。
// 色の約束：トンボの からだ＝あお（アカトンボは あか・きいろ）、め＝あおみどり、はね＝うすい みずいろ、ヤゴ＝ちゃいろ、みず＝みずいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, dot, star, ng, ok, chip, bar, say, sun, moon } = window.AHA_KIT2;
  const EYE = '#4f8f9c', BODY = '#6a98bd', WING = '#e8f2f5', YAGO = '#8a6a48', WATER = '#cde2e8';
  // うえから みた トンボ。o.body で からだの いろ、o.rot で むき
  const fly = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot || 0})">
      ${(o.wings || ['M0 -4L-70 -20L-72 -8Z', 'M0 -4L70 -20L72 -8Z', 'M0 6L-64 8L-62 18Z', 'M0 6L64 8L62 18Z']).map((d, i) => `<path d="${d}" style="fill:${o.hl === i ? '#f6e7a6' : WING};stroke:#9aa5a9;stroke-width:1"/>`).join('')}
      <rect x="-4" y="-2" width="8" height="70" rx="4" style="fill:${o.body || BODY}"/><ellipse cx="0" cy="0" rx="8" ry="12" style="fill:${o.body || BODY}"/>
      <circle cx="-9" cy="-16" r="10" style="fill:${EYE}"/><circle cx="9" cy="-16" r="10" style="fill:${EYE}"/></g>`;
  // よこから みた トンボ（みぎむき）
  const side = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-10 -4L-40 -40L-20 -40Z" style="fill:${WING};stroke:#9aa5a9"/><path d="M4 -4L-14 -44L6 -44Z" style="fill:${WING};stroke:#9aa5a9"/>
      <rect x="-80" y="-4" width="70" height="7" rx="3" style="fill:${o.body || BODY}"/><ellipse cx="0" cy="0" rx="14" ry="9" style="fill:${o.body || BODY}"/><circle cx="18" cy="-2" r="9" style="fill:${EYE}"/></g>`;
  // ヤゴ（よこから、みぎむき）。o.mask: 'out' で マスクを のばす
  const yago = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="-20" cy="0" rx="36" ry="14" style="fill:${YAGO}"/><ellipse cx="22" cy="-2" rx="14" ry="12" style="fill:${YAGO}"/><circle cx="30" cy="-8" r="5" style="fill:#3d3022"/>
      <path d="M-10 -14l12 -6l4 6" style="fill:#a98b66"/>
      ${[-26, -10, 6].map(px => `<path d="M${px} 10l-8 16M${px} 10l8 16" style="stroke:${YAGO};stroke-width:3"/>`).join('')}
      ${o.mask === 'out' ? `<path d="M28 6L52 18L80 6" style="fill:none;stroke:#6b4f33;stroke-width:5"/><path d="M80 6l10 -6M80 6l10 6" style="stroke:#6b4f33;stroke-width:3"/>` : `<path d="M28 6L40 14L26 18" style="fill:none;stroke:#6b4f33;stroke-width:5"/>`}</g>`;
  const water = (y = 40, h = 140) => `<rect x="0" y="${y}" width="320" height="${h}" style="fill:${WATER};opacity:.7"/>`;
  const reed = (x, y, h = 120) => `<path d="M${x} ${y}V${y - h}" style="stroke:${C.green};stroke-width:4"/>`;
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const RED = '#c9634e', YEL = '#e5b844', ORG = '#e09d62';

  // ---------- きほん（dfb-） ----------
  F['dragonfly-basics'] = {
    alt: 'トンボは、ほそながい からだに 4まいの すきとおった はねと おおきな めを もつ むし',
    svg: `${fly(160, 70, 1.4)}${T(270, 40, '4まいの はね', 'tx-s')}
      ${cap('4まいの はねと おおきな め')}`,
  };
  F['dfb-count'] = {
    alt: 'せかいで やく 6000しゅ、にほんには やく 200しゅ の トンボが いる',
    svg: `<circle cx="110" cy="96" r="70" style="fill:#e8f2f5"/>${T(110, 100, 'せかい 6000', 'tx')}<circle cx="250" cy="110" r="30" style="fill:#d6ecdc"/>${T(250, 114, 'にほん 200', 'tx-s')}
      ${cap('せかいに 6000しゅ')}`,
  };
  F['dfb-groups'] = {
    alt: 'まえと うしろの はねが おなじ かたちの なかま（イトトンボ）と、うしろの はねの ねもとが ひろい なかま（ヤンマ・アカトンボ）',
    svg: `${fly(90, 70, 0.8, { wings: ['M0 -4L-60 -14L-60 -6Z', 'M0 -4L60 -14L60 -6Z', 'M0 4L-58 2L-58 10Z', 'M0 4L58 2L58 10Z'], body: '#7fb8a6' })}${T(90, 160, 'イトトンボ', 'tx-s')}${T(90, 178, 'おなじ かたち', 'tx-s')}
      ${fly(240, 70, 0.8, { wings: ['M0 -4L-66 -18L-68 -8Z', 'M0 -4L66 -18L68 -8Z', 'M0 4L-62 6L-56 26Z', 'M0 4L62 6L56 26Z'] })}${T(240, 160, 'ヤンマ・アカトンボ', 'tx-s')}${T(240, 178, 'うしろが ひろい', 'tx-s')}`,
  };
  F['dfb-wings'] = {
    alt: '4まいの はねの かくどと はやさを、1まいずつ べつべつに うごかせる',
    svg: `${fly(160, 70, 1.3, { wings: ['M0 -4L-70 -34L-72 -22Z', 'M0 -4L70 -10L72 2Z', 'M0 6L-64 -4L-62 6Z', 'M0 6L64 18L62 28Z'] })}
      ${cap('1まいずつ べつべつに')}`,
  };
  F['dfb-yago'] = {
    alt: 'こどもの ヤゴは みずの なかで くらし、おとなに なると そらを とぶ',
    svg: `${water(110, 90)}${yago(110, 150, 0.9)}${fly(220, 50, 0.6, { rot: 90 })}${A('M150 120L190 70')}
      ${T(60, 100, 'ヤゴ', 'tx-s')}`,
  };
  F['dfb-eyes'] = {
    alt: 'おおきな めで まわりを みわたし、とびながら むしを つかまえる',
    svg: `${fly(120, 90, 1, { rot: 60 })}<circle cx="250" cy="60" r="6" style="fill:#4a4a4a"/><path d="M244 56l-10 -6M256 56l10 -6" style="stroke:#9aa5a9;stroke-width:2"/>
      <path d="M150 80Q200 40 240 58" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:5 5"/>
      ${cap('とびながら つかまえる')}`,
  };
  F['dfb-fossil'] = {
    alt: '3おくねん いじょう まえの せきたんきから、はねを ひろげて 60センチの おおきな トンボが いた',
    svg: `<rect x="20" y="40" width="280" height="110" rx="10" style="fill:#d7cdb9"/>${fly(160, 62, 1.4, { body: '#8a7e6a' }).replace(/fill:#e8f2f5/g, 'fill:#e9e1cf')}
      <path d="M26 170H294" style="stroke:${C.gray};stroke-width:2"/>${T(160, 188, 'はねを ひろげて 60cm', 'tx-s')}`,
  };
  F['dfb-look'] = {
    alt: 'とまって いる トンボの はねを みる。せなかで とじて とまるか、ひろげた まま とまるか',
    svg: `${reed(80, 180, 120)}<path d="M80 70H120" style="stroke:${C.green};stroke-width:3"/>${side(110, 66, 0.7, { body: '#7fb8a6' })}
      ${reed(230, 180, 100)}${fly(230, 70, 0.7, { rot: -90 })}
      ${T(90, 190, 'とじる？', 'tx-s')}${T(250, 190, 'ひろげる？', 'tx-s')}`,
  };

  // ---------- ヤゴ（dfy-） ----------
  F['dragonfly-yago'] = {
    alt: 'ヤゴは、かおの したの マスクを いっきに のばして えものを つかまえる',
    svg: `${water(20, 170)}${yago(110, 110, 1.4, { mask: 'out' })}<ellipse cx="250" cy="104" rx="10" ry="6" style="fill:#c9a66b"/>
      ${cap('マスクを のばして つかまえる')}`,
  };
  F['dfy-mask'] = {
    alt: 'したくちびるが かわった「マスク」が、かおの したに たたまれて いる',
    svg: `${water(20, 170)}${yago(150, 100, 2)}<circle cx="214" cy="118" r="26" style="fill:none;stroke:${C.orange};stroke-width:3"/>${T(270, 160, 'マスク', 'tx')}`,
  };
  F['dfy-strike'] = {
    alt: 'えものが ちかづくと、マスクを まえへ のばして つめで つかみ、ひっこめて くちへ はこぶ',
    svg: `${water(20, 170)}${yago(80, 100, 1.1)}${A('M150 80H180')}${yago(210, 140, 0.8, { mask: 'out' })}<ellipse cx="290" cy="140" rx="8" ry="5" style="fill:#c9a66b"/>
      ${cap('しゅっと のばす')}`,
  };
  F['dfy-catapult'] = {
    alt: 'おなかの きんにくを ちぢめて ちからを ため、ばねの ように マスクを はじきだす',
    svg: `${water(20, 170)}${yago(110, 110, 1.4)}<path d="M40 70q10 -14 20 0t20 0t20 0" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(70, 56, 'ちからを ためる', 'tx-s')}
      <path d="M200 110l20 -10l20 20l20 -10" style="fill:none;stroke:${C.orange};stroke-width:3"/>${T(240, 80, 'ばね', 'tx-s')}`,
  };
  F['dfy-breath'] = {
    alt: 'ヤゴの えらは おしりの なかに あり、おしりから みずを すったり だしたり して いきを する',
    svg: `${water(20, 170)}${yago(180, 100, 1.4)}<ellipse cx="150" cy="100" rx="22" ry="10" style="fill:none;stroke:#ffffff;stroke-width:2;stroke-dasharray:4 3"/>
      ${A('M60 90H118')}<path d="M118 110H60" class="arw"/>${T(80, 70, 'すう・だす', 'tx-s')}
      ${cap('おしりで いきを する')}`,
  };
  F['dfy-jet'] = {
    alt: 'あぶない ときは、おしりの みずを いきおいよく だして、ジェットの ように まえへ すすむ',
    svg: `${water(20, 170)}${yago(200, 100, 1.3)}${[0, 1, 2].map(i => `<path d="M${120 - i * 20} ${100 + (i - 1) * 8}H${80 - i * 20}" style="stroke:#ffffff;stroke-width:4;stroke-linecap:round"/>`).join('')}${A('M260 60H300')}
      ${cap('ぴゅっと ジェット')}`,
  };
  F['dfy-emerge'] = {
    alt: 'さいごは みずから でて、かわを ぬいで トンボに なる（うか）',
    svg: `${water(130, 70)}${reed(160, 200, 180)}${yago(160, 110, 0.7)}`.replace(`${yago(160, 110, 0.7)}`, `<g transform="rotate(-90 160 110)">${yago(160, 110, 0.7)}</g>`) + `${side(200, 50, 0.7)}${A('M180 80L196 60')}
      ${T(90, 60, 'うか', 'tx')}`,
  };
  F['dfy-look'] = {
    alt: 'くさの くきに ついた ヤゴの ぬけがらを みつけ、かおの したの マスクを むしめがねで みる',
    svg: `${reed(120, 190, 170)}<g transform="rotate(-90 120 100)">${yago(120, 100, 0.8).replace(/fill:#8a6a48/g, 'fill:#c9a97f;opacity:.85')}</g>
      <circle cx="220" cy="90" r="34" style="fill:none;stroke:${C.gray};stroke-width:3"/><path d="M244 114l26 26" style="stroke:${C.gray};stroke-width:6"/>
      ${cap('ぬけがらを さがそう')}`,
  };

  // ---------- とぶ（dff-） ----------
  F['dragonfly-flight'] = {
    alt: 'トンボは そらの なかで ぴたりと とまったり、うしろへ とんだり できる',
    svg: `${fly(160, 80, 1.2)}<path d="M100 160H220" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:6 6"/>
      ${cap('そらで ぴたっ')}`,
  };
  F['dff-four'] = {
    alt: '4まいの はねの つけねに それぞれ きんにくが あり、1まいずつ かくどや はやさを かえられる',
    svg: `${fly(160, 76, 1.3, { hl: 0, wings: ['M0 -4L-70 -34L-72 -22Z', 'M0 -4L70 -14L72 -2Z', 'M0 6L-64 0L-62 10Z', 'M0 6L64 16L62 26Z'] })}
      ${T(50, 40, 'これだけ', 'tx-s')}${T(50, 58, 'うごかす', 'tx-s')}
      ${cap('1まいずつ うごく')}`,
  };
  F['dff-hover'] = {
    alt: 'ホバリングでは、まえの はねと うしろの はねを ほぼ ぎゃくの タイミングで うつ',
    svg: `${side(120, 110, 1.2)}<path d="M118 96L80 50" style="stroke:${C.blue};stroke-width:4"/><path d="M128 96L150 150" style="stroke:${C.orange};stroke-width:4"/>
      ${T(240, 70, 'まえ：うえ', 'tx-s')}${T(240, 120, 'うしろ：した', 'tx-s')}
      ${cap('まえと うしろを ぎゃくに')}`,
  };
  F['dff-back'] = {
    alt: 'うしろむきに とぶ ときは、からだを たてぎみに して はねの かくどを かえる',
    svg: `<g transform="rotate(-50 170 100)">${side(170, 100, 1.2)}</g>${A('M140 160H60')}${T(100, 186, 'うしろへ', 'tx-s')}
      ${T(260, 50, 'たてぎみ', 'tx-s')}`,
  };
  F['dff-sense'] = {
    alt: 'はねには なんびゃくも の かんじる しくみが あり、かぜの へんかを のうに しらせる',
    svg: `${fly(160, 90, 1.3)}${[[-50, -14], [-30, -10], [40, -14], [60, -10], [-40, 10], [44, 12]].map(([a, b]) => `<circle cx="${160 + a * 1.3}" cy="${90 + b * 1.3}" r="3" style="fill:${C.orange}"/>`).join('')}
      ${[0, 1, 2].map(i => `<path d="M${20} ${60 + i * 20}q20 -6 40 0" style="fill:none;stroke:${C.water};stroke-width:3"/>`).join('')}
      ${cap('はねで かぜを かんじる')}`,
  };
  F['dff-speed'] = {
    alt: 'じそく 54キロほどで とび、3かい はばたく あいだに 180ど むきを かえる',
    svg: `${fly(80, 90, 0.7, { rot: 90 })}${[0, 1, 2].map(i => `<path d="M${20 - i * 6} ${76 + i * 14}h-14" style="stroke:${C.gray};stroke-width:2"/>`).join('')}${T(80, 170, 'じそく 54km', 'tx-s')}
      <path d="M200 140A40 40 0 1 1 260 140" class="arw"/>${T(230, 170, '3かいで 180ど', 'tx-s')}`,
  };
  F['dff-robot'] = {
    alt: 'トンボの はねを まねた ちいさな ひこうきや ロボットの けんきゅう',
    svg: `${fly(90, 80, 0.9)}${A('M150 90H180')}<rect x="214" y="70" width="20" height="60" rx="6" style="fill:${C.gray}"/>${['M224 80L170 64L172 76Z', 'M224 80L280 64L278 76Z', 'M224 96L176 100L178 110Z', 'M224 96L274 100L272 110Z'].map(d => `<path d="${d}" style="fill:#dde3e5;stroke:${C.gray}"/>`).join('')}
      ${cap('トンボを まねる')}`,
  };
  F['dff-look'] = {
    alt: 'くうちゅうで とまる トンボを みつけ、まえの はねと うしろの はねが どう うごくか みる',
    svg: `${fly(120, 80, 1)}${kid(260, 90, 0.8)}<path d="M240 80L180 76" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:4 4"/>
      ${cap('はねの うごきを みよう')}`,
  };

  // ---------- あかとんぼ（dfr-） ----------
  F['dragonfly-red'] = {
    alt: 'あきの たんぼの うえを とぶ まっかな アカトンボは、おとなの オス',
    svg: `<path d="M0 150H320V200H0z" style="fill:#e9d48c"/>${fly(160, 84, 1, { body: RED, rot: 90 })}${fly(60, 100, 0.6, { body: RED, rot: 70 })}${fly(260, 110, 0.6, { body: ORG, rot: 110 })}`,
  };
  F['dfr-change'] = {
    alt: 'うかした ばかりは オスも メスも きいろっぽく、おとなの オスだけが あかく なる',
    svg: `${fly(60, 60, 0.55, { body: YEL })}${T(60, 150, 'わかい オス', 'tx-s')}${A('M100 80H124')}${fly(165, 60, 0.55, { body: RED })}${T(165, 150, 'おとなの オス', 'tx-s')}${fly(265, 60, 0.55, { body: '#d9b54a' })}${T(265, 150, 'メス', 'tx-s')}
      ${cap('おとなの オスが あかく')}`,
  };
  F['dfr-redox'] = {
    alt: 'いろの もとの オモクロームは、さんかした かたちだと きいろ、かんげんされた かたちだと あか',
    svg: `${chip(90, 90, 'きいろ', YEL, 42)}${chip(230, 90, 'あか', RED, 42, 'tx-w')}${A('M140 80H180')}<path d="M180 104H140" class="arw"/>
      ${T(160, 66, 'かんげん', 'tx-s')}${T(160, 124, 'さんか', 'tx-s')}
      ${cap('いろの もとの かたちが かわる')}`,
  };
  F['dfr-vitc'] = {
    alt: 'わかい オスや おとなの メスに ビタミンCを ちゅうしゃ すると、すうじかんで からだが あかく なった',
    svg: `${fly(80, 60, 0.7, { body: YEL })}<path d="M130 70l30 -20" style="stroke:${C.gray};stroke-width:4"/><rect x="156" y="36" width="30" height="12" rx="3" transform="rotate(-34 170 42)" style="fill:#ffffff;stroke:${C.gray}"/>${T(170, 30, 'ビタミンC', 'tx-s')}
      ${A('M200 90H220')}${fly(260, 60, 0.7, { body: RED })}${T(260, 150, 'すうじかんで あかく', 'tx-s')}`,
  };
  F['dfr-sun'] = {
    alt: 'あかい いろの さいぼうは さんかを おさえる じょうたい。ひなたで なわばりを まもる ときに しがいせんの がいを へらして いるのかも しれない',
    svg: `${sun(60, 50, 22)}${[0, 1, 2].map(i => `<path d="M${90 + i * 20} ${70 + i * 10}L${150 + i * 20} ${110 + i * 6}" style="stroke:${C.purple};stroke-width:2;stroke-dasharray:4 4"/>`).join('')}
      ${reed(220, 190, 110)}${fly(220, 70, 0.7, { body: RED, rot: -90 })}
      ${cap('ひなたの オスを まもる？')}`,
  };
  F['dfr-shiokara'] = {
    alt: 'シオカラトンボの オスの しろい いろは、ろうの ような ものの こまかい つくりで ひかりが はねかえる いろ',
    svg: `${fly(90, 60, 0.8, { body: '#cfe0ea' })}${T(90, 160, 'シオカラトンボ', 'tx-s')}
      <rect x="190" y="60" width="100" height="70" rx="8" style="fill:#eef4f7"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${198 + (i % 6) * 15}" y="${70 + Math.floor(i / 6) * 28}" width="8" height="22" rx="3" style="fill:#ffffff;stroke:#b9c7cf"/>`).join('')}${T(240, 150, 'ろうの つぶ', 'tx-s')}`,
  };
  F['dfr-mountain'] = {
    alt: 'アキアカネは 6がつごろ たんぼで うかし、なつは たかい やまで すごし、あきに へいちへ もどる',
    svg: `<path d="M120 150L200 40L280 150Z" style="fill:#9cbf9a"/><path d="M0 160H320V200H0z" style="fill:#e9d48c"/>
      ${fly(60, 130, 0.35, { body: YEL })}${A('M80 110Q130 50 190 60')}${fly(210, 70, 0.35, { body: ORG })}<path d="M230 90Q270 130 280 150" class="arw"/>${fly(290, 150, 0.35, { body: RED })}
      ${T(50, 180, '6がつ たんぼ', 'tx-s')}${T(210, 30, 'なつ やま', 'tx-s')}${T(280, 188, 'あき', 'tx-s')}`,
  };
  F['dfr-same'] = {
    alt: 'アカトンボは いろの もとの かたちが かわって きいろから あかに。アサガオは はなびらの すっぱさが かわって あかむらさきから あおに',
    svg: `${fly(70, 50, 0.5, { body: YEL })}${A('M100 70H120')}${fly(150, 50, 0.5, { body: RED })}${T(110, 140, 'トンボ', 'tx-s')}
      <circle cx="220" cy="80" r="20" style="fill:#b45a9a"/>${A('M246 80H262')}<circle cx="286" cy="80" r="20" style="fill:#5b7fcf"/>${T(253, 140, 'アサガオ', 'tx-s')}
      ${cap('もとは おなじでも いろが かわる')}`,
  };
  F['dfr-look'] = {
    alt: 'あきに とまって いる アカトンボの あかさを くらべ、どれが おとなの オスか よそうする',
    svg: `${[[60, RED], [160, ORG], [260, YEL]].map(([x, c]) => `${reed(x, 190, 110)}${fly(x, 70, 0.6, { body: c, rot: -90 })}`).join('')}
      ${cap('どれが おとなの オス？')}`,
  };

  // ---------- れきし（dfh-） ----------
  F['dragonfly-history'] = {
    alt: 'トンボは 3おくねん いじょう まえから そらを とんで いた',
    svg: `<rect x="0" y="0" width="320" height="200" rx="10" style="fill:#e7e1d0"/>${fly(160, 56, 1.3, { body: '#8a7e6a' })}${T(160, 190, '3おくねん いじょう まえから', 'tx-s')}`,
  };
  F['dfh-fossil'] = {
    alt: 'せきたんきの おおきな トンボは はねを ひろげて 60センチ。いまの トンボと くらべると とても おおきい',
    svg: `${fly(130, 56, 1.3, { body: '#8a7e6a' })}${fly(270, 90, 0.5)}<path d="M20 170H240" style="stroke:${C.gray};stroke-width:2"/>${T(130, 188, '60cm', 'tx-s')}${T(270, 150, 'いま', 'tx-s')}`,
  };
  F['dfh-kojiki'] = {
    alt: '712ねんの『こじき』に、トンボが アブを たべた うたと、にほんを「あきづしま」と よぶ はなし',
    svg: `${yearTag(60, 36, '712')}<rect x="40" y="60" width="110" height="110" style="fill:#f6ead2;stroke:${C.brown};stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${130 - i * 18} 70V160" style="stroke:${C.gray};stroke-width:2"/>`).join('')}
      ${fly(240, 80, 0.6, { rot: 90 })}<ellipse cx="290" cy="80" rx="8" ry="5" style="fill:#4a4a4a"/>${T(240, 160, 'あきづしま', 'tx')}`,
  };
  F['dfh-harvest'] = {
    alt: 'トンボは ゆたかな みのりの きせつの むし。ごこくが よく みのる とちを あらわす なまえに',
    svg: `<path d="M0 140H320V200H0z" style="fill:#e9d48c"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${20 + i * 26} 160Q${30 + i * 26} 120 ${36 + i * 26} 110" style="fill:none;stroke:#c9a24a;stroke-width:3"/>`).join('')}
      ${fly(160, 60, 0.6, { body: RED, rot: 90 })}${fly(80, 80, 0.45, { body: RED, rot: 80 })}
      ${cap('みのりの きせつの むし')}`,
  };
  F['dfh-bon'] = {
    alt: 'おぼんの ころに むれで とんで くる トンボを、せんぞの たましいと みて つかまえない ふうしゅう',
    svg: `${[0, 1, 2, 3, 4].map(i => fly(60 + i * 50, 60 + (i % 2) * 20, 0.35, { body: RED, rot: 90 })).join('')}
      <rect x="130" y="120" width="60" height="50" rx="6" style="fill:#f6ead2;stroke:${C.brown};stroke-width:2"/><circle cx="160" cy="112" r="10" style="fill:#f3c94a"/>
      ${cap('つかまえずに はなす')}`,
  };
  F['dfh-decline'] = {
    alt: 'アキアカネは 2000ねんごろから かくちで きゅうに へった',
    svg: `${bar(90, 60, 200, 30, RED, '1990ねんだい', '')}${bar(90, 110, 50, 30, RED, '2000ねんごろ〜', '')}
      ${cap('アキアカネが へった')}`,
  };
  F['dfh-future'] = {
    alt: 'むしの くすりの つかいかたや たんぼの みずの かんりを かんがえて、あかとんぼの いる けしきを のこす',
    svg: `<path d="M0 140H320V200H0z" style="fill:#cde2e8"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${30 + i * 28} 170V130" style="stroke:${C.green};stroke-width:3"/>`).join('')}
      ${kid(80, 60, 0.7)}${kid(120, 60, 0.7, { shirt: C.green, hair: 'pony' })}${fly(240, 60, 0.5, { body: RED, rot: 90 })}
      ${cap('あかとんぼの いる けしき')}`,
  };
  F['dfh-table'] = {
    alt: 'トンボと ひとの れきし。3おくねん まえ おおきな トンボ、712ねん こじき、むかしから おぼんの ふうしゅう、2000ねんごろ アキアカネが へる',
    svg: `<path d="M24 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[50, '3おく', 'おおトンボ'], [130, '712', 'こじき'], [210, 'むかし', 'おぼん'], [280, '2000', 'へる']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.brown, C.purple, C.orange, RED][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('トンボと ひとの れきし')}`,
  };
  F['dfh-look'] = {
    alt: 'あきに たんぼで アカトンボを 1ぷんかん かぞえ、おじいさんや おばあさんの こどもの ころと くらべる',
    svg: `${adult(80, 56, 0.85, { shirt: C.purple })}${kid(140, 80, 0.7)}${[0, 1, 2].map(i => fly(220 + i * 30, 60 + (i % 2) * 24, 0.3, { body: RED, rot: 90 })).join('')}
      ${cap('むかしと くらべよう')}`,
  };

  // ---------- ことば（dfw-） ----------
  F['dragonfly-words'] = {
    alt: 'トンボの ふるい なまえは「あきづ」、えいごは dragonfly',
    svg: `${fly(160, 70, 1)}${T(60, 160, 'あきづ', 'tx-b')}${T(250, 160, 'dragonfly', 'tx')}`,
  };
  F['dfw-akizu'] = {
    alt: 'トンボの ふるい なまえは アキヅ・アキツ・アケズ・ダンブリ など',
    svg: `${fly(160, 60, 0.7)}${['アキヅ', 'アキツ', 'アケズ', 'ダンブリ'].map((w, i) => `${T(50 + i * 74, 160, w, 'tx-s')}`).join('')}
      ${cap('むかしの なまえ')}`,
  };
  F['dfw-kanji'] = {
    alt: 'かんじでは「蜻蛉」。どちらの じにも むしへんが ついて いる',
    svg: `<text x="160" y="120" text-anchor="middle" style="font-size:80px;fill:#3a3532">蜻蛉</text><rect x="86" y="54" width="30" height="76" rx="4" style="fill:none;stroke:${C.orange};stroke-width:3"/><rect x="166" y="54" width="30" height="76" rx="4" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      ${cap('どちらも むしへん')}`,
  };
  F['dfw-autumn'] = {
    alt: 'すんだ あきの そらを とぶ トンボ。きごでは あきの もの',
    svg: `<rect x="0" y="0" width="320" height="200" rx="10" style="fill:#dcecf5"/>${fly(160, 70, 0.8, { body: RED, rot: 90 })}<circle cx="270" cy="50" r="18" style="fill:#f3c94a"/>
      ${cap('あきの ことば')}`,
  };
  F['dfw-yago'] = {
    alt: '「ヤンマの こ」が ちぢまって「ヤゴ」と よばれる ように なった とも いわれる',
    svg: `${fly(80, 60, 0.7)}${T(80, 150, 'ヤンマ', 'tx')}${T(160, 100, '＋こ →', 'tx-s')}${yago(250, 90, 0.9)}${T(250, 150, 'ヤゴ', 'tx')}`,
  };
  F['dfw-dragon'] = {
    alt: 'えいごの dragonfly は dragon（りゅう）と fly（はねの ある むし）を あわせた ことば',
    svg: `<path d="M40 110q20 -40 50 -20t50 -10q20 30 0 40q-30 10 -60 0z" style="fill:${C.green}"/><circle cx="130" cy="86" r="4" style="fill:#222"/>${T(90, 160, 'dragon', 'tx')}
      ${T(170, 100, '＋', 'tx-b')}${fly(250, 70, 0.55)}${T(250, 160, 'fly', 'tx')}`,
  };
  F['dfw-eye'] = {
    alt: 'dragon の もとの いみは「するどい めを もつ もの」と されている',
    svg: `<ellipse cx="160" cy="96" rx="80" ry="40" style="fill:#ffffff;stroke:${C.gray};stroke-width:3"/><circle cx="160" cy="96" r="26" style="fill:${EYE}"/><circle cx="160" cy="96" r="10" style="fill:#222"/>
      ${cap('「するどい め」の もの？')}`,
  };
  F['dfw-look'] = {
    alt: 'ずかんで「ヤンマ」「トンボ」「アカネ」と なまえの つく トンボを さがして くらべる',
    svg: `<rect x="60" y="30" width="200" height="140" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M160 30V170" style="stroke:${C.gray}"/>
      ${fly(110, 70, 0.4)}${T(110, 140, '〜ヤンマ', 'tx-s')}${fly(210, 70, 0.4, { body: RED })}${T(210, 140, '〜アカネ', 'tx-s')}
      ${cap('なまえで くらべよう')}`,
  };
})();
