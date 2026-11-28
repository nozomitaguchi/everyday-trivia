// はみがきこ その3: paint before tubes, what tubes were made of, laminate layers, the eye mark that lines tubes up, and the words for toothpaste.
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = '') => `<path class="ln ${c}" d="${d}"/>`;
  const box = (x, y, w, h, cls = 'bg', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const ng = (x, y, r = 12) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  const ok = (x, y, r = 12) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const eye = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="white" d="M-18 0c8-12 28-12 36 0-8 12-28 12-36 0Z"/><path class="ln thin" d="M-18 0c8-12 28-12 36 0-8 12-28 12-36 0Z"/><circle class="coal" cx="0" cy="0" r="6"/></g>`;
  // a horizontal tube: crimped end at left, cap at right
  const tube = (x, y, w = 120, h = 36, cls = 'white', band = 'blue') => `
    <path class="${cls}" d="M${x} ${y + 4}h8l${w - 30} -4q8 0 8 ${h / 2}q0 ${h / 2}-8 ${h / 2}l-${w - 30}-4h-8Z"/>
    <path class="ln thin" d="M${x} ${y + 4}h8l${w - 30} -4q8 0 8 ${h / 2}q0 ${h / 2}-8 ${h / 2}l-${w - 30}-4h-8Z"/>
    ${band ? `<rect class="${band}" x="${x + 26}" y="${y + 10}" width="${w - 60}" height="${h - 20}" rx="3"/>` : ''}
    ${L(`M${x + 3} ${y + 6}v${h - 12}`, 'thin dash')}
    <rect class="gray" x="${x + w - 14}" y="${y + 6}" width="16" height="${h - 12}" rx="3"/><rect class="ln thin" x="${x + w - 14}" y="${y + 6}" width="16" height="${h - 12}" rx="3"/>`;
  // a toothpaste carton seen from the front
  const carton = (x, y, w, h, name, small, cls = 'white', band = 'blue') => `
    ${box(x, y, w, h, cls, 4)}
    <rect class="${band}" x="${x}" y="${y + h * 0.18}" width="${w}" height="${h * 0.34}"/>
    ${T(x + w / 2, y + h * 0.18 + h * 0.34 / 2 + 5, name, 'tx-k')}
    ${small ? T(x + w - 6, y + h - 8, small, 'tx-s', 'end') : ''}`;
  // a little book (dictionary)
  const book = (x, y, w = 70, h = 90, cls = 'red') => `${box(x, y, w, h, cls, 4)}<rect class="white" x="${x + 8}" y="${y + 12}" width="${w - 16}" height="24" rx="2"/>`;
  // a pile of powder
  const powder = (x, y, w = 70) => `<path class="pale" d="M${x} ${y}q${w / 2}-${w * 0.55} ${w} 0Z"/><path class="ln thin" d="M${x} ${y}q${w / 2}-${w * 0.55} ${w} 0"/>${[[.3, -.12], [.5, -.2], [.65, -.1], [.42, -.06]].map(([a, b]) => `<circle class="white" cx="${x + w * a}" cy="${y + w * b}" r="1.6"/>`).join('')}`;
  // a ribbon of paste
  const paste = (x, y, w = 80) => `<rect class="white" x="${x}" y="${y - 8}" width="${w}" height="22" rx="11"/><rect class="ln thin" x="${x}" y="${y - 8}" width="${w}" height="22" rx="11"/><path class="white" d="M${x + w - 22} ${y - 6}q10-16 22-10"/><path class="ln thin" d="M${x + w - 22} ${y - 6}q10-16 22-10"/>`;
  // a fusayoji: willow stick with one end crushed into a brush
  const yoji = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M0 -5h120l10 5-10 5H0Z"/><path class="ln thin" d="M0 -5h120l10 5-10 5H0Z"/>${Array.from({ length: 7 }, (_, i) => L(`M0 ${-4.5 + i * 1.5}l-30 ${-12 + i * 4}`, 'thin s-soft')).join('')}</g>`;

  // ---------- れきし：チューブのまえ ----------
  F['tp-bladder'] = {
    alt: 'チューブのまえ、がかはえのぐをブタのぼうこうのふくろにつめてひもでしばり、びょうでつついてあなをあけてだした。あなはふさげず、よくやぶれた',
    box: '0 0 320 200',
    svg: `
      <path class="pale" d="M60 70q-40 30-10 80 30 30 60 0 30-50-10-80Z"/><path class="ln thin" d="M60 70q-40 30-10 80 30 30 60 0 30-50-10-80Z"/>
      <path class="ln" d="M58 70q6-10 12 0M54 60h20"/>
      ${T(80, 48, 'ひもで しばる', 'tx-s')}
      <path class="gray" d="M118 108l18-6 2 6-18 6Z"/><circle class="red" cx="140" cy="104" r="6"/>
      ${T(150, 132, 'びょうで つつく', 'tx-s', 'start')}
      <circle class="red" cx="108" cy="112" r="4"/>
      ${T(80, 186, 'ブタの ぼうこうの ふくろ', 'tx')}
      ${A('M180 100h24')}
      <path class="pale" d="M250 74q-36 30-8 74 28 28 54 0 26-46-10-74Z"/><path class="ln thin" d="M250 74q-36 30-8 74 28 28 54 0 26-46-10-74Z"/>
      <path class="red" d="M268 100l10-6-4 12 12-2-10 10Z"/>
      ${ng(290, 64)}
      ${T(260, 176, 'ふさげない・やぶれる', 'tx-s')}`,
  };

  F['tp-tube-metal'] = {
    alt: 'はじめのチューブはなまりやスズ。アルミのチューブをつくるきかいは1914ねんにドイツでできたが、アルミにかわったのは1940ねんだい',
    box: '0 0 320 190',
    svg: `
      ${tube(14, 50, 120, 36, 'gray', null)}
      ${T(74, 40, 'なまり・スズ', 'tx')}
      ${T(74, 108, 'はじめの チューブ', 'tx-s')}
      ${A('M146 68h24')}
      ${tube(180, 50, 120, 36, 'white', null)}
      <path class="ln thin dash" d="M206 60h70M206 76h70"/>
      ${T(240, 40, 'アルミ', 'tx')}
      ${T(240, 108, '1940ねんだいに いれかわる', 'tx-s')}
      <path class="ln thin" d="M20 140h280"/>
      <circle class="orange" cx="90" cy="140" r="6"/><circle class="blue" cx="240" cy="140" r="6"/>
      ${T(90, 164, '1914 アルミの きかい（ドイツ）', 'tx-s')}
      ${T(240, 182, '1940ねんだい', 'tx-s')}`,
  };

  F['tp-war-tube'] = {
    alt: 'せんそうちゅうスズがたりなくなり、つかいおわったはみがきのチューブをあつめた。1941ねん9がつには、いれものやふたにブリキやアルミをつかうことがきんしされた',
    box: '0 0 320 200',
    svg: `
      <path class="brown" d="M30 150h110l-10 40H40Z"/><path class="ln thin" d="M30 150h110l-10 40H40Z"/>
      ${[[44, 130, -20], [74, 124, 10], [100, 132, -6]].map(([x, y, r]) => `<g transform="rotate(${r} ${x + 20} ${y + 10})"><rect class="gray" x="${x}" y="${y}" width="44" height="16" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="44" height="16" rx="3"/></g>`).join('')}
      ${T(85, 40, 'からの チューブを', 'tx')}
      ${T(85, 60, 'あつめる（スズ）', 'tx')}
      ${A('M85 70v40')}
      ${box(180, 70, 120, 90, 'white')}
      ${T(240, 100, '1941ねん 9がつ', 'tx')}
      ${T(240, 124, 'ブリキ・アルミの', 'tx-s')}
      ${T(240, 142, 'いれもの・ふたは だめ', 'tx-s')}
      ${ng(296, 70)}`,
  };

  F['tp-laminate-1970'] = {
    alt: '1950ねんだいにプラスチックのチューブ、1960ねんだいのはじめにラミネートチューブ。にほんでは1970ねんにライオンがラミネートチューブいりをうりだした',
    box: '0 0 320 190',
    svg: `
      <path class="ln" d="M20 120h280"/>
      ${[[50, '1950ねんだい', 'プラスチック', 'green'], [160, '1960ねんだい', 'ラミネート', 'blue'], [270, '1970', 'にほんで ライオン', 'orange']].map(([x, y, s, c]) => `<circle class="${c}" cx="${x}" cy="120" r="8"/>${T(x, 148, y, 'tx')}${T(x, 168, s, 'tx-s')}`).join('')}
      ${tube(14, 50, 76, 30, 'white', 'green')}
      ${tube(122, 50, 76, 30, 'white', 'blue')}
      ${tube(232, 50, 76, 30, 'white', 'orange')}`,
  };

  // ---------- つくりかた：チューブの そう と むき ----------
  F['tp-laminate-layers'] = {
    alt: 'ラミネートチューブは、すくなくとも5つのそうをかさねたシート。そうのひとつは、なかみをまもるバリアそうで、うすいアルミなどがつかわれる',
    box: '0 0 320 210',
    svg: `
      ${[['white', 'そと（いんさつ）'], ['pale', 'プラスチック'], ['gray', 'バリア（アルミ など）'], ['pale', 'プラスチック'], ['white', 'うち（なかみがわ）']].map(([c, s], i) => `<rect class="${c}" x="30" y="${40 + i * 26}" width="130" height="20" rx="2"/><rect class="ln thin" x="30" y="${40 + i * 26}" width="130" height="20" rx="2"/>${T(172, 54 + i * 26, s, 'tx-s', 'start')}`).join('')}
      ${T(160, 26, '5つ いじょうの そう', 'tx')}
      ${T(160, 196, 'まるめて あわせめを ねつで つなぐ', 'tx-s')}`,
  };

  F['tp-eye-mark-align'] = {
    alt: 'きかいはしるしをひかりでみて、チューブのむきをそろえてからとじる。むきがずれたままとじると、えがななめになる',
    box: '0 0 320 210',
    svg: `
      <rect class="white" x="40" y="40" width="80" height="100" rx="6"/><rect class="ln thin" x="40" y="40" width="80" height="100" rx="6"/>
      <rect class="blue" x="50" y="70" width="60" height="40" rx="3"/>
      <rect class="coal" x="104" y="42" width="12" height="10"/>
      <path class="ln thin dash" d="M140 47h40"/>${eye(196, 47, .8)}
      ${T(80, 30, 'しるしで むきを あわせる', 'tx-s')}
      <path class="ln" d="M36 150h88"/>${T(80, 170, 'まっすぐ', 'tx-s')}${ok(80, 192, 10)}
      <g transform="rotate(14 250 100)"><rect class="white" x="210" y="60" width="80" height="80" rx="6"/><rect class="ln thin" x="210" y="60" width="80" height="80" rx="6"/><rect class="blue" x="220" y="80" width="60" height="40" rx="3"/></g>
      <path class="ln" d="M206 150h88"/>${T(250, 170, 'ずれると ななめ', 'tx-s')}${ng(250, 192, 10)}`,
  };

  // ---------- ことば ----------
  F['toothpaste-words'] = {
    alt: 'ねりねりのペーストなのに「はみがきこ（こな）」とよぶ。メーカーは「ハミガキ」、くには「しまざい」とよぶ',
    box: '0 0 320 190',
    svg: `
      ${paste(30, 110, 110)}
      ${T(85, 150, 'ねりねりの ペースト', 'tx-s')}
      ${[['はみがき こ？', 40], ['ハミガキ', 82], ['しまざい', 124]].map(([s, y], i) => `${box(180, y - 18, 120, 30, i === 0 ? 'yellow' : 'white')}${T(240, y + 2, s, 'tx-k')}`).join('')}
      ${T(85, 56, 'なまえが いくつも', 'tx')}`,
  };

  F['tp-w-dictionary'] = {
    alt: 'じしょでは「はみがきこ」は、まず「はブラシにつけるこな」で、そのあとに「ねったものにもいう」とつづく。いちばんふるいれいはえどじだいのおわり',
    box: '0 0 320 200',
    svg: `
      ${book(30, 40, 90, 120, 'red')}
      ${T(75, 58, 'じしょ', 'tx-k')}
      ${T(75, 184, 'いちばん ふるい れい：えど の おわり', 'tx-s')}
      ${box(140, 44, 160, 44, 'white')}${T(150, 64, '① はブラシに つける', 'tx-s', 'start')}${T(150, 80, '　 こな', 'tx-s', 'start')}
      ${powder(260, 82, 30)}
      ${box(140, 100, 160, 44, 'pale')}${T(150, 120, '② ねった ものにも', 'tx-s', 'start')}${T(150, 136, '　 いう', 'tx-s', 'start')}`,
  };

  F['tp-w-kona'] = {
    alt: 'えどじだいのはみがきはこな。いまはペースト。こなのじだいのよびかたが、そのままのこった',
    box: '0 0 320 190',
    svg: `
      ${powder(30, 120, 100)}
      ${T(80, 150, 'えど：こな', 'tx')}
      ${A('M140 100h40')}
      ${paste(190, 104, 110)}
      ${T(245, 150, 'いま：ペースト', 'tx')}
      ${T(160, 36, 'よびかたは「はみがき こ」の まま', 'tx')}
      ${T(160, 178, 'チューブいりの ペーストは 1911ねん', 'tx-s')}`,
  };

  F['tp-w-yoji'] = {
    alt: 'じしょの「はみがき」には、みがくこと、はにつけるもの、はみがきようじ、の3つのいみがある',
    box: '0 0 320 200',
    svg: `
      ${T(160, 30, '「はみがき」の 3つの いみ', 'tx')}
      ${box(20, 50, 90, 110, 'white')}${T(65, 72, '① みがく こと', 'tx-s')}
      <circle class="pale" cx="65" cy="112" r="20"/><circle class="ln thin" cx="65" cy="112" r="20"/><rect class="white" x="56" y="118" width="18" height="6" rx="2"/>
      ${box(116, 50, 90, 110, 'white')}${T(161, 72, '② つける もの', 'tx-s')}
      ${powder(131, 130, 60)}
      ${box(212, 50, 90, 110, 'yellow')}${T(257, 72, '③ ようじ', 'tx-k')}
      ${yoji(240, 116, .45)}
      ${T(160, 188, 'えどでは どうぐも「はみがき」', 'tx-s')}`,
  };

  F['tp-w-neri'] = {
    alt: 'こなにグリセリンやあわのもとをくわえてねったのが「ねりはみがき」。にほんではじめては1888ねんのしせいどう',
    box: '0 0 320 190',
    svg: `
      ${powder(20, 110, 70)}
      ${T(55, 132, 'こな', 'tx-s')}
      ${T(110, 96, '＋', 'tx-b')}
      ${box(128, 70, 70, 40, 'glass')}${T(163, 94, 'えき', 'tx-k')}
      ${T(163, 132, 'グリセリン など', 'tx-s')}
      ${A('M206 92h20')}
      <path class="white" d="M240 108q0-36 30-36t30 36Z"/><path class="ln thin" d="M240 108q0-36 30-36t30 36ZM234 108h72"/>
      ${T(270, 132, 'ねって かたまり', 'tx-s')}
      ${T(160, 36, 'ねり はみがき', 'tx')}
      ${T(160, 172, 'にほんで はじめて：1888ねん しせいどう', 'tx-s')}`,
  };

  F['tp-w-ren'] = {
    alt: 'ライオンは1911ねんに「れんはみがき」とひへんのじをつかった。いまのじしょでは、ふつうはつかわないじのしるしがついている',
    box: '0 0 320 200',
    svg: `
      ${box(30, 40, 110, 110, 'white')}
      <text class="tx-b" x="85" y="112" text-anchor="middle" style="font-size:56px">煉</text>
      ${T(85, 172, '1911 ライオンの なまえ', 'tx-s')}${T(85, 190, 'いまの じしょでは ×の しるし', 'tx-s')}
      ${box(180, 40, 110, 110, 'white')}
      <text class="tx-b" x="235" y="112" text-anchor="middle" style="font-size:56px">練</text>
      ${T(235, 172, 'いまの じしょ', 'tx-s')}
      ${T(160, 26, 'どちらも「ねる」', 'tx-s')}`,
  };

  F['tp-w-catalog'] = {
    alt: '1915ねんのライオンのカタログでは、こなのはみがきが32、ねりはみがきが6。いまはほとんどがねりはみがき',
    box: '0 0 320 200',
    svg: `
      ${T(160, 28, '1915ねんの カタログ', 'tx')}
      <rect class="pale" x="40" y="${150 - 32 * 3}" width="70" height="${32 * 3}"/><rect class="ln thin" x="40" y="${150 - 32 * 3}" width="70" height="${32 * 3}"/>
      <rect class="blue" x="130" y="${150 - 6 * 3}" width="70" height="${6 * 3}"/><rect class="ln thin" x="130" y="${150 - 6 * 3}" width="70" height="${6 * 3}"/>
      ${T(75, 170, 'こな 32', 'tx')}${T(165, 170, 'ねり 6', 'tx')}
      <path class="ln" d="M30 150h180"/>
      ${A('M222 100h18')}
      ${box(246, 60, 64, 90, 'blue')}${T(278, 100, 'いまは', 'tx-w')}${T(278, 120, 'ねり', 'tx-w')}
      ${T(278, 170, 'ほとんど', 'tx-s')}`,
  };

  F['tp-w-law'] = {
    alt: 'くには「しまざい」とよび、けしょうひん、いやくぶがいひん、いやくひんにわける。うっているものの、だいぶぶんはいやくぶがいひん',
    box: '0 0 320 200',
    svg: `
      ${T(160, 28, 'くにの よびかた：しまざい', 'tx')}
      ${box(16, 50, 90, 100, 'white')}${T(61, 104, 'けしょうひん', 'tx-s')}
      ${box(115, 44, 90, 112, 'green')}${T(160, 98, 'いやく', 'tx-w')}${T(160, 118, 'ぶがいひん', 'tx-w')}
      ${box(214, 50, 90, 100, 'white')}${T(259, 104, 'いやくひん', 'tx-s')}
      ${T(160, 180, 'うって いる ものの だいぶぶん', 'tx-s')}
      ${A('M160 168v-8')}`,
  };

  F['tp-w-three-names'] = {
    alt: 'おなじものを、ひとは「はみがきこ」、メーカーは「ハミガキ」、くには「しまざい」とよぶ',
    box: '0 0 320 210',
    svg: `
      ${tube(100, 22, 120, 34, 'white', 'blue')}
      ${T(160, 76, 'おなじ もの', 'tx-s')}
      <circle class="pale" cx="55" cy="104" r="14"/><circle class="ln thin" cx="55" cy="104" r="14"/>${T(55, 136, 'ひと', 'tx-s')}
      ${box(140, 92, 40, 26, 'orange')}${T(160, 110, 'こうば', 'tx-k')}${T(160, 136, 'メーカー', 'tx-s')}
      <path class="gray" d="M247 104l18-16 18 16Z"/><rect class="gray" x="251" y="104" width="28" height="16"/>${T(265, 136, 'くに', 'tx-s')}
      ${box(10, 150, 90, 32, 'yellow')}${T(55, 171, 'はみがきこ', 'tx-k')}
      ${box(115, 150, 90, 32, 'white')}${T(160, 171, 'ハミガキ', 'tx')}
      ${box(220, 150, 90, 32, 'white')}${T(265, 171, 'しまざい', 'tx')}
      ${T(160, 202, 'よびかたが 3つ', 'tx-s')}`,
  };

  F['tp-w-english'] = {
    alt: 'えいごでも、こなのことば（1542ねん）がペーストのことば（1832ねん）より300ねんほどふるい',
    box: '0 0 320 190',
    svg: `
      <path class="ln" d="M20 110h280"/>
      ${[[50, 'dentifrice', '1400ねんだい', 'yellow'], [150, 'tooth powder', '1542', 'pale'], [274, 'toothpaste', '1832', 'blue']].map(([x, w, y, c]) => `<circle class="${c}" cx="${x}" cy="110" r="9"/><circle class="ln thin" cx="${x}" cy="110" r="9"/>${T(x, 140, y, 'tx')}`).join('')}
      ${T(50, 86, 'こする もの', 'tx-s')}${T(150, 86, 'こな', 'tx-s')}${T(274, 86, 'ペースト', 'tx-s')}
      ${T(160, 36, 'えいごも こなが さき', 'tx')}
      ${T(160, 172, 'じしょに さいしょに でた とし', 'tx-s')}`,
  };

  F['tp-w-fricare'] = {
    alt: 'デンティフリスは、ラテンごの「は」と「こする」から。「こする」は、まさつとおなじねっこ',
    box: '0 0 320 200',
    svg: `
      ${box(20, 50, 100, 50, 'white')}${T(70, 72, 'デンティ', 'tx')}${T(70, 90, '＝ は', 'tx-s')}
      ${T(140, 82, '＋', 'tx-b')}
      ${box(160, 50, 140, 50, 'yellow')}${T(230, 72, 'フリカーレ', 'tx-k')}${T(230, 90, '＝ こする', 'tx-k')}
      ${T(160, 30, 'デンティフリス ＝ はを こする もの', 'tx')}
      ${A('M230 104v22')}
      ${box(156, 132, 148, 40, 'white')}${T(230, 157, 'まさつ（フリクション）', 'tx-s')}
      ${T(230, 190, 'おなじ ねっこ', 'tx-s')}
      <path class="ln thin" d="M40 150q30-20 60 0M40 162q30-20 60 0"/>${T(70, 190, 'こする', 'tx-s')}`,
  };

  F['tp-look-words'] = {
    alt: 'みてみよう：はこのしょうひんめいと、すみの「いやくぶがいひん」か「けしょうひん」かのちいさなじをみる',
    box: '0 0 320 210',
    svg: `
      ${carton(20, 50, 130, 120, 'ハミガキ', 'いやくぶがいひん', 'white', 'blue')}
      ${carton(170, 50, 130, 120, 'はみがき', 'けしょうひん', 'white', 'green')}
      ${eye(60, 28)}${T(86, 33, 'しょうひんめいと すみの じ', 'tx-s', 'start')}
      ${T(160, 196, 'よびかたを よそうしてから くらべる', 'tx-s')}`,
  };
})();
