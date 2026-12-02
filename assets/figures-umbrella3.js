// かさ の つづき（2）：かさの ぬのは なぜ あめを はじくのか（trivia/umbrella-fabric.md）の え。
// 色の約束：いと＝うすき、はっすいの まく＝みどり、ぼうすいの まく＝むらさき、みず＝あお。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const K = window.AHA_UMBKIT;
  if (!K) return;
  const { T, f, C, ln, shape, panel, A, bar, lead, dot, no, ok, sun, cloud, rain, drop, side, closed, person, holder, tag } = K;
  const FIB = '#e8d9a8', FIBD = '#b8a46a', HAS = '#2e8a63', BOU = '#8f83bf', W = '#6a98bd';
  // ぬのの だんめん：いとの まるが ならぶ（x0..x1, y）
  const fibers = (x0, x1, y, r = 9, o = {}) => {
    let s = '';
    for (let x = x0; x <= x1; x += r * 2 + (o.gap ?? 5)) {
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" style="fill:${FIB};stroke:${FIBD};stroke-width:1"/>`;
      if (o.coat) s += `<circle cx="${f(x)}" cy="${f(y)}" r="${r + 2}" style="fill:none;stroke:${HAS};stroke-width:2.2"/>`;
    }
    if (o.film) s += `<rect x="${x0 - r - 3}" y="${y - r - 7}" width="${x1 - x0 + r * 2 + 6}" height="6" rx="2" style="fill:${BOU}"/>`;
    return s;
  };
  // まるい みずの たま（ぬのの うえ）
  const bead = (x, y, r = 12, c = W) => `<ellipse cx="${f(x)}" cy="${f(y - r * 0.82)}" rx="${r}" ry="${f(r * 0.86)}" style="fill:${c};opacity:0.85"/><ellipse cx="${f(x - r * 0.35)}" cy="${f(y - r * 1.2)}" rx="${f(r * 0.25)}" ry="${f(r * 0.15)}" style="fill:#fff;opacity:0.8"/>`;
  // ひろがって しみる みず
  const film = (x, y, w, c = W) => `<path d="M${f(x - w / 2)} ${f(y)}Q${f(x)} ${f(y - 8)} ${f(x + w / 2)} ${f(y)}Z" style="fill:${c};opacity:0.7"/>`;

  F['umbrella-fabric'] = {
    alt: 'かさの ぬのの うえで、あめつぶが まるい たまに なって、コロコロ ころがって おちる',
    box: '0 0 320 190',
    svg: `${cloud(90, 26, 0.9)}${rain(60, 40, 80, 30, 5)}
      <path d="M20 170Q160 40 300 170" style="fill:${C.cloth};stroke:${C.clothD};stroke-width:1.4"/>
      ${bead(130, 90, 9)}${bead(168, 82, 11)}${bead(210, 98, 8)}${bead(248, 124, 9)}
      ${A('M222 104Q240 112 252 128', W, 1.6)}${A('M270 146Q280 160 284 176', W, 1.6)}
      ${T(250, 54, 'コロコロ', 'tx-s')}`
  };
  F['umf-label'] = {
    alt: 'かさの ラベルには、きじの そせいを かく。せんいの なまえと その わりあい（たとえば ポリエステル100％）',
    box: '0 0 320 160',
    svg: `${closed(60, 14, 120, { band: true })}
      ${tag(130, 40, 170, 76, ['きじの そせい', 'ポリエステル 100％', 'せんいの なまえと わりあい'], { bold: true })}
      ${lead(130, 80, 76, 96)}`
  };
  F['umf-fibers'] = {
    alt: 'ぬのを おおきく すると、ポリエステルや ナイロンの ほそい いとが たてと よこに おられて いて、いとと いとの あいだに すきまが ある',
    box: '0 0 320 190',
    svg: `${panel(20, 14, 160, 164, '#ffffff', 0.7)}
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${32 + i * 24}" y="24" width="14" height="144" rx="6" style="fill:${FIB};stroke:${FIBD};stroke-width:1"/>`).join('')}
      ${Array.from({ length: 6 }, (_, i) => `<rect x="28" y="${30 + i * 24}" width="144" height="14" rx="6" style="fill:#f3e9c6;stroke:${FIBD};stroke-width:1"/>`).join('')}
      ${Array.from({ length: 6 }, (_, i) => Array.from({ length: 6 }, (_, j) => (i + j) % 2 ? `<rect x="${32 + i * 24}" y="${30 + j * 24}" width="14" height="14" style="fill:${FIB}"/>` : '').join('')).join('')}
      <rect x="47" y="45" width="9" height="9" style="fill:#ffffff;stroke:${C.red};stroke-width:1.6"/>
      ${T(246, 70, 'いと', 'tx')}${T(246, 88, 'ポリエステル', 'tx-s')}${T(246, 104, 'ナイロン', 'tx-s')}
      ${T(246, 148, 'すきまが ある', 'tx-s')}${lead(212, 144, 58, 52)}`
  };
  F['umf-two'] = {
    alt: 'ぬのの だんめん。ひだり：はっすい。いとの ひょうめんに みずを はじく みどりの うすい まくが ついて いて、すきまは のこる。みずは たまに なる。みぎ：ぼうすい。ぬのの うえを むらさきの まくで おおって すきまを なくす',
    box: '0 0 320 180',
    svg: `${panel(8, 8, 148, 164)}${panel(164, 8, 148, 164)}
      ${T(82, 30, 'はっすい', 'tx')}${T(238, 30, 'ぼうすい', 'tx')}
      ${bead(82, 90, 14)}${fibers(30, 140, 118, 9, { coat: true })}
      ${T(82, 152, 'すきまは のこる', 'tx-s')}
      ${film(238, 96, 70)}${fibers(186, 296, 118, 9, { film: true })}
      ${T(238, 152, 'まくで ふさぐ', 'tx-s')}`
  };
  F['umf-film'] = {
    alt: 'ぼうすいは、ぬのの ひょうめんを まくで おおって、すきまの ない ように する。はっすいの いとに つける くすりとは べつの じゅしを つかう',
    box: '0 0 320 150',
    svg: `${fibers(40, 280, 96, 11)}
      <rect x="26" y="72" width="268" height="8" rx="3" style="fill:${BOU}"/>
      ${A('M160 20V62', W)}${drop(160, 24, 6)}
      ${T(160, 132, 'すきまの ない まく', 'tx-s')}${lead(160, 120, 160, 82)}
      ${no(196, 52, 8)}`
  };
  F['umf-not-perfect'] = {
    alt: 'はっすいは、すきまを ふさがずに みずを たまに して はじく かこう。だから かんぜんな ぼうすいでは ない',
    box: '0 0 320 160',
    svg: `${bead(118, 70, 18)}${A('M146 64H210', W, 1.6)}${bead(232, 76, 12)}
      ${fibers(40, 290, 104, 10, { coat: true })}
      <rect x="69" y="96" width="6" height="16" style="fill:none;stroke:${C.red};stroke-width:1.4"/>
      ${T(72, 140, 'すきまは あいた まま', 'tx-s')}${T(236, 140, 'たまで はじく', 'tx-s')}`
  };
  F['umf-droplet'] = {
    alt: 'みずの つぶの なかでは、みずの ぶんしどうしが ひっぱりあう。ぬのの ひょうめんの フッソは みずを ひっぱる ちからが よわいので、みずは ひろがらず、まるい たまに まとまる',
    box: '0 0 320 190',
    svg: `<path d="M110 136A50 50 0 1 1 210 136Z" style="fill:${W};opacity:0.35"/><g transform="translate(0 -10)">
      ${[[160, 96], [134, 112], [186, 112], [148, 74], [174, 74], [124, 128], [196, 128], [160, 122]].map(p => dot(p[0], p[1], 6, W)).join('')}
      ${A('M134 112L152 102', '#3a5f80', 1.4)}${A('M186 112L168 102', '#3a5f80', 1.4)}${A('M160 122V106', '#3a5f80', 1.4)}</g>
      <rect x="40" y="136" width="240" height="16" rx="3" style="fill:${HAS}"/>
      ${T(160, 148, 'フッソの ひょうめん', 'tx-w')}
      ${T(160, 176, 'みずどうしで ひっぱりあう ちからの ほうが つよい', 'tx-s')}
      ${T(260, 60, 'まるく', 'tx-s')}${T(260, 76, 'まとまる', 'tx-s')}`
  };
  F['umf-roll'] = {
    alt: 'ななめの ぬのの うえで、まるい たまの みずが ころがって おちる。ぬのに とどまらないので、すきまに しみこむ ひまが ない',
    box: '0 0 320 170',
    svg: `<path d="M20 50L300 150" style="stroke:${HAS};stroke-width:8;stroke-linecap:round"/>
      <path d="M20 58L300 158" style="stroke:${FIB};stroke-width:6"/>
      ${bead(80, 56, 11)}${bead(160, 85, 11)}${bead(240, 113, 11)}
      ${A('M98 58L140 74', W, 1.6)}${A('M178 88L220 103', W, 1.6)}
      ${T(100, 120, 'とどまらずに ころがる', 'tx-s')}`
  };
  F['umf-test1'] = {
    alt: 'はっすいどしけん その1：ぬのを じめんに たいして 45どの かくどで しけんの だいに とりつける',
    box: '0 0 320 170',
    svg: `<path d="M60 150H260" class="ln"/>
      <path d="M100 150L190 60" style="stroke:${C.wood};stroke-width:4"/>
      <path d="M108 142L182 68" style="stroke:${FIB};stroke-width:12"/>
      <path d="M140 150A40 40 0 0 0 128 122" style="fill:none;stroke:${C.red};stroke-width:1.6"/>
      ${T(160, 140, '45ど', 'tx')}
      ${T(230, 90, 'ぬの', 'tx-s')}${lead(220, 86, 172, 86)}`
  };
  F['umf-test2'] = {
    alt: 'はっすいどしけん その2：うえの じょうろの ような ノズルから、きまった りょうの みずを シャワーの ように かける',
    box: '0 0 320 180',
    svg: `<path d="M60 170H260" class="ln"/>
      <path d="M100 170L190 80" style="stroke:${C.wood};stroke-width:4"/>
      <path d="M108 162L182 88" style="stroke:${FIB};stroke-width:12"/>
      <path d="M126 14H174L166 30H134Z" style="fill:${C.gray}"/>${ln('M126 14H174L166 30H134Z')}
      ${Array.from({ length: 7 }, (_, i) => bar(136 + i * 5, 36, 120 + i * 9, 100 + (i % 3) * 8, W, 1.4)).join('')}
      ${T(240, 26, 'きまった りょうの みず', 'tx-s')}`
  };
  F['umf-test3'] = {
    alt: 'はっすいどしけん その3：ぬれかたを 1きゅうから 5きゅうの みほんと くらべる。1きゅうは ぜんたいが ぬれる、5きゅうは ほとんど ぬれない。すうじが おおきいほど よく はじく',
    box: '0 0 320 160',
    svg: `${[1, 2, 3, 4, 5].map((g, i) => {
      const x = 36 + i * 62;
      let s = `<circle cx="${x}" cy="66" r="26" style="fill:${FIB};stroke:${FIBD};stroke-width:1"/>`;
      if (g === 1) s += `<circle cx="${x}" cy="66" r="24" style="fill:${W};opacity:0.55"/>`;
      if (g === 2) s += `<path d="M${x - 24} 66A24 24 0 0 1 ${x + 24} 66Z" style="fill:${W};opacity:0.55"/>`;
      if (g === 3) s += `<ellipse cx="${x}" cy="54" rx="14" ry="8" style="fill:${W};opacity:0.55"/>`;
      if (g === 4) s += dot(x - 6, 58, 4, W) + dot(x + 8, 70, 3, W) + dot(x - 2, 78, 2.5, W);
      if (g === 5) s += dot(x + 4, 62, 2, W);
      return s + T(x, 116, `${g}きゅう`, 'tx');
    }).join('')}
      ${A('M60 140H270', C.ok, 2)}${T(160, 156, 'よく はじく', 'tx-s')}`
  };
  F['umf-grade2'] = {
    alt: 'ふくなどに「はっすい（みずを はじきやすい）」と かけるのは、せんたくなどを 3かい くりかえした あとでも、2きゅう いじょうの もの',
    box: '0 0 320 160',
    svg: `${[0, 1, 2].map(i => `<circle cx="${50 + i * 36}" cy="56" r="14" style="fill:${C.pale}"/>${T(50 + i * 36, 61, `${i + 1}`, 'tx')}`).join('')}
      ${T(86, 96, 'せんたく 3かい', 'tx-s')}
      ${A('M150 56H186', '#8a8f94')}
      ${tag(186, 26, 124, 60, ['2きゅう いじょう', '「はっすい」と', 'かける'], { bold: true })}
      ${ok(248, 120, 10)}`
  };
  F['umf-rain-test'] = {
    alt: 'こうちけんの テスト（2002ねん）：おりたたみがさに 1じかんに 22ミリの つよい あめを 20ぷんかん ふらせた。つかうときに こまる もれは なかった',
    box: '0 0 320 204',
    svg: `<rect x="40" y="10" width="240" height="16" rx="4" style="fill:${C.gray}"/>
      ${rain(60, 32, 200, 50, 11)}
      ${side(160, 92, 84, { H: 70, n: 3, cloth: C.green, clothD: '#1f6a4a' })}
      ${T(160, 196, '1じかん 22ミリの あめを 20ぷん', 'tx-s')}
      ${ok(270, 140, 10)}${T(270, 168, 'もれ なし', 'tx-s')}`
  };
  F['umf-rub'] = {
    alt: 'ながく つかって こすれると、はっすいの くすりの ならびかたが みだれたり、まくが はがれたりして、みずが たまに ならず ひろがって しみる',
    box: '0 0 320 180',
    svg: `${panel(8, 8, 148, 164)}${panel(164, 8, 148, 164)}
      ${T(82, 30, 'あたらしい', 'tx')}${T(238, 30, 'こすれた', 'tx')}
      ${bead(82, 92, 14)}${fibers(30, 140, 120, 9, { coat: true })}
      ${film(238, 110, 90)}${fibers(186, 296, 120, 9)}
      ${[190, 222, 268].map(x => `<path d="M${x - 9} 112A11 11 0 0 1 ${x + 9} 112" style="fill:none;stroke:${HAS};stroke-width:2.2"/>`).join('')}
      ${T(82, 156, 'たまに なる', 'tx-s')}${T(238, 156, 'ひろがって しみる', 'tx-s')}`
  };
  F['umf-heat'] = {
    alt: 'けんきゅうでは、こすって はっすいが おちた ぬのに ねつを くわえると、はっすいが もどった。ねつを かけるのは おとなが、とりあつかいの ひょうじに したがう',
    box: '0 0 320 170',
    svg: `${fibers(30, 120, 110, 9)}${film(75, 100, 70)}
      ${A('M140 100H180', C.red)}${T(160, 84, 'ねつ', 'tx-s')}
      ${[150, 160, 170].map(x => `<path d="M${x} 130q-4 -6 0 -12q4 -6 0 -12" style="fill:none;stroke:${C.red};stroke-width:1.6"/>`).join('')}
      ${fibers(200, 290, 110, 9, { coat: true })}${bead(245, 88, 12)}
      ${T(75, 146, 'はじかない', 'tx-s')}${T(245, 146, 'また はじく', 'tx-s')}
      ${T(160, 166, 'ねつを かけるのは おとな', 'tx-s')}`
  };
  F['umf-parasol'] = {
    alt: 'ひがさを さすと、ひなたに くらべて あつさしすう（WBGT）が 1〜3ど ほど さがり、ぼうしだけの ときより あせの りょうが やく 17パーセント へった',
    box: '0 0 320 200',
    svg: `${sun(36, 30, 12)}
      ${holder(110, 180, 86, C.shirt, { cloth: C.shirt2, clothD: '#c98a92', dx: 16 })}
      ${person(240, 180, 86, C.shirt)}<path d="M222 98Q240 80 258 98Z" style="fill:${C.wood}"/>
      ${A('M60 46L96 70', C.yellow, 2)}${A('M64 40L224 84', C.yellow, 2)}
      ${T(110, 196, 'ひがさ', 'tx-s')}${T(240, 196, 'ぼうし だけ', 'tx-s')}
      ${T(170, 28, 'あつさしすう 1〜3ど ひくい', 'tx-s', 'start')}
      ${T(170, 46, 'あせ やく 17％ すくない', 'tx-s', 'start')}`
  };
  F['umf-shading'] = {
    alt: 'しゃこうりつは ひざしを さえぎる わりあい。1きゅうしゃこうと かかれた ひがさの ぬのは、メーカーの せつめいで 99.99パーセント いじょうの ひかりを さえぎる',
    box: '0 0 320 170',
    svg: `${sun(40, 40, 12)}
      ${Array.from({ length: 5 }, (_, i) => A(`M60 ${30 + i * 8}H140`, C.yellow, 2)).join('')}
      <rect x="146" y="20" width="14" height="90" rx="3" style="fill:#3a3a3a"/>
      ${A('M166 66H200', C.yellow, 0.8)}
      ${T(240, 40, 'とおるのは', 'tx-s')}${T(240, 56, '0.01％ いか', 'tx-s')}
      ${T(153, 136, '1きゅうしゃこうの ぬの（メーカーの せつめい）', 'tx-s')}`
  };
  F['umf-look'] = {
    alt: 'あめの ひ、あたらしい かさと ふるい かさを くらべる。あたらしい かさでは あめつぶが まるい たま、ふるい かさでは ぬのに しみて いろが こく なる ところが あるかも。かさは ひとに むけない',
    box: '0 0 320 200',
    svg: `${rain(30, 14, 260, 30, 12)}
      ${side(84, 70, 62, { H: 80, n: 3, cloth: C.rib, clothD: '#4c7698' })}
      ${bead(64, 82, 5)}${bead(96, 78, 6)}${bead(112, 92, 5)}
      ${side(236, 70, 62, { H: 80, n: 3, cloth: C.rib, clothD: '#4c7698' })}
      <path d="M210 88Q236 74 262 90Q236 96 210 88Z" style="fill:#3f6888;opacity:0.8"/>
      ${T(84, 186, 'たまに なる？', 'tx-s')}${T(236, 186, 'しみて こい？', 'tx-s')}
      ${T(160, 120, 'くらべる', 'tx-s')}`
  };
})();
