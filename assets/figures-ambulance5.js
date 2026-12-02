// きゅうきゅうしゃ（5）: ことば。アンビュランスは「あるく びょういん」、ほうりつの なまえ、きゅうきゅう・きゅうじょ・きゅうめい、まえの「急救」。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const AMB = window.AHA_AMB || {}, B = window.AHA_AMB2 || {};
  const amb = AMB.amb || (() => ''), kid = AMB.kid || (() => ''), adult = AMB.adult || (() => ''), road = AMB.road || (() => '');
  const box = B.box || (() => ''), hosp = B.hosp || (() => ''), car = B.car || (() => ''), bed = B.bed || (() => ''), lying = B.lying || (() => '');
  // あしの ついた テント（あるく びょういん）
  const tent = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="white" d="M-50 -10L0 -60L50 -10Z"/><path class="ln thin" d="M-50 -10L0 -60L50 -10Z"/>
    <path class="green" d="M-4 -44h8v8h8v8h-8v8h-8v-8h-8v-8h8Z"/>
    <path class="ln" d="M-24 -10l-8 18M-24 -10l6 18M24 -10l-6 18M24 -10l8 18"/></g>`;
  const wagonMini = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="brown" d="M-96 -36q6-18 24-16h18l6-10h8l-4 12q8 8 6 20h-4v26h-6v-24h-26v24h-6V-28q-10 4-16-8Z"/><path class="ln thin" d="M-96 -36q6-18 24-16h18l6-10h8l-4 12q8 8 6 20h-4v26h-6v-24h-26v24h-6V-28q-10 4-16-8Z"/>
    <path class="ln thin" d="M-44 -28H-10"/>
    <path class="white" d="M-10 -20V-56q36-14 72 0v36Z"/><path class="ln thin" d="M-10 -20V-56q36-14 72 0v36Z"/>
    <rect class="brown" x="-14" y="-22" width="80" height="8"/>
    <circle cx="6" cy="-8" r="11" style="fill:none;stroke:#33322e;stroke-width:3"/><circle cx="50" cy="-8" r="11" style="fill:none;stroke:#33322e;stroke-width:3"/></g>`;
  // かがみの もじ。s を ひだりみぎ はんてん
  const flip = (x, y, s, c = 'tx-b') => `<g transform="translate(${x} ${y}) scale(-1 1)">${T(0, 0, s, c)}</g>`;

  F['ambulance-words'] = {
    alt: 'えいごの アンビュランスは、もとは「あるく びょういん」という いみ',
    svg: `
      ${tent(80, 150, 1.1)}
      ${A('M140 120H180')}
      ${amb(250, 160, 0.8)}
      ${T(80, 40, 'あるく びょういん', 'tx')}
      ${T(250, 60, 'アンビュランス', 'tx')}
      ${T(160, 194, 'なまえの もと', 'tx-s')}`,
  };

  F['amb-w-walk'] = {
    alt: 'ラテンごの アンブラーレは「あるく、いどうする」。フランスごで「あるく びょういん」に なった',
    svg: `
      ${adult(70, 160, 1.3, 'green')}
      <path class="ln thin s-soft" d="M40 166h60" style="stroke-dasharray:4 6"/>
      ${T(70, 40, 'アンブラーレ', 'tx')}${T(70, 60, '＝あるく', 'tx-s')}
      ${A('M120 110H170')}
      ${tent(240, 150, 1)}
      ${T(240, 40, 'あるく びょういん', 'tx')}${T(240, 60, 'フランスご', 'tx-s')}
      ${T(160, 194, 'ぐんたいに ついて いく', 'tx-s')}`,
  };

  F['amb-w-wagon'] = {
    alt: 'けがにんを はこぶ ばしゃ（アンビュランス・ワゴン）の なまえが みじかく なって、くるまの なまえに なった',
    svg: `
      ${wagonMini(170, 140, 1.1)}
      ${T(160, 34, 'アンビュランス・ワゴン', 'tx')}
      ${T(160, 56, '→ アンビュランス', 'tx-b')}
      ${T(160, 186, 'みじかく なった', 'tx-s')}`,
  };

  F['amb-w-table'] = {
    alt: 'アンビュランスの いみの うつりかわり：17せいき あるく びょういん、1798ねん えいごで やせん びょういん、1854ねん けがにんを はこぶ くるま',
    svg: `
      ${TLrow(0, '17せいき', 'あるく びょういん', 'green')}
      ${TLrow(1, '1798ねん', 'えいごで やせん びょういん', 'yellow')}
      ${TLrow(2, '1854ねん', 'けがにんを はこぶ くるま', 'red')}
      ${T(160, 192, 'じしょで すこし ちがう', 'tx-s')}`,
  };
  function TLrow(i, y, t, c) {
    const yy = 40 + i * 48;
    return `<circle class="${c}" cx="40" cy="${yy}" r="9"/><circle class="ln thin" cx="40" cy="${yy}" r="9"/>${i < 2 ? `<path class="ln thin s-soft" d="M40 ${yy + 9}v30"/>` : ''}${T(58, yy + 5, y, 'tx', 'start')}${T(140, yy + 5, t, 'tx-s', 'start')}`;
  }

  F['amb-w-amble'] = {
    alt: 'おなじ なかまの ことば：アンブル（うまが ゆったり あるく）、プリアンブル（まえを あるく もの＝まえがき）',
    svg: `
      <g transform="translate(90 150) scale(1.1)">
        <path class="brown" d="M-50 -30q6-20 26-18h20l6-10h10l-4 14q10 8 8 22h-6v28h-6v-26h-30v26h-6V-20q-12 4-18-10Z"/><path class="ln thin" d="M-50 -30q6-20 26-18h20l6-10h10l-4 14q10 8 8 22h-6v28h-6v-26h-30v26h-6V-20q-12 4-18-10Z"/>
      </g>
      ${T(80, 40, 'アンブル', 'tx')}${T(80, 60, 'ゆったり あるく', 'tx-s')}
      <rect class="white" x="200" y="80" width="80" height="100" rx="4"/><rect class="ln thin" x="200" y="80" width="80" height="100" rx="4"/>
      <rect class="yellow" x="210" y="92" width="60" height="14" rx="2"/>
      ${[0, 1, 2, 3].map(i => `<path class="ln thin s-soft" d="M212 ${120 + i * 14}h56"/>`).join('')}
      ${T(240, 40, 'プリアンブル', 'tx')}${T(240, 60, 'まえがき', 'tx-s')}`,
  };

  F['amb-w-volante'] = {
    alt: 'ラレーは けがにんを はこぶ ばしゃを「そらとぶ きゅうきゅうしゃ（アンビュランス・ヴォラント）」と よんだ',
    svg: `
      ${wagonMini(170, 160, 1)}
      <path class="ln thin s-soft" d="M50 110h-30M56 124h-26M50 138h-30"/>
      ${T(160, 34, 'アンビュランス・ヴォラント', 'tx')}
      ${T(160, 56, '＝そらとぶ きゅうきゅうしゃ', 'tx-s')}`,
  };

  F['amb-w-dict'] = {
    alt: 'じしょでは「きゅうきゅうしゃ」と「きゅうきゅうじどうしゃ」は おなじ もの',
    svg: `
      <path class="white" d="M14 40h132v130H14Z"/><path class="ln thin" d="M14 40h132v130H14Z"/>
      <path class="white" d="M174 40h132v130H174Z"/><path class="ln thin" d="M174 40h132v130H174Z"/>
      ${T(80, 110, 'きゅうきゅうしゃ', 'tx')}${T(240, 100, 'きゅうきゅう', 'tx')}${T(240, 120, 'じどうしゃ', 'tx')}
      ${T(160, 106, '＝', 'tx-b')}
      ${T(160, 194, 'じしょでは おなじ', 'tx-s')}`,
  };

  F['amb-w-law'] = {
    alt: 'ほうりつごとに かきかたが ちがう：しょうぼうほうでは きゅうきゅうじどうしゃ、どうろこうつうほうでは きゅうようじどうしゃ、こくじでは きんきゅうじどうしゃ',
    svg: `
      ${box(20, 24, 280, 40, 'しょうぼう：きゅうきゅうじどうしゃ', 'red', 'tx-k')}
      ${box(20, 80, 280, 40, 'どうろ：きゅうようじどうしゃ', 'blue', 'tx-k')}
      ${box(20, 136, 280, 40, 'くるまの いろ：きんきゅうじどうしゃ', 'pale', 'tx-k')}
      ${T(160, 194, 'ほうりつで なまえが ちがう', 'tx-s')}`,
  };

  F['amb-w-redcross'] = {
    alt: 'じしょには「しろに あかい じゅうじ」と ある。くるまが しろいのは こくじの きまり。じゅうじが あるかは まちの くるまで みくらべる',
    svg: `
      ${amb(110, 160, 1.1)}
      ${T(250, 70, 'しろ', 'tx-b')}${T(250, 92, 'は きまり', 'tx')}
      ${T(250, 136, 'しるしは？', 'tx')}
      ${T(160, 30, 'じしょ：しろに あかい じゅうじ', 'tx-s')}`,
  };

  F['amb-w-3words'] = {
    alt: 'きゅうきゅうは いそいで はこぶ、きゅうじょは あぶない ところから たすけだす、きゅうめいしょちは その ばの ひとが する てあて',
    svg: `
      ${box(10, 20, 96, 40, 'きゅうきゅう', 'red', 'tx-k')}${box(112, 20, 96, 40, 'きゅうじょ', 'orange', 'tx-k')}${box(214, 20, 96, 40, 'きゅうめい', 'green', 'tx-k')}
      ${amb(58, 150, 0.55)}
      <path class="gray" d="M128 150l30-40 30 40Z"/>${adult(160, 150, 0.55, 'yellow')}
      ${adult(250, 160, 0.8, 'green')}${lying(270, 164, 50)}
      ${T(58, 186, 'はこぶ', 'tx-s')}${T(160, 186, 'たすけだす', 'tx-s')}${T(262, 186, 'その ばの ひと', 'tx-s')}`,
  };

  F['amb-w-rescue'] = {
    alt: 'きゅうじょは、じぶんで にげられない ひとを あんぜんな ところへ たすけだす こと。きゅうきゅうたいとは べつの たい',
    svg: `
      <rect class="gray" x="30" y="60" width="100" height="110"/><rect class="ln thin" x="30" y="60" width="100" height="110"/>
      ${adult(80, 140, 0.8, 'yellow')}
      ${A('M140 120H190')}
      ${adult(240, 170, 1.1, 'orange')}${adult(272, 170, 0.8, 'yellow')}
      ${T(160, 34, 'あぶない ところから たすけだす', 'tx')}
      ${T(256, 194, 'べつの たい', 'tx-s')}`,
  };

  F['amb-w-chain'] = {
    alt: 'たおれた ひとの そばに いた ひとが する てあてが きゅうめいしょち。いのちを すくう ひとつながりを「きゅうめいの れんさ」と いう',
    svg: `
      ${[0, 1, 2, 3].map(i => `<ellipse cx="${60 + i * 66}" cy="70" rx="34" ry="20" style="fill:none;stroke:#2e8a63;stroke-width:5"/>`).join('')}
      ${T(160, 30, 'きゅうめいの れんさ', 'tx')}
      ${adult(110, 176, 0.9, 'green')}${lying(170, 178, 60)}
      ${T(160, 196, 'その ばの ひとから', 'tx-s')}`,
  };

  F['amb-w-mirror'] = {
    alt: 'きゅうきゅうしゃの まえの さかさまの「急救」は、まえの くるまの ルームミラーに うつると ふつうの「救急」に よめる',
    svg: `
      <rect class="white" x="20" y="40" width="120" height="70" rx="8"/><rect class="ln thin" x="20" y="40" width="120" height="70" rx="8"/>
      ${flip(80, 84, '救急')}
      ${T(80, 130, 'きゅうきゅうしゃの まえ', 'tx-s')}
      ${A('M150 76H180')}
      <rect class="coal" x="190" y="50" width="110" height="52" rx="10"/><rect class="glass" x="196" y="56" width="98" height="40" rx="6"/>
      ${T(245, 84, '救急', 'tx-b')}
      ${T(245, 130, 'まえの くるまの かがみ', 'tx-s')}
      ${T(160, 180, 'かがみで ふつうに よめる', 'tx')}`,
  };

  F['amb-w-mirror-why'] = {
    alt: 'まえの くるまの ひとが、うしろを みる かがみで、うしろから くる きゅうきゅうしゃに すぐ きづけるように さかさまに かく',
    svg: `
      ${road(150)}
      ${amb(70, 158, 0.6)}
      ${car(230, 158, 0.9, 1, 'blue')}
      <rect class="coal" x="210" y="70" width="40" height="14" rx="4"/>
      <path class="ln thin s-soft dash" d="M210 78L110 110"/>
      ${T(230, 50, 'かがみで みる', 'tx')}
      ${T(160, 190, 'うしろから くるのが わかる', 'tx-s')}`,
  };

  F['amb-w-look'] = {
    alt: 'とまって いる きゅうきゅうしゃや しゃしんで、くるまに かいて ある じを よむ。まえの じが さかさまか みる',
    svg: `
      ${amb(160, 160, 1.3)}
      <circle cx="232" cy="100" r="28" style="fill:none;stroke:#c9634e;stroke-width:3"/>
      ${T(160, 30, 'どんな じが かいて ある？', 'tx')}
      ${T(160, 194, 'ちかづかず みるだけ', 'tx-s')}`,
  };
})();
