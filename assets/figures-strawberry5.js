// いちご（5）: ことば（trivia/strawberry-words.md）。いちびこ → わみょうしょう → ひょう → 苺の じ → いろいろな いちご → まくらのそうし → オランダイチゴ
// → ストロベリー → つぶの せつ → ストルーの せつ → フラガリア → アナナッサ → ドイツご → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_STRAWBERRY || {};
  const none = () => '';
  const T = S.T || ((x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`);
  const C = S.C || { red: '#c9634e', redD: '#9e4434', ach: '#e5b844', achD: '#a8842a', leaf: '#2e8a63', green: '#cfe4b5', embD: '#5f9a55', paper: '#faf6ec', soil: '#e6d3b3', soilD: '#c9a77e' };
  const panel = S.panel || ((x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`);
  const arrow = S.arrow || none, ring = S.ring || none, eye = S.eye || none, cross = S.cross || none;
  const berry = S.berry || none, achene = S.achene || none, ground = S.ground || none, plant = S.plant || none;
  const f1 = n => (+n).toFixed(1);
  const bg = (h = 190) => panel(4, 4, 312, h - 8, C.paper, 0.9);
  // たてがきの まきもの
  const scroll = (x, y, w, h, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:#f0e2b0;stroke:#b0835a;stroke-width:1.4"/>
      <rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="8" rx="4" style="fill:#b0835a"/><rect x="${x - 4}" y="${y + h - 4}" width="${w + 8}" height="8" rx="4" style="fill:#b0835a"/>
      ${lines.map((l, i) => `<text class="tx-k" x="${x + w - 16 - i * 22}" y="${y + 22}" style="writing-mode:vertical-rl">${l}</text>`).join('')}`;
  // きいちご（つぶつぶの まるい み）
  const raspberry = (x, y, r = 12, col = '#e07a6e') => {
    let g = '';
    for (let i = 0; i < 7; i++) {
      const a = i * Math.PI * 2 / 6;
      const px = i === 6 ? x : x + Math.cos(a) * r * 0.5, py = i === 6 ? y : y + Math.sin(a) * r * 0.5;
      g += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(r * 0.42)}" style="fill:${col};stroke:#a24a38;stroke-width:0.7"/>`;
    }
    return g;
  };
  const snakeBerry = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#d9534a;stroke:#a24a38;stroke-width:0.8"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${f1(x + Math.cos(i) * r * 0.5)}" cy="${f1(y + Math.sin(i) * r * 0.5)}" r="1" style="fill:#f6ecd2"/>`).join('')}`;
  const strawBundle = (x, y) => `${Array.from({ length: 9 }, (_, i) => `<path d="M${x - 16 + i * 4} ${y + 30}L${x - 8 + i * 2} ${y - 30}" style="stroke:#e5b844;stroke-width:2.4;stroke-linecap:round"/>`).join('')}<path d="M${x - 14} ${y}h28" style="stroke:#b0835a;stroke-width:3"/>`;

  F['strawberry-words'] = {
    alt: '「いちご」と いう ことばの うつりかわり。むかしは「いちびこ」、やがて「いちご」。えいごは ストロベリー',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${berry(70, 96, 46)}
      ${T(210, 60, 'いちびこ', 'tx-b')}${arrow(210, 70, 210, 92)}${T(210, 116, 'いちご', 'tx-b')}
      ${T(210, 154, 'ストロベリー', 'tx')}
      ${T(160, 182, 'なまえは どこから？', 'tx-s')}`,
  };

  F['sbw-ichibiko'] = {
    alt: '720ねんの『にほんしょき』に「いちびこ」と よみが ついて いる。「いちご」の ふるい よびな',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${scroll(40, 30, 90, 140, ['伊致寐姑'])}
      ${T(85, 194, 'にほんしょき（720ねん）', 'tx-s')}
      ${arrow(146, 100, 182, 100)}
      ${T(240, 92, 'い ち び こ', 'tx-b')}
      ${T(240, 120, 'いちごの ふるい よびな', 'tx-s')}`,
  };

  F['sbw-wamyosho'] = {
    alt: '「いちびこ」から「いちご」へ。しんせんじきょうでは「いちびこ」、わみょうるいじゅしょうでは「いちご」と かかれて いる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${scroll(30, 30, 64, 120, ['伊致寐姑'])}${scroll(128, 30, 64, 120, ['一比古'])}${scroll(226, 30, 64, 120, ['伊知古'])}
      ${arrow(98, 90, 122, 90)}${arrow(196, 90, 220, 90)}
      ${T(62, 172, 'いちびこ', 'tx-s')}${T(160, 172, 'いちびこ', 'tx-s')}${T(258, 172, 'いちご', 'tx')}`,
  };

  F['sbw-table'] = {
    alt: 'ひょう。にほんしょき（720ねん）は いちびこ、しんせんじきょうも いちびこ、わみょうるいじゅしょう（931〜938ねんごろ）は いちご',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${[['にほんしょき', '伊致寐姑', 'いちびこ'], ['しんせんじきょう', '一比古', 'いちびこ'], ['わみょうしょう', '伊知古', 'いちご']].map(([a, b, c], i) => `
        <rect x="16" y="${22 + i * 46}" width="288" height="38" rx="6" style="fill:${['#f0e2b0', '#f4e8c4', '#f8eed6'][i]}"/>
        ${T(26, 46 + i * 46, a, 'tx-k', 'start')}${T(196, 46 + i * 46, b, 'tx-k')}${T(290, 46 + i * 46, c, 'tx-k', 'end')}`).join('')}
      ${T(160, 172, 'じだいが あとに なるほど「いちご」', 'tx-s')}`,
  };

  F['sbw-kanji'] = {
    alt: 'かんじの「苺」は くさかんむりに「母」。こどもの かぶを どんどん うむからと いう せつが ある（せつは いろいろ）',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <text class="tx-b" x="70" y="116" text-anchor="middle" style="font-size:72px">苺</text>
      ${T(70, 160, 'くさ ＋ はは', 'tx-s')}
      ${ground(140, 130, 170, 26)}
      ${plant(170, 130, 40)}${plant(230, 130, 30)}${plant(282, 130, 22)}
      <path d="M176 128Q200 110 226 128M234 128Q258 114 278 128" style="fill:none;stroke:${C.embD};stroke-width:2"/>
      ${T(226, 176, 'こどもの かぶを うむ？', 'tx-s')}`,
  };

  F['sbw-kinds'] = {
    alt: 'むかしの「いちご」は、キイチゴや ヘビイチゴなど のやまの ちいさな み を まとめた よびな。いまの あかい いちごは オランダイチゴ',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${raspberry(60, 80, 22)}${T(60, 130, 'キイチゴ', 'tx-s')}
      ${snakeBerry(160, 82, 16)}${T(160, 130, 'ヘビイチゴ', 'tx-s')}
      ${berry(260, 82, 28)}${T(260, 130, 'オランダイチゴ', 'tx-s')}
      <path d="M24 146H296" style="stroke:#b9b2a2;stroke-width:1.4"/>
      ${T(160, 172, 'みんな「いちご」', 'tx')}`,
  };

  F['sbw-makura'] = {
    alt: 'まくらのそうし に「とても かわいい おさなごが いちごなどを たべて いる」と ある。この いちごは いまの あかい いちごでは ない',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <circle cx="80" cy="80" r="26" style="fill:#f2d2b6;stroke:#9b7d63;stroke-width:1.2"/>
      <path d="M54 74q26 -40 52 0" style="fill:#4b4a42"/>
      <path d="M50 150q30 -50 60 0z" style="fill:#e3aab2"/>
      ${raspberry(122, 104, 14)}
      ${T(80, 176, 'へいあんじだいの いちご', 'tx-s')}
      ${T(236, 70, 'ちごの、', 'tx')}${T(236, 92, 'いちごなど', 'tx')}${T(236, 114, 'くひたる', 'tx')}
      ${T(236, 150, 'まくらのそうし', 'tx-s')}`,
  };

  F['sbw-oranda'] = {
    alt: 'いまの あかい いちごは、えどじだいの おわりに ヨーロッパの ふねで きたので「オランダイチゴ」',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#cde2e8', 0.8)}
      <g transform="translate(96 110)"><path d="M-40 0h80l-12 16h-56z" style="fill:#b0835a;stroke:#7d5a3a;stroke-width:1.2"/><path d="M0 0v-50" style="stroke:#7d5a3a;stroke-width:2"/><path d="M2 -48l28 20h-28zM-2 -46l-24 30h24z" style="fill:#fff;stroke:#9fb4be"/></g>
      ${arrow(150, 90, 196, 90)}
      ${berry(240, 86, 30)}
      ${T(240, 140, 'オランダイチゴ', 'tx')}
      ${T(96, 152, 'ヨーロッパの ふね', 'tx-s')}`,
  };

  F['sbw-straw'] = {
    alt: 'えいごの ストロベリーは、ふるい えいごの「わら」と「ベリー」を あわせた ことば。12せいきより まえから つかわれて いる',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${strawBundle(64, 86)}${T(64, 146, 'わら（ストロー）', 'tx-s')}
      ${T(120, 94, '＋', 'tx-b')}
      ${raspberry(170, 86, 18, '#8f83bf')}${T(170, 146, 'ベリー', 'tx-s')}
      ${T(214, 94, '＝', 'tx-b')}
      ${berry(264, 86, 28)}${T(264, 146, 'ストロベリー', 'tx-s')}`,
  };

  F['sbw-achene'] = {
    alt: 'なぜ「わら」？ ひょうめんの つぶが わらくずの ように みえるから、と いう せつ',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${berry(84, 90, 50)}${ring(96, 90, 14)}
      ${arrow(124, 86, 170, 86)}
      ${Array.from({ length: 8 }, (_, i) => `<path d="M${196 + i * 12} ${70 + (i % 3) * 8}l8 ${12 - (i % 2) * 4}" style="stroke:#e5b844;stroke-width:3;stroke-linecap:round"/>`).join('')}
      ${T(240, 128, 'わらくずに にてる？', 'tx')}
      ${T(160, 170, 'ひとつの せつ（まだ きまって いない）', 'tx-s')}`,
  };

  F['sbw-strew'] = {
    alt: 'べつの せつ。ランナーで まきちらす ように ひろがるから「ストルー（まきちらす）」。わらを しくからと いう せつには、そだてる まえから よんで いたと はんたいが ある',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${ground(10, 90, 300, 24)}
      ${plant(50, 90, 30)}${plant(130, 90, 24)}${plant(200, 90, 20)}${plant(262, 90, 16)}
      <path d="M56 88Q90 70 126 88M136 88Q166 74 196 88M204 88Q232 78 258 88" style="fill:none;stroke:${C.embD};stroke-width:2"/>
      ${T(160, 32, 'ストルー（まきちらす）？', 'tx')}
      ${strawBundle(70, 150)}${cross(70, 150, 14)}
      ${T(196, 146, 'わらを しくから？', 'tx-s')}${T(196, 164, 'なまえの ほうが ふるい', 'tx-s')}`,
  };

  F['sbw-fragaria'] = {
    alt: 'がくめいの フラガリアは、ラテンごで いちごを いう フラグムから。きたヨーロッパの かみさまの なまえから と いう べつの せつめいも ある',
    box: '0 0 320 180',
    svg: `${bg(180)}
      <rect x="20" y="40" width="130" height="54" rx="8" style="fill:#e3eef5"/>${T(85, 64, 'ラテンご', 'tx-k')}${T(85, 82, 'フラグム', 'tx-k')}
      ${arrow(156, 66, 186, 66)}
      ${T(246, 72, 'フラガリア', 'tx-b')}
      <rect x="20" y="114" width="280" height="40" rx="8" style="fill:#f6ecd2"/>${T(160, 139, 'べつの せつ：かみさま「フリッグ」', 'tx-k')}`,
  };

  F['sbw-ananassa'] = {
    alt: 'いまの いちごの がくめいは フラガリア×アナナッサ。アナナッサは かおりや あじが にて いた パイナップル（アナナス）から',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${T(160, 40, 'フラガリア × アナナッサ', 'tx-b')}
      ${berry(90, 110, 32)}
      ${arrow(140, 110, 176, 110)}
      <g transform="translate(232 112)"><ellipse cx="0" cy="8" rx="18" ry="24" style="fill:#e5b844;stroke:#a8842a;stroke-width:1.2"/><path d="M0 -14l-10 -20M0 -14l0 -24M0 -14l10 -20" style="stroke:${C.leaf};stroke-width:3;stroke-linecap:round"/></g>
      ${T(232, 168, 'パイナップル', 'tx-s')}${T(90, 168, 'かおりが にてる', 'tx-s')}`,
  };

  F['sbw-erdbeere'] = {
    alt: 'ドイツごの エーアトベーレは「つち（じめん）」と「ベリー」。じめんの ちかくに みが なる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#eef5f7', 0.8)}
      ${ground(10, 120, 300, 50)}
      ${plant(90, 120, 60)}${berry(122, 112, 14)}
      ${T(230, 60, 'エーアトベーレ', 'tx-b')}
      ${T(230, 90, 'つち ＋ ベリー', 'tx')}
      ${T(160, 156, 'じめんの ちかくに なる み', 'tx-k')}`,
  };

  F['sbw-look-kinds'] = {
    alt: 'みてみよう。ずかんで キイチゴや ヘビイチゴの みを みつけて、いまの いちごと くらべる。のやまの みは とって たべない',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="20" y="30" width="280" height="110" rx="8" style="fill:#fff;stroke:#c9c3b2"/>
      ${raspberry(70, 80, 18)}${snakeBerry(160, 82, 14)}${berry(250, 82, 24)}
      ${T(70, 124, 'キイチゴ', 'tx-s')}${T(160, 124, 'ヘビイチゴ', 'tx-s')}${T(250, 124, 'いちご', 'tx-s')}
      ${T(160, 168, 'みの つくりを くらべる。とって たべない', 'tx-s')}`,
  };

  F['sbw-look-label'] = {
    alt: 'みてみよう。おかしや ジャムの ラベルで、苺・いちご・イチゴ・ストロベリーの どの かきかたが おおいか くらべる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${[['苺', '#f2c4bb'], ['いちご', '#f6dfc6'], ['イチゴ', '#e3eef5'], ['ストロベリー', '#dcefdc']].map(([w, c], i) => `<rect x="${16 + (i % 2) * 148}" y="${28 + Math.floor(i / 2) * 60}" width="140" height="48" rx="8" style="fill:${c}"/>${T(86 + (i % 2) * 148, 58 + Math.floor(i / 2) * 60, w, 'tx-k')}`).join('')}
      ${T(160, 178, 'どの かきかたが おおい？', 'tx')}`,
  };
})();
