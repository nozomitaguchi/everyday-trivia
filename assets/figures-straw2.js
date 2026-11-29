// ストロー (2): きほん（なにで できて、どう つくる）、れきし、ことば、きまり。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, eye, q, person, kid, ok, ng } = window.AHA_CAR;
  const timeline = window.AHA_TIMELINE;
  const OR = '#e09d62';
  const BL = '#6a98bd';
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const arrow = (d, col = OR, w = 3) => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round" marker-end="url(#ah)"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  // よこむきの ストロー
  const hstraw = (x, y, len, d = 10, cls = 'pink') => `<rect class="${cls}" x="${x}" y="${y - d / 2}" width="${len}" height="${d}" rx="${d / 2}"/><rect class="ln thin" x="${x}" y="${y - d / 2}" width="${len}" height="${d}" rx="${d / 2}"/>`;
  // たてむきの ストロー
  const vstraw = (x, y, len, d = 10, cls = 'pink') => `<rect class="${cls}" x="${x - d / 2}" y="${y}" width="${d}" height="${len}" rx="${d / 2}"/><rect class="ln thin" x="${x - d / 2}" y="${y}" width="${d}" height="${len}" rx="${d / 2}"/>`;
  // まがる ストロー（たて、うえで みぎに まがる）
  const bendy = (x, y, cls = 'pink', open = 1) => `<path class="${cls}" d="M${x - 5} ${y + 120}V${y + 30}q0-${10 * open} ${10 * open + 5}-${12 * open}h30v10h-30q-5 0-5 2V${y + 120}Z"/>
    <path d="M${x} ${y + 120}V${y + 28}q0-${12 * open} ${14 * open}-${16 * open}H${x + 50}" style="fill:none;stroke:#e3aab2;stroke-width:10;stroke-linecap:round"/>
    ${[0, 1, 2, 3, 4].map(i => L(`M${x - 6} ${y + 34 + i * 4}h12`, 'thin')).join('')}`;
  const cup = (x, y, w = 70, h = 90, juice = 'orange') => `<path class="glass" d="M${x} ${y}h${w}l-6 ${h}h${-(w - 12)}Z" opacity=".5"/><path class="${juice}" d="M${x + 3} ${y + h * 0.3}h${w - 6}l-4 ${h * 0.7}h${-(w - 14)}Z" opacity=".75"/><path class="ln" d="M${x} ${y}l6 ${h}h${w - 12}l6 ${-h}"/>`;
  const wheat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="ln" style="stroke:#b0835a;stroke-width:3" d="M0 0V-80"/>${[0, 1, 2, 3, 4].map(i => `<ellipse class="yellow" cx="${i % 2 ? 5 : -5}" cy="${-82 - i * 9}" rx="5" ry="8" transform="rotate(${i % 2 ? 25 : -25} ${i % 2 ? 5 : -5} ${-82 - i * 9})"/>`).join('')}</g>`;
  const pellet = (x, y) => `<ellipse class="white" cx="${x}" cy="${y}" rx="5" ry="4"/><ellipse class="ln thin" cx="${x}" cy="${y}" rx="5" ry="4"/>`;
  const carton = (x, y, w = 60, h = 90, cls = 'white') => `<path class="${cls}" d="M${x} ${y + 14}l${w / 2}-14l${w / 2} 14v${h}h${-w}Z"/><path class="ln thin" d="M${x} ${y + 14}l${w / 2}-14l${w / 2} 14v${h}h${-w}ZM${x} ${y + 14}h${w}"/>`;

  // ================= きほん =================
  F['straw-basics'] = {
    alt: 'ストローは なかが からっぽの ほそい くだ。プラスチックの ストローと、かみの ストローが ある',
    box: '0 0 320 190',
    svg: `
      ${hstraw(30, 60, 260, 22, 'pink')}<ellipse class="white" cx="290" cy="60" rx="5" ry="11"/><ellipse class="ln thin" cx="290" cy="60" rx="5" ry="11"/>
      ${hstraw(30, 120, 260, 22, 'white')}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => L(`M${44 + i * 26} 131l18-22`, 'thin s-soft')).join('')}<ellipse class="pale" cx="290" cy="120" rx="5" ry="11"/><ellipse class="ln thin" cx="290" cy="120" rx="5" ry="11"/>
      ${T(160, 36, 'プラスチック', 'tx-s')}${T(160, 160, 'かみ', 'tx-s')}
      ${A('M300 92v-20')}${T(300, 184, 'なかは からっぽ', 'tx-s', 'end')}`,
  };

  F['straw-basics-pp'] = {
    alt: 'いまの プラスチックの ストローは、ポリプロピレン（ピーピー）と いう プラスチックで できて いる',
    box: '0 0 320 180',
    svg: `
      ${[[40, 70], [60, 82], [52, 100], [78, 92], [70, 112], [90, 74], [42, 118]].map(([x, y]) => pellet(x, y)).join('')}
      ${T(64, 150, 'ポリプロピレンの つぶ', 'tx-s')}
      ${arrow('M120 96h40', OR)}
      ${[0, 1, 2, 3].map(i => vstraw(190 + i * 28, 40, 110, 12, ['pink', 'blue', 'yellow', 'green'][i])).join('')}
      ${T(232, 172, 'ストロー', 'tx-s')}${T(160, 26, 'ピーピー＝ポリプロピレン', 'tx-s')}`,
  };

  F['straw-basics-paper-layers'] = {
    alt: 'かみの ストローは かみを 3まい はりあわせた つくり。そとと うちは みずに つよい かみ、まんなかの かみが かたさを うけもつ',
    box: '0 0 320 200',
    svg: `
      <circle class="glass" cx="100" cy="100" r="62"/><circle class="white" cx="100" cy="100" r="52"/><circle class="pale" cx="100" cy="100" r="42"/><circle class="glass" cx="100" cy="100" r="32"/><circle class="bg" cx="100" cy="100" r="24" style="fill:#fff"/>
      ${[62, 52, 42, 32, 24].map(r => `<circle class="ln thin" cx="100" cy="100" r="${r}"/>`).join('')}
      ${A('M196 46h-36')}${T(204, 50, 'そと：みずに つよい', 'tx-s', 'start')}
      ${A('M196 92h-46')}${T(204, 96, 'まんなか：かたさ', 'tx-s', 'start')}
      ${A('M196 138h-68')}${T(204, 142, 'うち：みずに つよい', 'tx-s', 'start')}
      ${T(100, 186, 'きりくち', 'tx-s')}`,
  };

  F['straw-basics-extruder'] = {
    alt: 'ポリプロピレンの つぶを ねっして とかし、ねじのように まわる じく（スクリュー）で おしすすめる',
    box: '0 0 320 190',
    svg: `
      <path class="white" d="M30 30h50l-12 30h-26Z"/><path class="ln thin" d="M30 30h50l-12 30h-26Z"/>${[[44, 40], [58, 44], [52, 52]].map(([x, y]) => pellet(x, y)).join('')}
      ${box(40, 60, 230, 50, 'gray', 8)}
      <path d="M50 85${Array.from({ length: 10 }, (_, i) => `q10 -16 20 0`).join('')}" style="fill:none;stroke:#fff;stroke-width:4"/>
      ${[80, 130, 180, 230].map(x => `<path d="M${x} 120q4 8 0 14q-4 6 0 14" style="fill:none;stroke:#c9634e;stroke-width:3"/>`).join('')}
      ${arrow('M60 160h190', OR)}
      ${T(150, 180, 'あたためて とかしながら おしすすめる', 'tx-s')}${T(110, 26, 'つぶを いれる', 'tx-s', 'start')}`,
  };

  F['straw-basics-die'] = {
    alt: 'とけた プラスチックは、くちがね（ダイ）を とおって、ストローの かたちの ながい つつに なって でて くる。ところてんを おしだすのと おなじ',
    box: '0 0 320 190',
    svg: `
      ${box(10, 60, 90, 60, 'gray', 6)}
      <rect class="coal" x="100" y="68" width="24" height="44" rx="3"/><circle class="white" cx="112" cy="90" r="9"/><circle class="gray" cx="112" cy="90" r="5"/>
      ${hstraw(124, 90, 180, 18, 'pink')}
      ${arrow('M150 140h120', OR)}
      ${T(55, 50, 'とけた プラスチック', 'tx-s')}${T(112, 140, 'ダイ', 'tx-s')}
      ${T(220, 70, 'つつの かたちで でる', 'tx-s')}${T(210, 176, 'ところてんと おなじ', 'tx-s')}`,
  };

  F['straw-basics-cool'] = {
    alt: 'ながい つつは、みずの なかを とおして ひやし、かためる',
    box: '0 0 320 180',
    svg: `
      <path class="blue" d="M40 90h240v50H40Z" opacity=".5"/><path class="ln" d="M40 70v70h240V70"/>
      ${hstraw(10, 100, 300, 14, 'pink')}
      ${arrow('M60 40h200', OR)}
      ${T(160, 30, 'すすむ', 'tx-s')}${T(160, 166, 'みずで ひやして かためる', 'tx')}`,
  };

  F['straw-basics-cut'] = {
    alt: 'かたまった ながい つつを、はで きまった ながさに きる',
    box: '0 0 320 180',
    svg: `
      ${hstraw(10, 90, 150, 14, 'pink')}
      <path class="gray" d="M160 30h20l-6 50h-8Z"/><path class="ln thin" d="M160 30h20l-6 50h-8Z"/>
      ${arrow('M196 30v40', '#c9634e')}
      ${hstraw(186, 90, 120, 14, 'pink')}
      ${hstraw(186, 130, 120, 14, 'pink')}${hstraw(186, 160, 120, 14, 'pink')}
      ${T(80, 130, 'ながい つつ', 'tx-s')}${T(80, 160, 'きまった ながさに', 'tx-s')}`,
  };

  F['straw-basics-bend'] = {
    alt: 'まがる ストローは、まっすぐな ストローを べつの きかいで はさみ、わのような みぞを いくつも つけて つくる',
    box: '0 0 320 190',
    svg: `
      ${hstraw(20, 100, 130, 16, 'pink')}
      <rect class="gray" x="60" y="60" width="50" height="28" rx="4"/><rect class="gray" x="60" y="112" width="50" height="28" rx="4"/>
      <rect class="ln thin" x="60" y="60" width="50" height="28" rx="4"/><rect class="ln thin" x="60" y="112" width="50" height="28" rx="4"/>
      ${arrow('M85 40v16', '#8f83bf')}${arrow('M85 160v-16', '#8f83bf')}
      ${arrow('M160 100h24', OR)}
      ${hstraw(196, 100, 110, 16, 'pink')}${[0, 1, 2, 3, 4, 5].map(i => L(`M${236 + i * 6} 92v16`)).join('')}
      ${T(85, 182, 'はさんで みぞを つける', 'tx-s')}${T(250, 136, 'じゃばら', 'tx-s')}`,
  };

  F['straw-basics-200'] = {
    alt: 'プラスチックの ストローは かたが いらないので、ながさや くちの おおきさ、かたちを かえて やく 200しゅるいを つくって いる',
    box: '0 0 320 190',
    svg: `
      ${[[30, 70, 6, 'pink'], [56, 50, 8, 'blue'], [84, 90, 6, 'yellow'], [112, 40, 12, 'green'], [146, 60, 18, 'orange'], [184, 80, 6, 'purple'], [210, 50, 10, 'pink'], [240, 70, 8, 'blue'], [270, 44, 14, 'yellow']].map(([x, y, d, c]) => vstraw(x, y, 150 - y + 10, d, c)).join('')}
      ${T(160, 30, 'やく 200しゅるい', 'tx')}${T(160, 182, 'かたが いらないので かえやすい', 'tx-s')}`,
  };

  F['straw-basics-wind'] = {
    alt: 'かみの ストローは、3〜5ほんの おびのような かみに のりを つけ、まるい ぼう（しんがね）に まきつけて つつに する',
    box: '0 0 320 190',
    svg: `
      <rect class="gray" x="10" y="84" width="300" height="16" rx="8"/><rect class="ln thin" x="10" y="84" width="300" height="16" rx="8"/>
      <rect class="white" x="140" y="80" width="170" height="24" rx="6"/>${[0, 1, 2, 3, 4, 5, 6].map(i => L(`M${150 + i * 22} 104l16-24`, 'thin s-soft')).join('')}<rect class="ln thin" x="140" y="80" width="170" height="24" rx="6"/>
      ${['yellow', 'white', 'glass'].map((c, i) => `<path class="${c}" d="M${40 + i * 30} 20l70 60h14l-70-60Z"/><path class="ln thin" d="M${40 + i * 30} 20l70 60h14l-70-60Z"/>`).join('')}
      ${T(70, 140, 'かみの おび（3〜5ほん）', 'tx-s')}${T(200, 140, 'しんがね', 'tx-s')}${A('M200 128v-24')}
      ${T(160, 176, 'のりで くっつけて まく', 'tx')}`,
  };

  F['straw-basics-paper-cut'] = {
    alt: 'できた ながい かみの つつは、5つの まるい はで いっぺんに きる。1ぷんに さいだい 150ぽん',
    box: '0 0 320 190',
    svg: `
      ${hstraw(10, 110, 300, 18, 'white')}
      ${[0, 1, 2, 3, 4].map(i => `<circle class="gray" cx="${50 + i * 55}" cy="70" r="22"/><circle class="ln thin" cx="${50 + i * 55}" cy="70" r="22"/>${L(`M${50 + i * 55} 92v8`, '')}`).join('')}
      ${T(160, 30, '5つの まるい はで いっぺんに', 'tx-s')}${T(160, 168, '1ぷんに さいだい 150ぽん', 'tx')}`,
  };

  F['straw-basics-3h'] = {
    alt: 'かみの ストローは のみものに つけて おくと、だんだん やわらかく なる。みずに たえる じかんは やく 3じかん',
    box: '0 0 320 190',
    svg: `
      ${cup(40, 70, 80, 100, 'orange')}<path class="white" d="M76 20h10v130h-10Z"/><path class="ln thin" d="M76 20h10v130h-10Z"/>
      ${arrow('M140 120h30', OR)}
      ${cup(190, 70, 80, 100, 'orange')}<path class="white" d="M226 20h10l4 60-6 70h-8l2-70Z"/><path class="ln thin" d="M226 20h10l4 60-6 70h-8l2-70Z"/>
      ${T(80, 184, 'はじめ', 'tx-s')}${T(230, 184, 'やく 3じかん', 'tx-s')}${T(292, 60, 'ふにゃ', 'tx-s', 'end')}`,
  };

  F['straw-basics-sizes'] = {
    alt: 'ストローの ふとさ。ふつうの ストローは やく 6ミリ、タピオカようは 10〜12ミリ',
    box: '0 0 320 190',
    svg: `
      <circle class="pink" cx="90" cy="90" r="18"/><circle class="white" cx="90" cy="90" r="14"/><circle class="ln thin" cx="90" cy="90" r="18"/><circle class="ln thin" cx="90" cy="90" r="14"/>
      <circle class="green" cx="220" cy="90" r="36"/><circle class="white" cx="220" cy="90" r="31"/><circle class="ln thin" cx="220" cy="90" r="36"/><circle class="ln thin" cx="220" cy="90" r="31"/>
      ${[[206, 82], [226, 98], [218, 76]].map(([x, y]) => `<circle class="coal" cx="${x}" cy="${y}" r="5"/>`).join('')}
      ${T(90, 150, 'ふつう', 'tx')}${T(90, 170, 'やく 6ミリ', 'tx-s')}
      ${T(220, 150, 'タピオカよう', 'tx')}${T(220, 170, '10〜12ミリ', 'tx-s')}`,
  };

  F['straw-basics-look'] = {
    alt: 'ふつうの ストローと タピオカようを ならべて くちの おおきさを くらべる。かみの ストローは、まいた かみの さかいめの すじが みえるか みる',
    box: '0 0 320 200',
    svg: `
      ${vstraw(70, 50, 120, 12, 'pink')}${vstraw(120, 50, 120, 24, 'green')}
      ${vstraw(220, 50, 120, 20, 'white')}${[0, 1, 2, 3, 4, 5].map(i => L(`M210 ${70 + i * 18}l20-12`, 'thin s-soft')).join('')}
      ${eye(170, 30)}${q(270, 80)}
      ${T(95, 192, 'くちの おおきさ', 'tx-s')}${T(220, 192, 'すじは ある？', 'tx-s')}`,
  };

  // ================= れきし =================
  F['straw-history'] = timeline([
    { y: 'まえ3500', t: 'マイコープ、きんと ぎんの', t2: 'ながい くだで ビール', c: 'yellow' },
    { y: 'まえ2450', t: 'ウルの おうぼ、きんの くだ', c: 'yellow' },
    { y: '1800ねんだい', t: 'ほんものの ライむぎの くき', c: 'brown' },
    { y: '1888', t: 'ストーン、かみを まいた', t2: 'ストローの とっきょ', c: 'white' },
    { y: '1937', t: 'フリードマン、まがる ストロー', c: 'pink' },
    { y: '1960ねんだい', t: 'プラスチックの ストロー', c: 'blue' },
    { y: '1983', t: 'かみパックの のびる ストロー', c: 'green' },
    { y: '2021〜22', t: 'ヨーロッパで きんし、にっぽんで', t2: 'へらす きまり', c: 'orange' },
  ], 'ストローの れきし：きげんぜん3500ねんごろ マイコープの きんと ぎんの くだ、きげんぜん2450ねんごろ ウルの きんの くだ、1800ねんだいは ライむぎの くき、1888ねん ストーンの かみの ストロー、1937ねん フリードマンの まがる ストロー、1960ねんだい プラスチック、1983ねん のびる ストロー、2021〜22ねん EUで きんしと にっぽんの きまり');

  F['straw-hist-maikop'] = {
    alt: 'ロシアみなみの マイコープの こふんから でた、やく 5500ねんまえの きんと ぎんの ながい くだ。8ほん、ながさ やく 1.1メートル。ビールを のむ ストローだったと かんがえられて いる',
    box: '0 0 320 200',
    svg: `
      <ellipse class="brown" cx="70" cy="150" rx="46" ry="16" opacity=".6"/><path class="brown" d="M30 150q0-60 40-60t40 60Z"/><path class="ln thin" d="M30 150q0-60 40-60t40 60Z"/>
      ${T(70, 130, 'ビール', 'tx-k')}
      ${[0, 1, 2, 3].map(i => `<path d="M${90 + i * 8} 110L${220 + i * 18} ${30 + i * 8}" style="fill:none;stroke:${i % 2 ? '#c4c9cc' : '#e5b844'};stroke-width:6;stroke-linecap:round"/>`).join('')}
      ${T(240, 120, 'きんと ぎんの くだ', 'tx-s')}${T(240, 138, 'ながさ やく 1.1メートル', 'tx-s')}
      ${T(160, 190, 'やく 5500ねんまえ（マイコープ）', 'tx-s')}`,
  };

  F['straw-hist-ur'] = {
    alt: 'ウルの おうぼの プアビじょおうの きんの くだ（きげんぜん2450ねんごろ）。つぼの ビールの うえに うかぶ あわや ごみの したから のめた',
    box: '0 0 320 200',
    svg: `
      <path class="gray" d="M90 70h100q20 30 10 90q-10 20-60 20t-60-20q-10-60 10-90Z"/><path class="ln thin" d="M90 70h100q20 30 10 90q-10 20-60 20t-60-20q-10-60 10-90Z"/>
      <path class="yellow" d="M84 100h112v70q-10 10-56 10t-56-10Z" opacity=".55"/>
      <path class="white" d="M84 94q14-10 28 0t28 0t28 0t28 0v10H84Z"/><path class="ln thin" d="M84 94q14-10 28 0t28 0t28 0t28 0"/>
      <path d="M160 160L240 30" style="fill:none;stroke:#e5b844;stroke-width:6;stroke-linecap:round"/>
      ${A('M250 90l-60 10')}${T(256, 88, 'あわ', 'tx-s', 'start')}
      ${A('M80 150l64 6')}${T(14, 150, 'したから', 'tx-s', 'start')}
      ${T(160, 196, 'ぎんの つぼ（ビールかも）', 'tx-s')}`,
  };

  F['straw-hist-rye'] = {
    alt: '1800ねんだいの アメリカでは、ストローと いえば ほんものの ライむぎの くきだった',
    box: '0 0 320 200',
    svg: `
      ${wheat(60, 180)}${wheat(90, 180, 0.9)}${wheat(120, 180)}
      ${arrow('M150 120h30', OR)}
      ${cup(210, 90, 70, 90, 'yellow')}<path d="M248 40L242 170" style="fill:none;stroke:#e5b844;stroke-width:7;stroke-linecap:round"/>
      ${T(90, 196, 'ライむぎ', 'tx-s')}${T(245, 196, 'くきを ストローに', 'tx-s')}`,
  };

  F['straw-hist-stone'] = {
    alt: 'ストーンは かみの おびを えんぴつに まきつけて さいしょの ストローを つくり、パラフィン（ろう）を ぬった。1888ねんに とっきょ',
    box: '0 0 320 190',
    svg: `
      <path class="yellow" d="M30 90h200v20H30Z"/><path class="pink" d="M230 90l30 10-30 10Z"/><path class="ln thin" d="M30 90h200l30 10-30 10H30Z"/>
      <path class="white" d="M70 84h120v32H70Z"/>${[0, 1, 2, 3, 4, 5].map(i => L(`M${76 + i * 20} 116l14-32`, 'thin s-soft')).join('')}<path class="ln thin" d="M70 84h120v32H70Z"/>
      ${T(130, 60, 'かみを まく', 'tx-s')}${T(60, 140, 'えんぴつ', 'tx-s')}
      ${box(200, 136, 100, 34, 'pale', 6)}${T(250, 158, 'ろうを ぬる', 'tx-k')}
      ${T(130, 182, '1888ねん とっきょ', 'tx-s')}`,
  };

  F['straw-hist-pencil-now'] = {
    alt: 'いまの かみの ストローも、ほそい かみの おびを ぼうに まいて つくる。ストーンの えんぴつと おなじ かんがえかた',
    box: '0 0 320 190',
    svg: `
      ${box(14, 40, 140, 100, 'white', 8)}<path class="yellow" d="M30 84h100v14H30Z"/><path class="white" d="M50 80h60v22H50Z"/><path class="ln thin" d="M50 80h60v22H50Z"/>
      ${box(166, 40, 140, 100, 'white', 8)}<path class="gray" d="M180 84h110v14H180Z"/><path class="white" d="M200 80h70v22h-70Z"/><path class="ln thin" d="M200 80h70v22h-70Z"/>
      ${T(84, 30, '1888ねん：えんぴつ', 'tx-s')}${T(236, 30, 'いま：しんがね', 'tx-s')}
      ${T(160, 172, 'まく かんがえかたは おなじ', 'tx')}`,
  };

  F['straw-hist-judith'] = {
    alt: 'フリードマンは、おみせで おさない むすめの ジュディスが、まっすぐな かみの ストローで ミルクシェイクを のむのに くろうして いるのを みた',
    box: '0 0 320 200',
    svg: `
      <rect class="brown" x="10" y="150" width="300" height="14"/><rect class="ln thin" x="10" y="150" width="300" height="14"/>
      ${cup(150, 70, 60, 80, 'pink')}${vstraw(180, 20, 110, 8, 'white')}
      ${kid(110, 196, 2.4, 'pink')}
      ${person(270, 196, 1.3)}
      ${T(100, 70, 'ジュディス', 'tx-s')}${T(270, 80, 'フリードマン', 'tx-s')}${q(220, 30)}`,
  };

  F['straw-hist-screw'] = {
    alt: 'フリードマンは かみの ストローに ねじを いれ、ねじの みぞに あわせて デンタルフロス（はの いと）を まきつけて、じゃばらのような みぞを つけた',
    box: '0 0 320 200',
    svg: `
      ${hstraw(20, 80, 180, 20, 'white')}
      <path d="M90 80${Array.from({ length: 8 }, () => 'l5 -12l5 12').join('')}" style="fill:none;stroke:#8c979b;stroke-width:2"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => L(`M${94 + i * 10} 68v24`, 'thin s-blue')).join('')}
      ${T(130, 50, 'ねじと いと', 'tx-s')}
      ${arrow('M210 80h24', OR)}
      <path d="M244 160V110q0-20 20-24h40" style="fill:none;stroke:#e3aab2;stroke-width:16;stroke-linecap:round"/>${[0, 1, 2, 3].map(i => L(`M${240 + i * 4} ${104 - i * 4}l14 6`)).join('')}
      ${T(270, 186, 'まがる！', 'tx')}${T(110, 130, 'いとで みぞを つける', 'tx-s')}`,
  };

  F['straw-hist-hospital'] = {
    alt: 'まがる ストローが さいしょに うれたのは 1947ねん、びょういんへ。ねたままの かんじゃさんが ストローの むきを かえて のめた',
    box: '0 0 320 200',
    svg: `
      <rect class="white" x="20" y="120" width="220" height="30" rx="4"/><rect class="ln thin" x="20" y="120" width="220" height="30" rx="4"/>${L('M24 150v30M236 150v30', '')}
      <circle class="pale" cx="60" cy="108" r="16"/><circle class="ln thin" cx="60" cy="108" r="16"/><rect class="blue" x="76" y="104" width="140" height="18" rx="6" opacity=".7"/>
      ${cup(250, 80, 46, 60, 'orange')}
      <path d="M76 104q10-20 40-24h150" style="fill:none;stroke:#e3aab2;stroke-width:6;stroke-linecap:round"/><path d="M266 80v30" style="fill:none;stroke:#e3aab2;stroke-width:6;stroke-linecap:round"/>
      ${T(160, 30, '1947ねん びょういんへ', 'tx')}${T(130, 194, 'ねたままでも のめる', 'tx-s')}`,
  };

  F['straw-hist-plastic'] = {
    alt: '1960ねんだいに、かみの ストローの おおくが プラスチックに おきかわった。いまは ポリプロピレンが おもな ざいりょう',
    box: '0 0 320 190',
    svg: `
      ${[0, 1, 2].map(i => vstraw(50 + i * 26, 40, 110, 12, 'white')).join('')}
      ${arrow('M140 96h40', OR)}
      ${[0, 1, 2].map(i => vstraw(210 + i * 26, 40, 110, 12, ['pink', 'blue', 'green'][i])).join('')}
      ${T(76, 176, 'かみ', 'tx-s')}${T(236, 176, 'プラスチック', 'tx-s')}${T(160, 26, '1960ねんだい', 'tx')}`,
  };

  F['straw-hist-okayama'] = {
    alt: 'にっぽんの ストローは、めいじじだいの むぎわらを あむ しごと（ばっかんさなだ）から はじまった。おかやまの かわさき さんいちが、むぎの くきを のむ ストローと して うった',
    box: '0 0 320 200',
    svg: `
      ${wheat(40, 180, 0.9)}${wheat(66, 180, 0.9)}
      <path class="yellow" d="M100 140q20-60 60-60t60 60Z"/><ellipse class="yellow" cx="160" cy="140" rx="80" ry="14"/><path class="ln thin" d="M100 140q20-60 60-60t60 60"/><ellipse class="ln thin" cx="160" cy="140" rx="80" ry="14"/>
      ${[0, 1, 2, 3].map(i => L(`M${116 + i * 4} ${118 - i * 8}h${88 - i * 8}`, 'thin s-soft')).join('')}
      ${[0, 1, 2].map(i => vstraw(260 + i * 14, 70, 90, 8, 'yellow')).join('')}
      ${T(160, 180, 'むぎわらぼうしの あみひも', 'tx-s')}${T(274, 180, 'ストロー', 'tx-s')}
      ${T(160, 30, 'おかやま・めいじじだい', 'tx')}`,
  };

  F['straw-hist-import'] = {
    alt: '1950ねんだいから にっぽんの かみの ストローの かいしゃは プラスチックに きりかえた。いま にっぽんで つかう ストローの 9わりは ゆにゅうひんで、こくさんは 1わり',
    box: '0 0 320 190',
    svg: `
      ${Array.from({ length: 10 }, (_, i) => vstraw(40 + i * 26, 50, 90, 14, i === 9 ? 'orange' : 'gray')).join('')}
      ${T(150, 168, 'ゆにゅう 9わり', 'tx-s')}${T(274, 168, 'こくさん 1わり', 'tx-s')}
      ${T(160, 32, 'にっぽんで つかう ストロー', 'tx')}`,
  };

  F['straw-hist-telescope'] = {
    alt: 'かみパックに ついて いる のびちぢみする ストロー（しんしゅくストロー）は、1983ねんに にっぽんの かいしゃが つくった',
    box: '0 0 320 200',
    svg: `
      ${carton(30, 50, 70, 110, 'white')}
      ${vstraw(140, 90, 70, 10, 'white')}${vstraw(140, 70, 30, 8, 'white')}
      ${arrow('M170 120h24', OR)}
      ${vstraw(230, 90, 70, 10, 'white')}${vstraw(230, 30, 66, 8, 'white')}
      ${T(140, 186, 'ちぢめて', 'tx-s')}${T(230, 186, 'のばす', 'tx-s')}${T(65, 186, '1983ねん', 'tx-s')}`,
  };

  F['straw-hist-eu'] = {
    alt: '2021ねん7がつ3にちから、EU（ヨーロッパれんごう）では つかいすての プラスチックの ストローを うる ことが きんしされた',
    box: '0 0 320 190',
    svg: `
      <circle class="blue" cx="90" cy="90" r="56"/><circle class="ln thin" cx="90" cy="90" r="56"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle class="yellow" cx="${90 + 38 * Math.cos(a)}" cy="${90 + 38 * Math.sin(a)}" r="4"/>`; }).join('')}
      ${vstraw(220, 40, 100, 14, 'pink')}${ng(220, 90, 30)}
      ${T(90, 170, 'ヨーロッパ', 'tx-s')}${T(220, 170, '2021ねんから', 'tx-s')}`,
  };

  F['straw-hist-people'] = {
    alt: 'すこしずつ いまの かたちに した ひとたち：マイコープ、ウル、ストーン、フリードマン、かわさき さんいち、プラスチック、にっぽんストロー',
    box: '0 0 320 220',
    svg: `
      ${[['マイコープ', 'ながい くだ', 'yellow'], ['ウル', 'きんの くだ', 'yellow'], ['ストーン', 'かみ', 'white'], ['フリードマン', 'まがる', 'pink'], ['かわさき', 'むぎわら', 'brown'], ['1960ねんだい', 'プラスチック', 'blue'], ['1983ねん', 'のびる', 'green']].map(([a, b, c], i) => { const x = 44 + (i % 4) * 77, y = 40 + Math.floor(i / 4) * 92; return `<circle class="${c}" cx="${x}" cy="${y + 10}" r="24" opacity=".7"/><circle class="ln thin" cx="${x}" cy="${y + 10}" r="24"/>${T(x, y + 52, a, 'tx-s')}${T(x, y + 68, b, 'tx-s')}`; }).join('')}
      ${A('M80 50h8')}${A('M157 50h8')}${A('M234 50h8')}${A('M80 142h8')}${A('M157 142h8')}`,
  };

  F['straw-hist-look'] = {
    alt: 'まがる ストローの じゃばらを みる。みぞの かずを かぞえ、まげる まえと まげた あとで みぞの ひらきかたが どう かわるか みる',
    box: '0 0 320 200',
    svg: `
      ${vstraw(80, 30, 150, 14, 'pink')}${[0, 1, 2, 3, 4, 5].map(i => L(`M72 ${60 + i * 6}h16`)).join('')}
      <path d="M220 180V80q0-20 20-26h50" style="fill:none;stroke:#e3aab2;stroke-width:14;stroke-linecap:round"/>
      ${[0, 1, 2, 3, 4, 5].map(i => { const a = i * 0.27; return L(`M${226 + 4 * i} ${86 - 6 * i}l${-12 * Math.cos(a)} ${-4 + 2 * i}`); }).join('')}
      ${eye(150, 50)}${q(150, 100)}
      ${T(80, 196, 'まげる まえ', 'tx-s')}${T(240, 196, 'まげた あと', 'tx-s')}`,
  };

  // ================= ことば =================
  F['straw-words'] = {
    alt: '「ストロー」は もとは えいごで「むぎわら」と いう いみ',
    box: '0 0 320 190',
    svg: `
      ${wheat(70, 170)}${wheat(100, 170, 0.9)}
      ${T(85, 186, 'むぎわら', 'tx-s')}
      ${T(160, 100, '＝', 'tx-b')}
      ${box(190, 70, 110, 50, 'yellow', 8)}${T(245, 102, 'ストロー', 'tx-k')}`,
  };

  F['straw-words-streaw'] = {
    alt: 'えいごの ストローは、ふるい えいごの ストレアウ（だっこくした あとの くきの いみ）から。ストルー（まきちらす）と おなじ なかまで、「ひろげる」と いう ふるい ことばに さかのぼる',
    box: '0 0 320 200',
    svg: `
      ${box(100, 20, 120, 40, 'pale', 8)}${T(160, 46, 'ひろげる', 'tx-k')}
      ${L('M160 60v20M80 80h160M80 80v20M240 80v20', '')}
      ${box(20, 100, 120, 56, 'yellow', 8)}${T(80, 122, 'ストレアウ', 'tx-k')}${T(80, 144, 'かわいた くき', 'tx-s')}
      ${box(180, 100, 120, 56, 'white', 8)}${T(240, 122, 'ストルー', 'tx-k')}${T(240, 144, 'まきちらす', 'tx-s')}
      ${T(160, 188, 'ふるい えいご', 'tx-s')}`,
  };

  F['straw-words-hollow'] = {
    alt: 'むぎの くきは なかが からっぽの くだに なって いるので、そのまま のみものを すえた。えいごで のむ くだの いみの きろくは 1851ねんから',
    box: '0 0 320 200',
    svg: `
      ${wheat(60, 190, 1.05)}
      <ellipse class="yellow" cx="190" cy="80" rx="40" ry="40"/><ellipse class="white" cx="190" cy="80" rx="30" ry="30"/><ellipse class="ln thin" cx="190" cy="80" rx="40" ry="40"/><ellipse class="ln thin" cx="190" cy="80" rx="30" ry="30"/>
      ${A('M80 100q40-10 66-14')}
      ${T(190, 146, 'くきの きりくち', 'tx-s')}${T(190, 166, 'なかは からっぽ', 'tx')}${T(190, 190, 'のむ くだの いみは 1851ねんから', 'tx-s')}`,
  };

  F['straw-words-artificial'] = {
    alt: '1888ねんの かみの ストローの とっきょの なまえは「アーティフィシャル ストロー（じんこうの むぎわら）」。ほんものの むぎわらの かわり',
    box: '0 0 320 190',
    svg: `
      ${box(60, 20, 200, 120, 'white', 4)}
      ${T(160, 52, 'じんこうの むぎわら', 'tx')}
      ${[70, 86, 102].map(y => L(`M80 ${y}h160`, 'thin s-soft')).join('')}
      ${T(160, 168, '1888ねんの とっきょの なまえ', 'tx-s')}`,
  };

  F['straw-words-two-meanings'] = {
    alt: 'にほんごの「ストロー」には 2つの いみが ある。1つめは むぎわら、2つめは のみものを のむ ほそい くだ',
    box: '0 0 320 200',
    svg: `
      ${box(14, 30, 140, 140, 'pale', 8)}${wheat(70, 150, 0.8)}${wheat(96, 150, 0.8)}
      ${box(166, 30, 140, 140, 'white', 8)}${cup(206, 80, 60, 70, 'orange')}<path d="M244 46L238 140" style="fill:none;stroke:#e3aab2;stroke-width:6;stroke-linecap:round"/>
      ${T(84, 190, '1：むぎわら', 'tx-s')}${T(236, 190, '2：のむ くだ', 'tx-s')}`,
  };

  F['straw-words-oldest'] = {
    alt: 'にほんごの いちばん ふるい れい。のむ くだは みやもと ゆりこ『のぶこ』（1924〜26ねん）の「ストロウ」、むぎわらは ふなはし せいいち（1934ねん）の「ストロオの ぼうし」',
    box: '0 0 320 190',
    svg: `
      ${box(14, 30, 292, 60, 'white', 8)}${T(30, 56, 'のむ くだ', 'tx', 'start')}${T(296, 56, '1924〜26ねん', 'tx-s', 'end')}${T(30, 78, '「ストロウを 2ほん とって」', 'tx-s', 'start')}
      ${box(14, 104, 292, 60, 'pale', 8)}${T(30, 130, 'むぎわら', 'tx', 'start')}${T(296, 130, '1934ねん', 'tx-s', 'end')}${T(30, 152, '「ストロオの ぼうし」', 'tx-s', 'start')}
      ${T(160, 184, 'かきかたも ゆれて いた', 'tx-s')}`,
  };

  F['straw-words-baccan'] = {
    alt: '「ばっかん（むぎわらの むずかしい かきかた）」。むぎわらを ひものように あむ「ばっかんさなだ」で むぎわらぼうしを つくった',
    box: '0 0 320 190',
    svg: `
      ${[0, 1, 2, 3, 4, 5].map(i => `<path class="yellow" d="M${30 + i * 20} 60l10 20-10 20 10 20-10 20" style="fill:none;stroke:#e5b844;stroke-width:8"/>`).join('')}
      ${T(80, 170, 'あんだ ひも', 'tx-s')}
      ${arrow('M160 100h24', OR)}
      <path class="yellow" d="M200 120q10-50 50-50t50 50Z"/><ellipse class="yellow" cx="250" cy="120" rx="64" ry="12"/><path class="ln thin" d="M200 120q10-50 50-50t50 50"/><ellipse class="ln thin" cx="250" cy="120" rx="64" ry="12"/>
      ${T(250, 170, 'むぎわらぼうし', 'tx-s')}`,
  };

  F['straw-words-look'] = {
    alt: 'なつに むぎわらぼうしを みて、ほそい ひもを あんだ かたちか みる。ストローの ふくろに えいごの ストローの もじが ないか さがす',
    box: '0 0 320 200',
    svg: `
      <path class="yellow" d="M30 130q14-70 70-70t70 70Z"/><ellipse class="yellow" cx="100" cy="130" rx="86" ry="16"/><path class="ln thin" d="M30 130q14-70 70-70t70 70"/><ellipse class="ln thin" cx="100" cy="130" rx="86" ry="16"/>
      ${[0, 1, 2, 3].map(i => L(`M${52 + i * 4} ${106 - i * 12}h${96 - i * 8}`, 'thin s-soft')).join('')}
      ${box(220, 60, 70, 120, 'white', 4)}${T(255, 100, 'ストロー', 'tx-s')}${vstraw(255, 110, 60, 8, 'pink')}
      ${eye(160, 34)}
      ${T(100, 180, 'あみめを みる', 'tx-s')}${T(255, 196, 'もじを さがす', 'tx-s')}`,
  };

  // ================= きまり =================
  F['straw-rules'] = {
    alt: 'おみせの レジで「ストローは おつけしますか」と きかれる',
    box: '0 0 320 200',
    svg: `
      <rect class="brown" x="10" y="130" width="300" height="20" opacity=".6"/><rect class="ln thin" x="10" y="130" width="300" height="20"/>
      ${person(80, 130, 1, 'green')}${person(240, 170, 1)}
      ${box(110, 30, 130, 44, 'white', 14)}${T(175, 50, 'ストローは', 'tx-s')}${T(175, 66, 'おつけしますか？', 'tx-s')}
      ${vstraw(140, 100, 30, 8, 'pink')}`,
  };

  F['straw-rules-12'] = {
    alt: 'とくていプラスチックしようせいひんの 12ひんもく：フォーク、スプーン、テーブルナイフ、マドラー、のみものようの ストロー、ヘアブラシ、くし、かみそり、シャワーキャップ、はブラシ、ふくようハンガー、ふくようカバー',
    box: '0 0 320 230',
    svg: `
      ${['フォーク', 'スプーン', 'ナイフ', 'マドラー', 'ストロー', 'ヘアブラシ', 'くし', 'かみそり', 'シャワーキャップ', 'はブラシ', 'ハンガー', 'ふくカバー'].map((n, i) => { const x = 10 + (i % 3) * 102, y = 20 + Math.floor(i / 3) * 50; return `${box(x, y, 96, 40, i === 4 ? 'pink' : i < 5 ? 'pale' : i < 10 ? 'glass' : 'white', 6)}${T(x + 48, y + 25, n, i === 4 ? 'tx-k' : 'tx-s')}`; }).join('')}
      ${T(160, 224, '2022ねん4がつから・12ひんもく', 'tx-s')}`,
  };

  F['straw-rules-ask'] = {
    alt: 'おみせが する くふう：おかねを とる、もらわなかった ひとに ポイントを かえす、「おつけしますか」と きいて たしかめる、くりかえし つかう ことを すすめる',
    box: '0 0 320 200',
    svg: `
      ${[['ゆうりょう', 'おかねを とる', 'yellow'], ['ポイント', 'もらわないと もどる', 'green'], ['こえかけ', 'きいて たしかめる', 'pink'], ['くりかえし', 'なんども つかう', 'blue']].map(([a, b, c], i) => { const x = 10 + (i % 2) * 154, y = 24 + Math.floor(i / 2) * 84; return `${box(x, y, 146, 74, c, 8)}${T(x + 73, y + 32, a, 'tx-k')}${T(x + 73, y + 54, b, 'tx-k')}`; }).join('')}`,
  };

  F['straw-rules-materials'] = {
    alt: 'せいひんの くふう：うすく かるく する、かみや き、きんぞくなど プラスチック いがいの ざいりょうに する',
    box: '0 0 320 190',
    svg: `
      ${vstraw(50, 40, 100, 14, 'pink')}${T(50, 166, 'うすく', 'tx-s')}
      ${vstraw(120, 40, 100, 14, 'white')}${[0, 1, 2, 3, 4].map(i => L(`M113 ${54 + i * 18}l14-10`, 'thin s-soft')).join('')}${T(120, 166, 'かみ', 'tx-s')}
      ${vstraw(190, 40, 100, 14, 'brown')}${T(190, 166, 'き', 'tx-s')}
      ${vstraw(260, 40, 100, 14, 'gray')}${T(260, 166, 'きんぞく', 'tx-s')}
      ${T(160, 26, 'ざいりょうを かえる くふう', 'tx-s')}`,
  };

  F['straw-rules-5t'] = {
    alt: 'まえの ねんどに 5トン いじょう だした かいしゃは「たりょうていきょうじぎょうしゃ」。とりくみが ひどく たりないと くにが かんこく・こうひょう・めいれいを する',
    box: '0 0 320 200',
    svg: `
      <path class="gray" d="M40 150l30-60h80l30 60Z"/><path class="ln thin" d="M40 150l30-60h80l30 60Z"/>${T(110, 132, '5トン いじょう', 'tx-k')}
      ${[0, 1, 2].map(i => `${box(210, 40 + i * 48, 96, 38, ['yellow', 'orange', 'red'][i], 6)}${T(258, 64 + i * 48, ['かんこく', 'こうひょう', 'めいれい'][i], 'tx-k')}`).join('')}
      ${arrow('M190 120h14', OR)}
      ${T(110, 180, 'まえの ねんどに だした りょう', 'tx-s')}`,
  };

  F['straw-rules-eu'] = {
    alt: 'EUでは、つかいすての プラスチックの ストローを しじょうに だす ことを 2021ねん7がつ3にちから きんしした。からだに うめこむ いりょうききなどと つかう ものは べつ',
    box: '0 0 320 190',
    svg: `
      <circle class="blue" cx="80" cy="90" r="50"/><circle class="ln thin" cx="80" cy="90" r="50"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle class="yellow" cx="${80 + 34 * Math.cos(a)}" cy="${90 + 34 * Math.sin(a)}" r="4"/>`; }).join('')}
      ${vstraw(190, 40, 100, 14, 'pink')}${ng(190, 90, 28)}
      ${box(234, 60, 76, 60, 'white', 6)}${T(272, 86, 'いりょうよう', 'tx-s')}${T(272, 106, 'は べつ', 'tx-s')}
      ${T(160, 176, '2021ねん7がつ3にちから', 'tx-s')}`,
  };

  F['straw-rules-compare'] = {
    alt: 'にっぽんと EUの くらべ。にっぽんは 2022ねん4がつ1にちから、だしかたを くふうして へらす。EUは 2021ねん7がつ3にちから、うる ことを きんし',
    box: '0 0 320 190',
    svg: `
      ${box(14, 30, 140, 140, 'pale', 8)}${box(166, 30, 140, 140, 'glass', 8)}
      ${T(84, 56, 'にっぽん', 'tx-k')}${T(236, 56, 'ヨーロッパ', 'tx-k')}
      ${T(84, 84, '2022ねん4がつ', 'tx-s')}${T(236, 84, '2021ねん7がつ', 'tx-s')}
      ${vstraw(70, 100, 50, 10, 'pink')}${A('M94 116v24')}${T(110, 160, 'へらす', 'tx-s')}
      ${vstraw(236, 100, 50, 10, 'pink')}${ng(236, 125, 18)}${T(236, 160, 'きんし', 'tx-s')}`,
  };

  F['straw-rules-school'] = {
    alt: 'がっこうの ぎゅうにゅうパックでは、ねんに 14おくほんほどの ストローが つかわれ、ぜんぶ やめると やく 700トンの プラスチックが へる',
    box: '0 0 320 200',
    svg: `
      ${[0, 1, 2, 3].map(i => `${carton(20 + i * 50, 70, 40, 70, 'white')}${vstraw(46 + i * 50, 60, 70, 6, 'pink')}`).join('')}
      ${arrow('M226 110h24', OR)}
      ${T(270, 100, 'やく', 'tx-s')}${T(270, 124, '700トン', 'tx')}${T(270, 144, 'へる', 'tx-s')}
      ${T(110, 30, 'ねんに 14おくほん', 'tx')}${T(110, 182, 'がっこうの ぎゅうにゅう', 'tx-s')}`,
  };

  F['straw-rules-carton'] = {
    alt: 'かみパックの よこに フィルムで ストローが はりつけて あり、さしこみぐちに つきさして のむ。かみの ストローにも、Uじがたと のびる かたちが ある',
    box: '0 0 320 200',
    svg: `
      ${carton(30, 40, 80, 110, 'white')}
      <rect class="glass" x="114" y="62" width="18" height="90" rx="4" opacity=".7"/>${vstraw(123, 66, 80, 7, 'white')}<rect class="ln thin" x="114" y="62" width="18" height="90" rx="4"/>
      <circle class="gray" cx="56" cy="64" r="6"/>
      ${T(70, 192, 'フィルムで はりつけ', 'tx-s')}
      <path d="M196 70V140q0 14 14 14t14-14V100" style="fill:none;stroke:#8c979b;stroke-width:10;stroke-linecap:round"/><path d="M196 70V140q0 14 14 14t14-14V100" style="fill:none;stroke:#f0e2b0;stroke-width:7;stroke-linecap:round"/>
      ${vstraw(270, 90, 70, 9, 'white')}${vstraw(270, 50, 44, 7, 'white')}
      ${T(206, 186, 'Uじがた', 'tx-s')}${T(270, 186, 'のびる', 'tx-s')}`,
  };

  F['straw-rules-look'] = {
    alt: 'かみパックの のみものの うりばで、よこの ストローが のびる かたちか、Uじに まがった かたちか、かみか プラスチックかを くらべる',
    box: '0 0 320 200',
    svg: `
      ${carton(30, 60, 60, 100, 'white')}${vstraw(98, 80, 70, 7, 'white')}
      ${carton(130, 60, 60, 100, 'pale')}<path d="M200 160V100q0-14 12-14" style="fill:none;stroke:#e3aab2;stroke-width:7;stroke-linecap:round"/>
      ${carton(230, 60, 60, 100, 'glass')}
      ${eye(160, 30)}${q(260, 30)}
      ${T(160, 190, 'ストローの かたちを くらべる', 'tx-s')}`,
  };
})();
