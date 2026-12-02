// ごみしゅうしゅうしゃ: どうして ごみを たくさん つめるの？
// くるまの つくり → かいてんばん・プレスで かきこむ → おくの はいしゅつばんが ふんばる → こうじょうで おしだす・かたむける → むかし → いれては いけない もの・あんぜん。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, person, kid, ok, ng, q } = window.AHA_CAR;
  const COLS = ['pale', 'green', 'pink', 'yellow', 'white', 'glass'];
  // ふくろ（ひとつ）。x,y は そこの まんなか
  const bag = (x, y, s = 1, cls = 'pale') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="${cls}" d="M-11 0q-5-15 4-21l-3-6h20l-3 6q9 6 4 21Z"/><path class="ln thin" d="M-11 0q-5-15 4-21l-3-6h20l-3 6q9 6 4 21Z"/>
    <path class="ln thin" d="M-5 -27l-4-5M5 -27l4-5"/></g>`;
  // はこの なかの ふくろ。tight で ぎゅっと つまる
  const bags = (x1, y1, x2, y2, tight = false, k = 0) => {
    const w = tight ? 9 : 14, h = tight ? 10 : 14, g = tight ? 1 : 5;
    let r = '', i = k;
    for (let yy = y2 - h; yy >= y1 - 0.5; yy -= h + g) {
      for (let xx = x1 + (tight ? 0.5 : 2); xx + w <= x2 + 0.5; xx += w + g) {
        const c = COLS[i++ % COLS.length];
        r += `<rect class="${c}" x="${xx}" y="${yy}" width="${w}" height="${h}" rx="${tight ? 2 : 5}"/><rect class="ln thin" x="${xx}" y="${yy}" width="${w}" height="${h}" rx="${tight ? 2 : 5}"/>`;
      }
    }
    return r;
  };
  const plate = (x, y1 = -102, y2 = -24) => `<rect class="orange" x="${x}" y="${y1}" width="7" height="${y2 - y1}" rx="2"/><rect class="ln thin" x="${x}" y="${y1}" width="7" height="${y2 - y1}" rx="2"/>`;
  const cyl = (x1, x2, y = -63) => `<rect class="gray" x="${x1}" y="${y - 4}" width="${Math.max(4, x2 - x1)}" height="8" rx="2"/><rect class="ln thin" x="${x1}" y="${y - 4}" width="${Math.max(4, x2 - x1)}" height="8" rx="2"/>`;
  const HOP = 'M200 -104H218L250 -44V-22H200Z';
  // よこから みた ごみしゅうしゅうしゃ（ひだりむき、うしろが みぎ）。x,y は まえの したの はし。ながさ やく250
  // o: cut（なかを みせる）, plate（はいしゅつばんの x）, fill（ふくろ）, tight, mech（ホッパの なかの え）, hop（ホッパを はずす）
  const truck = (x, y, s = 1, o = {}) => {
    const px = o.plate ?? 150;
    let g = `<rect class="gray" x="4" y="-24" width="244" height="8" rx="2"/><rect class="ln thin" x="4" y="-24" width="244" height="8" rx="2"/>
      <path class="${o.cab || 'white'}" d="M2 -16V-70q0-12 10-16l22-8h28v78Z"/><path class="ln thin" d="M2 -16V-70q0-12 10-16l22-8h28v78Z"/>
      <path class="glass" d="M10 -64l6-20h22v20Z"/><path class="ln thin" d="M10 -64l6-20h22v20Z"/>`;
    g += `<rect class="${o.cut ? 'white' : (o.body || 'blue')}" x="66" y="-104" width="134" height="82" rx="4"/>`;
    if (o.cut) {
      if (o.fill) g += bags(px + 8, o.fillTop ?? -100, 199, -26, o.tight, o.k || 0);
      g += cyl(70, px) + plate(px);
    } else {
      g += `<path class="ln thin s-soft" d="M76 -92H190"/>`;
    }
    g += `<rect class="ln thin" x="66" y="-104" width="134" height="82" rx="4"/>`;
    if (!o.hop) {
      g += `<path class="${o.cut ? 'white' : 'gray'}" d="${HOP}"/>`;
      if (o.mech) g += o.mech;
      if (!o.cut) g += `<path class="coal" d="M232 -24V-46l16 4V-24Z"/>`;
      g += `<path class="ln thin" d="${HOP}"/>`;
    }
    g += `<circle class="coal" cx="42" cy="-6" r="15"/><circle class="gray" cx="42" cy="-6" r="6"/>
      <circle class="coal" cx="176" cy="-6" r="15"/><circle class="gray" cx="176" cy="-6" r="6"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  };
  // ホッパの なかで まわる いた（かいてんばん）
  const rotor = (cx, cy, r, ang = 0) => {
    const a = (ang * Math.PI) / 180, ex = cx + r * Math.cos(a), ey = cy + r * Math.sin(a);
    return `<circle class="ln thin s-soft dash" cx="${cx}" cy="${cy}" r="${r}"/>
      <path class="ln" style="stroke-width:5" d="M${cx} ${cy}L${ex.toFixed(1)} ${ey.toFixed(1)}"/><circle class="gray" cx="${cx}" cy="${cy}" r="4"/><circle class="ln thin" cx="${cx}" cy="${cy}" r="4"/>`;
  };
  const spinArrow = (cx, cy, r) => `<path class="arw" d="M${cx + r} ${cy + 4}A${r} ${r} 0 1 1 ${cx + 4} ${cy - r}"/>`;
  const label = (x, y, s, c = 'tx-s', a = 'middle') => T(x, y, s, c, a);
  const lead = d => `<path class="ln thin s-soft" d="${d}"/>`;
  // ホッパの アップ（よこから。ひだりが にばこ）。x,y は ひだりうえ。w140 h110
  const hopperBox = (x, y) => `<path class="white" d="M${x} ${y}H${x + 60}L${x + 120} ${y + 70}V${y + 110}H${x}Z"/>
    <path class="ln" d="M${x} ${y}H${x + 60}L${x + 120} ${y + 70}V${y + 110}H${x}"/>
    <path class="ln thin s-soft dash" d="M${x} ${y}V${y + 110}"/>`;
  const fire = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="orange" d="M0 0c-14 0-18-14-10-24c2 8 6 8 6 2c0-8 6-14 12-20c-2 10 10 14 8 26c-2 10-8 16-16 16Z"/><path class="yellow" d="M2 -2c-6 0-8-6-4-12c2 4 6 2 6-2c4 4 6 14-2 14Z"/></g>`;

  // ---------- いちばん うえ ----------
  F['garbage-truck-packing'] = {
    alt: 'ごみしゅうしゅうしゃの うしろの くちに ふくろを なげいれると、なかの いたが ごみを おくへ おしこみ、にばこの なかで ぎゅっと つまる',
    svg: `
      ${T(160, 24, 'いれた ふくろは、おくで ぎゅっ', 'tx')}
      ${truck(14, 186, 1, { cut: true, plate: 92, fill: true, tight: true, mech: rotor(226, -50, 16, 200) })}
      ${bag(292, 86, 0.9, 'green')}${A('M286 96Q272 118 258 138')}
      ${label(300, 120, 'ポイッ', 'tx-s')}
      ${A('M228 150h-30')}`,
  };

  // ---------- くるまの つくり ----------
  F['gt-kinds'] = {
    alt: 'ごみしゅうしゅうしゃの なかま。いたが くるっと まわる かいてんばんしき、いたで おしつぶす プレスしき、おおきな はこの せいそうダンプ',
    svg: `
      ${hopperBox(14, 50).replace(/<path class="ln thin s-soft dash"[^>]*>/, '')}
      ${rotor(52, 120, 26, 150)}${spinArrow(52, 120, 34)}
      ${bag(70, 154, 0.7, 'green')}
      ${T(60, 186, 'かいてんばんしき', 'tx-s')}
      <path class="white" d="M120 50H170L222 112V160H120Z"/><path class="ln" d="M120 50H170L222 112V160H120"/>
      <path class="ln" style="stroke-width:5" d="M138 92L196 122"/>${A('M172 74v22')}
      ${bag(170, 154, 0.7, 'pink')}
      ${T(170, 186, 'プレスしき', 'tx-s')}
      <path class="blue" d="M236 92h70v52h-70Z"/><path class="ln thin" d="M236 92h70v52h-70Z"/>
      <path class="white" d="M236 78l70 14"/><path class="ln thin s-soft" d="M236 106h70M236 120h70"/>
      <circle class="coal" cx="252" cy="152" r="9"/><circle class="coal" cx="292" cy="152" r="9"/>
      ${T(272, 186, 'せいそうダンプ', 'tx-s')}
      ${T(118, 24, 'きかいしき', 'tx')}${T(272, 24, 'ダンプ', 'tx')}
      <path class="ln thin s-soft" d="M20 32H218M240 32H306"/>`,
  };
  F['gt-parts'] = {
    alt: 'ごみしゅうしゅうしゃの つくり。まえから、うんてんせき、ごみを ためる にばこ、にばこの なかの はいしゅつばん、うしろの とうにゅうぐち（ホッパ）と おしこむ いた',
    svg: `
      ${truck(20, 172, 1, { cut: true, plate: 130, fill: true, tight: true, mech: rotor(226, -50, 16, 210) })}
      ${label(52, 46, 'うんてんせき')}${lead('M52 52V92')}
      ${label(112, 30, 'にばこ')}${lead('M112 36V66')}
      ${label(132, 192, 'はいしゅつばん')}${lead('M150 182L153 150')}
      ${label(276, 36, 'とうにゅうぐち')}${label(276, 50, '（ホッパ）')}${lead('M268 56L262 130')}
      ${label(244, 192, 'おしこむ いた')}${lead('M232 182L246 128')}`,
  };
  F['gt-sizes'] = {
    alt: '2トンしゃの プレスしきでは、ホッパは 0.6 りっぽうメートル、にばこは 4.3 りっぽうメートル。ちいさな くちから いれて、おおきな はこの おくへ おくる',
    svg: `
      <path class="blue" d="M40 70h78v78h-78Z"/><path class="ln thin" d="M40 70h78v78h-78Z"/>
      <path class="blue" d="M40 70l26-22h78l-26 22Z" opacity=".75"/><path class="ln thin" d="M40 70l26-22h78l-26 22Z"/>
      <path class="blue" d="M118 70l26-22v78l-26 22Z" opacity=".55"/><path class="ln thin" d="M118 70l26-22v78l-26 22Z"/>
      ${T(92, 172, 'にばこ', 'tx')}${T(92, 190, '4.3 りっぽうメートル', 'tx-s')}
      <path class="gray" d="M226 108h40v40h-40Z"/><path class="ln thin" d="M226 108h40v40h-40Z"/>
      <path class="gray" d="M226 108l13-11h40l-13 11Z" opacity=".75"/><path class="ln thin" d="M226 108l13-11h40l-13 11Z"/>
      <path class="gray" d="M266 108l13-11v40l-13 11Z" opacity=".55"/><path class="ln thin" d="M266 108l13-11v40l-13 11Z"/>
      ${T(250, 172, 'ホッパ', 'tx')}${T(250, 190, '0.6 りっぽうメートル', 'tx-s')}
      ${A('M216 118H164')}
      ${T(160, 24, '2トンしゃの プレスしき', 'tx')}`,
  };

  // ---------- かいてんばんしき ----------
  F['gt-rotary'] = {
    alt: 'かいてんばんしき。①くるっと まわる かいてんばんが ふくろを かきこむ。②おしこみばんが にばこの おくへ おしこむ',
    svg: `
      ${hopperBox(14, 50)}
      ${rotor(70, 124, 30, 160)}${spinArrow(70, 124, 38)}
      ${bag(98, 158, 0.75, 'green')}
      ${T(10, 30, '①', 'tx', 'start')}${T(74, 30, 'かきこむ', 'tx')}
      ${hopperBox(170, 50)}
      ${rotor(226, 124, 30, 260)}
      <path class="ln" style="stroke-width:5" d="M232 64L184 100"/>${A('M210 84l-26 18')}
      ${bag(196, 114, 0.7, 'green')}
      ${T(166, 30, '②', 'tx', 'start')}${T(236, 30, 'おくへ おしこむ', 'tx')}
      ${label(70, 188, 'かいてんばん')}${label(226, 188, 'おしこみばん')}`,
  };
  F['gt-rotary-steps'] = {
    alt: 'かいてんばんは、ごみを うえから おさえつけ、おくりこみ、もちあげる。1かいは 11〜12びょう（4トンしゃ）',
    svg: `
      ${[0, 1, 2].map(i => {
        const x = 12 + i * 102;
        const ang = [270, 180, 120][i];
        const bx = [50, 34, 28][i], by = [150, 150, 118][i];
        return `<rect class="white" x="${x}" y="48" width="92" height="112" rx="8"/><rect class="ln thin" x="${x}" y="48" width="92" height="112" rx="8"/>
          ${rotor(x + 50, 108, 32, ang)}${bag(x + bx, by, 0.6, 'pink')}
          ${i === 0 ? A(`M${x + 70} 64v24`) : i === 1 ? A(`M${x + 58} 146h-26`) : A(`M${x + 16} 132v-24`)}`;
      }).join('')}
      ${T(58, 184, 'おさえる', 'tx-s')}${T(160, 184, 'おくる', 'tx-s')}${T(262, 184, 'もちあげる', 'tx-s')}
      ${T(160, 28, '1かい 11〜12びょう（4トンしゃ）', 'tx')}`,
  };

  // ---------- プレスしき ----------
  F['gt-press'] = {
    alt: 'プレスしき。①いたが ごみを ゆかに おしつけて つぶす。②つぶした ごみを にばこの おくへ おしこむ',
    svg: `
      ${hopperBox(14, 50)}
      <path class="ln" style="stroke-width:5" d="M30 128L110 138"/>${A('M70 96v24')}
      <path class="pink" d="M40 160h52v-14h-52Z"/><path class="ln thin" d="M40 160h52v-14h-52Z"/>
      ${T(10, 30, '①', 'tx', 'start')}${T(74, 30, 'つぶす', 'tx')}
      ${hopperBox(170, 50)}
      <path class="ln" style="stroke-width:5" d="M236 110L196 160"/>${A('M210 120l-30 -26')}
      <path class="pink" d="M172 96h20v-30h-20Z"/><path class="ln thin" d="M172 96h20v-30h-20Z"/>
      ${T(166, 30, '②', 'tx', 'start')}${T(236, 30, 'おくへ おしこむ', 'tx')}
      ${label(70, 188, 'ゆかに おしつける')}${label(226, 188, 'にばこへ')}`,
  };
  F['gt-press-cycle'] = {
    alt: 'プレスしきの いたは、はんてん、さがる、おしつぶす、あがる の 4つを 1かいとして くりかえす',
    svg: `
      <circle class="ln thin s-soft dash" cx="160" cy="108" r="58"/>
      ${A('M206 74a58 58 0 0 1 10 46')}${A('M196 152a58 58 0 0 1 -50 12')}${A('M110 140a58 58 0 0 1 -6 -48')}${A('M126 60a58 58 0 0 1 50 -8')}
      <rect class="pale" x="118" y="24" width="84" height="26" rx="13"/><rect class="ln thin" x="118" y="24" width="84" height="26" rx="13"/>${T(160, 42, 'はんてん', 'tx-k')}
      <rect class="pale" x="226" y="96" width="78" height="26" rx="13"/><rect class="ln thin" x="226" y="96" width="78" height="26" rx="13"/>${T(265, 114, 'さがる', 'tx-k')}
      <rect class="orange" x="112" y="166" width="96" height="26" rx="13"/><rect class="ln thin" x="112" y="166" width="96" height="26" rx="13"/>${T(160, 184, 'おしつぶす', 'tx-k')}
      <rect class="pale" x="16" y="96" width="78" height="26" rx="13"/><rect class="ln thin" x="16" y="96" width="78" height="26" rx="13"/>${T(55, 114, 'あがる', 'tx-k')}
      ${T(160, 104, 'ずっと', 'tx-s')}${T(160, 120, 'くりかえす', 'tx-s')}`,
  };
  F['gt-share'] = {
    alt: '2013ねんごろ、ごみしゅうしゅうしゃの つみこみかたは、プレスしきが やく65パーセント、かいてんばんしきが やく35パーセント',
    svg: `
      ${T(160, 40, 'つみこみかたの わりあい（2013ねん）', 'tx')}
      <rect class="orange" x="20" y="80" width="182" height="44" rx="6"/><rect class="blue" x="202" y="80" width="98" height="44" rx="6"/>
      <rect class="ln thin" x="20" y="80" width="280" height="44" rx="6"/><path class="ln thin" d="M202 80v44"/>
      ${T(111, 108, 'プレスしき', 'tx-k')}${T(251, 108, 'かいてんばん', 'tx-k')}
      ${T(111, 150, 'やく 65', 'tx-b')}${T(251, 150, 'やく 35', 'tx-b')}
      ${T(160, 182, '100の うち', 'tx-s')}`,
  };

  // ---------- はいしゅつばんが ふんばる ----------
  F['gt-squeeze'] = {
    alt: 'うしろの いたが ごみを おしこむと、おくの はいしゅつばんは まけずに ふんばりながら、すこしずつ まえへ さがる。ごみは 2まいの いたに はさまれて ぎゅっと つまる',
    box: '0 0 320 252',
    svg: `
      ${T(8, 14, 'はじめ', 'tx', 'start')}
      ${truck(10, 116, 0.82, { cut: true, plate: 168, fill: true, tight: true, mech: rotor(226, -50, 16, 200), hop: false })}
      ${T(8, 150, 'しばらく あと', 'tx', 'start')}
      ${truck(10, 248, 0.82, { cut: true, plate: 98, fill: true, tight: true, mech: rotor(226, -50, 16, 200), k: 3 })}
      ${A('M132 154h-30')}${T(138, 158, 'すこしずつ さがる', 'tx-s', 'start')}
      ${A('M236 196h-26')}${label(276, 184, 'おしこむ')}`,
  };
  F['gt-funbari'] = {
    alt: 'はいしゅつばんの ふんばりを、「ひょうじゅん」と「こうあっしゅく」に きりかえられる。こうあっしゅくでは ふんばりが つよく、ごみが もっと きつく つまる',
    svg: `
      ${[0, 1].map(i => {
        const x = 14 + i * 156;
        const px = i ? x + 40 : x + 22;
        return `<rect class="white" x="${x}" y="54" width="136" height="90" rx="6"/>
          ${bags(px + 8, 58, x + 134, 140, !!i, i * 2)}
          ${plate(px, 56, 142)}
          <rect class="ln thin" x="${x}" y="54" width="136" height="90" rx="6"/>
          ${i ? `<path class="ln s-red" style="stroke-width:3" d="M${px - 4} 90l-10 10l10 10"/>` : `<path class="ln thin s-soft" d="M${px - 4} 92l-8 8l8 8"/>`}`;
      }).join('')}
      ${T(82, 36, 'ひょうじゅん', 'tx')}${T(238, 36, 'こうあっしゅく', 'tx')}
      ${T(82, 168, 'すぐ さがる', 'tx-s')}${T(238, 168, 'つよく ふんばる', 'tx-s')}
      ${T(238, 186, '→ きつく つまる', 'tx-s')}`,
  };

  // ---------- せいそうこうじょう ----------
  F['gt-plant'] = {
    alt: 'せいそうこうじょうでは、はかりで おもさを はかり、プラットホームから ごみバンカへ ごみを いれる。クレーンが ごみを かきまぜて しょうきゃくろに いれ、800ど いじょうで もやす',
    box: '0 0 320 220',
    svg: `
      <path class="gray" d="M0 96H130V100H0Z"/><path class="ln thin" d="M0 98H130"/>
      ${truck(4, 96, 0.44, { body: 'blue' })}
      ${A('M120 82h14')}
      <path class="pale" d="M134 100h96v96h-96Z"/><path class="ln thin" d="M134 100v96h96V100"/>
      ${bags(138, 150, 228, 194, false, 1)}
      <rect class="coal" x="128" y="70" width="10" height="30"/>
      ${label(184, 214, 'ごみバンカ')}
      <path class="ln thin" d="M150 30H300"/><path class="ln thin" d="M180 30V112"/><path class="ln" d="M170 112l10 14l10 -14"/>
      <rect class="gray" x="172" y="24" width="18" height="12" rx="2"/>
      ${label(222, 22, 'クレーン')}
      <rect class="orange" x="248" y="100" width="62" height="96" rx="6"/><rect class="ln thin" x="248" y="100" width="62" height="96" rx="6"/>
      ${fire(279, 168, 1.1)}
      ${label(279, 214, 'もやす ろ')}${label(279, 92, '800ど いじょう')}
      ${A('M196 116l40 -10')}
      <rect class="pale" x="6" y="140" width="96" height="30" rx="6"/><rect class="ln thin" x="6" y="140" width="96" height="30" rx="6"/>
      ${T(54, 160, '①はかり', 'tx-k')}
      ${label(60, 116, '②プラットホーム')}
      ${label(54, 192, 'おもさを はかってから')}`,
  };
  F['gt-push'] = {
    alt: 'おしだす おろしかた。うしろの とうにゅうばこを うえに あげて にばこの うしろを あけ、はいしゅつばんで ごみを そとへ おしだす',
    box: '0 0 320 210',
    svg: `
      ${truck(8, 196, 0.98, { cut: true, plate: 150, fill: true, tight: true, hop: true, k: 2 })}
      <g transform="translate(8 196) scale(0.98)"><g transform="rotate(-62 204 -104)"><path class="gray" d="${HOP}"/><path class="ln thin" d="${HOP}"/></g></g>
      ${bags(206, 152, 290, 172, false, 4)}
      ${A('M168 120h50')}
      ${label(130, 22, 'はいしゅつばんで おしだす')}
      ${label(270, 24, 'あげる')}${A('M286 64q-4-20-18-28')}`,
  };
  F['gt-dump'] = {
    alt: 'かたむける おろしかた（ダンプしき）。にばこを かたむけて ごみを おとす。やく35どで いったん とまり、やく45どまで あがる',
    box: '0 0 320 220',
    svg: `
      <g transform="translate(16 200)">
        <rect class="gray" x="4" y="-24" width="244" height="8" rx="2"/>
        <path class="white" d="M2 -16V-70q0-12 10-16l22-8h28v78Z"/><path class="ln thin" d="M2 -16V-70q0-12 10-16l22-8h28v78Z"/>
        <path class="glass" d="M10 -64l6-20h22v20Z"/>
        <g transform="rotate(45 200 -22)" opacity=".35"><rect class="blue" x="66" y="-104" width="134" height="82" rx="4"/><rect class="ln thin dash" x="66" y="-104" width="134" height="82" rx="4"/></g>
        <g transform="rotate(35 200 -22)"><rect class="blue" x="66" y="-104" width="134" height="82" rx="4"/><rect class="ln thin" x="66" y="-104" width="134" height="82" rx="4"/></g>
        <circle class="coal" cx="42" cy="-6" r="15"/><circle class="coal" cx="176" cy="-6" r="15"/>
        ${bags(206, -40, 252, -2, false, 3)}
      </g>
      ${T(14, 40, 'やく35どで とまって', 'tx-s', 'start')}${T(14, 56, 'やく45どまで あがる', 'tx-s', 'start')}
      ${A('M246 120l14 30')}`,
  };

  // ---------- むかし ----------
  F['gt-daihachi'] = {
    alt: '1960ねんの とうきょうでは、だいはちぐるまで ごみを あつめて いた。1961ねんに じどうしゃに かわり、ごみようきで きまった じかんに あつめるように なった',
    svg: `
      ${T(80, 26, '1960ねん', 'tx')}${T(240, 26, '1961ねん〜', 'tx')}
      <path class="brown" d="M30 118h80v22h-80Z"/><path class="ln thin" d="M30 118h80v22h-80Z"/>
      <path class="ln" d="M110 126h30"/>
      <circle class="white" cx="54" cy="154" r="16"/><circle class="ln thin" cx="54" cy="154" r="16"/><path class="ln thin" d="M54 138v32M38 154h32"/>
      ${bag(48, 118, 0.7, 'pale')}${bag(72, 118, 0.7, 'pink')}${bag(94, 118, 0.7, 'green')}
      ${person(146, 170, 0.75, 'gray')}
      ${T(80, 192, 'だいはちぐるま', 'tx-s')}
      ${truck(178, 170, 0.5, { body: 'gray' })}
      <path class="gray" d="M292 140h20l-2 30h-16Z"/><path class="ln thin" d="M292 140h20l-2 30h-16Z"/><path class="ln thin" d="M290 140h24"/>
      ${T(240, 192, 'じどうしゃと ごみようき', 'tx-s')}
      ${A('M150 84h24')}`,
  };
  F['gt-timeline'] = {
    alt: 'ねんぴょう。1951ねん おおさかで ひとが ひく くるまから さんりんしゃへ。1957ねんど おおさかで パッカーしゃ。1961ねん とうきょうで だいはちぐるまから じどうしゃへ。1962ねん おおさかで ごみようきが きまる。1968ねん とうきょうの くるまの いろが きまる。1969ねんど おおさかで ぜんぶ パッカーに',
    box: '0 0 320 250',
    svg: `
      <path class="ln thin s-soft" d="M70 20V236"/>
      ${[
        ['1951', 'さんりんしゃへ（おおさか）', 'ひとが ひく くるまから'],
        ['1957', 'パッカーしゃが はじまる', 'おおさか'],
        ['1961', 'じどうしゃへ（とうきょう）', 'だいはちぐるまから'],
        ['1962', 'ごみようきが きまる', 'おおさか'],
        ['1968', 'くるまの いろが きまる', 'とうきょう（まえは はいいろ）'],
        ['1969', 'ぜんぶ パッカーしゃに', 'おおさか'],
      ].map(([y, a, b], i) => {
        const yy = 34 + i * 36;
        return `<circle class="${i === 1 || i === 5 ? 'orange' : 'blue'}" cx="70" cy="${yy}" r="7"/><circle class="ln thin" cx="70" cy="${yy}" r="7"/>
          ${T(56, yy + 5, y, 'tx', 'end')}${T(86, yy + 2, a, 'tx-k', 'start')}${T(86, yy + 17, b, 'tx-s', 'start')}`;
      }).join('')}
