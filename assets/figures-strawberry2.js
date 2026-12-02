// いちご（2）: きほん（trivia/strawberry-basics.md）。くさ → クラウン → ランナー → あきに はなの もと → みじかい ひ → はるが しゅん
// → やさい？ くだもの？ → きと くさ → みかたで よびなが かわる → みの あつまり → とった あと あまく ならない → かずで みる → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_STRAWBERRY || {};
  const none = () => '';
  const T = S.T || ((x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`);
  const C = S.C || { red: '#c9634e', redD: '#9e4434', flesh: '#f2c4bb', core: '#fbe9e4', ach: '#e5b844', achD: '#a8842a', seed: '#f6ecd2', seedD: '#c9b48a', emb: '#a9cf8e', embD: '#5f9a55', leaf: '#2e8a63', leafL: '#9cc9a6', green: '#cfe4b5', petal: '#ffffff', petalD: '#c9c3b2', stamen: '#e5b844', pollen: '#e09d62', sig: '#8f83bf', paper: '#faf6ec', soil: '#e6d3b3', soilD: '#c9a77e', gray: '#b9b2a2' };
  const panel = S.panel || ((x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`);
  const arrow = S.arrow || none, cross = S.cross || none, ring = S.ring || none, eye = S.eye || none;
  const berry = S.berry || none, cut = S.cut || none, achene = S.achene || none, acheneCut = S.acheneCut || none;
  const flower = S.flower || none, ground = S.ground || none, plant = S.plant || none;
  const f1 = n => (+n).toFixed(1);
  const SKY = '#eef5f7';
  const bg = (h = 190, fill = C.paper) => panel(4, 4, 312, h - 8, fill, 0.9);
  // しろい はな（よこから）
  const smallFlower = (x, y, r = 8) => {
    let g = '';
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5 - Math.PI / 2;
      g += `<circle cx="${f1(x + Math.cos(a) * r * 0.7)}" cy="${f1(y + Math.sin(a) * r * 0.7)}" r="${f1(r * 0.55)}" style="fill:#fff;stroke:${C.petalD};stroke-width:0.8"/>`;
    }
    return g + `<circle cx="${x}" cy="${y}" r="${f1(r * 0.4)}" style="fill:${C.ach}"/>`;
  };
  // ランナーで つながる かぶ
  const runnerRow = (x0, g, n, gap, s) => {
    let o = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + i * gap, sc = s * (1 - i * 0.18);
      if (i > 0) o += `<path d="M${x0 + (i - 1) * gap} ${g - 2}Q${f1(x - gap / 2)} ${g - 26} ${x} ${g}" style="fill:none;stroke:${C.embD};stroke-width:2;stroke-linecap:round"/>`;
      o += plant(x, g, sc);
    }
    return o;
  };
  // き（みかんの き）
  const tree = (x, g, h) => `<rect x="${x - 5}" y="${g - h * 0.5}" width="10" height="${f1(h * 0.5)}" rx="3" style="fill:#b0835a"/>
      <circle cx="${x}" cy="${f1(g - h * 0.68)}" r="${f1(h * 0.36)}" style="fill:${C.leaf}"/>
      ${[[-0.15, -0.7], [0.18, -0.6], [0.05, -0.85], [-0.2, -0.52]].map(([dx, dy]) => `<circle cx="${f1(x + dx * h)}" cy="${f1(g + dy * h)}" r="${f1(h * 0.06)}" style="fill:#e09d62"/>`).join('')}`;
  // 12かげつの おび
  const months = (x, y, w, on, col) => {
    const cw = w / 12;
    let o = '';
    for (let m = 0; m < 12; m++) {
      o += `<rect x="${f1(x + m * cw)}" y="${y}" width="${f1(cw - 2)}" height="18" rx="3" style="fill:${on.includes(m + 1) ? col : '#ece6d6'};stroke:#c9c3b2;stroke-width:0.6"/>`;
      o += T(f1(x + m * cw + cw / 2 - 1), y + 32, m + 1, 'tx-s');
    }
    return o;
  };
  const bar = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${f1(w)}" height="${h}" rx="3" style="fill:${fill}"/>`;

  F['strawberry-basics'] = {
    alt: 'いちごの かぶ。じめんに はっぱを ひろげる くさで、しろい はなと あかい みが ひくい ところに つく',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, SKY, 0.7)}
      ${ground(8, 150, 304, 42)}
      ${plant(130, 150, 120)}
      ${berry(196, 140, 22)}${berry(70, 142, 18)}
      ${smallFlower(108, 98, 9)}${smallFlower(160, 92, 9)}
      ${T(160, 184, 'じめんの ちかくに ひろがる くさ', 'tx-s')}`,
  };

  F['sbb-plant'] = {
    alt: 'りんごの きと いちごの かぶを くらべる。いちごは きでは なく、ふゆを こして なんねんも いきる くさ（たねんそう）',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, SKY, 0.7)}
      ${ground(8, 160, 304, 30)}
      ${tree(80, 160, 130)}
      ${T(80, 184, 'き（みかん・りんご）', 'tx-s')}
      ${plant(232, 160, 70)}${berry(258, 150, 12)}
      ${T(232, 184, 'くさ（いちご）', 'tx-s')}
      ${T(232, 60, 'ふゆを こして', 'tx-s')}${T(232, 76, 'なんねんも いきる', 'tx-s')}`,
  };

  F['sbb-crown'] = {
    alt: 'いちごの かぶの まんなかに ある みじかい くき「クラウン」。ここから はっぱや はなが でる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${ground(8, 140, 304, 40)}
      ${plant(120, 140, 110)}
      <ellipse cx="120" cy="136" rx="12" ry="8" style="fill:#b0835a;stroke:#7d5a3a;stroke-width:1.2"/>
      ${ring(120, 136, 18)}
      ${arrow(218, 120, 142, 134)}
      ${T(254, 106, 'みじかい くき', 'tx')}${T(254, 124, '「クラウン」', 'tx')}
      ${T(254, 158, 'ここから は と はな', 'tx-s')}`,
  };

  F['sbb-runner'] = {
    alt: 'おやの かぶから じめんを はう くき「ランナー」が のびて、さきに こどもの かぶが できる。こどもの かぶからも また のびる',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${ground(8, 126, 304, 40)}
      ${runnerRow(60, 126, 3, 104, 64)}
      ${T(60, 160, 'おや', 'tx-s')}${T(164, 160, 'こども', 'tx-s')}${T(268, 160, 'まご', 'tx-s')}
      ${T(160, 36, 'ランナー（じめんを はう くき）', 'tx-s')}
      ${arrow(110, 44, 110, 92)}`,
  };

  F['sbb-season'] = {
    alt: 'いちごの いちねん。あき すずしく ひが みじかく なると はなの もとが できる。ふゆは やすみ、はるに はなが さいて みが なる。なつは はなが つかない',
    box: '0 0 320 200',
    svg: `${bg(200)}
      <circle cx="160" cy="98" r="64" style="fill:none;stroke:#c9c3b2;stroke-width:10"/>
      <path d="M160 34A64 64 0 0 1 224 98" style="fill:none;stroke:#e5b844;stroke-width:10"/>
      <path d="M224 98A64 64 0 0 1 160 162" style="fill:none;stroke:#e09d62;stroke-width:10"/>
      <path d="M160 162A64 64 0 0 1 96 98" style="fill:none;stroke:#6a98bd;stroke-width:10"/>
      <path d="M96 98A64 64 0 0 1 160 34" style="fill:none;stroke:#e3aab2;stroke-width:10"/>
      ${T(80, 40, 'はる', 'tx')}${T(80, 58, 'はなと み', 'tx-s')}
      ${T(246, 40, 'なつ', 'tx')}${T(246, 58, 'はなは つかない', 'tx-s')}
      ${T(254, 160, 'あき', 'tx')}${T(254, 178, 'はなの もと', 'tx-s')}
      ${T(70, 160, 'ふゆ', 'tx')}${T(70, 178, 'やすむ', 'tx-s')}
      ${smallFlower(160, 84, 10)}${berry(160, 116, 12)}`,
  };

  F['sbb-shortday'] = {
    alt: 'あきに、ひるが みじかく なって、きおんが さがると、かぶの なかで はなの もとが できる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="22" y="28" width="120" height="16" rx="4" style="fill:#e5b844"/><rect x="142" y="28" width="40" height="16" rx="4" style="fill:#5d6a86"/>
      ${T(100, 64, 'なつ：ひるが ながい', 'tx-s')}
      <rect x="22" y="84" width="76" height="16" rx="4" style="fill:#e5b844"/><rect x="98" y="84" width="84" height="16" rx="4" style="fill:#5d6a86"/>
      ${T(100, 120, 'あき：ひるが みじかい', 'tx-s')}
      ${T(100, 150, 'すずしい ＋ みじかい ひ', 'tx')}
      ${arrow(196, 110, 226, 110)}
      ${plant(266, 150, 60)}
      <circle cx="266" cy="138" r="8" style="fill:#fff;stroke:${C.sig};stroke-width:2;stroke-dasharray:3 2"/>
      ${T(266, 176, 'はなの もと', 'tx-s')}`,
  };

  F['sbb-shun'] = {
    alt: 'いちごが とれる つき。1960ねんだいまでは 5〜6がつ。いまは ハウスで 11がつごろから 5がつごろまで',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${T(20, 34, 'むかし（はたけ）', 'tx', 'start')}
      ${months(20, 44, 280, [5, 6], C.red)}
      ${T(20, 112, 'いま（ハウス）', 'tx', 'start')}
      ${months(20, 122, 280, [11, 12, 1, 2, 3, 4, 5], C.red)}
      ${T(160, 182, '1960ねんだいまでは はるから はつなつ', 'tx-s')}`,
  };

  F['sbb-veg'] = {
    alt: 'のうりんすいさんしょうの わけかた。2ねん いじょう そだてる き や くさの み は くだもの（かじゅ）。メロン・いちご・スイカは やさい（かじつてき やさい）',
    box: '0 0 320 200',
    svg: `${bg(200)}
      <rect x="16" y="20" width="136" height="150" rx="10" style="fill:#f6dfc6;stroke:#e09d62;stroke-width:1.4"/>
      <rect x="168" y="20" width="136" height="150" rx="10" style="fill:#dcefdc;stroke:${C.leaf};stroke-width:1.4"/>
      ${T(84, 42, 'くだもの（かじゅ）', 'tx-k')}
      ${T(236, 42, 'やさい', 'tx-k')}
      ${tree(84, 130, 70)}
      ${T(84, 158, 'クリ・ウメ・みかん', 'tx-k')}
      ${berry(208, 104, 22)}
      <ellipse cx="262" cy="106" rx="22" ry="18" style="fill:#a9cf8a;stroke:#5f9447;stroke-width:1.2"/>
      ${T(236, 158, 'いちご・メロン', 'tx-k')}
      ${T(160, 192, 'やさいの なかの「かじつてき やさい」', 'tx-s')}`,
  };

  F['sbb-tree-grass'] = {
    alt: 'えんげいがくでは、きの みは くだもの、くさの みは やさい。みかんは きの み、いちごは くさの み',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, SKY, 0.7)}
      ${ground(8, 146, 304, 34)}
      ${tree(84, 146, 110)}
      ${plant(236, 146, 70)}${berry(262, 136, 12)}
      ${T(84, 172, 'きの み → くだもの', 'tx-s')}
      ${T(236, 172, 'くさの み → やさい', 'tx-s')}
      ${T(160, 30, 'わける めじるしは「き か くさ か」', 'tx-s')}`,
  };

  F['sbb-table'] = {
    alt: 'いちごの よびなは みかたで かわる。しょくぶつとしては たねんそう、のうりんすいさんしょうでは やさい、うりばでは くだもの',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${[['しょくぶつとして', 'たねんそう（くさ）', '#dcefdc'], ['のうりんすいさんしょう', 'やさい', '#e3eef5'], ['うりば・たべかた', 'くだもの', '#f6dfc6']].map(([a, b, c], i) => `
        <rect x="16" y="${20 + i * 56}" width="288" height="46" rx="8" style="fill:${c}"/>
        ${T(28, 48 + i * 56, a, 'tx-k', 'start')}${T(292, 48 + i * 56, b, 'tx-k', 'end')}`).join('')}
      ${T(160, 190, 'みかたで よびなが かわる', 'tx-s')}`,
  };

  F['sbb-two-names'] = {
    alt: 'ひとつの いちごに、はたけでは「やさい」、おみせでは「くだもの」の ふたつの よびかた',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${berry(160, 90, 40)}
      <rect x="18" y="62" width="88" height="40" rx="8" style="fill:#dcefdc"/>${T(62, 80, 'はたけでは', 'tx-k')}${T(62, 96, 'やさい', 'tx-k')}
      <rect x="214" y="62" width="88" height="40" rx="8" style="fill:#f6dfc6"/>${T(258, 80, 'おみせでは', 'tx-k')}${T(258, 96, 'くだもの', 'tx-k')}
      ${arrow(106, 82, 118, 86)}${arrow(214, 82, 202, 86)}
      ${T(160, 164, 'どちらも まちがいでは ない', 'tx-s')}`,
  };

  F['sbb-aggregate'] = {
    alt: 'いちご 1こは、つぶ（み）が 200から 300ほど あつまった もの。あかい ところは はなの つけね',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${berry(90, 100, 66)}
      ${arrow(166, 92, 196, 92)}
      ${Array.from({ length: 24 }, (_, i) => achene(214 + (i % 6) * 16, 56 + Math.floor(i / 6) * 22, 5, 0)).join('')}
      ${T(254, 158, 'つぶ ＝ み', 'tx')}
      ${T(254, 176, '200〜300こ くらい', 'tx-s')}`,
  };

  F['sbb-climacteric'] = {
    alt: 'くだものの ふたつの なかま。じゅくす ときに いきが ふえて エチレンを だす なかま（りんご・もも）と、ふえない なかま（みかん・ぶどう・いちご）',
    box: '0 0 320 200',
    svg: `${bg(200)}
      <rect x="16" y="18" width="140" height="160" rx="10" style="fill:#f6e3c8"/>
      <rect x="164" y="18" width="140" height="160" rx="10" style="fill:#e3eef5"/>
      ${T(86, 40, 'いきが ふえる', 'tx-k')}${T(86, 56, 'エチレンを だす', 'tx-k')}
      <circle cx="62" cy="100" r="20" style="fill:#c9634e"/><path d="M62 80l2 -8" style="stroke:#7d5a3a;stroke-width:2"/>
      <circle cx="112" cy="104" r="18" style="fill:#f0b7a6"/>
      ${T(86, 150, 'りんご・もも', 'tx-k')}
      ${T(234, 40, 'いきは', 'tx-k')}${T(234, 56, 'ふえない', 'tx-k')}
      <circle cx="200" cy="102" r="18" style="fill:#e09d62"/>
      ${[0, 1, 2].map(i => `<circle cx="${236 + (i % 2) * 8}" cy="${88 + i * 10}" r="6" style="fill:#8f83bf"/>`).join('')}
      ${berry(274, 102, 18)}
      ${T(234, 150, 'みかん・ぶどう・いちご', 'tx-k')}`,
  };

  F['sbb-nostarch'] = {
    alt: 'バナナは みどりの うちに とって、あとで エチレンで あまく する。いちごは あとで とうに かわる でんぷんが ほとんど ないので、あかく じゅくしてから とる',
    box: '0 0 320 200',
    svg: `${bg(200)}
      <path d="M40 60q30 40 70 20" style="fill:none;stroke:#a9cf8a;stroke-width:12;stroke-linecap:round"/>
      ${arrow(124, 70, 160, 70)}
      <path d="M176 60q30 40 70 20" style="fill:none;stroke:#e9c84a;stroke-width:12;stroke-linecap:round"/>
      ${T(210, 108, 'あとで あまく', 'tx-s')}
      ${T(76, 108, 'バナナ：みどりで とる', 'tx-s')}
      ${berry(72, 150, 20, { green: true })}${cross(72, 150, 12)}
      ${berry(150, 150, 24)}
      ${T(240, 144, 'いちご：あかく', 'tx-s')}${T(240, 160, 'なってから とる', 'tx-s')}
      ${T(160, 192, 'あまく なる もと（でんぷん）が ほとんど ない', 'tx-s')}`,
  };

  F['sbb-harvest'] = {
    alt: '2024ねんの にっぽんの いちご。はたけの ひろさ 4700ヘクタール、とれた りょう 15まん6600トン、だした りょう 14まん5400トン',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${T(20, 40, 'とれた りょう', 'tx', 'start')}
      ${bar(20, 50, 280, 22, C.red)}${T(290, 66, '15まん6600トン', 'tx-w', 'end')}
      ${T(20, 100, 'おみせへ だした りょう', 'tx', 'start')}
      ${bar(20, 110, 260, 22, '#e09d62')}${T(270, 126, '14まん5400トン', 'tx-w', 'end')}
      ${T(160, 168, 'はたけ 4700ヘクタール（2024ねん）', 'tx-s')}`,
  };

  F['sbb-tochigi'] = {
    alt: 'とちぎけんは 1968ねんから 2024ねんまで 57ねん つづけて いちごの とれる りょう にっぽんいち。2024ねんは 2まん5700トン',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${bar(20, 40, 280, 26, '#ece6d6')}
      ${bar(20, 40, f1(280 * 25700 / 156600), 26, C.red)}
      ${T(f1(28 + 280 * 25700 / 156600), 58, 'とちぎ', 'tx', 'start')}${T(160, 92, 'ぜんこく 15まん6600トンの うち 2まん5700トン', 'tx-s')}
      ${Array.from({ length: 57 }, (_, i) => `<rect x="${f1(22 + i * 4.86)}" y="118" width="3.4" height="26" rx="1" style="fill:#e5b844"/>`).join('')}
      ${T(22, 160, '1968', 'tx-s', 'start')}${T(298, 160, '2024', 'tx-s', 'end')}
      ${T(160, 178, '57ねん つづけて にっぽんいち', 'tx')}`,
  };

  F['sbb-vitc'] = {
    alt: 'いちごの ビタミンCは 100グラムに 62ミリグラム。1にち 10から 11つぶで 1にちぶん。みかんや グレープフルーツの やく 2ばい',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${Array.from({ length: 11 }, (_, i) => berry(30 + i * 26, 60, 11)).join('')}
      ${T(160, 98, '10〜11つぶで 1にちぶんの ビタミンC', 'tx-s')}
      ${T(20, 130, 'いちご', 'tx', 'start')}${bar(96, 118, 200, 16, C.red)}
      ${T(20, 160, 'みかん', 'tx', 'start')}${bar(96, 148, 100, 16, '#e09d62')}
      ${T(160, 184, 'みかんの やく 2ばい', 'tx-s')}`,
  };

  F['sbb-look-shelf'] = {
    alt: 'みてみよう。スーパーで、いちごが やさいの うりばと くだものの うりば、どちらに あるか、よそうしてから みる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="18" y="40" width="130" height="100" rx="8" style="fill:#dcefdc"/>${T(83, 60, 'やさい', 'tx-k')}
      <rect x="172" y="40" width="130" height="100" rx="8" style="fill:#f6dfc6"/>${T(237, 60, 'くだもの', 'tx-k')}
      <ellipse cx="60" cy="110" rx="16" ry="12" style="fill:#a9cf8a"/><ellipse cx="100" cy="112" rx="10" ry="18" style="fill:#e09d62"/>
      <circle cx="214" cy="112" r="14" style="fill:#e09d62"/><path d="M246 106q14 18 32 6" style="fill:none;stroke:#e9c84a;stroke-width:8;stroke-linecap:round"/>
      ${berry(160, 30, 14)}${T(160, 168, 'いちごは どっち？', 'tx')}
      ${eye(160, 112)}`,
  };

  F['sbb-look-label'] = {
    alt: 'みてみよう。いちごの パックの ラベルで、どこの けんで とれたかを みる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <path d="M50 90h170l-12 60H62z" style="fill:#e3eef5;stroke:#9fb4be;stroke-width:1.4"/>
      ${[0, 1, 2, 3, 4].map(i => berry(76 + i * 30, 84, 16)).join('')}
      <rect x="150" y="112" width="60" height="30" rx="4" style="fill:#fff;stroke:#5b5a52;stroke-width:1"/>${T(180, 132, '○○けん', 'tx-k')}
      ${eye(262, 112)}${arrow(248, 116, 214, 124)}
      ${T(160, 176, 'どこの けん？ なんかい いって くらべる', 'tx-s')}`,
  };
  F['sbb-look-fruits'] = {
    alt: 'みてみよう。くだものうりばで、じゅくす ときに エチレンを だす なかま（りんご・もも・ようなし）と、ださない なかま（いちご・ぶどう・みかん）を、2つの れつに わけて みる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${T(84, 30, 'エチレンを だす', 'tx-s')}${T(236, 30, 'ださない', 'tx-s')}
      <path d="M160 40V150" style="stroke:#c9c3b2;stroke-width:2;stroke-dasharray:4 3"/>
      <circle cx="50" cy="80" r="18" style="fill:#c9634e"/><circle cx="96" cy="84" r="16" style="fill:#f0b7a6"/><path d="M124 100q-8 -30 6 -40q14 10 6 40z" style="fill:#c8d48a"/>
      ${berry(196, 84, 18)}${[0, 1, 2].map(i => `<circle cx="${236 + (i % 2) * 8}" cy="${72 + i * 10}" r="6" style="fill:#8f83bf"/>`).join('')}<circle cx="282" cy="86" r="16" style="fill:#e09d62"/>
      ${eye(160, 168)}
      ${T(84, 130, 'りんご・もも・ようなし', 'tx-s')}${T(236, 130, 'いちご・ぶどう・みかん', 'tx-s')}`,
  };
})();
