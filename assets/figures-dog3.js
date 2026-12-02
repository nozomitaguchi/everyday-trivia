// いぬ（3）: れきし。オオカミと ひと → 1914ねんの おはか → DNAで わかって きた こと → なぜ いぬに なったか（キツネの じっけん、ゆびさし）→ にっぽんの いぬ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const D = window.AHA_DOG || {};
  const dog = D.dog || (() => ''), kid = D.kid || (() => ''), person = D.person || (() => ''), panel = D.panel || (() => ''), dash = D.dash || (() => ''), drop = D.drop || (() => '');
  const C = D.C || { dog: '#d9a46c', dogD: '#a8743f', water: '#6a98bd', warm: '#e09d62', green: '#2e8a63' };
  const A = D.A || (() => '');
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const WOLF = '#9b9a92', FOX = '#e09d62', SKIN = '#f2d2b6';
  const ln = 'class="ln thin"';
  // ねて いる ひと（よこ）
  const lying = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-34" cy="-8" r="9" style="fill:${SKIN}"/><circle ${ln} cx="-34" cy="-8" r="9"/><rect x="-24" y="-15" width="58" height="14" rx="6" class="brown"/><rect ${ln} x="-24" y="-15" width="58" height="14" rx="6"/></g>`;
  // DNA の らせん
  const dna = (x, y, h = 60, c = '#6a98bd') => {
    let p1 = '', p2 = '', rungs = '';
    for (let i = 0; i <= 12; i++) {
      const yy = y + (i * h) / 12, dx = Math.sin(i / 12 * Math.PI * 2) * 12;
      p1 += `${i ? 'L' : 'M'}${(x + dx).toFixed(1)} ${yy.toFixed(1)}`; p2 += `${i ? 'L' : 'M'}${(x - dx).toFixed(1)} ${yy.toFixed(1)}`;
      if (i % 2) rungs += `<path d="M${(x + dx).toFixed(1)} ${yy.toFixed(1)}H${(x - dx).toFixed(1)}" style="stroke:#b0835a;stroke-width:1.5"/>`;
    }
    return `${rungs}<path d="${p1}" style="fill:none;stroke:${c};stroke-width:2.4"/><path d="${p2}" style="fill:none;stroke:#c9634e;stroke-width:2.4"/>`;
  };

  F['dog-history'] = {
    alt: 'ひとと いぬが いっしょに あるいて いる。いぬは すくなくとも 1まん5せんねん まえから ひとと いっしょに いる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#f6ecd9', 0.6)}
      <rect x="4" y="160" width="312" height="36" style="fill:#b0835a" opacity="0.3"/>
      ${person(100, 34, 0.95)}
      ${dog(210, 128, 0.9, 1, { pant: true, ear: 'up', tail: 'curl' })}
      ${T(160, 190, 'すくなくとも 1まん5せんねん まえから', 'tx-s')}`,
  };

  F['dh-timeline'] = TL([
    { y: '1まん5せん', t: 'このころまでに オオカミから いぬに', c: 'brown' },
    { y: '1まん4せん', t: 'ドイツの ひとと こいぬの おはか', c: 'brown' },
    { y: '1まん1せん', t: '5つの けいとうに わかれて いた', c: 'brown' },
    { y: '7300', t: 'えひめで いぬの おはか', c: 'green' },
    { y: '1914', t: 'ドイツの おはかが みつかる', c: 'yellow' },
    { y: '1931', t: 'あきたいぬが てんねんきねんぶつに', c: 'red' },
    { y: '1959', t: 'キツネの じっけんが はじまる', c: 'orange' },
    { y: '1997', t: 'DNAで オオカミと いぬを くらべる', c: 'blue' },
    { y: '2020', t: 'むかしの いぬ 27とうの ゲノム', c: 'purple' },
    { y: '2022', t: 'むかしの オオカミ 72とうの ゲノム', c: 'purple' },
  ], 'いぬの れきし：うえの 4つは「なんねん まえ」、したは せいれき。1まん5せんねん まえ いぬが うまれる、1まん4せんねん まえ ドイツの おはか、1まん1せんねん まえ 5つの けいとう、7300ねん まえ かみくろいわ、1914ねん おはかが みつかる、1931ねん あきたいぬ、1959ねん キツネの じっけん、1997ねん DNA、2020ねんと 2022ねん ゲノム');

  F['dh-before'] = {
    alt: 'いぬが うまれる まえ、ひとの まわりに いたのは やせいの ハイイロオオカミ。ひとは まだ はたけを つくって いなかった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#e9eef0', 0.6)}
      <rect x="4" y="150" width="312" height="36" style="fill:#b0835a" opacity="0.25"/>
      ${person(70, 30, 0.9)}
      <path d="M130 148l10-22l10 22Z" class="orange"/><path d="M134 148l6-14l6 14Z" class="yellow"/>
      ${dog(240, 118, 0.8, -1, { pant: false, fill: WOLF, ear: 'up', tail: 'straight' })}
      ${T(240, 40, 'やせいの オオカミ', 'tx')}
      ${T(160, 180, 'いぬが まだ いない ころ', 'tx-s')}`,
  };

  F['dh-oberkassel'] = {
    alt: '1914ねん、ドイツの ボンの ちかくで みつかった おはか。1まん4せんねん まえに、おとな 2にんと こいぬが いっしょに ほうむられて いた',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="20" y="60" width="280" height="110" rx="10" class="brown" opacity="0.45"/>
      ${lying(100, 118, 1)}${lying(180, 150, 1)}
      ${dog(250, 104, 0.42, 1, { pant: false, sleep: true })}
      ${T(160, 34, '1まん4せんねん まえの おはか', 'tx')}
      ${T(250, 82, 'こいぬ', 'tx-s')}${T(70, 82, 'おとな 2にん', 'tx-s')}
      ${T(160, 192, '1914ねんに みつかった', 'tx-s')}`,
  };

  F['dh-puppy'] = {
    alt: 'こいぬは うまれて 27〜28しゅうほど。はに、いぬジステンパーと いう おもい びょうきの あとが のこって いた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${dog(100, 110, 0.9, 1, { pant: false })}
      <path d="M210 60h80v70q-40 14-80 0Z" class="white"/><path ${ln} d="M210 60h80v70q-40 14-80 0Z"/>
      ${[226, 250, 274].map((x) => `<path d="M${x - 6} 60v40q6 10 12 0v-40" class="white"/><path ${ln} d="M${x - 6} 60v40q6 10 12 0v-40"/><path d="M${x - 5} 84h10" style="stroke:#c9634e;stroke-width:2.5"/>`).join('')}
      ${T(250, 46, 'はに のこる あと', 'tx-s')}
      ${T(100, 172, 'うまれて 27〜28しゅう', 'tx')}${T(250, 160, 'おもい びょうき', 'tx-s')}`,
  };

  F['dh-care'] = {
    alt: 'せわを されないと おもい ジステンパーの いぬは 3しゅうかんも たたずに しぬ。この こいぬは そのあと 8しゅうかん いきた。ひとが あたためて、きれいにして、たべものと みずを あげた',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#f6ecd9', 0.6)}
      ${kid(80, 80, 1, 1.1, 10)}
      ${dog(200, 140, 0.7, 1, { pant: false, sleep: true })}
      <ellipse cx="270" cy="168" rx="24" ry="8" class="blue"/><ellipse ${ln} cx="270" cy="168" rx="24" ry="8"/>
      <path d="M150 90q20-10 40 4" style="fill:none;stroke:#c9634e;stroke-width:3;stroke-dasharray:4 4"/>
      ${T(310, 30, 'せわが ないと 3しゅうかん', 'tx-s', 'end')}
      ${T(310, 48, 'せわされて 8しゅうかん いきた', 'tx', 'end')}
      ${T(270, 192, 'みず', 'tx-s')}`,
  };

  F['dh-dna-table'] = {
    alt: 'DNAで わかって きた こと。1997ねん オオカミ 162とうと いぬ 140とう。2020ねん むかしの いぬ 27とうの ゲノム。2022ねん むかしの オオカミ 72とうの ゲノム',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${[['1997', 'オオカミ 162とう', 'いぬ 140とう'], ['2020', 'むかしの いぬ', '27とう'], ['2022', 'むかしの オオカミ', '72とう']].map(([y, a, b], i) => `${dna(56 + i * 104, 30, 80)}${T(56 + i * 104, 140, y, 'tx-b')}${T(56 + i * 104, 162, a, 'tx-s')}${T(56 + i * 104, 178, b, 'tx-s')}`).join('')}`,
  };

  F['dh-1997'] = {
    alt: '1997ねん、オオカミ 162とうと 67けんしゅの いぬ 140とうの ミトコンドリアDNAを くらべて、いぬは 10まんねん いじょう まえに うまれたと かんがえた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${dog(70, 92, 0.6, 1, { pant: false, fill: WOLF, ear: 'up', tail: 'straight' })}${T(80, 146, 'オオカミ 162とう', 'tx-s')}
      ${dog(220, 92, 0.6, 1, { pant: false })}${T(230, 146, 'いぬ 140とう', 'tx-s')}
      ${T(160, 100, 'くらべる', 'tx-s')}<path class="arw" d="M136 108H170"/>
      ${T(160, 30, '1997ねん', 'tx-b')}
      ${T(160, 174, '10まんねん いじょう まえ？と かんがえた', 'tx')}`,
  };

  F['dh-2020'] = {
    alt: '2020ねん、むかしの いぬ 27とうの ゲノムを よんだ。1まん1せんねん まえまでに、いぬは すくなくとも 5つの けいとうに わかれて いた',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <path d="M160 176V130" style="stroke:#a8743f;stroke-width:5;stroke-linecap:round"/>
      ${[-110, -55, 0, 55, 110].map((dx, i) => `<path d="M160 130Q${160 + dx * 0.4} 100 ${160 + dx} 60" style="fill:none;stroke:${['#c9634e', '#e5b844', '#2e8a63', '#6a98bd', '#8f83bf'][i]};stroke-width:4;stroke-linecap:round"/><circle cx="${160 + dx}" cy="54" r="7" style="fill:${['#c9634e', '#e5b844', '#2e8a63', '#6a98bd', '#8f83bf'][i]}"/>`).join('')}
      ${T(160, 30, '5つの けいとう', 'tx-b')}
      ${T(304, 160, '1まん1せんねん まえまでに', 'tx-s', 'end')}
      ${T(150, 192, 'おなじ そせんから', 'tx-s', 'end')}`,
  };

  F['dh-2022'] = {
    alt: '2022ねん、むかしの オオカミ 72とうの ゲノムを よんだ。いぬは すくなくとも 1まん5せんねん まえの ひょうがきに うまれ、ヨーロッパより アジアの オオカミに ちかい',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#e9f1f5', 0.6)}
      ${dog(70, 70, 0.5, 1, { pant: false, fill: WOLF, ear: 'up', tail: 'straight' })}${T(80, 112, 'アジアの オオカミ', 'tx-s')}
      ${dog(250, 70, 0.5, -1, { pant: false, fill: '#b9b8b0', ear: 'up', tail: 'straight' })}${T(240, 112, 'ヨーロッパの オオカミ', 'tx-s')}
      ${dog(160, 150, 0.55, 1, { pant: true })}
      <path d="M90 118Q110 140 130 146" style="fill:none;stroke:#2e8a63;stroke-width:5;stroke-linecap:round"/>
      <path d="M230 118Q210 140 192 146" style="fill:none;stroke:#2e8a63;stroke-width:1.6;stroke-dasharray:3 4"/>
      ${T(160, 30, 'すくなくとも 1まん5せんねん まえ', 'tx')}
      ${T(160, 194, 'アジアの オオカミに ちかい', 'tx-s')}`,
  };

  F['dh-why'] = {
    alt: 'オオカミが いぬに なった わけの 2つの せつ。ひとの たべのこしを あさりに きて ひとの そばで くらした せつと、ひとが オオカミの こを そだてた せつ。まだ きまって いない',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 150, 172, '#ffffff', 0.5)}${panel(166, 4, 150, 172, '#ffffff', 0.5)}
      <path d="M30 150q20-14 40 0Z" class="brown"/><path d="M40 146l10-8 8 6" style="fill:none;stroke:#f0e2b0;stroke-width:3"/>
      ${dog(100, 124, 0.55, -1, { pant: false, fill: WOLF, ear: 'up', tail: 'straight' })}
      ${T(79, 30, 'たべのこしを', 'tx')}${T(79, 48, 'あさりに きた', 'tx')}
      ${kid(214, 96, 1, 0.8)}${dog(268, 138, 0.35, -1, { pant: false, fill: WOLF })}
      ${T(241, 30, 'こを そだてた', 'tx')}
      ${T(160, 194, 'どちらか まだ きまって いない', 'tx-s')}`,
  };

  F['dh-fox'] = {
    alt: '1959ねんから、ひとを こわがらない キツネだけを えらんで こどもを うませつづけた。ひとが ちかづくと しっぽを ふる キツネや、たれみみ・まいた しっぽの キツネが でて きた',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${dog(72, 120, 0.7, 1, { pant: false, fill: FOX, ear: 'up', tail: 'straight' })}
      <path class="arw" d="M140 110H176"/>${T(158, 96, 'えらぶ', 'tx-s')}
      ${dog(232, 120, 0.7, 1, { pant: true, fill: FOX, ear: 'down', tail: 'curl' })}
      ${T(84, 168, 'さいしょ', 'tx-s')}${T(246, 168, 'たれみみ・まきお', 'tx-s')}
      ${T(160, 30, '1959ねん キツネの じっけん', 'tx')}
      ${T(160, 194, 'ひとに なれる ものだけを えらんだ', 'tx-s')}`,
  };

  const cup = (x, y) => `<path d="M${x - 18} ${y}h36l-6 26h-24Z" class="white"/><path ${ln} d="M${x - 18} ${y}h36l-6 26h-24Z"/>`;
  F['dh-point'] = {
    alt: 'ひとが たべものの ある カップを ゆびさすと、いぬは その あいずを よむ。ひとに そだてられた オオカミは それが できなかった',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${person(160, 22, 0.8)}
      <path d="M182 50L226 92" style="stroke:#f2d2b6;stroke-width:7;stroke-linecap:round"/>
      ${cup(110, 130)}${cup(240, 130)}<circle cx="240" cy="126" r="5" class="orange"/>
      ${dog(150, 176, 0.45, 1, { pant: true })}
      ${dash('M190 160L232 140')}
      ${T(20, 30, 'ゆびさしを よむ', 'tx', 'start')}`,
  };

  F['dh-kamikuroiwa'] = {
    alt: '1962ねん、えひめけんの かみくろいわ いわかげいせきで 2とうの いぬの ほねが ほりだされた。やく 7400〜7200ねん まえ。にっぽんで いちばん ふるい うめられた いぬ',
    box: '0 0 320 212',
    svg: `${panel(4, 4, 312, 204, '#ffffff', 0.5)}
      <path d="M10 20Q120 0 300 30L300 70Q200 60 120 80Q60 90 10 120Z" style="fill:#8a8478"/><path ${ln} d="M10 20Q120 0 300 30L300 70Q200 60 120 80Q60 90 10 120Z"/>
      <rect x="40" y="126" width="250" height="50" rx="8" class="brown" opacity="0.4"/>
      <g transform="translate(170 158)">${Array.from({ length: 9 }, (_, i) => { const a = -0.4 + i * 0.42; return `<ellipse cx="${(Math.cos(a) * 30).toFixed(1)}" cy="${(Math.sin(a) * 14).toFixed(1)}" rx="6" ry="3" class="white" transform="rotate(${(a * 57 + 90).toFixed(0)} ${(Math.cos(a) * 30).toFixed(1)} ${(Math.sin(a) * 14).toFixed(1)})"/>`; }).join('')}<circle cx="-30" cy="-6" r="8" class="white"/></g>
      ${T(160, 108, 'からだを まるめた かたち', 'tx-s')}
      ${T(160, 202, 'やく 7400〜7200ねん まえ', 'tx-s')}
      ${T(150, 60, 'いわかげ', 'tx-w')}`,
  };

  F['dh-jomon'] = {
    alt: 'じょうもんじだいの いぬは かりに つかう いぬで、ひとと おなじように ほうむられた。とやまの おだけかいづかの いぬは かたまでの たかさが やく 35〜43センチで、しばいぬくらい',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <path class="ln thin s-soft" d="M10 170H310"/>
      ${person(80, 40, 0.98)}
      ${dog(200, 136, 0.8, 1, { pant: false, ear: 'up', tail: 'curl' })}
      <path d="M260 102V170" style="stroke:#6a98bd;stroke-width:2"/><path d="M254 102h12M254 170h12" style="stroke:#6a98bd;stroke-width:2"/>
      ${T(252, 186, '35〜43センチ', 'tx-s', 'end')}
      ${T(200, 40, 'しばいぬくらい', 'tx')}
      ${T(80, 186, 'かりの なかま', 'tx-s')}`,
  };

  F['dh-yayoi'] = {
    alt: 'やよいじだいに、あたらしい タイプの いぬが たいりくから はいって きたと かんがえられて いる。いなさくと いっしょに',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#e9f1f5', 0.6)}
      <path d="M4 120H316V176H4Z" class="blue" opacity="0.35"/>
      <path d="M60 116h140l-20 22h-100Z" class="brown"/><path ${ln} d="M60 116h140l-20 22h-100Z"/>
      ${dog(130, 92, 0.5, 1, { pant: false, fill: '#c9a477' })}
      ${[220, 240, 260].map((x) => `<path d="M${x} 116V70" style="stroke:#2e8a63;stroke-width:2"/><path d="M${x} 74q8 4 6 14M${x} 84q-8 4 -6 14" style="fill:none;stroke:#e5b844;stroke-width:3"/>`).join('')}
      ${T(160, 30, 'たいりくから あたらしい いぬ', 'tx')}
      ${T(240, 60, 'いね', 'tx-s')}`,
  };

  F['dh-akita'] = {
    alt: '1931ねん 7がつ 31にち、あきたいぬが くにの てんねんきねんぶつに なった。1934ねんには きしゅういぬも',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${dog(130, 120, 1.15, 1, { pant: false, fill: '#d9a46c', ear: 'up', tail: 'curl' })}
      ${T(160, 30, 'あきたいぬ', 'tx-b')}
      ${T(160, 178, '1931ねん くにの てんねんきねんぶつ', 'tx-s')}`,
  };

  F['dh-people'] = {
    alt: 'すこしずつ わかって きた ひとたち。1914ねん ボンの ちかくの はたらく ひと、1959ねん ベリャーエフ、1962ねん えひめの はっくつ、1997ねん ビラ、2002ねん ヘア、2018ねん ヤンセンス、2020ねんと 2022ねん バーグストローム',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#ffffff', 0.5)}
      ${[['1914', 'おはか'], ['1959', 'キツネ'], ['1962', 'えひめ'], ['1997', 'DNA'], ['2002', 'ゆびさし'], ['2018', 'こいぬ'], ['2020', 'いぬ'], ['2022', 'オオカミ']].map(([y, t], i) => {
        const x = 46 + (i % 4) * 76, yy = 50 + ((i / 4) | 0) * 90;
        return `<circle cx="${x}" cy="${yy}" r="24" class="${['yellow', 'orange', 'green', 'blue', 'pink', 'brown', 'purple', 'purple'][i]}"/><circle ${ln} cx="${x}" cy="${yy}" r="24"/>${T(x, yy + 5, y, 'tx-k')}${T(x, yy + 42, t, 'tx-s')}`;
      }).join('')}`,
  };

  F['dh-look-ears'] = {
    alt: 'さんぽの いぬの みみと しっぽを はなれた ところから みる。たった みみか、たれた みみか。しっぽは まいて いるか、まっすぐか',
    box: '0 0 320 220',
    svg: `${panel(4, 4, 312, 212, '#e3efe2', 0.6)}
      ${dog(80, 70, 0.6, 1, { pant: false, ear: 'up', tail: 'curl' })}${T(86, 116, 'たちみみ・まきお', 'tx-s')}
      ${dog(240, 70, 0.6, 1, { pant: false, ear: 'down', tail: 'curl' })}${T(246, 116, 'たれみみ・まきお', 'tx-s')}
      ${dog(80, 160, 0.6, 1, { pant: false, ear: 'up', tail: 'straight' })}${T(86, 204, 'たちみみ・まっすぐ', 'tx-s')}
      ${dog(240, 160, 0.6, 1, { pant: false, ear: 'down', tail: 'up' })}${T(246, 204, 'たれみみ・あがった お', 'tx-s')}`,
  };

  F['dh-look-shiba'] = {
    alt: 'しばいぬを みかけたら、じょうもんの いぬが しばいぬくらいの おおきさ だった ことを おもいだす。しらない いぬには ちかづかない',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#e3efe2', 0.6)}
      ${kid(40, 92, 1, 0.9)}${dash('M58 90L150 120')}
      ${dog(200, 130, 0.75, 1, { pant: true, ear: 'up', tail: 'curl' })}
      <g opacity="0.35">${dog(270, 130, 0.75, 1, { pant: false, ear: 'up', tail: 'curl', fill: '#b0835a' })}</g>
      ${T(214, 184, 'いまの しばいぬ', 'tx-s')}${T(290, 70, 'じょうもんの いぬ', 'tx-s', 'end')}
      ${T(24, 30, 'おなじくらいの おおきさ', 'tx', 'start')}`,
  };
})();