`,
  };

  // ---------- いれては いけない もの ----------
  F['gt-fire'] = {
    alt: 'スプレーかんや リチウムイオンでんちが いたに おしつぶされると、ひが でる ことが ある。2024ねんの とうきょうの ごみしゅうしゅうしゃの かさいは 33けん。でんちが 14けん、スプレーかんなどが 8けん',
    box: '0 0 320 210',
    svg: `
      <rect class="red" x="34" y="82" width="26" height="58" rx="6"/><rect class="ln thin" x="34" y="82" width="26" height="58" rx="6"/><rect class="gray" x="40" y="72" width="14" height="10" rx="2"/>
      ${label(47, 160, 'スプレーかん')}
      <rect class="blue" x="92" y="96" width="46" height="44" rx="5"/><rect class="ln thin" x="92" y="96" width="46" height="44" rx="5"/>${T(115, 123, '＋ −', 'tx-w')}
      ${label(115, 160, 'でんち')}
      <path class="ln" style="stroke-width:6" d="M24 56H150"/>${A('M86 34v18')}
      ${fire(162, 140, 1.3)}<path class="ln s-red" d="M150 96l8 -8M160 104l10 -4M150 82l2 -10"/>
      ${label(86, 26, 'いたで つぶされると')}
      ${T(252, 44, 'ごみしゅうしゅうしゃの', 'tx-s')}${T(252, 60, 'かさい（2024ねん）', 'tx-s')}
      ${T(252, 92, '33けん', 'tx-b')}
      <rect class="blue" x="248" y="108" width="${14 * 3.2}" height="20" rx="3"/>${T(244, 123, 'でんち 14', 'tx-s', 'end')}
      <rect class="red" x="248" y="136" width="${8 * 3.2}" height="20" rx="3"/>${T(244, 151, 'スプレー 8', 'tx-s', 'end')}
      <rect class="gray" x="248" y="164" width="${11 * 3.2}" height="20" rx="3"/>${T(244, 179, 'ほか 11', 'tx-s', 'end')}
      ${label(160, 204, 'でんちと スプレーかんは まちの きまりどおりに だす')}`,
  };
  F['gt-safety'] = {
    alt: 'さぎょうする ひとは、かいてんばんに まきこまれないように やく1メートル はなれて ごみを なげいれる。あしもとには とめる バーが ある。さぎょうちゅうの くるまの うしろには ちかづかない',
    svg: `
      ${truck(-104, 170, 0.9, {})}
      <rect class="red" x="108" y="160" width="20" height="5" rx="2"/>${label(112, 194, 'とめる バー')}${lead('M116 166V182')}
      ${person(200, 168, 0.85, 'green')}
      <path class="ln thin s-soft" d="M124 116H188"/><path class="ln thin s-soft" d="M124 110v12M188 110v12"/>
      ${label(156, 106, 'やく1メートル')}
      ${bag(150, 82, 0.7, 'green')}${A('M178 96q-12-18-24-10')}
      ${kid(282, 170, 0.9, 'yellow')}${ng(282, 106, 11)}
      ${label(276, 194, 'うしろに ちかづかない')}`,
  };
  F['gt-look'] = {
    alt: 'ごみしゅうしゅうしゃが きたら、はなれた ところから おとなと いっしょに、うしろの くちの いたが くるっと まわるか、うえから おりるかを よそうして みる',
    svg: `
      ${truck(-70, 150, 0.8, {})}
      ${person(250, 168, 0.85, 'blue')}${kid(286, 168, 0.85, 'yellow')}
      <circle class="white" cx="222" cy="58" r="22"/><circle class="ln thin" cx="222" cy="58" r="22"/>${rotor(222, 58, 13, 210)}
      <circle class="white" cx="282" cy="58" r="22"/><circle class="ln thin" cx="282" cy="58" r="22"/><path class="ln" style="stroke-width:4" d="M268 60L296 66"/><path class="arw" d="M282 40v12"/>
      ${T(252, 100, 'どっちかな？', 'tx-s')}
      ${T(252, 194, 'はなれて みる', 'tx')}
      <path class="ln thin s-soft dash" d="M150 120v60"/>`,
  };

  F['cover-garbage-truck'] = {
    alt: 'ごみしゅうしゅうしゃ',
    box: '0 0 270 120',
    svg: `${truck(10, 112, 1, {})}`,
  };
  window.AHA_GT = { truck, bag, bags, plate, cyl, rotor, spinArrow, label, lead, fire, hopperBox };
})();
