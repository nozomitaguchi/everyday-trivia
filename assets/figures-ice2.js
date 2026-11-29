// こおり (2): きほん（みずが こおりに なる）と ひみつ（いえの こおりの まんなかが しろい わけ）。1まいに ひとつの こと。
// こおりは みずいろ（glass）、みずは あお、ねつは オレンジ、つめたさは あおの やじるし。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, eye, q, ok, ng, person } = window.AHA_CAR;
  const OR = '#e09d62';
  const BL = '#6a98bd';
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const arrow = (d, col = OR, w = 3) => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round" marker-end="url(#ah)"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const mol = (x, y, r = 7, cls = 'blue') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  // こおりの かく（まえから みた しかく）。white=しろい しん
  const cubeF = (x, y, w, core = 0) => `${box(x, y, w, w, 'glass', 6)}
    ${core ? `<ellipse class="white" cx="${x + w / 2}" cy="${y + w / 2}" rx="${w * core}" ry="${w * core * 0.85}"/>${[[-0.12, -0.08], [0.1, 0.05], [-0.04, 0.12], [0.06, -0.12]].map(([a, b]) => `<circle class="ln thin s-soft" cx="${x + w / 2 + a * w}" cy="${y + w / 2 + b * w}" r="${w * 0.03}"/>`).join('')}` : ''}
    <path class="ln thin" style="stroke:#fff;stroke-width:3" d="M${x + 8} ${y + 10}v${w * 0.3}"/>`;
  // ならんだ つぶ（こおり）
  const lattice = (x0, y0, nx, ny, g = 26, r = 7) => {
    const p = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) p.push([x0 + i * g, y0 + j * g + (i % 2) * 6]);
    let s = '';
    p.forEach(([x, y], k) => { const i = k % nx, j = Math.floor(k / nx); if (i < nx - 1) s += L(`M${x} ${y}L${p[k + 1][0]} ${p[k + 1][1]}`, 'thin s-soft'); if (j < ny - 1) s += L(`M${x} ${y}L${p[k + nx][0]} ${p[k + nx][1]}`, 'thin s-soft'); });
    return s + p.map(([x, y]) => mol(x, y, r)).join('');
  };
  const thermo = (x, y, lv, label, cls = 'blue') => `<rect class="white" x="${x - 7}" y="${y - 70}" width="14" height="70" rx="7"/><rect class="${cls}" x="${x - 3}" y="${y - lv}" width="6" height="${lv}"/><circle class="${cls}" cx="${x}" cy="${y + 4}" r="9"/><rect class="ln thin" x="${x - 7}" y="${y - 70}" width="14" height="70" rx="7"/>${label ? T(x, y + 30, label, 'tx-s') : ''}`;
  const star = (x, y, r = 9, cls = 'yellow') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const rr = i % 2 ? r * 0.45 : r; d += `${i ? 'L' : 'M'}${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`; } return `<path class="${cls}" d="${d}Z"/><path class="ln thin" d="${d}Z"/>`; };
  const fish = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="orange" d="M-16 0q10-10 24 0q-14 10-24 0ZM8 0l10-7v14Z"/><path class="ln thin" d="M-16 0q10-10 24 0q-14 10-24 0ZM8 0l10-7v14Z"/><circle class="coal" cx="-10" cy="-1" r="1.6"/></g>`;
  const bottle = (x, y, h = 90, cls = 'glass', bulge = 0) => { const bw = 44 + bulge * 2; const top = y - h + 30; return `<rect class="${cls}" x="${x - 9}" y="${y - h}" width="18" height="32"/><rect class="ln thin" x="${x - 9}" y="${y - h}" width="18" height="32"/><rect class="${cls}" x="${x - bw / 2}" y="${top}" width="${bw}" height="${h - 30}" rx="${12 + bulge}"/><rect class="ln thin" x="${x - bw / 2}" y="${top}" width="${bw}" height="${h - 30}" rx="${12 + bulge}"/><rect class="white" x="${x - 10}" y="${y - h - 10}" width="20" height="10" rx="2"/><rect class="ln thin" x="${x - 10}" y="${y - h - 10}" width="20" height="10" rx="2"/>`; };

  // ================= きほん =================
  F['ice-basics'] = {
    alt: 'みずを ひやすと、ばらばらに うごいて いた みずの つぶが ゆっくりに なり、0どで てを つないで ならぶ。これが こおり',
    box: '0 0 320 200',
    svg: `
      ${box(14, 40, 120, 120, 'blue', 10)}
      ${[[34, 60], [80, 66], [112, 56], [44, 104], [90, 100], [118, 120], [36, 140], [70, 136], [104, 146]].map(([x, y]) => mol(x, y)).join('')}
      ${arrow('M142 100h32', BL)}
      ${box(186, 40, 120, 120, 'glass', 10)}
      ${lattice(204, 62, 4, 4, 28, 6)}
      ${T(74, 28, 'みず', 'tx')}${T(246, 28, 'こおり', 'tx')}
      ${T(74, 184, 'ばらばら', 'tx-s')}${T(246, 184, 'てを つなぐ', 'tx-s')}${T(159, 84, '0ど', 'tx-s')}`,
  };

  F['ice-basics-slowdown'] = {
    alt: 'みずの つぶは、ひやすと うごきが ゆっくりに なる。0どに なると となりの つぶと つながって ならびはじめる',
    box: '0 0 320 190',
    svg: `
      ${[0, 1, 2].map(i => { const x = 56 + i * 104; const n = [3, 2, 0][i]; return `${box(x - 46, 40, 92, 92, ['blue', 'blue', 'glass'][i], 8)}
        ${i < 2 ? [[x - 20, 66], [x + 18, 76], [x - 8, 108]].map(([a, b]) => `${mol(a, b)}${n ? `<path class="ln thin s-soft" d="M${a + 10} ${b}h${n * 5}M${a - 10} ${b}h${-n * 5}"/>` : ''}`).join('') : lattice(x - 28, 64, 3, 3, 26, 6)}`; }).join('')}
      ${T(56, 28, 'あたたかい', 'tx-s')}${T(160, 28, 'つめたい', 'tx-s')}${T(264, 28, '0ど', 'tx-s')}
      ${T(56, 154, 'すばやい', 'tx-s')}${T(160, 154, 'ゆっくり', 'tx-s')}${T(264, 154, 'ならぶ', 'tx-s')}
      ${arrow('M30 176h260', BL, 3)}`,
  };

  F['ice-basics-freeze-flat'] = {
    alt: 'みずを ひやすと おんどが さがり、0どで こおりはじめると、ぜんぶ こおるまで 0どの まま。こおる あいだ、みずは ねつを そとに だして いる',
    box: '0 0 320 200',
    svg: `
      <path class="ln" d="M40 20v150h260"/>
      ${L('M40 110h260', 'thin s-soft dash')}${T(34, 114, '0ど', 'tx-s', 'end')}
      <path d="M44 40L110 110H210L290 160" style="fill:none;stroke:${BL};stroke-width:4;stroke-linecap:round;stroke-linejoin:round"/>
      ${arrow('M150 104v-30')}${arrow('M180 104v-30')}
      ${T(165, 62, 'ねつが でて いく', 'tx-s')}
      ${T(136, 134, 'こおって いる あいだ 0どの まま', 'tx-s')}
      ${T(74, 50, 'みず', 'tx-s', 'start')}${T(252, 170, 'こおり', 'tx-s', 'start')}
      ${T(170, 192, 'ひやしつづけた じかん →', 'tx-s')}${T(48, 16, 'おんど', 'tx-s', 'start')}`,
  };

  F['ice-basics-supercool'] = {
    alt: '0どより つめたくても、みずの まま の ことが ある（かれいきゃく）。でも そこに こおりが すこしでも あると、みずは かならず 0どで こおりはじめる',
    box: '0 0 320 200',
    svg: `
      ${box(30, 50, 100, 100, 'blue', 10)}${thermo(150, 140, 18)}
      ${T(80, 104, 'みずの まま', 'tx-k')}
      ${T(90, 34, '0どより つめたい', 'tx-s')}
      ${box(190, 50, 100, 100, 'blue', 10)}
      ${cubeF(222, 84, 36)}
      ${[[200, 60], [276, 62], [204, 136], [280, 140]].map(([x, y]) => `<path class="ln thin s-soft" d="M${x} ${y}l6 6M${x + 6} ${y}l-6 6"/>`).join('')}
      ${T(240, 34, 'こおりが すこし ある', 'tx-s')}
      ${T(80, 176, 'かれいきゃく', 'tx')}${T(240, 176, '0どで こおりはじめる', 'tx-s')}`,
  };

  F['ice-basics-expand'] = {
    alt: 'おなじ おもさの みずと こおりを くらべると、こおりの ほうが かさが やく 1わり おおきい。つぶが すきまの おおい ならびかたに なるから',
    box: '0 0 320 200',
    svg: `
      <rect class="blue" x="40" y="80" width="90" height="90" opacity=".7"/><rect class="ln thin" x="40" y="80" width="90" height="90"/>
      <rect class="glass" x="190" y="71" width="90" height="99"/><rect class="ln thin" x="190" y="71" width="90" height="99"/>
      ${L('M30 80h120', 'thin s-soft dash')}${L('M180 80h110', 'thin s-soft dash')}
      <path class="ln thin s-red" d="M296 71v9M292 71h8M292 80h8"/>${T(300, 64, 'やく 1わり', 'tx-s', 'end')}
      ${T(85, 196, 'みず', 'tx')}${T(235, 196, 'こおり', 'tx')}
      ${T(160, 30, 'おなじ おもさで くらべる', 'tx')}`,
  };

  F['ice-basics-pipe'] = {
    alt: 'さむい よるに すいどうかんの なかの みずが こおると、かさが ふえて かんが われる ことが ある。マイナス4どより さむい ときは ちゅうい',
    box: '0 0 320 200',
    svg: `
      <rect class="gray" x="20" y="90" width="280" height="36" rx="6"/><rect class="ln thin" x="20" y="90" width="280" height="36" rx="6"/>
      <rect class="glass" x="40" y="96" width="240" height="24" rx="4"/>
      ${arrow('M120 108v-30', BL, 3)}${arrow('M200 108v-30', BL, 3)}${arrow('M120 112v30', BL, 3)}${arrow('M200 112v30', BL, 3)}
      <path class="ln s-red" d="M156 86l6 8-6 8 6 8-6 8 6 8" style="stroke-width:2.5"/>
      ${thermo(270, 74, 12, '', 'blue')}
      ${T(150, 40, 'マイナス4どより さむい よる', 'tx-s')}
      ${T(160, 168, 'こおって ふくらむ', 'tx-s')}${T(160, 188, 'かんが われる ことも', 'tx')}`,
  };

  F['ice-basics-bottle'] = {
    alt: '「れいとうも おいしい」と かいて いない ペットボトルを こおらせると、なかみが ふくらんで いれものが かわったり こわれたり する おそれが ある',
    box: '0 0 320 200',
    svg: `
      ${bottle(90, 170, 110, 'blue')}
      ${bottle(230, 170, 110, 'glass', 12)}
      ${arrow('M140 110h40', BL)}
      ${[[198, 110], [262, 110], [198, 140], [262, 140]].map(([x, y], i) => arrow(`M${x} ${y}h${i % 2 ? 14 : -14}`, '#c9634e', 3)).join('')}
      ${T(90, 192, 'のみもの', 'tx-s')}${T(230, 192, 'こおらせると ふくらむ', 'tx-s')}
      ${T(160, 26, 'いれものが こわれる おそれ', 'tx')}`,
  };

  F['ice-basics-pond'] = {
    alt: 'みずは 4どの とき いちばん おもい。ふゆの いけでは 4どの みずが そこに しずみ、それより つめたい かるい みずが うえに たまって、すいめんから こおる',
    box: '0 0 320 210',
    svg: `
      <path class="blue" d="M20 50h280v110q-140 40-280 0Z" opacity=".25"/>
      <path class="blue" d="M20 120h280v40q-140 40-280 0Z" opacity=".6"/>
      <rect class="glass" x="20" y="40" width="280" height="14"/><rect class="ln thin" x="20" y="40" width="280" height="14"/>
      <path class="ln" d="M20 40v120q140 40 280 0V40"/>
      ${T(160, 32, 'こおり（0ど）', 'tx-s')}
      ${T(160, 86, 'つめたくて かるい みず', 'tx-s')}
      ${T(160, 150, '4どの おもい みず', 'tx-k')}
      ${arrow('M60 74v40', BL, 3)}${arrow('M260 74v40', BL, 3)}
      ${T(160, 204, 'いけは うえから こおる', 'tx')}`,
  };

  F['ice-basics-fish'] = {
    alt: 'ふゆの みずうみの そこの みずは、ほとんど いつも 4ど。こおりの したは みずの ままで、さかなが いきて いられる',
    box: '0 0 320 200',
    svg: `
      <rect class="glass" x="20" y="40" width="280" height="18"/><rect class="ln thin" x="20" y="40" width="280" height="18"/>
      <path class="blue" d="M20 58h280v96q-140 36-280 0Z" opacity=".45"/>
      <path class="ln" d="M20 40v114q140 36 280 0V40"/>
      ${fish(110, 120)}${fish(200, 140, 0.9)}${fish(240, 100, 0.8)}
      ${T(160, 32, 'こおり', 'tx-s')}
      ${T(160, 196, 'そこは ほとんど いつも 4ど', 'tx-s')}`,
  };

  F['ice-basics-pond-ifnot'] = {
    alt: 'もし みずが 0どで いちばん おもかったら、つめたい みずが そこに しずんで、みずうみは したから こおって しまうかもしれない',
    box: '0 0 320 200',
    svg: `
      <path class="blue" d="M20 40h120v100q-60 26-120 0Z" opacity=".45"/><path class="glass" d="M20 40h120v20H20Z"/>
      <path class="ln" d="M20 40v100q60 26 120 0V40"/>
      ${fish(80, 104, 0.8)}
      <path class="blue" d="M180 40h120v100q-60 26-120 0Z" opacity=".45"/><path class="glass" d="M180 110h120v30q-60 26-120 0Z"/>
      <path class="ln" d="M180 40v100q60 26 120 0V40"/>
      ${T(80, 28, 'ほんとう', 'tx')}${T(240, 28, 'もし 0どが おもいと', 'tx-s')}
      ${T(80, 180, 'うえから こおる', 'tx-s')}${T(240, 180, 'したから こおる？', 'tx-s')}
      ${ok(30, 28, 9)}${q(300, 76)}`,
  };

  F['ice-basics-20kinds'] = {
    alt: 'みずの つぶだけで できた こおりには、ならびかたの ちがう けっしょうが 20とおり みつかって いる。ふだん みる こおりは その ひとつ',
    box: '0 0 320 190',
    svg: `
      ${Array.from({ length: 20 }, (_, i) => { const x = 28 + (i % 10) * 29, y = 60 + Math.floor(i / 10) * 50; return i === 0 ? `<rect class="glass" x="${x - 12}" y="${y - 12}" width="24" height="24" rx="4"/><rect class="ln" x="${x - 12}" y="${y - 12}" width="24" height="24" rx="4"/>` : `<rect class="${['glass', 'blue', 'purple', 'pale'][i % 4]}" x="${x - 10}" y="${y - 10}" width="20" height="20" rx="${i % 3 ? 2 : 10}" opacity=".7"/><rect class="ln thin" x="${x - 10}" y="${y - 10}" width="20" height="20" rx="${i % 3 ? 2 : 10}"/>`; }).join('')}
      ${A('M28 136v-50')}${T(28, 156, 'ふだんの こおり', 'tx-s', 'start')}
      ${T(160, 30, 'こおりの ならびかたは 20とおり', 'tx')}
      ${T(160, 180, 'ほかは つよい ちからで おしたとき など', 'tx-s')}`,
  };

  F['ice-basics-stars'] = {
    alt: 'れいとうしつの ちからは ほしの かずで あらわす。ツースターは たべものが マイナス12ど いか、スリースターは マイナス18ど いかに なる',
    box: '0 0 320 190',
    svg: `
      ${box(14, 30, 292, 60, 'pale', 8)}
      ${star(40, 60)}${star(62, 60)}
      ${T(100, 66, 'ツースター', 'tx', 'start')}${T(296, 66, 'マイナス12ど いか', 'tx-s', 'end')}
      ${box(14, 100, 292, 60, 'glass', 8)}
      ${star(36, 130)}${star(56, 130)}${star(76, 130)}
      ${T(100, 136, 'スリースター', 'tx', 'start')}${T(296, 136, 'マイナス18ど いか', 'tx-s', 'end')}
      ${T(160, 182, 'たべものの おんど（きまりの しけん）', 'tx-s')}`,
  };

  F['ice-basics-look-stars'] = {
    alt: 'れいとうこの とびらの うちがわや せつめいしょに ある ほしの マークを、おとなと いっしょに みる。ほしは いくつか、よそうしてから みる',
    box: '0 0 320 200',
    svg: `
      ${box(70, 20, 140, 170, 'white', 10)}${L('M70 110h140')}
      <rect class="gray" x="190" y="40" width="8" height="50" rx="3"/><rect class="gray" x="190" y="124" width="8" height="40" rx="3"/>
      ${box(86, 128, 70, 30, 'pale', 4)}${star(102, 143, 7)}${star(120, 143, 7)}${star(138, 143, 7)}
      ${eye(262, 120)}${A('M244 126l-80 14')}
      ${q(262, 80)}
      ${T(140, 70, 'れいぞうこ', 'tx-s')}${T(262, 166, 'ほしは いくつ？', 'tx-s')}`,
  };

  F['ice-basics-look-label'] = {
    alt: 'のみものの うりばで、ラベルに「れいとうも おいしい」と かいて ある ペットボトルと、かいて いない ものを くらべる。いえで こおらせて ためさない',
    box: '0 0 320 200',
    svg: `
      ${bottle(90, 170, 110, 'blue')}${box(52, 104, 76, 38, 'yellow', 4)}${T(90, 120, 'れいとうも', 'tx-s')}${T(90, 136, 'おいしい', 'tx-s')}
      ${bottle(230, 170, 110, 'green')}${box(192, 104, 76, 38, 'white', 4)}
      ${eye(160, 70)}
      ${T(90, 194, 'かいて ある', 'tx-s')}${T(230, 194, 'かいて いない', 'tx-s')}
      ${T(160, 30, 'ラベルを くらべる', 'tx')}`,
  };

  // ================= ひみつ：しろい こおり =================
  F['ice-white'] = {
    alt: 'いえの れいとうこで つくった こおりは、まわりが すきとおって いて、まんなかだけ しろく にごって いる',
    box: '0 0 320 190',
    svg: `
      ${cubeF(40, 40, 100, 0.22)}${cubeF(180, 40, 100, 0)}
      ${T(90, 166, 'いえの こおり', 'tx-s')}${T(230, 166, 'おみせの こおり', 'tx-s')}
      ${A('M90 22v30')}${T(90, 16, 'まんなかが しろい', 'tx-s')}`,
  };

  F['ice-white-outside-in'] = {
    alt: 'れいとうこの なかでは、つめたい くうきに ふれる そとがわから こおって いき、さいごに まんなかが こおる',
    box: '0 0 320 190',
    svg: `
      ${[0, 1, 2].map(i => { const x = 20 + i * 102; const fr = [0.28, 0.6, 1][i]; return `${box(x, 40, 84, 84, 'blue', 6)}
        <path class="glass" fill-rule="evenodd" d="M${x} ${40}h84v84h-84ZM${x + 42 * fr} ${40 + 42 * fr}v${84 - 84 * fr}h${84 - 84 * fr}v${-(84 - 84 * fr)}Z"/>
        ${i === 2 ? `<ellipse class="white" cx="${x + 42}" cy="82" rx="16" ry="14"/>` : ''}<rect class="ln thin" x="${x}" y="40" width="84" height="84" rx="6"/>`; }).join('')}
      ${[0, 1, 2].map(i => arrow(`M${62 + i * 102} 160v-26`, BL, 3)).join('')}
      ${T(62, 30, 'はじめ', 'tx-s')}${T(164, 30, 'とちゅう', 'tx-s')}${T(266, 30, 'さいご', 'tx-s')}
      ${T(160, 182, 'そとがわから こおる', 'tx')}`,
  };

  F['ice-white-push-out'] = {
    alt: 'こおりに なるのは みずの つぶだけ。とけて いた くうきや ミネラルは おいだされて、まだ こおって いない まんなかの みずに たまって いく',
    box: '0 0 320 200',
    svg: `
      ${box(30, 30, 260, 140, 'glass', 10)}
      <rect class="blue" x="110" y="70" width="100" height="60" rx="8"/><rect class="ln thin" x="110" y="70" width="100" height="60" rx="8"/>
      ${[[130, 86], [150, 110], [172, 92], [190, 116], [200, 84], [140, 120]].map(([x, y]) => `<circle class="white" cx="${x}" cy="${y}" r="4"/><circle class="ln thin" cx="${x}" cy="${y}" r="4"/>`).join('')}
      ${[[124, 100], [164, 80], [182, 104], [158, 122]].map(([x, y]) => `<rect class="brown" x="${x}" y="${y}" width="5" height="5"/>`).join('')}
      ${arrow('M60 100h40', '#8f83bf', 3)}${arrow('M260 100h-40', '#8f83bf', 3)}${arrow('M160 44v18', '#8f83bf', 3)}
      ${T(160, 22, 'こおった ところ', 'tx-s')}${T(160, 154, 'のこった みず', 'tx-s')}
      <circle class="white" cx="60" cy="186" r="4"/><circle class="ln thin" cx="60" cy="186" r="4"/>${T(70, 190, 'くうき', 'tx-s', 'start')}
      <rect class="brown" x="166" y="183" width="6" height="6"/>${T(178, 190, 'ミネラル', 'tx-s', 'start')}`,
  };

  F['ice-white-scatter'] = {
    alt: 'まんなかに とじこめられた ちいさな あわに ひかりが あたると、あちこちに はねかえって しろく みえる。まわりの すきとおった ところは ひかりが まっすぐ とおる',
    box: '0 0 320 200',
    svg: `
      ${box(60, 40, 200, 130, 'glass', 10)}
      <ellipse class="white" cx="160" cy="105" rx="46" ry="36"/>
      ${[[140, 92], [160, 110], [178, 96], [150, 124], [172, 124], [186, 112], [134, 112]].map(([x, y]) => `<circle class="ln thin" cx="${x}" cy="${y}" r="4"/>`).join('')}
      <path class="ln s-yellow" d="M10 60H300" style="stroke:#e5b844;stroke-width:3"/>
      <path d="M20 104H150" style="fill:none;stroke:#e5b844;stroke-width:3"/>
      ${['M150 104l-30-40', 'M150 104l40-46', 'M150 104l50 30', 'M150 104l-26 50', 'M150 104l10 60'].map(d => `<path d="${d}" style="fill:none;stroke:#e5b844;stroke-width:2.5" marker-end="url(#ah)"/>`).join('')}
      ${T(280, 52, 'まっすぐ', 'tx-s', 'end')}
      ${T(160, 192, 'あわで ひかりが はねかえる', 'tx')}`,
  };

  // こうじょうの アイスかん
  const can = (x, y, fr = 0.5, pump = false) => `<rect class="gray" x="${x - 34}" y="${y}" width="68" height="120" rx="4"/>
    <rect class="glass" x="${x - 30}" y="${y + 4}" width="60" height="112"/><rect class="blue" x="${x - 30 + 30 * fr}" y="${y + 4 + 30 * fr}" width="${60 - 60 * fr}" height="${112 - 60 * fr}" opacity=".8"/>
    <rect class="ln thin" x="${x - 34}" y="${y}" width="68" height="120" rx="4"/>`;

  F['ice-white-step-can'] = {
    alt: 'みずを いれた きんぞくの アイスかんに、くうきを おくる くだを つけ、マイナス10どくらいの つめたい えきの なかに しずめる',
    box: '0 0 320 210',
    svg: `
      <rect class="purple" x="40" y="70" width="240" height="120" rx="6" opacity=".35"/><rect class="ln thin" x="40" y="70" width="240" height="120" rx="6"/>
      ${can(110, 60, 0.05)}${can(210, 60, 0.05)}
      ${L('M110 30v120', '')}${L('M210 30v120', '')}
      ${T(160, 22, 'くうきを おくる くだ', 'tx-s')}
      ${T(160, 204, 'つめたい えき（マイナス10どくらい）', 'tx-s')}`,
  };

  F['ice-white-step-air'] = {
    alt: 'くだから くうきを おくって、かんの なかの みずを うごかしながら こおらせる。こおりの ひょうめんに つく あわを はがし、にごりの もとを まんなかに あつめる',
    box: '0 0 320 210',
    svg: `
      ${can(160, 50, 0.4)}
      ${L('M160 20v130', '')}
      ${[[150, 140], [168, 120], [154, 100], [166, 80]].map(([x, y]) => `<circle class="white" cx="${x}" cy="${y}" r="5"/><circle class="ln thin" cx="${x}" cy="${y}" r="5"/>`).join('')}
      ${arrow('M140 130q-10-30 4-56', '#6a98bd', 3)}${arrow('M180 74q10 30-4 56', '#6a98bd', 3)}
      ${T(250, 90, 'みずが うごく', 'tx-s')}${T(70, 120, 'あわを はがす', 'tx-s')}
      ${T(160, 200, 'くうきで みずを うごかす', 'tx')}`,
  };

  F['ice-white-step-pump'] = {
    alt: 'こおるに つれて まんなかに あつまった ふじゅんぶつを、ポンプで すいだして とりのぞく',
    box: '0 0 320 210',
    svg: `
      ${can(120, 50, 0.8)}
      <path class="brown" d="M110 94h20v60h-20Z" opacity=".5"/>
      ${L('M120 140V24h110', '')}${box(230, 10, 60, 30, 'gray', 6)}${T(260, 30, 'ポンプ', 'tx-k')}
      ${arrow('M126 120v-50', '#b0835a', 3)}
      ${T(230, 100, 'にごった みず', 'tx-s')}${A('M196 100h-60')}
      ${T(160, 200, 'まんなかの にごりを すいだす', 'tx')}`,
  };

  F['ice-white-step-48h'] = {
    alt: 'ここまでに 48じかん いじょう かける。ゆっくり こおらせると、みずの なかの くうきや わずかな ふじゅんぶつが でて いく',
    box: '0 0 320 190',
    svg: `
      ${[0, 1].map(i => { const cx = 90 + i * 140; return `<circle class="white" cx="${cx}" cy="90" r="50"/><circle class="ln" cx="${cx}" cy="90" r="50"/>${Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return L(`M${cx + 42 * Math.sin(a)} ${90 - 42 * Math.cos(a)}L${cx + 48 * Math.sin(a)} ${90 - 48 * Math.cos(a)}`); }).join('')}<path class="ln" d="M${cx} 90v-34M${cx} 90l18 12"/>${T(cx, 162, i ? '2にちめ' : '1にちめ', 'tx-s')}`; }).join('')}
      ${T(160, 26, '48じかん いじょう', 'tx')}
      ${T(160, 184, 'ゆっくり、くうきを にがす', 'tx-s')}`,
  };

  F['ice-white-step-135'] = {
    alt: 'できあがった すきとおった こおりの はしらは 1ぽん やく 135キロ。おとな ふたりぶんくらいの おもさ',
    box: '0 0 320 210',
    svg: `
      <path class="glass" d="M80 30h70l-4 160H84Z"/><path class="ln" d="M80 30h70l-4 160H84Z"/>
      ${L('M92 50v60', 'thin')}<path class="ln thin" style="stroke:#fff;stroke-width:4" d="M96 44v80"/>
      ${person(220, 180, 1.1)}
      ${T(115, 204, 'やく 135キロ', 'tx')}${T(262, 130, 'おとな', 'tx-s', 'start')}
      ${T(220, 50, 'すきとおった', 'tx-s')}${T(220, 66, 'こおりの はしら', 'tx-s')}`,
  };

  F['ice-white-compare'] = {
    alt: 'いえの れいとうこは マイナス20どくらいで はやく こおらせる。こうじょうは マイナス10どくらいで 48じかん かけて ゆっくり こおらせる',
    box: '0 0 320 200',
    svg: `
      ${box(14, 30, 140, 130, 'white', 8)}${box(166, 30, 140, 130, 'white', 8)}
      ${thermo(44, 130, 58)}${cubeF(80, 80, 50, 0.24)}
      ${thermo(196, 130, 34)}${cubeF(232, 80, 50, 0)}
      ${T(84, 22, 'いえ', 'tx')}${T(236, 22, 'こうじょう', 'tx')}
      ${T(84, 182, 'マイナス20ど・はやい', 'tx-s')}${T(236, 182, 'マイナス10ど・48じかん', 'tx-s')}`,
  };

  F['ice-white-sublimate'] = {
    alt: 'れいとうこに ながく おいた こおりは、みずに ならずに そのまま すいじょうきに なって、すこしずつ ちいさく なる。これを しょうかと いう',
    box: '0 0 320 190',
    svg: `
      ${cubeF(40, 60, 80)}
      ${arrow('M140 100h40', '#8f83bf')}
      <rect class="glass" x="206" y="78" width="60" height="60" rx="14"/><rect class="ln thin" x="206" y="78" width="60" height="60" rx="14"/>
      ${[[216, 60], [240, 50], [262, 62], [228, 36]].map(([x, y]) => `<circle class="ln thin s-soft dash" cx="${x}" cy="${y}" r="5"/>`).join('')}
      ${T(80, 166, 'はじめ', 'tx-s')}${T(236, 166, 'ながく おくと', 'tx-s')}
      ${T(160, 26, 'みずに ならずに すいじょうきへ', 'tx-s')}`,
  };

  F['ice-white-automaker'] = {
    alt: 'じどうせいひょうは、きゅうすいタンクの みずを せいひょうざらに おくって こおらせ、こおりを おとして したの ちょひょうケースに ためる',
    box: '0 0 320 210',
    svg: `
      ${box(20, 40, 70, 90, 'blue', 6)}${T(55, 150, 'きゅうすい', 'tx-s')}${T(55, 166, 'タンク', 'tx-s')}
      ${arrow('M96 70h40', BL, 3)}
      ${box(146, 50, 110, 30, 'glass', 4)}${[0, 1, 2, 3].map(i => L(`M${168 + i * 22} 50v30`)).join('')}${T(201, 40, 'せいひょうざら', 'tx-s')}
      ${arrow('M201 88v30', BL, 3)}${T(250, 108, 'おとす', 'tx-s')}
      ${box(150, 124, 102, 56, 'white', 6)}${[[170, 150], [196, 156], [222, 148], [186, 166], [212, 168]].map(([x, y]) => `<rect class="glass" x="${x - 9}" y="${y - 9}" width="18" height="18" rx="3"/><rect class="ln thin" x="${x - 9}" y="${y - 9}" width="18" height="18" rx="3"/>`).join('')}
      ${T(201, 200, 'ちょひょうケース', 'tx-s')}`,
  };

  F['ice-white-look'] = {
    alt: 'せいひょうざらで つくった こおりを おさらに のせ、しろい ところが まんなか・かど・うえの めんの どこに あるか みる。おみせの「じゅんぴょう」と ならべて くらべる',
    box: '0 0 320 200',
    svg: `
      <ellipse class="white" cx="160" cy="150" rx="140" ry="20"/><ellipse class="ln thin" cx="160" cy="150" rx="140" ry="20"/>
      ${cubeF(60, 80, 64, 0.22)}${cubeF(196, 80, 64, 0)}
      ${eye(160, 40)}${q(120, 40)}
      ${T(92, 186, 'いえの こおり', 'tx-s')}${T(228, 186, 'じゅんぴょう', 'tx-s')}
      ${T(228, 66, 'すきとおる？', 'tx-s')}`,
  };
})();
