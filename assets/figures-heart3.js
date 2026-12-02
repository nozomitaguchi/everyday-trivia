// しんぞう: れきし（trivia/heart-history.md）
// ガレノス → ヴェサリウス → ファブリキウスの べん → ハーヴェイの かけざん → マルピーギ → ラエンネックの かみの つつ → しんでんけい
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const H = window.AHA_HEART;
  if (!H) return;
  const { T, go, line, card, heart, RED, PUR, O2, INK, GRAY, BLUE, GREEN, ORANGE, PINK } = H;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));

  // ほん（ひらいた）
  const book = (x, y, w = 90, h = 60, col = '#b0835a') => `
    <path d="M${x} ${y}L${x + w / 2} ${y + 8}L${x + w} ${y}V${y + h}L${x + w / 2} ${y + h + 8}L${x} ${y + h}Z" style="fill:#fffdf8;stroke:${col};stroke-width:2"/>
    ${line(`M${x + w / 2} ${y + 8}V${y + h + 8}`, col, 1.6)}
    ${[0, 1, 2, 3].map(i => line(`M${x + 8} ${y + 16 + i * 10}L${x + w / 2 - 8} ${y + 20 + i * 10}M${x + w / 2 + 8} ${y + 20 + i * 10}L${x + w - 8} ${y + 16 + i * 10}`, '#cfc6b4', 1.4)).join('')}`;
  // ひと（よこがお、むかしの いしゃ）
  const doctor = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">
      <path d="M-18 0V-56C-18 -70 18 -70 18 -56V0Z" style="fill:${o.coat || '#4d5b7a'}"/>
      <circle cx="0" cy="-82" r="15" style="fill:#f3d2b5;stroke:#5b4a3a;stroke-width:1.4"/>
      <path d="M-15 -86C-14 -100 14 -102 15 -88C8 -94-8 -94-15 -86Z" style="fill:${o.hair || '#7a5236'}"/>
      <circle cx="7" cy="-83" r="2" style="fill:#33322e"/></g>`;

  // うで（よこ）。かたが ひだり、てが みぎ
  const arm = (x, y) => `<path d="M${x} ${y - 22}H${x + 220}C${x + 236} ${y - 22} ${x + 250} ${y - 14} ${x + 250} ${y}C${x + 250} ${y + 14} ${x + 236} ${y + 22} ${x + 220} ${y + 22}H${x}Z" style="fill:#f3d2b5;stroke:#5b4a3a;stroke-width:1.6"/>`;

  F['heart-history'] = TL([
    { y: '2せいき', t: 'ちは かんぞうで つくられ、', t2: 'つかいきられる（ガレノス）', c: 'pale' },
    { y: '1555', t: 'しんぞうの かべに あなは', t2: 'みえない（ヴェサリウス）', c: 'pale' },
    { y: '1603', t: 'じょうみゃくの なかの', t2: 'べん（ファブリキウス）', c: 'blue' },
    { y: '1628', t: 'ちは わに なって', t2: 'めぐる（ハーヴェイ）', c: 'red' },
    { y: '1661', t: 'カエルの はいで', t2: 'つなぎめ（マルピーギ）', c: 'green' },
    { y: '1816', t: 'かみを まるめて', t2: 'ちょうしんき（ラエンネック）', c: 'orange' },
    { y: '1903', t: 'しんぞうの でんきを', t2: 'はかる（アイントホーフェン）', c: 'purple' },
  ], 'ちの めぐりと しんぞうの おとが わかって きた れきし：2せいき ガレノス、1555ねん ヴェサリウス、1603ねん ファブリキウス、1628ねん ハーヴェイ、1661ねん マルピーギ、1816ねん ラエンネック、1903ねん アイントホーフェン');

  F['hhi-people'] = {
    alt: 'すこしずつ わかって きた ひとたち：ガレノス、ヴェサリウス、ファブリキウス、ハーヴェイ、マルピーギ、ラエンネック、アイントホーフェン',
    box: '0 0 320 230',
    svg: `
      ${[['ガレノス', '2せいき', '#a89f8c'], ['ヴェサリウス', '1543', '#a89f8c'], ['ファブリキウス', '1603', BLUE], ['ハーヴェイ', '1628', RED], ['マルピーギ', '1661', GREEN], ['ラエンネック', '1816', ORANGE], ['アイントホーフェン', '1903', PUR]].map(([n, y, c], i) => {
        const x = i < 4 ? 30 : 180, yy = 50 + (i % 4) * 50;
        return `${doctor(x, yy + 10, 0.42, { coat: c })}${T(x + 20, yy - 6, n, 'tx', 'start')}${T(x + 20, yy + 10, y, 'tx-s', 'start')}`;
      }).join('')}`,
  };

  F['hhi-galen'] = {
    alt: 'ガレノスの かんがえ：たべものから かんぞうで ちが つくられ、じょうみゃくで からだに くばられ、からだで つかいきられる。もどって こない',
    box: '0 0 320 200',
    svg: `
      <circle cx="40" cy="70" r="20" style="fill:${ORANGE};stroke:${INK};stroke-width:1.4"/>
      ${T(40, 106, 'たべもの', 'tx-s')}
      ${go('M64 70H100', INK, 2.5)}
      <path d="M110 50C150 40 190 50 196 66C200 84 170 96 130 92C110 90 104 64 110 50Z" style="fill:#9c4f43;stroke:${INK};stroke-width:1.4"/>
      ${T(152, 76, 'かんぞう', 'tx-w')}
      ${go('M200 72H238', PUR, 3)}
      <rect x="244" y="44" width="62" height="56" rx="16" style="fill:#f0e2b0;stroke:${INK};stroke-width:1.4"/>
      ${T(275, 76, 'からだ', 'tx-k')}
      ${T(275, 128, 'つかいきる', 'tx')}
      <path d="M262 136l26 22M288 136l-26 22" style="stroke:${RED};stroke-width:3;stroke-linecap:round" opacity="0"/>
      ${line('M230 160C170 186 100 186 40 160', GRAY, 2, '6 6')}
      <path d="M128 160l24 24M152 160l-24 24" style="stroke:${RED};stroke-width:3.5;stroke-linecap:round"/>
      ${T(200, 190, 'もどって こない', 'tx-s')}`,
  };

  F['hhi-pores'] = {
    alt: 'ガレノスの かんがえでは、しんぞうの みぎの へやの ちは、まんなかの かべの「みえない あな」を しみとおって ひだりへ うつる。この あなは、せんねん いじょう なぞだった',
    box: '0 0 320 200',
    svg: `
      <path d="M150 30C80 30 50 90 70 130C90 166 130 176 150 176Z" style="fill:${PUR};opacity:.6;stroke:${INK};stroke-width:1.4"/>
      <path d="M170 30C240 30 270 90 250 130C230 166 190 176 170 176Z" style="fill:${RED};opacity:.6;stroke:${INK};stroke-width:1.4"/>
      <rect x="150" y="30" width="20" height="146" style="fill:#e6c4b6;stroke:${INK};stroke-width:1.4"/>
      ${[60, 90, 120, 150].map(y => `<circle cx="160" cy="${y}" r="3" style="fill:none;stroke:${INK};stroke-width:1.2;stroke-dasharray:2 2"/>`).join('')}
      ${go('M110 104H186', INK, 2, '5 4')}
      ${T(160, 194, '？ みえない あな ？', 'tx')}
      ${T(100, 60, 'みぎ', 'tx-k')}${T(222, 60, 'ひだり', 'tx-k')}`,
  };

  F['hhi-vesalius'] = {
    alt: 'ヴェサリウスは 1543ねんの ほんでは「みえない とおりみち」と かいたが、1555ねんの ほんでは「かべを とおる ちは まったく ない」と かいた',
    box: '0 0 320 190',
    svg: `
      ${book(20, 40, 120, 76)}${T(80, 30, '1543', 'tx-b')}
      ${T(80, 146, 'みえない', 'tx')}${T(80, 164, 'とおりみち？', 'tx')}
      ${go('M150 80H170', INK, 2.5)}
      ${book(180, 40, 120, 76, RED)}${T(240, 30, '1555', 'tx-b')}
      ${T(240, 146, 'かべを とおる', 'tx')}${T(240, 164, 'ちは ない', 'tx')}`,
  };

  // じょうみゃく と べん
  const vein = (x, y, w, open) => `
    <rect x="${x}" y="${y - 18}" width="${w}" height="36" rx="18" style="fill:${PUR};opacity:.35;stroke:${PUR};stroke-width:2"/>
    ${open
      ? `<path d="M${x + w / 2} ${y - 17}L${x + w / 2 + 24} ${y - 13}M${x + w / 2} ${y + 17}L${x + w / 2 + 24} ${y + 13}" style="stroke:${BLUE};stroke-width:4;stroke-linecap:round"/>`
      : `<path d="M${x + w / 2} ${y - 17}L${x + w / 2 + 16} ${y}M${x + w / 2} ${y + 17}L${x + w / 2 + 16} ${y}" style="stroke:${BLUE};stroke-width:4;stroke-linecap:round"/>`}`;

  F['hhi-valves'] = {
    alt: 'ファブリキウスは 1603ねんに、じょうみゃくの なかの ちいさな べんの ほんを だした。ハーヴェイの せんせいで、うでの じょうみゃくの べんの えは のちに ハーヴェイが つかった',
    box: '0 0 320 200',
    svg: `
      ${arm(20, 80)}
      ${line('M40 80C100 76 160 84 250 80', PUR, 4)}
      ${[80, 140, 200].map(x => `<path d="M${x} 74q8 6 0 12" style="fill:none;stroke:${BLUE};stroke-width:3"/>`).join('')}
      ${T(150, 30, 'うでの じょうみゃくの こぶ＝べん', 'tx')}
      ${book(110, 120, 100, 56, BLUE)}
      ${T(160, 196, '1603ねん ファブリキウスの ほん', 'tx-s')}`,
  };

  F['hhi-valve-one-way'] = {
    alt: 'じょうみゃくの べんは、ちが しんぞうの ほうへ ながれる ときは ひらき、ぎゃくに もどろうと すると とじる',
    box: '0 0 320 200',
    svg: `
      ${vein(30, 56, 260, true)}
      ${go('M50 56H120', PUR, 3)}${go('M200 56H270', PUR, 3)}
      ${T(160, 24, 'しんぞうの ほうへ → ひらく', 'tx')}
      ${vein(30, 146, 260, false)}
      ${go('M120 146H60', RED, 3)}
      <path d="M190 132l14 28M204 132l-14 28" style="stroke:${RED};stroke-width:0" />
      ${T(160, 192, 'ぎゃくに もどろうと → とじる', 'tx')}`,
  };

  F['hhi-calc'] = {
    alt: 'ハーヴェイの かけざん：ひだりの しんしつには 2オンス（やく 57グラム）より おおくの ちが はいる。1かいに その 8ぶんの 1しか おしださなくても、30ぷんに 1000かいより おおく うつ',
    box: '0 0 320 200',
    svg: `
      ${heart(56, 80, 0.8)}
      ${T(56, 140, '1かいに すこし', 'tx-s')}${T(56, 156, '（8ぶんの 1でも）', 'tx-s')}
      ${T(130, 88, '×', 'tx-b')}
      ${card(150, 46, 150, 70)}
      ${T(225, 76, '30ぷんに', 'tx')}${T(225, 100, '1000かい いじょう', 'tx-b')}
      ${T(160, 186, 'しんしつには 2オンス（やく 57グラム）より おおく はいる', 'tx-s')}`,
  };

  F['hhi-calc-result'] = {
    alt: '30ぷんで おしだされる ちを たすと、からだの なかの ち ぜんぶより おおく なる。たべものから つくれる りょうでも ない。だから おなじ ちが ぐるぐる もどって くる',
    box: '0 0 320 210',
    svg: `
      <rect x="30" y="40" width="110" height="120" rx="8" style="fill:#fffdf8;stroke:${INK};stroke-width:1.6"/>
      <rect x="34" y="48" width="102" height="108" rx="6" style="fill:${RED};opacity:.8"/>
      <path d="M40 48C40 20 60 14 70 30C80 10 110 14 112 40" style="fill:${RED};opacity:.8"/>
      ${T(85, 106, 'あふれる！', 'tx-w')}
      ${T(85, 182, '30ぷんの ちの りょう', 'tx-s')}${T(85, 198, '＞ からだの ち ぜんぶ', 'tx-s')}
      ${heart(240, 100, 0.7)}
      <path d="M240 44A56 56 0 1 1 186 116" style="fill:none;stroke:${RED};stroke-width:4;stroke-linecap:round"/>
      ${go('M190 124L184 112', RED, 4)}
      ${T(240, 182, 'おなじ ちが', 'tx')}${T(240, 198, 'ぐるぐる まわる', 'tx')}`,
  };

  F['hhi-ligature'] = {
    alt: 'うでを ほどほどに しばると、しばった ところより てがわの じょうみゃくが ふくらむ。ちは どうみゃくで ての さきへ いき、じょうみゃくで しんぞうへ もどる',
    box: '0 0 320 200',
    svg: `
      ${arm(30, 90)}
      <rect x="118" y="62" width="14" height="56" rx="4" style="fill:${ORANGE};stroke:${INK};stroke-width:1.4"/>
      ${T(125, 50, 'ひも', 'tx-s')}
      ${line('M40 80C80 78 100 80 118 80', PUR, 4)}
      <path d="M132 80C170 74 200 86 240 78" style="fill:none;stroke:${PUR};stroke-width:9;stroke-linecap:round"/>
      ${go('M50 106H110', RED, 2.5)}${T(60, 136, 'どうみゃく → て', 'tx-s', 'start')}
      ${go('M232 66H150', PUR, 2.5)}${T(250, 136, 'じょうみゃくが ふくらむ', 'tx-s')}
      ${T(40, 186, 'かた', 'tx-s', 'start')}${T(286, 186, 'て', 'tx-s')}`,
  };

  F['hhi-malpighi'] = {
    alt: 'マルピーギは 1661ねん、けんびきょうで カエルの はいを みて、どうみゃくと じょうみゃくが つながって いる ところを みた',
    box: '0 0 320 210',
    svg: `
      <g transform="translate(70 120)">
        <rect x="-10" y="40" width="70" height="12" rx="4" style="fill:#7d8a8e"/>
        <rect x="18" y="-60" width="16" height="70" rx="5" transform="rotate(-18 26 -25)" style="fill:#9aa4a7;stroke:${INK};stroke-width:1.2"/>
        <rect x="0" y="12" width="56" height="8" rx="3" style="fill:#7d8a8e"/>
        <path d="M36 18V40" style="stroke:#7d8a8e;stroke-width:6"/>
      </g>
      <circle cx="226" cy="100" r="74" style="fill:#fffdf8;stroke:${INK};stroke-width:2"/>
      ${line('M162 70C190 72 200 86 214 90', RED, 5)}
      ${line('M290 70C262 72 252 86 238 90', PUR, 5)}
      ${line('M214 90C220 110 232 110 238 90M214 90C214 120 238 124 238 90M214 90C206 132 246 134 238 90', '#c9634e', 1.8)}
      ${T(180, 60, 'どうみゃく', 'tx-s')}${T(274, 60, 'じょうみゃく', 'tx-s')}
      ${T(226, 160, 'つなぎめ', 'tx')}
      ${T(70, 198, 'カエルの はいを みる', 'tx-s')}`,
  };

  F['hhi-ear'] = {
    alt: 'むかしは、おいしゃさんが かんじゃの むねに じかに みみを あてて、からだの なかの おとを きいて いた（ちょくせつ ちょうしん）',
    box: '0 0 320 190',
    svg: `
      <rect x="40" y="110" width="240" height="40" rx="12" style="fill:#e8e2d4;stroke:${INK};stroke-width:1.4"/>
      <path d="M70 110C70 84 220 84 240 110Z" style="fill:#f3d2b5;stroke:#5b4a3a;stroke-width:1.4"/>
      <circle cx="262" cy="98" r="16" style="fill:#f3d2b5;stroke:#5b4a3a;stroke-width:1.4"/>
      <path d="M150 74C150 60 120 40 96 40H70V70H110Z" style="fill:#6b5a48"/>
      <circle cx="150" cy="78" r="14" style="fill:#f3d2b5;stroke:#5b4a3a;stroke-width:1.4"/>
      <path d="M138 70C142 60 158 60 162 70C154 66 146 66 138 70Z" style="fill:#7a5236"/>
      <path d="M150 84q5 3 2 7" style="fill:none;stroke:#5b4a3a;stroke-width:1.4"/>
      ${T(160, 26, 'むねに じかに みみを あてる', 'tx')}
      ${T(160, 178, 'ヒポクラテスの じだいから', 'tx-s')}`,
  };

  F['hhi-problem'] = {
    alt: '1816ねん、ラエンネックは しんぞうの びょうきが うたがわれる わかい おんなの ひとを みた。てを あてても むねを たたいても わからず、みみを あてるのも ためらわれた',
    box: '0 0 320 200',
    svg: `
      ${doctor(90, 170, 1.1, { coat: '#3f4a63' })}
      <g transform="translate(220 170) scale(1.1)">
        <path d="M-22 0V-56C-22 -72 22 -72 22 -56V0Z" style="fill:${PINK}"/>
        <circle cx="0" cy="-84" r="15" style="fill:#f3d2b5;stroke:#5b4a3a;stroke-width:1.4"/>
        <path d="M-16 -86C-16 -104 16 -104 16 -86L18 -66C10 -76-10 -76-18 -66Z" style="fill:#7a5236"/>
      </g>
      ${T(150, 40, '？', 'tx-b')}${T(150, 64, 'どう きこう', 'tx')}
      ${T(160, 194, 'てでも たたいても わからない', 'tx-s')}`,
  };

  F['hhi-paper'] = {
    alt: 'ラエンネックは、ながい ぼうの はしで ピンで ひっかく おとが はんたいの はしで きこえる ことを おもいだし、かみを かたく まるめて つつに した。むねに あてると しんぞうの おとが はっきり きこえた',
    box: '0 0 320 210',
    svg: `
      <rect x="20" y="30" width="200" height="12" rx="4" style="fill:#b0835a"/>
      ${T(24, 22, 'ぼう：はしの カリカリが きこえる', 'tx-s', 'start')}
      <path d="M224 36q10 -8 20 0" style="fill:none;stroke:${INK};stroke-width:1.6"/>
      <g transform="translate(60 120) rotate(-8)">
        <rect x="0" y="-16" width="170" height="32" rx="6" style="fill:#fffdf8;stroke:${INK};stroke-width:1.6"/>
        ${[30, 60, 90, 120, 150].map(x => line(`M${x} -16V16`, '#cfc6b4', 1.2)).join('')}
        <ellipse cx="170" cy="0" rx="6" ry="16" style="fill:#e6e0d2;stroke:${INK};stroke-width:1.4"/>
      </g>
      ${heart(36, 128, 0.42, { beat: true })}
      ${T(140, 176, 'かみの たばを まるめた つつ', 'tx')}
      ${T(280, 110, 'みみ', 'tx-s')}
      ${T(160, 200, 'じかに あてるより はっきり', 'tx-s')}`,
  };

  F['hhi-name'] = {
    alt: '「ステトスコープ」は ギリシャごの「ステートス（むね）」と「スコペイン（みる）」から。ラエンネックは ふだんは「つつ」と よんだ。1819ねん8がつに ほんを だした',
    box: '0 0 320 200',
    svg: `
      ${card(16, 30, 130, 56)}${T(81, 54, 'ステートス', 'tx')}${T(81, 74, '＝むね', 'tx-s')}
      ${T(160, 64, '＋', 'tx-b')}
      ${card(174, 30, 130, 56)}${T(239, 54, 'スコペイン', 'tx')}${T(239, 74, '＝みる', 'tx-s')}
      ${go('M160 96V116', INK, 2.5)}
      ${card(56, 124, 208, 44, '#f0e2b0')}${T(160, 152, 'ステトスコープ', 'tx-b')}
      ${T(160, 192, '1819ねん8がつに ほんに まとめた', 'tx-s')}`,
  };

  F['hhi-japan'] = {
    alt: 'ながさき だいがくには、モーニッケが ヨーロッパから にほんに もって きた、にほんで いちばん ふるい ちょうしんきが のこって いる',
    box: '0 0 320 190',
    svg: `
      <path d="M40 90C60 80 70 70 92 80C110 60 140 70 136 96C150 110 130 136 104 128C80 140 50 130 40 90Z" style="fill:${GREEN};opacity:.5"/>
      ${T(88, 160, 'ヨーロッパ', 'tx-s')}
      ${go('M150 96C180 72 200 70 218 84', INK, 2.5, '6 5')}
      <rect x="226" y="60" width="76" height="90" rx="6" style="fill:#cde2e8;opacity:.6;stroke:${INK};stroke-width:1.6"/>
      <rect x="226" y="140" width="76" height="14" rx="3" style="fill:#b0835a"/>
      ${T(264, 100, 'にほんで', 'tx-s')}${T(264, 116, 'さいこの', 'tx-s')}${T(264, 132, 'ちょうしんき', 'tx-s')}
      ${T(264, 170, 'ながさきへ', 'tx-s')}
      ${T(200, 30, 'にほんで いちばん ふるい ちょうしんき', 'tx')}`,
  };

  F['hhi-ecg'] = {
    alt: 'アイントホーフェンは 1903ねんに、からだの ひょうめんを ながれる しんぞうの とても よわい でんきを はかる そうちを つくった。おとでなく でんきの なみで リズムが みえる',
    box: '0 0 320 180',
    svg: `
      <rect x="16" y="30" width="288" height="100" rx="8" style="fill:#fffdf8;stroke:${INK};stroke-width:1.4"/>
      ${[1, 2, 3, 4, 5, 6, 7, 8].map(i => line(`M${16 + i * 32} 30V130`, '#efd9d3', 1)).join('')}
      ${line('M16 90H50L58 82L66 90H80L86 98L94 44L102 110L108 90H130L142 74L156 90H176L184 82L192 90H206L212 98L220 44L228 110L234 90H256L268 74L282 90H304', RED, 2.4)}
      ${T(160, 156, '1903ねん：しんぞうの でんきの なみ', 'tx')}
      ${T(160, 174, '1924ねん ノーベルしょう', 'tx-s')}`,
  };

  F['hhi-look'] = {
    alt: 'おいしゃさんの ちょうしんきの、むねに あてる まるい ところと、みみに いれる ところを みる。ラエンネックの かみの つつと くらべる',
    box: '0 0 320 200',
    svg: `
      <g transform="translate(90 40)">
        <path d="M-20 0C-24 40-10 60 0 80M20 0C24 40 10 60 0 80" style="fill:none;stroke:#5b6670;stroke-width:4;stroke-linecap:round"/>
        <circle cx="-20" cy="0" r="5" style="fill:#33322e"/><circle cx="20" cy="0" r="5" style="fill:#33322e"/>
        <path d="M0 80V110" style="stroke:#5b6670;stroke-width:5"/>
        <circle cx="0" cy="124" r="16" style="fill:#c8ccd0;stroke:${INK};stroke-width:1.6"/>
      </g>
      ${T(90, 28, 'みみに いれる', 'tx-s')}${T(90, 190, 'むねに あてる', 'tx-s')}
      ${T(160, 110, 'くらべる', 'tx')}
      <g transform="translate(200 100) rotate(-70)">
        <rect x="-50" y="-12" width="100" height="24" rx="5" style="fill:#fffdf8;stroke:${INK};stroke-width:1.6"/>
      </g>
      ${T(240, 190, 'かみの つつ', 'tx-s')}`,
  };
})();
