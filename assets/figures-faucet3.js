// じゃぐち (3): れきし（faucet-history）と ことば（faucet-words）。
// みずは あお、きの くだは ちゃいろ、きんぞくは はいいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, person, kid, eye, ok, ng, q } = window.AHA_CAR;
  const tl = window.AHA_TIMELINE;
  const water = (x, y, h, w = 10) => `<path class="blue" d="M${x - w / 2} ${y}h${w}l${w * 0.1} ${h}h-${w * 1.2}Z" opacity=".75"/>`;
  const tap = (x, y, s = 1, flow = 0) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="gray" x="0" y="-8" width="44" height="16" rx="4"/><rect class="ln thin" x="0" y="-8" width="44" height="16" rx="4"/>
    <path class="gray" d="M40 -6h22q10 0 10 10v20h-12V8H40Z"/><path class="ln thin" d="M40 -6h22q10 0 10 10v20h-12V8H40Z"/>
    <rect class="gray" x="18" y="-26" width="8" height="18"/><rect class="gray" x="4" y="-32" width="36" height="8" rx="4"/><rect class="ln thin" x="4" y="-32" width="36" height="8" rx="4"/>
    ${flow ? water(66, 24, flow) : ''}</g>`;
  // まちかどの きょうようせん（はしら）。head: 'lion' | 'dragon'
  const post = (x, y, s = 1, head = 'lion') => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="gray" x="-14" y="-110" width="28" height="110" rx="4"/><rect class="ln thin" x="-14" y="-110" width="28" height="110" rx="4"/>
    <path class="gray" d="M-18 -118h36l-4 10h-28Z"/><circle class="coal" cx="0" cy="-40" r="3"/>
    ${head === 'lion'
      ? `<circle class="yellow" cx="22" cy="-78" r="15"/><circle class="orange" cx="24" cy="-78" r="9"/><circle class="ln thin" cx="22" cy="-78" r="15"/><circle class="coal" cx="27" cy="-81" r="1.6"/><path class="ln thin" d="M27 -73h6"/>`
      : `<path class="green" d="M12 -86q14-8 26 0l6 8-8 2-4 4q-12 2-20-4Z"/><path class="ln thin" d="M12 -86q14-8 26 0l6 8-8 2-4 4q-12 2-20-4Z"/><circle class="coal" cx="30" cy="-84" r="1.6"/><path class="ln thin" d="M22 -90l-4-8M28 -90l2-8"/>`}
    ${water(40, -72, 60, 7)}</g>`;
  const well = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="brown" x="-30" y="-30" width="60" height="30"/><rect class="ln thin" x="-30" y="-30" width="60" height="30"/>
    <ellipse class="blue" cx="0" cy="-30" rx="26" ry="6" opacity=".8"/><path class="ln thin" d="M-26 -30v-40h52v40M0 -70v26"/><rect class="brown" x="-6" y="-46" width="12" height="10"/></g>`;
  const box = (x, y, w, h, cls = 'pale', o = 0.55) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" opacity="${o}"/>`;

  // ---------- れきし ----------
  F['faucet-history'] = tl([
    { y: '1せいき', t: 'ポンペイの せいどうの せん', t2: 'あなの ある つつを まわす', c: 'brown' },
    { y: '1654ねん', t: 'えど たまがわじょうすい', t2: 'きの くだで いどまで', c: 'brown' },
    { y: '1845ねん', t: 'イギリス クライムズ', t2: 'ねじと ゴムで もれない じゃぐち', c: 'gray' },
    { y: '1887ねん', t: 'よこはまに きんだいすいどう', t2: 'ライオンの きょうようせん', c: 'yellow' },
    { y: '1894ねん', t: 'こくさんの きょうようせん', t2: 'とうきょうの たけいこうじょう', c: 'yellow' },
    { y: '1950ねん', t: 'ジス B 2061（きゅうすいせん）', c: 'blue' },
    { y: '1937ねん', t: 'モーエン あつい おゆで ひらめく', t2: '1945ねんに とっきょ', c: 'red' },
    { y: '1960ねんだい', t: 'にほん はじめての', t2: 'シングルレバー（トートー）', c: 'red' },
    { y: '2000ねん', t: 'あげると でるに そろう', c: 'green' },
  ].sort((a, b) => parseInt(a.y) - parseInt(b.y) || 0), 'じゃぐちの れきしの ねんぴょう。1せいきの ポンペイの せいどうの せんから、1845ねんの もれない じゃぐち、1887ねんの よこはまの ライオンの きょうようせん、1945ねんの レバー1ぽんの とっきょ、2000ねんの あげると でるまで');
  F['fh-edo-well'] = {
    alt: 'えどの すいどうは、いしや きの くだで「じょうすいいど」まで みずを みちびき、ひとびとは そこから みずを くみあげて つかった',
    box: '0 0 320 180',
    svg: `<path class="ln" d="M0 110h320"/><rect class="brown" x="0" y="124" width="200" height="16"/><rect class="ln thin" x="0" y="124" width="200" height="16"/>
      <path class="blue" d="M0 128h196v8H0Z" opacity=".6"/>${T(90, 160, 'きの くだ（もくひ）', 'tx-s')}
      <path class="brown" d="M196 124h16v-14h-16Z"/>${well(220, 110, 1)}${person(280, 110, 0.9, 'blue')}${A('M262 48q-14-10-30 0')}
      ${T(220, 26, 'じょうすいいど', 'tx')}${T(290, 160, 'くみあげる', 'tx-s')}`,
  };
  F['fh-wood-pipe-rot'] = {
    alt: 'みずの みちの よごれや、きの くだが くさる もんだいが おき、1886ねんの コレラの だいりゅうこうも あって、きんだいすいどうを もとめる こえが たかまった',
    box: '0 0 320 170',
    svg: `<rect class="brown" x="20" y="60" width="160" height="30"/><path class="ln thin" d="M20 60h160v30H20Z"/>
      <path class="coal" d="M70 60l8 12-6 10 10 8H60l6-12-8-8Z" opacity=".7"/><path class="coal" d="M130 90l-6-10 8-6-4-14h14l-4 14 6 16Z" opacity=".6"/>
      ${T(100, 112, 'くさる きの くだ', 'tx-s')}${A('M190 75h30')}
      <rect class="gray" x="232" y="60" width="70" height="30" rx="4"/><path class="ln thin" d="M232 60h70v30h-70Z"/>${T(267, 112, 'てつの くだへ', 'tx-s')}
      ${T(160, 146, '1886ねん コレラの だいりゅうこう', 'tx')}`,
  };
  F['fh-yokohama-salt'] = {
    alt: 'よこはまは うみを うめたてて ひろげた まちなので、ほとんどの いどみずは しおからくて のみみずに ならなかった',
    box: '0 0 320 170',
    svg: `<path class="blue" d="M0 120h320v50H0Z" opacity=".4"/><path class="pale" d="M0 120h200v-20H0Z"/><path class="ln thin" d="M0 100h200v20"/>
      ${well(110, 100, 1)}<path class="ln thin s-soft dash" d="M200 130q-40 0-80-20"/>${T(250, 150, 'しおからい うみ', 'tx-s')}
      ${ng(160, 40, 14)}${T(110, 160, 'いどみずは のめない', 'tx')}`,
  };
  F['fh-mizuuri'] = {
    alt: 'めいじの とうきょうでも、じょうすいが とどかない ちいきでは、のみみずを うる「みずうり（みずや）」に たよった',
    box: '0 0 320 170',
    svg: `<rect class="brown" x="40" y="70" width="40" height="44" rx="4"/><rect class="brown" x="200" y="70" width="40" height="44" rx="4"/><path class="ln thin" d="M40 70h40v44H40ZM200 70h40v44h-40Z"/>
      <ellipse class="blue" cx="60" cy="70" rx="18" ry="4"/><ellipse class="blue" cx="220" cy="70" rx="18" ry="4"/>
      <path class="ln" d="M40 44h200"/><path class="ln thin" d="M60 44v26M220 44v26"/>${person(140, 130, 1, 'brown')}
      ${T(160, 156, 'みずうり（みずや）', 'tx')}`,
  };
  F['faucet-fh-people'] = tl([
    { y: '1せいき', t: 'ポンペイ', t2: 'まわす つつの せいどうの せん', c: 'brown' },
    { y: '1845ねん', t: 'クライムズ（イギリス）', t2: 'ねじと ゴムの ざがね', c: 'gray' },
    { y: '1887ねん', t: 'よこはま（パーマーの しどう）', t2: 'ライオンの きょうようせん', c: 'yellow' },
    { y: '1894ねん', t: 'たけいこうじょう（とうきょう）', t2: 'こくさんの だい1ごう と いわれる', c: 'yellow' },
    { y: '1945ねん', t: 'モーエン（アメリカ）', t2: 'レバー1つで おんどと りょう', c: 'red' },
    { y: '1960ねんだい', t: 'とうようとうき（いまの トートー）', t2: 'にほん はじめての シングルレバー', c: 'red' },
  ], 'すこしずつ いまの かたちに した ひとたち。ポンペイ、クライムズ、よこはま、たけいこうじょう、モーエン、とうようとうき');
  F['fh-pompeii'] = {
    alt: 'ポンペイから でた 1せいきの せいどうの せんは、うえから あなの とおった つつが まわって、みずを ながしたり とめたり する。かぎで うごかした',
    box: '0 0 320 180',
    svg: `${[0, 1].map(i => { const x = 30 + i * 160, open = i === 1; return `
      <rect class="blue" x="${x}" y="80" width="${open ? 120 : 40}" height="16" opacity=".6"/><path class="ln thin" d="M${x} 78h120M${x} 98h120"/>
      <rect class="brown" x="${x + 40}" y="60" width="40" height="56" rx="4"/><path class="ln thin" d="M${x + 40} 60h40v56h-40Z"/>
      ${open ? `<rect class="blue" x="${x + 40}" y="80" width="40" height="16" opacity=".7"/>` : `<rect class="blue" x="${x + 52}" y="66" width="16" height="44" opacity=".7"/>`}
      <rect class="gray" x="${x + 54}" y="34" width="12" height="26"/><rect class="gray" x="${x + 44}" y="28" width="32" height="8" rx="3"/>`; }).join('')}
      ${T(90, 140, 'とじて いる', 'tx')}${T(250, 140, 'まわすと ひらく', 'tx')}${T(160, 168, 'つつの あなの むきを かえる', 'tx-s')}<path class="arw" d="M244 22q16-10 30 2"/>`,
  };
  F['fh-chrimes'] = {
    alt: '1845ねん、イギリスの クライムズが、ねじで べんを さげて、とりかえられる ゴムの ざがねで おさえる「もれない じゃぐち」の とっきょを とった',
    box: '0 0 320 190',
    svg: `<rect class="gray" x="120" y="20" width="16" height="90"/>${Array.from({ length: 7 }, (_, i) => `<path class="ln thin" d="M118 ${30 + i * 10}l20 6"/>`).join('')}
      <rect class="coal" x="104" y="110" width="48" height="10" rx="3"/>${T(200, 120, 'ゴムの ざがね', 'tx', 'start')}${A('M196 115h-38')}
      <path class="gray" d="M60 124h50v-4h36v4h50v20H60Z" opacity=".6"/><path class="ln thin" d="M60 124h50M146 124h50M60 144h136"/>
      <rect class="red" x="96" y="12" width="64" height="12" rx="6"/>${A('M220 40v40')}${T(250, 50, 'ねじで', 'tx-s')}${T(250, 66, 'さげる', 'tx-s')}
      ${T(160, 172, 'さいしょの もれない じゃぐち（1845ねん）', 'tx')}`,
  };
  F['fh-lion'] = {
    alt: '1887ねん、よこはまに にほんで はじめての きんだいすいどうが できた。まちかどの ししがしら きょうようせんは ライオンの くちから みずが でる。この としに 143き、いちばん おおい ころは やく600き',
    box: '0 0 320 190',
    svg: `${post(90, 160, 1.1, 'lion')}<path class="ln" d="M0 160h320"/>${T(220, 60, '1887ねん よこはま', 'tx')}${T(220, 84, '143き → やく600き', 'tx')}${T(220, 104, '（いちばん おおい ころ）', 'tx-s')}${T(90, 182, 'ししがしら きょうようせん', 'tx-s')}`,
  };
  F['fh-key'] = {
    alt: 'いえに じゃぐちは なく、いえいえは きょうようせんの かぎを もって みずを くみに いった。いえごとの せんは よほど ゆうふくな いえに かぎられた',
    box: '0 0 320 190',
    svg: `${post(80, 160, 1, 'lion')}<path class="ln" d="M0 160h320"/>
      <g transform="translate(150 70)"><circle class="yellow" cx="0" cy="0" r="10"/><circle class="ln thin" cx="0" cy="0" r="10"/><path class="ln" d="M10 0h30M32 0v8M40 0v8"/></g>
      ${person(230, 160, 1, 'brown')}<rect class="brown" x="248" y="120" width="22" height="26" rx="3"/>${T(220, 182, 'かぎを もって くみに いく', 'tx-s')}`,
  };
  F['fh-takei'] = {
    alt: '1894ねん、とうきょうの たけいこうじょうが よこはますいどうから たのまれ、ほんものを かりて きがたを つくって こくさんの きょうようせんを つくったと いわれる',
    box: '0 0 320 180',
    svg: `${post(70, 150, 0.9, 'lion')}${T(70, 172, 'ほんもの（かりる）', 'tx-s')}${A('M110 90h30')}
      <rect class="brown" x="146" y="60" width="50" height="70" rx="4" opacity=".7"/>${T(171, 150, 'きがた', 'tx-s')}${A('M204 90h20')}
      ${post(260, 150, 0.9, 'lion')}${T(260, 172, 'こくさん（1894ねん）', 'tx-s')}`,
  };
  F['fh-dragon'] = {
    alt: 'とうきょうの はじめの きょうようせんは みずの でぐちに りゅうが かたどられ「じゃたい てっちゅうしき きょうようせん」と よばれた。よこの あなに かぎを さして みずを だした',
    box: '0 0 320 190',
    svg: `${post(100, 160, 1.1, 'dragon')}<path class="ln" d="M0 160h320"/><circle cx="100" cy="116" r="12" style="fill:none;stroke:#c9634e;stroke-width:2"/>${A('M150 116h-34')}${T(200, 120, 'かぎあな', 'tx')}
      ${T(220, 50, 'りゅうの くち', 'tx')}${T(220, 72, '（1898ねん〜 とうきょう）', 'tx-s')}${T(100, 182, 'じゃたい てっちゅうしき きょうようせん', 'tx-s')}`,
  };
  F['fh-standard'] = {
    alt: '1926ねんに きゅうすいせんの さいしょの きかくが でき、くちの ふとさ 10・13・16・20・25ミリの 5しゅるいが きまった。1950ねんの おわりに JIS B 2061に なった',
    box: '0 0 320 170',
    svg: `${[10, 13, 16, 20, 25].map((d, i) => { const x = 40 + i * 58; return `<circle class="gray" cx="${x}" cy="70" r="${d * 1.1}"/><circle class="white" cx="${x}" cy="70" r="${d * 0.75}"/><circle class="ln thin" cx="${x}" cy="70" r="${d * 1.1}"/>${T(x, 120, d, 'tx')}`; }).join('')}
      ${T(160, 140, 'ミリ（1926ねんの 5しゅるい）', 'tx-s')}${T(160, 162, '1950ねん → ジス B 2061', 'tx')}`,
  };
  F['fh-moen'] = {
    alt: '1937ねん、モーエンは 2つの ハンドルの じゃぐちから あつい おゆが はねて ひらめいた。1945ねんの とっきょは、まぜかたと ながれる りょうを 1つの そうさぶで きめる じゃぐち',
    box: '0 0 320 190',
    svg: `<g transform="translate(80 70)"><rect class="gray" x="-46" y="-14" width="92" height="20" rx="8"/><rect class="gray" x="-7" y="-4" width="14" height="30" rx="4"/>
      <circle class="gray" cx="-34" cy="-22" r="12"/><circle cx="-34" cy="-22" r="5" style="fill:#c9634e"/><circle class="gray" cx="34" cy="-22" r="12"/><circle cx="34" cy="-22" r="5" style="fill:#6a98bd"/>
      <path class="red" d="M-5 26h10l8 30h-26Z" opacity=".7"/><path class="ln s-red" d="M14 40l12 4M14 50l14 10"/></g>${T(80, 150, '1937ねん あちち！', 'tx')}
      ${A('M150 80h30')}
      <g transform="translate(250 110)"><rect class="gray" x="-12" y="-56" width="24" height="52" rx="6"/><path class="gray" d="M4 -46h40v10H4Z"/><g transform="rotate(-24 -6 -58)"><rect class="gray" x="-10" y="-64" width="46" height="9" rx="4"/></g><path class="blue" d="M38 -36h8l1 30h-10Z" opacity=".7"/></g>
      ${T(250, 150, '1945ねん とっきょ', 'tx')}${T(250, 168, 'ハンドル 1つで', 'tx-s')}`,
  };
  F['fh-japan-lever'] = {
    alt: 'にほんでは 1952ねんに 1ハンドルの ミキシングバルブ、1960ねんだいに にほん はじめての シングルレバー、1962ねんに TOTOが うめこみがた サーモスタットを うりだした',
    box: '0 0 320 160',
    svg: `${[['1952ねん', 'ミキシング', 'バルブ'], ['1960ねんだい', 'シングル', 'レバー'], ['1962ねん', 'サーモ', 'スタット']].map(([y, a, b], i) => { const x = 56 + i * 104; return `${box(x - 48, 20, 96, 110, i === 1 ? 'red' : 'pale', 0.3)}${T(x, 44, y, 'tx')}${T(x, 84, a, 'tx-s')}${T(x, 100, b, 'tx-s')}`; }).join('')}
      ${T(160, 152, 'にほんの レバーと おんどの じどう ちょうせつ', 'tx-s')}`,
  };
  F['fh-2000'] = {
    alt: 'レバー1ぽんの じゃぐちは、2000ねん3がつの おわりで「あげると でる」に そろった',
    box: '0 0 320 150',
    svg: `<g transform="translate(120 120)"><rect class="gray" x="-12" y="-56" width="24" height="52" rx="6"/><path class="gray" d="M4 -46h40v10H4Z"/><g transform="rotate(-24 -6 -58)"><rect class="gray" x="-10" y="-64" width="46" height="9" rx="4"/></g><path class="blue" d="M38 -36h8l1 30h-10Z" opacity=".7"/></g>
      <path class="arw" d="M90 50q-10-20 6-30"/>${T(240, 70, '2000ねん', 'tx-b')}${T(240, 92, 'あげると でる', 'tx')}`,
  };
  F['fh-look-turns'] = {
    alt: 'おとなが まわす ハンドルの じゃぐちで、なんかい くらい まわすと みずが いっぱいに でるか かぞえる',
    box: '0 0 320 180',
    svg: `${tap(50, 80, 1.8, 40)}<path class="arw" d="M60 10q30-14 60 0"/>${T(90, 160, 'なんかい まわすと いっぱい？', 'tx')}
      ${kid(260, 160, 1.2)}${T(230, 70, '1かい、2かい…', 'tx-s')}`,
  };
  F['fh-look-museum'] = {
    alt: 'すいどうの しりょうかんや てんじで きょうようせんを みられたら、みずが でる くちの かたちと、かぎを さす あなを さがす',
    box: '0 0 320 190',
    svg: `${post(110, 170, 1.1, 'lion')}<path class="ln" d="M40 170h140"/><circle cx="110" cy="126" r="10" style="fill:none;stroke:#c9634e;stroke-width:2"/><circle cx="134" cy="85" r="20" style="fill:none;stroke:#c9634e;stroke-width:2"/>
      ${person(250, 170, 1)}${eye(206, 96)}${T(250, 56, 'くちの かたち', 'tx-s')}${T(250, 72, 'かぎあなは？', 'tx-s')}`,
  };

  // ---------- ことば ----------
  F['faucet-words'] = {
    alt: '「じゃぐち」の まえは「たつの くち」。「カラン」は オランダごの ツルと おなじ ことば。えいごの タップと フォーセットは たるの せん',
    box: '0 0 320 180',
    svg: `${box(6, 10, 148, 76)}${T(80, 40, 'じゃぐち', 'tx-b')}${T(80, 66, '← たつの くち', 'tx-s')}
      ${box(166, 10, 148, 76, 'glass')}${T(240, 40, 'カラン', 'tx-b')}${T(240, 66, '← オランダごの ツル', 'tx-s')}
      ${box(6, 96, 308, 76, 'pale', 0.35)}${T(160, 126, 'タップ ／ フォーセット', 'tx-b')}${T(160, 152, '← もとは たるの せん', 'tx-s')}`,
  };
  F['fw-tatsunokuchi'] = {
    alt: '「じゃぐち」は めいじの おわりごろに あらわれた ことば。それより まえは「たつの くち」「たつがしら」と いった',
    box: '0 0 320 160',
    svg: `${box(10, 30, 130, 80)}${T(75, 64, 'たつの くち', 'tx')}${T(75, 86, 'たつがしら', 'tx')}${T(75, 130, 'めいじの まえ', 'tx-s')}
      ${A('M150 70h30')}${box(190, 30, 120, 80, 'green', 0.2)}${T(250, 76, 'じゃぐち', 'tx-b')}${T(250, 130, 'めいじの おわりごろ〜', 'tx-s')}`,
  };
  F['fw-akutagawa'] = {
    alt: 'じしょの ようれいは、あくたがわ りゅうのすけの しょうせつ「ろじょう」（1919ねん）の「すいどうせんが じゃぐちを みっつ そろえて いた」',
    box: '0 0 320 160',
    svg: `<path class="pale" d="M40 30h110v100H40Z"/><path class="white" d="M150 30h110v100H150Z"/><path class="ln thin" d="M40 30h220v100H40ZM150 30v100"/>
      ${[0, 1, 2].map(i => `<path class="ln thin s-soft" d="M${240 - i * 18} 44v72"/>`).join('')}${tap(60, 70, 0.6)}${tap(60, 100, 0.6)}
      ${T(150, 150, '「ろじょう」1919ねん', 'tx')}`,
  };
  F['fw-three-theories'] = {
    alt: '「じゃぐち」の なまえの 3つの せつ。はしらを じゃばらと よんだ、ライオンの くちが りゅうに なった、りゅうの もとは へび',
    box: '0 0 320 200',
    svg: `${box(6, 10, 98, 140)}${box(111, 10, 98, 140)}${box(216, 10, 98, 140)}
      <rect class="gray" x="44" y="40" width="22" height="80" rx="4"/>${[0, 1, 2, 3, 4, 5].map(i => `<path class="ln thin" d="M44 ${48 + i * 12}h22"/>`).join('')}${T(55, 140, 'じゃばら', 'tx-s')}
      <circle class="yellow" cx="140" cy="60" r="14"/><circle class="orange" cx="142" cy="60" r="8"/>${A('M156 74l10 10')}<path class="green" d="M160 96q14-8 26 0l6 8-8 2-4 4q-12 2-20-4Z"/>${T(160, 140, 'ライオン→りゅう', 'tx-s')}
      <path class="green" d="M244 100q10-30 30-10t30-10" style="fill:none;stroke:#2e8a63;stroke-width:8;stroke-linecap:round"/>${T(265, 140, 'もとは へび', 'tx-s')}
      ${T(160, 176, 'どれが ただしいかは わかって いない', 'tx')}`,
  };
  F['fw-no-answer'] = {
    alt: 'としょかんは 3つの せつを しょうかいして「どれが ていせつか はっきり しなかった」と こたえ、すいどうれきしかんも「とも いわれて います」と いいきらずに かいて いる',
    box: '0 0 320 160',
    svg: `${[0, 1, 2].map(i => `<rect class="${['brown', 'blue', 'green'][i]}" x="${60 + i * 26}" y="${40 + i * 4}" width="20" height="${80 - i * 4}" rx="2"/>`).join('')}<path class="ln" d="M50 120h100"/>
      ${q(200, 70)}${q(240, 70)}${q(280, 70)}${T(240, 116, 'ていせつは ない', 'tx')}${T(160, 146, 'としょかんの こたえ', 'tx-s')}`,
  };
  F['fw-hebikuchi'] = {
    alt: '「へびくち」は、ひもの はしを わに した もの、つりざおの さきの いとを むすぶ ところ',
    box: '0 0 320 160',
    svg: `<path class="ln" style="stroke:#b0835a;stroke-width:4" d="M20 80h80q24 0 24-16t-24-16q-18 0-18 16"/>${T(80, 124, 'ひもの はしの わ', 'tx-s')}
      <path class="ln" style="stroke:#8a6a4a;stroke-width:4" d="M180 130L290 40"/><circle cx="290" cy="40" r="7" style="fill:none;stroke:#c9634e;stroke-width:2.5"/><path class="ln thin s-soft" d="M290 46v80"/>${T(240, 150, 'つりざおの さき', 'tx-s')}`,
  };
  F['fw-karan-sento'] = {
    alt: '「カラン」は オランダごの kraan から。いまは とくに せんとうなどの おおきな じゃぐちを さす ことが おおい',
    box: '0 0 320 170',
    svg: `<rect class="glass" x="0" y="20" width="320" height="100" opacity=".5"/>
      ${[50, 130, 210, 290].map(x => `<rect class="gray" x="${x - 26}" y="60" width="52" height="14" rx="6"/><circle class="red" cx="${x - 16}" cy="54" r="7"/><circle class="blue" cx="${x + 16}" cy="54" r="7"/><path class="gray" d="M${x - 4} 74h8v14h-8Z"/>`).join('')}
      <path class="ln" d="M0 120h320"/>${T(160, 150, 'せんとうの カラン', 'tx')}`,
  };
  F['fw-kraan-three'] = {
    alt: 'オランダごの kraan は、とりの ツル、にもつを つりあげる クレーン、かぎの ついた せん（ビールの せんなど）の 3つを さす',
    box: '0 0 320 180',
    svg: `${box(4, 10, 100, 130)}${box(110, 10, 100, 130)}${box(216, 10, 100, 130)}
      <path class="white" d="M40 100q-6-30 20-36l14-30 4 2-10 30q10 14-6 30Z"/><path class="ln thin" d="M40 100q-6-30 20-36l14-30 4 2-10 30q10 14-6 30Z"/><path class="red" d="M74 34l6-4 2 4Z"/><path class="ln thin" d="M54 100v20M62 100v20"/>
      <path class="ln" d="M140 120V40h50M140 50l20-10M188 40v40"/><rect class="brown" x="180" y="80" width="16" height="12"/>
      <rect class="brown" x="236" y="50" width="40" height="50" rx="10"/><rect class="gray" x="276" y="70" width="20" height="8"/><path class="gray" d="M290 78h6v10h-6Z"/>
      ${T(54, 160, 'ツル', 'tx')}${T(160, 160, 'クレーン', 'tx')}${T(266, 160, 'たるの せん', 'tx')}`,
  };
  F['fw-tap'] = {
    alt: 'えいごの tap は ふるい えいごの tæppa から。たぶん もとは たるの あなに さす さきぼそりの きの せん',
    box: '0 0 320 170',
    svg: `<rect class="brown" x="40" y="40" width="120" height="90" rx="30"/><path class="ln thin" d="M40 70h120M40 100h120"/>
      <path class="pale" d="M160 82l40-6v16l-40-6Z"/><path class="ln thin" d="M160 82l40-6v16l-40-6Z"/>${T(250, 80, 'きの せん', 'tx')}
      ${T(160, 160, 'タップ（イギリスで よく つかう）', 'tx-s')}`,
  };
  F['fw-faucet'] = {
    alt: 'faucet は きたアメリカの えいご。もとは たるの つうきあなの せん。ふるい フランスごの fausset から。いまの いみは 19せいきの なかばから',
    box: '0 0 320 170',
    svg: `<rect class="brown" x="40" y="50" width="120" height="90" rx="30"/><path class="ln thin" d="M40 80h120M40 110h120"/>
      <rect class="pale" x="92" y="36" width="16" height="16"/><path class="ln thin" d="M92 36h16v16H92Z"/>${A('M140 30h-26')}${T(200, 34, 'つうきあなの せん', 'tx-s')}
      ${T(240, 100, '19せいき〜', 'tx')}${T(240, 118, 'じゃぐちの いみに', 'tx-s')}${T(160, 162, 'フォーセット（アメリカ）', 'tx-s')}`,
  };
  F['fw-cock'] = {
    alt: 'ガスや みずの せんの「コック」は、えいごの おんどりと おなじ ことば。なぜ そう よぶかは はっきり しない。ドイツごでも おんどりが せんの いみ',
    box: '0 0 320 170',
    svg: `<g transform="translate(90 90)"><ellipse class="white" cx="0" cy="10" rx="34" ry="26"/><circle class="white" cx="26" cy="-18" r="14"/><path class="red" d="M20 -32q4-10 8-2q4-8 6 4Z"/><path class="yellow" d="M40 -18l10 4-10 2Z"/><circle class="coal" cx="30" cy="-20" r="2"/><path class="ln thin" d="M-34 10q0-26 40-20M-10 36v12M8 36v12"/></g>
      ${T(90, 160, 'おんどり（コック）', 'tx-s')}${T(170, 90, '＝？', 'tx-b')}
      <rect class="gray" x="214" y="80" width="80" height="16" rx="6"/><rect class="red" x="246" y="56" width="16" height="26" rx="4"/>${T(254, 160, 'コック（せん）', 'tx-s')}${q(290, 50)}`,
  };
  F['fw-official'] = {
    alt: 'くにの しょうれいは「すいせん」、JIS B 2061は「きゅうすいせん」と よぶ。「じゃぐち」は ふだんの ことば',
    box: '0 0 320 160',
    svg: `${box(6, 20, 98, 100, 'blue', 0.2)}${T(55, 60, 'すいせん', 'tx')}${T(55, 140, 'しょうれい', 'tx-s')}
      ${box(111, 20, 98, 100, 'green', 0.2)}${T(160, 60, 'きゅうすいせん', 'tx')}${T(160, 140, 'きかく', 'tx-s')}
      ${box(216, 20, 98, 100, 'pale')}${T(265, 60, 'じゃぐち', 'tx')}${T(265, 140, 'ふだん', 'tx-s')}
      ${tap(30, 96, 0.6)}${tap(136, 96, 0.6)}${tap(240, 96, 0.6)}`,
  };
  F['fw-look-shape'] = {
    alt: 'じゃぐちを よこから みて、ツルに みえるか、りゅうや へびの くちに みえるか、じぶんなら どの なまえを つけるか かんがえる',
    box: '0 0 320 180',
    svg: `${tap(30, 80, 2.2)}${eye(240, 50)}${T(250, 100, 'ツル？', 'tx')}${T(250, 122, 'りゅう？ へび？', 'tx')}${kid(260, 176, 0.9)}`,
  };
  F['fw-look-sento'] = {
    alt: 'せんとうや おんせんの あらいばで、ならんだ おおきな じゃぐち（カラン）の かたちを、いえの じゃぐちと くらべる。おゆの でる くちは さわらない',
    box: '0 0 320 170',
    svg: `${[50, 120].map(x => `<rect class="gray" x="${x - 26}" y="60" width="52" height="14" rx="6"/><circle class="red" cx="${x - 16}" cy="54" r="7"/><circle class="blue" cx="${x + 16}" cy="54" r="7"/><path class="gray" d="M${x - 4} 74h8v14h-8Z"/>`).join('')}
      ${T(85, 120, 'せんとう', 'tx')}${T(176, 70, '⇔', 'tx-b')}${tap(210, 70, 1.1)}${T(250, 120, 'いえ', 'tx')}${T(160, 156, 'かたちを くらべる', 'tx-s')}`,
  };
})();
